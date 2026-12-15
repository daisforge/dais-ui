import DocArgsTemplate from '@df-storybook/templates/DocArgsTemplate.mdx';
import { StoryTableCanvasComp } from '@df-storybook/utils/StoriesUtils/storiesUtils.TableCanvas';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentType } from 'react';
import React from 'react';

/**
 * ### API таблицы:
 */
const meta: Meta = {
  title: 'Локальные компоненты/TableCanvas/API/Table',
  parameters: {
    docs: {
      page: DocArgsTemplate,
    },
  },
  component: StoryTableCanvasComp as ComponentType<unknown>,
};

export default meta;

export const Docs: StoryObj = {
  name: 'API',
  // eslint-disable-next-line @eslint-react/jsx-no-useless-fragment
  render: () => <></>,
};
