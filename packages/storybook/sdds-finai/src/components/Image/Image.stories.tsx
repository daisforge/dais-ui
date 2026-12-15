// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import React from 'react';
import type { StoryObj, Meta } from '@storybook/react-vite';
import { InSpacingDecorator, disableProps } from '@salutejs/plasma-sb-utils';

import { Image, Ratio } from '@ui-kit/components/Image';
import type { ImageProps } from '@ui-kit/components/Image';

const meta: Meta<ImageProps> = {
    title: 'Data Display/Image',
    component: Image,
    decorators: sddsDecorators([InSpacingDecorator]),
    argTypes: {
        base: {
            options: ['div', 'img'],
            control: {
                type: 'inline-radio',
            },
        },
        ratio: {
            options: ['1/1', '3/4', '4/3', '9/16', '16/9', '1/2', '2/1'],
            control: {
                type: 'select',
            },
        },
        ...disableProps(['src', 'alt', 'customRatio']),
    },
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters(),
};

export default meta;

export const Default: StoryObj<ImageProps & { ratio: Ratio }> = {
    args: {
        base: 'div',
        src: './images/320_320_9.jpg',
        alt: 'картинка для примера фоном',
        width: '200px',
        height: '200px',
    },
    render: (args) => (
        <div style={{ maxWidth: '10rem' }}>
            <Image {...args} />
        </div>
    ),
};
