import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';

export function loadStatesSourceDoc(code: string) {
  return storySourceDoc({
    code: code.replace(
      /from '@ui-kit\/(?:components\/Charts\/ChartCards\/\w+|components\/Charts\/model\/cardLoadState)';/g,
      "from '@daisforge/ui';",
    ),
    type: 'code',
  });
}
