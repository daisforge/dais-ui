import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{Aa as a,_a as o,da as ee,ja as te,ua as s}from"./@salutejs/sdds-finai-C4xml-Q1.js";import{hs as ne,jB as c}from"./@salutejs/plasma-icons-Bmz1biq5.js";import{n as re}from"./icons-Wyrb_c0k.js";import{di as ie,ui as l}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import{n as ae,t as oe}from"./getFuncAsString-Rye0TSNA.js";import{n as u,t as se}from"./storySourceDoc-CZAtbknf.js";import{C as ce,S as le,T as ue,_ as d,b as de,c as f,d as fe,f as pe,g as me,h as he,i as ge,l as _e,m as ve,p as ye,r as be,s as p,u as xe,v as Se,w as Ce,x as we,y as Te}from"./TableCanvas-D4h9wtfp.js";var m,h,g,_;function v(){return(v=e((()=>{m=(e,t,n)=>new Date(2025,0,1,e,t,n),h=`System.Runtime.InteropServices.COMException (0x800A03EC):
"The file could not be accessed. The system cannot find the path specified. (Exception from HRESULT: 0x800A03EC)"
Nested Inner Exception: System.IO.IOException: "The process cannot access the file
'\\\\nas01\\shared\\reports\\Q3_Financial_Summary_TEMP.xlsx' because it is being used by another process.
The sharing violation occurred while attempting to flush the binary stream to the physical disk."`,g=[{id:`excel`,status:`error`,title:`Ошибка скачивания Excel`,defaultOpen:!0,items:[{id:`excel-1`,status:`error`,title:`Не удалось получить доступ к файлу. Системе не удаётся найти указанный путь`,description:h,traceId:`4bf92f3577b34da6a3ce929d0e0e4736`,code:`F23`,date:m(18,7,32)},{id:`excel-2`,status:`error`,title:`Файл занят другим процессом`,code:`F24`,date:m(18,7,33)}]},{id:`validation`,status:`warning`,title:`Проверка данных`,items:[{id:`validation-1`,status:`warning`,title:`Пропущено 3 пустые строки`,date:m(18,5,10)},{id:`validation-2`,status:`warning`,title:`Дубликаты ключей объединены`,description:`Объединено 12 строк по ключу «Подразделение + Статья»`,date:m(18,5,11)}]},{id:`saved`,status:`success`,title:`Сохранение`,items:[{id:`saved-1`,status:`success`,title:`Изменения сохранены`,date:m(18,1,0)}]},{id:`info`,status:`info`,title:`Информация`,items:[{id:`info-1`,status:`info`,title:`Обновлён справочник подразделений`,date:m(17,59,3)}]}],_=[{id:`p1`,status:`error`,title:`Не удалось загрузить справочник`,description:`GET /api/dictionaries/42 вернул 502`,traceId:`9a8b7c6d5e4f`,code:`F23`,date:m(9,0,0)},{id:`p2`,status:`warning`,title:`Часть данных устарела`,date:m(9,1,0)},{id:`p3`,status:`success`,title:`Отчёт сформирован`,date:m(9,2,0)},{id:`p4`,status:`info`,title:`Подключено к рабочей книге`,date:m(9,3,0)}]})))()}function y({items:e}){let[t,n]=(0,b.useState)(!1),r=Array.from({length:40},(e,t)=>({id:t,report:`Отчёт ${t+1}`}));return(0,x.jsx)(be,{rows:r,columnConfig:[{key:`id`,name:`ID`,width:100},{key:`report`,name:`Отчёт`,width:360}],tableConfig:{containerStyle:{height:520},bottomSheetConfig:{height:t?280:40,minHeight:40,content:(0,x.jsx)(p,{items:e,open:t,onOpenChange:n})}}})}var b,x;function S(){return(S=e((()=>{ge(),f(),b=t(r(),1),x=i();try{y.displayName=`TableCanvasLoggerInTableExample`,y.__docgenInfo={description:``,displayName:`TableCanvasLoggerInTableExample`,filePath:`packages/storybook/src/stories/TableCanvas/TableCanvas.BottomSheet/Logger/TableCanvasLogger.inTable.tsx`,methods:[],props:{items:{defaultValue:null,declarations:[{fileName:`storybook/src/stories/TableCanvas/TableCanvas.BottomSheet/Logger/TableCanvasLogger.inTable.tsx`,name:`TypeLiteral`}],description:``,name:`items`,required:!0,tags:{},type:{name:`TableCanvasLoggerItem[]`}}},tags:{}}}catch{}})))()}var C,w,T,E;function D(){return(D=e((()=>{C=/^[A-Za-z_$][\w$]*$/,w=e=>`'${e.replace(/\\/g,`\\\\`).replace(/'/g,`\\'`).replace(/\n/g,`\\n`)}'`,T=(e,t=0)=>{let n=`  `.repeat(t+1),r=`  `.repeat(t);if(e===null)return`null`;if(typeof e==`string`)return w(e);if(typeof e==`number`||typeof e==`boolean`)return String(e);if(e instanceof Date)return`new Date(${[e.getFullYear(),e.getMonth(),e.getDate(),e.getHours(),e.getMinutes(),e.getSeconds()].join(`, `)})`;if(Array.isArray(e))return e.length?`[\n${e.map(e=>`${n}${T(e,t+1)},`).join(`
`)}\n${r}]`:`[]`;if(typeof e==`object`&&e){let i=Object.entries(e).filter(([,e])=>e!==void 0).map(([e,r])=>`${n}${C.test(e)?e:w(e)}: ${T(r,t+1)},`);return i.length?`{\n${i.join(`
`)}\n${r}}`:`{}`}return`undefined`},E=(e,t,n)=>`const ${e}: ${t} = ${T(n)};`})))()}var Ee=n({ControlledState:()=>R,CopyHandlers:()=>K,CustomActions:()=>B,CustomActionsSlot:()=>G,CustomGroupRender:()=>U,CustomLabelsAndIcons:()=>V,CustomMessageRender:()=>H,CustomStyling:()=>J,Default:()=>L,HeaderCustomization:()=>q,Headless:()=>Y,InTable:()=>I,ListOnly:()=>z,SingleParts:()=>Q,__namedExportsOrder:()=>De,default:()=>A}),O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,De;function $(){return($=e((()=>{ae(),se(),ee(),Ce(),f(),le(),de(),me(),xe(),Se(),pe(),ye(),te(),re(),ie(),O=t(r(),1),v(),S(),D(),k=i(),A={title:`Локальные компоненты/TableCanvas/BottomSheet/Logger`,component:p,tags:[`!autodocs`],parameters:{docs:{layout:`padded`}},argTypes:{items:{control:!1},maxHeight:{control:`text`}},decorators:[e=>(0,k.jsx)(`div`,{style:{width:720},children:(0,k.jsx)(e,{})})]},j={error:()=>l.textNegative,warning:()=>l.textWarning,success:()=>l.textPositive,info:()=>l.textTertiary},M=E(`items`,`TableCanvasLoggerItem[]`,g),N=E(`items`,`TableCanvasLoggerItem[]`,_),P=`import { TableCanvasLogger } from '@daisforge/ui/components/TableCanvas';
import type { TableCanvasLoggerItem } from '@daisforge/ui/components/TableCanvas';`,F=`
import { TableCanvas, TableCanvasLogger, type TableCanvasLoggerItem } from '@daisforge/ui/components/TableCanvas';
import React, { useState } from 'react';

${M}

${oe(`packages/storybook/src/stories/TableCanvas/TableCanvas.BottomSheet/Logger/TableCanvasLogger.inTable.tsx`,`TableCanvasLoggerInTableExample`)}

<TableCanvasLoggerInTableExample items={items} />;
`,I={...u({type:`code`,code:F}),name:`В нижней панели таблицы`,render:()=>(0,k.jsx)(y,{items:g})},L={...u({type:`code`,preCode:P,code:`${M}

export const Example = () => <TableCanvasLogger items={items} defaultOpen />;`}),name:`Базовый пример`,args:{items:g,defaultOpen:!0}},R={name:`Управляемое состояние`,...u({type:`code`,preCode:`import { useState } from 'react';
import { Button } from '@daisforge/ui';
import { getTableCanvasLoggerGroupIds, TableCanvasLogger } from '@daisforge/ui/components/TableCanvas';
import type { TableCanvasLoggerFilterValue, TableCanvasLoggerItem } from '@daisforge/ui/components/TableCanvas';`,code:`${M}

export const Example = () => {
  // Открыта ли панель
  const [open, setOpen] = useState(true);
  // Активный фильтр: 'all' | 'error' | 'warning' | 'info' | 'success'. При закрытии панели сбрасывается на 'all'
  const [filter, setFilter] = useState<TableCanvasLoggerFilterValue>('all');
  // id раскрытых групп и сообщений с открытыми подробностями
  const [expanded, setExpanded] = useState<string[]>([]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <Button size="xs" view="secondary" text={open ? 'Закрыть' : 'Открыть'} onClick={() => setOpen(!open)} />
        <Button
          size="xs"
          view="secondary"
          text="Только ошибки"
          onClick={() => {
            setFilter('error');
            setOpen(true);
          }}
        />
        <Button size="xs" view="secondary" text="Развернуть группы" onClick={() => setExpanded(getTableCanvasLoggerGroupIds(items))} />
        <Button size="xs" view="secondary" text="Свернуть группы" onClick={() => setExpanded([])} />
      </div>
      <TableCanvasLogger
        items={items}
        open={open}
        onOpenChange={setOpen}
        filter={filter}
        onFilterChange={setFilter}
        expandedIds={expanded}
        onExpandedIdsChange={setExpanded}
      />
    </div>
  );
};`}),render:()=>{let[e,t]=(0,O.useState)(!0),[n,r]=(0,O.useState)(`all`),[i,a]=(0,O.useState)([]);return(0,k.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:16},children:[(0,k.jsxs)(`div`,{style:{display:`flex`,gap:8,flexWrap:`wrap`},children:[(0,k.jsx)(s,{size:`xs`,view:`secondary`,text:e?`Закрыть`:`Открыть`,onClick:()=>t(!e)}),(0,k.jsx)(s,{size:`xs`,view:`secondary`,text:`Только ошибки`,onClick:()=>{r(`error`),t(!0)}}),(0,k.jsx)(s,{size:`xs`,view:`secondary`,text:`Развернуть группы`,onClick:()=>a(ce(g))}),(0,k.jsx)(s,{size:`xs`,view:`secondary`,text:`Свернуть группы`,onClick:()=>a([])})]}),(0,k.jsx)(p,{items:g,open:e,onOpenChange:t,filter:n,onFilterChange:r,expandedIds:i,onExpandedIdsChange:a})]})}},z={name:`Только список (TableCanvasLoggerList)`,...u({type:`code`,preCode:`import { TableCanvasLoggerList } from '@daisforge/ui/components/TableCanvas';
import type { TableCanvasLoggerItem } from '@daisforge/ui/components/TableCanvas';`,code:`${M}

// TableCanvasLoggerList: только список без шапки. Подходит для модалки, drawer или своей панели
export const Example = () => (
  <div style={{ border: '1px solid rgba(0,0,0,0.1)', borderRadius: 12 }}>
    <TableCanvasLoggerList items={items} defaultExpandedIds={['excel']} maxHeight={360} />
  </div>
);`}),render:()=>(0,k.jsx)(`div`,{style:{border:`1px solid rgba(0,0,0,0.1)`,borderRadius:12},children:(0,k.jsx)(_e,{items:g,defaultExpandedIds:[`excel`],maxHeight:360})})},B={name:`Свои действия сообщений`,...u({type:`code`,preCode:`import { useState } from 'react';
import { BodyXS } from '@daisforge/ui';
import { TableCanvasLogger } from '@daisforge/ui/components/TableCanvas';
import type { TableCanvasLoggerItem } from '@daisforge/ui/components/TableCanvas';
import { IconCloudDownloadOutline } from '@daisforge/ui/icons';`,code:`export const Example = () => {
  const [log, setLog] = useState<string[]>([]);
  const items: TableCanvasLoggerItem[] = [
    {
      id: 'download',
      status: 'error',
      title: 'Не удалось выгрузить отчёт',
      description: 'Превышено время ожидания ответа от сервиса выгрузки',
      date: new Date(2025, 0, 1, 11, 30, 0),
      // Свои кнопки показываются после «Подробнее» и «Скопировать ID»
      actions: [
        // Кнопка с текстом
        {
          id: 'retry',
          text: 'Повторить',
          onClick: (item) => setLog((prev) => [...prev, \`Повтор: \${item.id}\`]),
        },
        // Кнопка только с иконкой: title нужен для подсказки и доступности
        {
          id: 'download',
          title: 'Скачать лог',
          icon: <IconCloudDownloadOutline size="xs" />,
          onClick: (item) => setLog((prev) => [...prev, \`Скачивание лога: \${item.id}\`]),
        },
        // Неактивная кнопка
        { id: 'disabled', text: 'Недоступно', disabled: true },
      ],
    },
  ];

  return (
    <>
      <TableCanvasLogger items={items} defaultOpen />
      <BodyXS>
        Вызовы onClick:{' '}
        {log.length ? log.join(' → ') : 'пока нет, нажмите «Повторить» или иконку скачивания'}
      </BodyXS>
    </>
  );
};`}),render:()=>{let[e,t]=(0,O.useState)([]);return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(p,{items:[{id:`download`,status:`error`,title:`Не удалось выгрузить отчёт`,description:`Превышено время ожидания ответа от сервиса выгрузки`,date:new Date(2025,0,1,11,30,0),actions:[{id:`retry`,text:`Повторить`,onClick:e=>t(t=>[...t,`Повтор: ${e.id}`])},{id:`download`,title:`Скачать лог`,icon:(0,k.jsx)(c,{size:`xs`}),onClick:e=>t(t=>[...t,`Скачивание лога: ${e.id}`])},{id:`disabled`,text:`Недоступно`,disabled:!0}]}],defaultOpen:!0}),(0,k.jsxs)(o,{children:[`Вызовы onClick:`,` `,e.length?e.join(` → `):`пока нет, нажмите «Повторить» или иконку скачивания`]})]})}},V={name:`Свои тексты и иконки`,...u({type:`code`,preCode:`import { TableCanvasLogger } from '@daisforge/ui/components/TableCanvas';
import type { TableCanvasLoggerItem } from '@daisforge/ui/components/TableCanvas';
import { IconSyncError } from '@daisforge/ui/icons';
import { textNegative } from '@daisforge/ui/tokens';`,code:`${N}

export const Example = () => (
  <TableCanvasLogger
    items={items}
    defaultOpen
    // Заголовок панели
    title="System messages"
    // Любые тексты компонента. Незаданные остаются по умолчанию
    labels={{
      all: 'All',
      details: 'Details',
      hide: 'Hide',
      copyTraceId: 'Copy ID',
      copied: 'Copied',
      empty: 'No messages',
    }}
    // Замена иконки отдельных статусов
    statusIcons={{ error: <IconSyncError size="xs" color={textNegative} /> }}
    // Формат даты. Вернуть null, чтобы скрыть дату
    formatDate={(date) => new Date(date).toLocaleString('en-GB')}
  />
);`}),render:()=>(0,k.jsx)(p,{items:_,defaultOpen:!0,title:`System messages`,labels:{all:`All`,details:`Details`,hide:`Hide`,copyTraceId:`Copy ID`,copied:`Copied`,empty:`No messages`},statusIcons:{error:(0,k.jsx)(ne,{size:`xs`,color:l.textNegative})},formatDate:e=>new Date(e).toLocaleString(`en-GB`)})},H={name:`Свой рендер сообщения`,...u({type:`code`,preCode:`import { TableCanvasLogger } from '@daisforge/ui/components/TableCanvas';
import type { TableCanvasLoggerItem, TableCanvasLoggerStatus } from '@daisforge/ui/components/TableCanvas';
import { textNegative, textPositive, textTertiary, textWarning } from '@daisforge/ui/tokens';`,code:`${N}

const STATUS_COLORS: Record<TableCanvasLoggerStatus, () => string> = {
  error: () => textNegative,
  warning: () => textWarning,
  success: () => textPositive,
  info: () => textTertiary,
};

export const Example = () => (
  <TableCanvasLogger
    items={items}
    defaultOpen
    // renderMessage заменяет отрисовку сообщения.
    // defaultRender() возвращает стандартный вид, его можно обернуть
    renderMessage={({ item, defaultRender }) => (
      <div
        style={{
          borderLeft: \`3px solid \${STATUS_COLORS[item.status]()}\`,
          paddingLeft: 12,
        }}
      >
        {defaultRender()}
      </div>
    )}
  />
);`}),render:()=>(0,k.jsx)(p,{items:_,defaultOpen:!0,renderMessage:({item:e,defaultRender:t})=>(0,k.jsx)(`div`,{style:{borderLeft:`3px solid ${j[e.status]()}`,paddingLeft:12},children:t()})})},U={name:`Свой рендер группы`,...u({type:`code`,preCode:`import { Button } from '@daisforge/ui';
import { TableCanvasLogger } from '@daisforge/ui/components/TableCanvas';
import type { TableCanvasLoggerItem } from '@daisforge/ui/components/TableCanvas';`,code:`${M}

export const Example = () => (
  <TableCanvasLogger
    items={items}
    defaultOpen
    defaultExpandedIds={['excel']}
    // renderGroup заменяет отрисовку группы.
    // open: раскрыта ли группа, toggle: переключить, children: уже отрисованные вложенные сообщения
    renderGroup={({ item, open, toggle, children }) => (
      <section
        style={{
          border: '1px dashed rgba(0,0,0,0.2)',
          borderRadius: 8,
          padding: 8,
        }}
      >
        <Button
          size="xxs"
          view="clear"
          text={\`\${open ? '▼' : '▶'} \${item.title} (\${item.items.length})\`}
          onClick={toggle}
        />
        {open && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              paddingTop: 8,
            }}
          >
            {children}
          </div>
        )}
      </section>
    )}
  />
);`}),render:()=>(0,k.jsx)(p,{items:g,defaultOpen:!0,defaultExpandedIds:[`excel`],renderGroup:({item:e,open:t,toggle:n,children:r})=>(0,k.jsxs)(`section`,{style:{border:`1px dashed rgba(0,0,0,0.2)`,borderRadius:8,padding:8},children:[(0,k.jsx)(s,{size:`xxs`,view:`clear`,text:`${t?`▼`:`▶`} ${e.title} (${e.items.length})`,onClick:n}),t&&(0,k.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12,paddingTop:8},children:r})]})})},W=_.map(e=>({...e,meta:{source:`AE Data`}})),G={name:`Расширение строки действий и описания`,...u({type:`code`,preCode:`import { Button, TextXS } from '@daisforge/ui';
import { TableCanvasLogger } from '@daisforge/ui/components/TableCanvas';
import type { TableCanvasLoggerItem } from '@daisforge/ui/components/TableCanvas';`,code:`// meta: любые ваши данные, они доступны во всех render-функциях
${E(`items`,`TableCanvasLoggerItem[]`,W)}

export const Example = () => (
  <TableCanvasLogger
    items={items}
    defaultOpen
    // Добавить кнопку к стандартным: defaults это «Подробнее», «Скопировать ID», код и ваши actions
    renderActions={(_item, defaults) => (
      <>
        {defaults}
        <Button size="xxs" view="secondary" text="Создать тикет" />
      </>
    )}
    // Свой вид блока подробностей
    renderDescription={(item) => (
      <pre style={{ margin: 0, fontFamily: 'monospace', fontSize: 12 }}>
        {String(item.description)}
      </pre>
    )}
    // Дополнительная строка под заголовком сообщения
    renderMessageExtra={(item) => <TextXS>Источник: {String(item.meta?.source)}</TextXS>}
  />
);`}),render:()=>(0,k.jsx)(p,{items:W,defaultOpen:!0,renderActions:(e,t)=>(0,k.jsxs)(k.Fragment,{children:[t,(0,k.jsx)(s,{size:`xxs`,view:`secondary`,text:`Создать тикет`})]}),renderDescription:e=>(0,k.jsx)(`pre`,{style:{margin:0,fontFamily:`monospace`,fontSize:12},children:String(e.description)}),renderMessageExtra:e=>(0,k.jsxs)(a,{children:[`Источник: `,String(e.meta?.source)]})})},K={name:`Обработка копирования и кода`,...u({type:`code`,preCode:`import { useState } from 'react';
import { BodyXS } from '@daisforge/ui';
import { TableCanvasLogger } from '@daisforge/ui/components/TableCanvas';
import type { TableCanvasLoggerItem } from '@daisforge/ui/components/TableCanvas';`,code:`${N}

export const Example = () => {
  const [events, setEvents] = useState<string[]>([]);

  return (
    <>
      <TableCanvasLogger
        items={items}
        defaultOpen
        // Необязательно: свой способ копирования вместо navigator.clipboard
        copyToClipboard={() => undefined}
        // Вызывается после успешного копирования. kind: 'traceId' или 'description'
        onCopy={(kind, value) => setEvents((prev) => [...prev, \`copy:\${kind}:\${value}\`])}
        // Клик по кнопке с кодом, например открыть документацию по коду ошибки
        onCodeClick={(code) => setEvents((prev) => [...prev, \`code:\${code}\`])}
      />
      <BodyXS>
        Вызовы колбэков: {events.join(' | ') || 'пока нет, нажмите «Скопировать ID» или код'}
      </BodyXS>
    </>
  );
};`}),render:()=>{let[e,t]=(0,O.useState)([]);return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(p,{items:_,defaultOpen:!0,copyToClipboard:()=>void 0,onCopy:(e,n)=>t(t=>[...t,`copy:${e}:${n}`]),onCodeClick:e=>t(t=>[...t,`code:${e}`])}),(0,k.jsxs)(o,{children:[`Вызовы колбэков:`,` `,e.join(` | `)||`пока нет, нажмите «Скопировать ID» или код`]})]})}},q={name:`Шапка: заголовок, иконка, доп. контент`,...u({type:`code`,preCode:`import { Button } from '@daisforge/ui';
import { TableCanvasLogger } from '@daisforge/ui/components/TableCanvas';
import type { TableCanvasLoggerItem } from '@daisforge/ui/components/TableCanvas';
import { IconCloudDownloadOutline } from '@daisforge/ui/icons';`,code:`${N}

export const Example = () => (
  <TableCanvasLogger
    items={items}
    defaultOpen
    title="Журнал загрузки"
    icon={<IconCloudDownloadOutline size="xs" />}
    // Контент справа в шапке. stopPropagation, чтобы клик не сворачивал панель
    headerExtra={
      <Button size="xxs" view="clear" text="Очистить" onClick={(e) => e.stopPropagation()} />
    }
    // Показывать чипсы статусов, даже если сообщений такого статуса нет
    showEmptyFilters
  />
);`}),render:()=>(0,k.jsx)(p,{items:_,defaultOpen:!0,title:`Журнал загрузки`,icon:(0,k.jsx)(c,{size:`xs`}),headerExtra:(0,k.jsx)(s,{size:`xxs`,view:`clear`,text:`Очистить`,onClick:e=>e.stopPropagation()}),showEmptyFilters:!0})},J={name:`Стилизация: classes и $css`,...u({type:`code`,preCode:P,code:`${N}

export const Example = () => (
  <TableCanvasLogger
    items={items}
    defaultOpen
    // Классы отдельных слотов: root, header, filters, filter, list, group, groupHeader,
    // groupBody, message, messageIcon, messageTitle, messageActions, messageDate, messageDescription
    // classes={{ message: 'my-message' }}
    // Стили корня: строка, объект или css\`\`
    $css={{ padding: 16, border: '1px solid rgba(0,0,0,0.12)', borderRadius: 12 }}
  />
);`}),args:{items:_,defaultOpen:!0,$css:{padding:16,border:`1px solid rgba(0,0,0,0.12)`,borderRadius:12}}},Y={name:`Headless: useTableCanvasLogger + собственная вёрстка`,...u({type:`code`,preCode:`import { TableCanvasLoggerFilters, TableCanvasLoggerItems, TableCanvasLoggerProvider, useTableCanvasLogger } from '@daisforge/ui/components/TableCanvas';
import type { TableCanvasLoggerItem } from '@daisforge/ui/components/TableCanvas';`,code:`${N}

export const Example = () => {
  // useTableCanvasLogger хранит состояние: фильтр, раскрытые элементы, счётчики, отфильтрованный список
  const logger = useTableCanvasLogger({ items, defaultFilter: 'all' });

  return (
    // TableCanvasLoggerProvider нужен вложенным частям (иконки, тексты, раскрытие)
    <TableCanvasLoggerProvider expandedIds={logger.expandedIds} toggleExpanded={logger.toggleExpanded}>
      {/* Своя вёрстка: любые обёртки, шапки и расположение */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <TableCanvasLoggerFilters counts={logger.counts} value={logger.filter} onChange={logger.setFilter} showEmpty />
        <TableCanvasLoggerItems items={logger.visibleItems} />
      </div>
    </TableCanvasLoggerProvider>
  );
};`}),render:()=>{let e=ve({items:_,defaultFilter:`all`});return(0,k.jsx)(fe,{expandedIds:e.expandedIds,toggleExpanded:e.toggleExpanded,children:(0,k.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:16},children:[(0,k.jsx)(we,{counts:e.counts,value:e.filter,onChange:e.setFilter,showEmpty:!0}),(0,k.jsx)(he,{items:e.visibleItems})]})})}},X=_.find(ue),Z=g.find(e=>e.id===`validation`),Q={name:`Отдельные части: TableCanvasLoggerMessage и TableCanvasLoggerGroup`,...u({type:`code`,preCode:`import { TableCanvasLoggerGroup, TableCanvasLoggerMessage } from '@daisforge/ui/components/TableCanvas';
import type { TableCanvasLoggerGroupItem, TableCanvasLoggerMessageItem } from '@daisforge/ui/components/TableCanvas';`,code:`${E(`message`,`TableCanvasLoggerMessageItem`,X)}

${E(`group`,`TableCanvasLoggerGroupItem`,Z)}

// Части можно использовать отдельно, без панели
export const Example = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
    <TableCanvasLoggerMessage item={message} />

    {/* open управляет раскрытием, вложенные сообщения передаются как children */}
    <TableCanvasLoggerGroup item={group} open>
      <TableCanvasLoggerMessage item={{ id: 'standalone-2', status: 'warning', title: 'Вложенное сообщение' }} />
    </TableCanvasLoggerGroup>
  </div>
);`}),render:()=>(0,k.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:16},children:[X&&(0,k.jsx)(d,{item:X}),Z&&(0,k.jsx)(Te,{item:Z,open:!0,children:(0,k.jsx)(d,{item:{id:`standalone-2`,status:`warning`,title:`Вложенное сообщение`}})})]})},De=[`InTable`,`Default`,`ControlledState`,`ListOnly`,`CustomActions`,`CustomLabelsAndIcons`,`CustomMessageRender`,`CustomGroupRender`,`CustomActionsSlot`,`CopyHandlers`,`HeaderCustomization`,`CustomStyling`,`Headless`,`SingleParts`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    type: 'code',
    code: IN_TABLE_CODE
  }),
  name: 'В нижней панели таблицы',
  render: () => <TableCanvasLoggerInTableExample items={GROUPED_ITEMS} />
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    type: 'code',
    preCode: TABLE_CANVAS_LOGGER_IMPORT,
    code: \`\${GROUPED_SRC}

export const Example = () => <TableCanvasLogger items={items} defaultOpen />;\`
  }),
  name: 'Базовый пример',
  args: {
    items: GROUPED_ITEMS,
    defaultOpen: true
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Управляемое состояние',
  ...storySourceDoc({
    type: 'code',
    preCode: \`import { useState } from 'react';
import { Button } from '@daisforge/ui';
import { getTableCanvasLoggerGroupIds, TableCanvasLogger } from '@daisforge/ui/components/TableCanvas';
import type { TableCanvasLoggerFilterValue, TableCanvasLoggerItem } from '@daisforge/ui/components/TableCanvas';\`,
    code: \`\${GROUPED_SRC}

export const Example = () => {
  // Открыта ли панель
  const [open, setOpen] = useState(true);
  // Активный фильтр: 'all' | 'error' | 'warning' | 'info' | 'success'. При закрытии панели сбрасывается на 'all'
  const [filter, setFilter] = useState<TableCanvasLoggerFilterValue>('all');
  // id раскрытых групп и сообщений с открытыми подробностями
  const [expanded, setExpanded] = useState<string[]>([]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <Button size="xs" view="secondary" text={open ? 'Закрыть' : 'Открыть'} onClick={() => setOpen(!open)} />
        <Button
          size="xs"
          view="secondary"
          text="Только ошибки"
          onClick={() => {
            setFilter('error');
            setOpen(true);
          }}
        />
        <Button size="xs" view="secondary" text="Развернуть группы" onClick={() => setExpanded(getTableCanvasLoggerGroupIds(items))} />
        <Button size="xs" view="secondary" text="Свернуть группы" onClick={() => setExpanded([])} />
      </div>
      <TableCanvasLogger
        items={items}
        open={open}
        onOpenChange={setOpen}
        filter={filter}
        onFilterChange={setFilter}
        expandedIds={expanded}
        onExpandedIdsChange={setExpanded}
      />
    </div>
  );
};\`
  }),
  render: () => {
    const [open, setOpen] = useState(true);
    const [filter, setFilter] = useState<TableCanvasLoggerFilterValue>('all');
    const [expanded, setExpanded] = useState<string[]>([]);
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }}>
        <div style={{
        display: 'flex',
        gap: 8,
        flexWrap: 'wrap'
      }}>
          <Button size="xs" view="secondary" text={open ? 'Закрыть' : 'Открыть'} onClick={() => setOpen(!open)} />
          <Button size="xs" view="secondary" text="Только ошибки" onClick={() => {
          setFilter('error');
          setOpen(true);
        }} />
          <Button size="xs" view="secondary" text="Развернуть группы" onClick={() => setExpanded(getTableCanvasLoggerGroupIds(GROUPED_ITEMS))} />
          <Button size="xs" view="secondary" text="Свернуть группы" onClick={() => setExpanded([])} />
        </div>
        <TableCanvasLogger items={GROUPED_ITEMS} open={open} onOpenChange={setOpen} filter={filter} onFilterChange={setFilter} expandedIds={expanded} onExpandedIdsChange={setExpanded} />
      </div>;
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Только список (TableCanvasLoggerList)',
  ...storySourceDoc({
    type: 'code',
    preCode: \`import { TableCanvasLoggerList } from '@daisforge/ui/components/TableCanvas';
import type { TableCanvasLoggerItem } from '@daisforge/ui/components/TableCanvas';\`,
    code: \`\${GROUPED_SRC}

// TableCanvasLoggerList: только список без шапки. Подходит для модалки, drawer или своей панели
export const Example = () => (
  <div style={{ border: '1px solid rgba(0,0,0,0.1)', borderRadius: 12 }}>
    <TableCanvasLoggerList items={items} defaultExpandedIds={['excel']} maxHeight={360} />
  </div>
);\`
  }),
  render: () => <div style={{
    border: '1px solid rgba(0,0,0,0.1)',
    borderRadius: 12
  }}>
      <TableCanvasLoggerList items={GROUPED_ITEMS} defaultExpandedIds={['excel']} maxHeight={360} />
    </div>
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Свои действия сообщений',
  ...storySourceDoc({
    type: 'code',
    preCode: \`import { useState } from 'react';
import { BodyXS } from '@daisforge/ui';
import { TableCanvasLogger } from '@daisforge/ui/components/TableCanvas';
import type { TableCanvasLoggerItem } from '@daisforge/ui/components/TableCanvas';
import { IconCloudDownloadOutline } from '@daisforge/ui/icons';\`,
    code: \`export const Example = () => {
  const [log, setLog] = useState<string[]>([]);
  const items: TableCanvasLoggerItem[] = [
    {
      id: 'download',
      status: 'error',
      title: 'Не удалось выгрузить отчёт',
      description: 'Превышено время ожидания ответа от сервиса выгрузки',
      date: new Date(2025, 0, 1, 11, 30, 0),
      // Свои кнопки показываются после «Подробнее» и «Скопировать ID»
      actions: [
        // Кнопка с текстом
        {
          id: 'retry',
          text: 'Повторить',
          onClick: (item) => setLog((prev) => [...prev, \\\`Повтор: \\\${item.id}\\\`]),
        },
        // Кнопка только с иконкой: title нужен для подсказки и доступности
        {
          id: 'download',
          title: 'Скачать лог',
          icon: <IconCloudDownloadOutline size="xs" />,
          onClick: (item) => setLog((prev) => [...prev, \\\`Скачивание лога: \\\${item.id}\\\`]),
        },
        // Неактивная кнопка
        { id: 'disabled', text: 'Недоступно', disabled: true },
      ],
    },
  ];

  return (
    <>
      <TableCanvasLogger items={items} defaultOpen />
      <BodyXS>
        Вызовы onClick:{' '}
        {log.length ? log.join(' → ') : 'пока нет, нажмите «Повторить» или иконку скачивания'}
      </BodyXS>
    </>
  );
};\`
  }),
  render: () => {
    const [log, setLog] = useState<string[]>([]);
    const items: TableCanvasLoggerItem[] = [{
      id: 'download',
      status: 'error',
      title: 'Не удалось выгрузить отчёт',
      description: 'Превышено время ожидания ответа от сервиса выгрузки',
      date: new Date(2025, 0, 1, 11, 30, 0),
      actions: [{
        id: 'retry',
        text: 'Повторить',
        onClick: item => setLog(prev => [...prev, \`Повтор: \${item.id}\`])
      }, {
        id: 'download',
        title: 'Скачать лог',
        icon: <IconCloudDownloadOutline size="xs" />,
        onClick: item => setLog(prev => [...prev, \`Скачивание лога: \${item.id}\`])
      }, {
        id: 'disabled',
        text: 'Недоступно',
        disabled: true
      }]
    }];
    return <>
        <TableCanvasLogger items={items} defaultOpen />
        <BodyXS>
          Вызовы onClick:{' '}
          {log.length ? log.join(' → ') : 'пока нет, нажмите «Повторить» или иконку скачивания'}
        </BodyXS>
      </>;
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Свои тексты и иконки',
  ...storySourceDoc({
    type: 'code',
    preCode: \`import { TableCanvasLogger } from '@daisforge/ui/components/TableCanvas';
import type { TableCanvasLoggerItem } from '@daisforge/ui/components/TableCanvas';
import { IconSyncError } from '@daisforge/ui/icons';
import { textNegative } from '@daisforge/ui/tokens';\`,
    code: \`\${PLAIN_SRC}

export const Example = () => (
  <TableCanvasLogger
    items={items}
    defaultOpen
    // Заголовок панели
    title="System messages"
    // Любые тексты компонента. Незаданные остаются по умолчанию
    labels={{
      all: 'All',
      details: 'Details',
      hide: 'Hide',
      copyTraceId: 'Copy ID',
      copied: 'Copied',
      empty: 'No messages',
    }}
    // Замена иконки отдельных статусов
    statusIcons={{ error: <IconSyncError size="xs" color={textNegative} /> }}
    // Формат даты. Вернуть null, чтобы скрыть дату
    formatDate={(date) => new Date(date).toLocaleString('en-GB')}
  />
);\`
  }),
  render: () => <TableCanvasLogger items={PLAIN_ITEMS} defaultOpen title="System messages" labels={{
    all: 'All',
    details: 'Details',
    hide: 'Hide',
    copyTraceId: 'Copy ID',
    copied: 'Copied',
    empty: 'No messages'
  }} statusIcons={{
    error: <IconSyncError size="xs" color={textNegative} />
  }} formatDate={date => new Date(date).toLocaleString('en-GB')} />
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Свой рендер сообщения',
  ...storySourceDoc({
    type: 'code',
    preCode: \`import { TableCanvasLogger } from '@daisforge/ui/components/TableCanvas';
import type { TableCanvasLoggerItem, TableCanvasLoggerStatus } from '@daisforge/ui/components/TableCanvas';
import { textNegative, textPositive, textTertiary, textWarning } from '@daisforge/ui/tokens';\`,
    code: \`\${PLAIN_SRC}

const STATUS_COLORS: Record<TableCanvasLoggerStatus, () => string> = {
  error: () => textNegative,
  warning: () => textWarning,
  success: () => textPositive,
  info: () => textTertiary,
};

export const Example = () => (
  <TableCanvasLogger
    items={items}
    defaultOpen
    // renderMessage заменяет отрисовку сообщения.
    // defaultRender() возвращает стандартный вид, его можно обернуть
    renderMessage={({ item, defaultRender }) => (
      <div
        style={{
          borderLeft: \\\`3px solid \\\${STATUS_COLORS[item.status]()}\\\`,
          paddingLeft: 12,
        }}
      >
        {defaultRender()}
      </div>
    )}
  />
);\`
  }),
  render: () => <TableCanvasLogger items={PLAIN_ITEMS} defaultOpen renderMessage={({
    item,
    defaultRender
  }) => <div style={{
    borderLeft: \`3px solid \${STATUS_COLORS[item.status]()}\`,
    paddingLeft: 12
  }}>
          {defaultRender()}
        </div>} />
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Свой рендер группы',
  ...storySourceDoc({
    type: 'code',
    preCode: \`import { Button } from '@daisforge/ui';
import { TableCanvasLogger } from '@daisforge/ui/components/TableCanvas';
import type { TableCanvasLoggerItem } from '@daisforge/ui/components/TableCanvas';\`,
    code: \`\${GROUPED_SRC}

export const Example = () => (
  <TableCanvasLogger
    items={items}
    defaultOpen
    defaultExpandedIds={['excel']}
    // renderGroup заменяет отрисовку группы.
    // open: раскрыта ли группа, toggle: переключить, children: уже отрисованные вложенные сообщения
    renderGroup={({ item, open, toggle, children }) => (
      <section
        style={{
          border: '1px dashed rgba(0,0,0,0.2)',
          borderRadius: 8,
          padding: 8,
        }}
      >
        <Button
          size="xxs"
          view="clear"
          text={\\\`\\\${open ? '▼' : '▶'} \\\${item.title} (\\\${item.items.length})\\\`}
          onClick={toggle}
        />
        {open && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              paddingTop: 8,
            }}
          >
            {children}
          </div>
        )}
      </section>
    )}
  />
);\`
  }),
  render: () => <TableCanvasLogger items={GROUPED_ITEMS} defaultOpen defaultExpandedIds={['excel']} renderGroup={({
    item,
    open,
    toggle,
    children
  }) => <section style={{
    border: '1px dashed rgba(0,0,0,0.2)',
    borderRadius: 8,
    padding: 8
  }}>
          <Button size="xxs" view="clear" text={\`\${open ? '▼' : '▶'} \${item.title} (\${item.items.length})\`} onClick={toggle} />
          {open && <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      paddingTop: 8
    }}>
              {children}
            </div>}
        </section>} />
}`,...U.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Расширение строки действий и описания',
  ...storySourceDoc({
    type: 'code',
    preCode: \`import { Button, TextXS } from '@daisforge/ui';
import { TableCanvasLogger } from '@daisforge/ui/components/TableCanvas';
import type { TableCanvasLoggerItem } from '@daisforge/ui/components/TableCanvas';\`,
    code: \`// meta: любые ваши данные, они доступны во всех render-функциях
\${declareSource('items', 'TableCanvasLoggerItem[]', ITEMS_WITH_META)}

export const Example = () => (
  <TableCanvasLogger
    items={items}
    defaultOpen
    // Добавить кнопку к стандартным: defaults это «Подробнее», «Скопировать ID», код и ваши actions
    renderActions={(_item, defaults) => (
      <>
        {defaults}
        <Button size="xxs" view="secondary" text="Создать тикет" />
      </>
    )}
    // Свой вид блока подробностей
    renderDescription={(item) => (
      <pre style={{ margin: 0, fontFamily: 'monospace', fontSize: 12 }}>
        {String(item.description)}
      </pre>
    )}
    // Дополнительная строка под заголовком сообщения
    renderMessageExtra={(item) => <TextXS>Источник: {String(item.meta?.source)}</TextXS>}
  />
);\`
  }),
  render: () => <TableCanvasLogger items={ITEMS_WITH_META} defaultOpen renderActions={(_item, defaults) => <>
          {defaults}
          <Button size="xxs" view="secondary" text="Создать тикет" />
        </>} renderDescription={item => <pre style={{
    margin: 0,
    fontFamily: 'monospace',
    fontSize: 12
  }}>
          {String(item.description)}
        </pre>} renderMessageExtra={item => <TextXS>Источник: {String(item.meta?.source)}</TextXS>} />
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Обработка копирования и кода',
  ...storySourceDoc({
    type: 'code',
    preCode: \`import { useState } from 'react';
import { BodyXS } from '@daisforge/ui';
import { TableCanvasLogger } from '@daisforge/ui/components/TableCanvas';
import type { TableCanvasLoggerItem } from '@daisforge/ui/components/TableCanvas';\`,
    code: \`\${PLAIN_SRC}

export const Example = () => {
  const [events, setEvents] = useState<string[]>([]);

  return (
    <>
      <TableCanvasLogger
        items={items}
        defaultOpen
        // Необязательно: свой способ копирования вместо navigator.clipboard
        copyToClipboard={() => undefined}
        // Вызывается после успешного копирования. kind: 'traceId' или 'description'
        onCopy={(kind, value) => setEvents((prev) => [...prev, \\\`copy:\\\${kind}:\\\${value}\\\`])}
        // Клик по кнопке с кодом, например открыть документацию по коду ошибки
        onCodeClick={(code) => setEvents((prev) => [...prev, \\\`code:\\\${code}\\\`])}
      />
      <BodyXS>
        Вызовы колбэков: {events.join(' | ') || 'пока нет, нажмите «Скопировать ID» или код'}
      </BodyXS>
    </>
  );
};\`
  }),
  render: () => {
    const [events, setEvents] = useState<string[]>([]);
    return <>
        <TableCanvasLogger items={PLAIN_ITEMS} defaultOpen copyToClipboard={() => undefined} onCopy={(kind, value) => setEvents(prev => [...prev, \`copy:\${kind}:\${value}\`])} onCodeClick={code => setEvents(prev => [...prev, \`code:\${code}\`])} />
        <BodyXS>
          Вызовы колбэков:{' '}
          {events.join(' | ') || 'пока нет, нажмите «Скопировать ID» или код'}
        </BodyXS>
      </>;
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Шапка: заголовок, иконка, доп. контент',
  ...storySourceDoc({
    type: 'code',
    preCode: \`import { Button } from '@daisforge/ui';
import { TableCanvasLogger } from '@daisforge/ui/components/TableCanvas';
import type { TableCanvasLoggerItem } from '@daisforge/ui/components/TableCanvas';
import { IconCloudDownloadOutline } from '@daisforge/ui/icons';\`,
    code: \`\${PLAIN_SRC}

export const Example = () => (
  <TableCanvasLogger
    items={items}
    defaultOpen
    title="Журнал загрузки"
    icon={<IconCloudDownloadOutline size="xs" />}
    // Контент справа в шапке. stopPropagation, чтобы клик не сворачивал панель
    headerExtra={
      <Button size="xxs" view="clear" text="Очистить" onClick={(e) => e.stopPropagation()} />
    }
    // Показывать чипсы статусов, даже если сообщений такого статуса нет
    showEmptyFilters
  />
);\`
  }),
  render: () => <TableCanvasLogger items={PLAIN_ITEMS} defaultOpen title="Журнал загрузки" icon={<IconCloudDownloadOutline size="xs" />} headerExtra={<Button size="xxs" view="clear" text="Очистить" onClick={e => e.stopPropagation()} />} showEmptyFilters />
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Стилизация: classes и $css',
  ...storySourceDoc({
    type: 'code',
    preCode: TABLE_CANVAS_LOGGER_IMPORT,
    code: \`\${PLAIN_SRC}

export const Example = () => (
  <TableCanvasLogger
    items={items}
    defaultOpen
    // Классы отдельных слотов: root, header, filters, filter, list, group, groupHeader,
    // groupBody, message, messageIcon, messageTitle, messageActions, messageDate, messageDescription
    // classes={{ message: 'my-message' }}
    // Стили корня: строка, объект или css\\\`\\\`
    $css={{ padding: 16, border: '1px solid rgba(0,0,0,0.12)', borderRadius: 12 }}
  />
);\`
  }),
  args: {
    items: PLAIN_ITEMS,
    defaultOpen: true,
    $css: {
      padding: 16,
      border: '1px solid rgba(0,0,0,0.12)',
      borderRadius: 12
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Headless: useTableCanvasLogger + собственная вёрстка',
  ...storySourceDoc({
    type: 'code',
    preCode: \`import { TableCanvasLoggerFilters, TableCanvasLoggerItems, TableCanvasLoggerProvider, useTableCanvasLogger } from '@daisforge/ui/components/TableCanvas';
import type { TableCanvasLoggerItem } from '@daisforge/ui/components/TableCanvas';\`,
    code: \`\${PLAIN_SRC}

export const Example = () => {
  // useTableCanvasLogger хранит состояние: фильтр, раскрытые элементы, счётчики, отфильтрованный список
  const logger = useTableCanvasLogger({ items, defaultFilter: 'all' });

  return (
    // TableCanvasLoggerProvider нужен вложенным частям (иконки, тексты, раскрытие)
    <TableCanvasLoggerProvider expandedIds={logger.expandedIds} toggleExpanded={logger.toggleExpanded}>
      {/* Своя вёрстка: любые обёртки, шапки и расположение */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <TableCanvasLoggerFilters counts={logger.counts} value={logger.filter} onChange={logger.setFilter} showEmpty />
        <TableCanvasLoggerItems items={logger.visibleItems} />
      </div>
    </TableCanvasLoggerProvider>
  );
};\`
  }),
  render: () => {
    const logger = useTableCanvasLogger({
      items: PLAIN_ITEMS,
      defaultFilter: 'all'
    });
    return <TableCanvasLoggerProvider expandedIds={logger.expandedIds} toggleExpanded={logger.toggleExpanded}>
        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 16
      }}>
          <TableCanvasLoggerFilters counts={logger.counts} value={logger.filter} onChange={logger.setFilter} showEmpty />
          <TableCanvasLoggerItems items={logger.visibleItems} />
        </div>
      </TableCanvasLoggerProvider>;
  }
}`,...Y.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Отдельные части: TableCanvasLoggerMessage и TableCanvasLoggerGroup',
  ...storySourceDoc({
    type: 'code',
    preCode: \`import { TableCanvasLoggerGroup, TableCanvasLoggerMessage } from '@daisforge/ui/components/TableCanvas';
import type { TableCanvasLoggerGroupItem, TableCanvasLoggerMessageItem } from '@daisforge/ui/components/TableCanvas';\`,
    code: \`\${declareSource('message', 'TableCanvasLoggerMessageItem', singleMessage)}

\${declareSource('group', 'TableCanvasLoggerGroupItem', singleGroup)}

// Части можно использовать отдельно, без панели
export const Example = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
    <TableCanvasLoggerMessage item={message} />

    {/* open управляет раскрытием, вложенные сообщения передаются как children */}
    <TableCanvasLoggerGroup item={group} open>
      <TableCanvasLoggerMessage item={{ id: 'standalone-2', status: 'warning', title: 'Вложенное сообщение' }} />
    </TableCanvasLoggerGroup>
  </div>
);\`
  }),
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 16
  }}>
      {singleMessage && <TableCanvasLoggerMessage item={singleMessage} />}
      {singleGroup && <TableCanvasLoggerGroup item={singleGroup} open>
          <TableCanvasLoggerMessage item={{
        id: 'standalone-2',
        status: 'warning',
        title: 'Вложенное сообщение'
      }} />
        </TableCanvasLoggerGroup>}
    </div>
}`,...Q.parameters?.docs?.source}}}})))()}export{U as a,J as c,Y as d,I as f,$ as g,Ee as h,G as i,L as l,Q as m,K as n,V as o,z as p,B as r,H as s,R as t,q as u};