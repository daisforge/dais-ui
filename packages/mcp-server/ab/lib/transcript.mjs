import fs from 'node:fs';

/**
 * Разбор stream-json транскрипта одного прогона `claude -p`.
 *
 * Ключевая метрика T10 — сколько вызовов инструментов агент делает ДО первой
 * строчки сгенерированного кода: именно её должен снижать MCP (один точный
 * ответ индекса вместо блуждания по исходникам).
 */
export function parseTranscript(file, answerFileName = 'answer.tsx') {
  const toolCalls = [];
  const commonCallIds = new Set();
  const commonResults = new Map();
  let chartGuideCalls = 0;
  let guideArgsMissing = false;
  let result;
  let malformed = false;

  for (const raw of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    let ev;
    try {
      ev = JSON.parse(line);
    } catch {
      malformed = true;
      continue; // недописанная строка при убийстве процесса по таймауту
    }

    if (ev.type === 'result') {
      result = ev;
      continue;
    }
    if (!Array.isArray(ev.message?.content)) continue;
    if (ev.type === 'user') {
      for (const block of ev.message.content) {
        if (
          block.type === 'tool_result' &&
          commonCallIds.has(block.tool_use_id)
        ) {
          commonResults.set(block.tool_use_id, !block.is_error);
        }
      }
      continue;
    }
    if (ev.type !== 'assistant') continue;
    for (const block of ev.message.content) {
      if (block.type !== 'tool_use') continue;
      const { name, input } = block;
      toolCalls.push({
        name,
        target: input?.file_path || input?.name || input?.query,
      });
      if (!name.startsWith('mcp__') || !name.endsWith('__get_chart_guide'))
        continue;
      chartGuideCalls += 1;
      if (!input || typeof input !== 'object' || Array.isArray(input)) {
        guideArgsMissing = true;
      } else if (
        input.section === 'common' &&
        input.card === undefined &&
        input.mode === undefined
      ) {
        if (typeof block.id === 'string') commonCallIds.add(block.id);
        else guideArgsMissing = true;
      }
    }
  }

  const writeIdx = toolCalls.findIndex(
    (t) =>
      (t.name === 'Write' || t.name === 'Edit' || t.name === 'MultiEdit') &&
      typeof t.target === 'string' &&
      t.target.endsWith(answerFileName),
  );

  const mcpCalls = toolCalls.filter((t) => t.name.startsWith('mcp__')).length;
  const sourceCalls = toolCalls.filter((t) =>
    ['Read', 'Grep', 'Glob'].includes(t.name),
  ).length;
  const commonGuideUsed = [...commonResults.values()].some(Boolean);
  const commonGuideKnown =
    result &&
    !malformed &&
    !guideArgsMissing &&
    commonResults.size === commonCallIds.size;

  return {
    toolCalls: toolCalls.length,
    toolCallsBeforeCode: writeIdx === -1 ? null : writeIdx,
    wroteAnswer: writeIdx !== -1,
    mcpCalls,
    sourceCalls,
    chartGuideCalls,
    commonGuideUsed: commonGuideUsed || (commonGuideKnown ? false : null),
    costUsd: result?.total_cost_usd ?? null,
    durationMs: result?.duration_ms ?? null,
    numTurns: result?.num_turns ?? null,
    isError: result?.is_error ?? null,
    subtype: result?.subtype ?? null,
  };
}
