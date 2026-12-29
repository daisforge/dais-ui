import { Modal } from '@ui-kit/components/Modal';
import { PopupProvider } from '@ui-kit/components/Popup';
import { Container } from '@ui-kit/layouts/Container';
import { mCls } from '@ui-kit/utils';
import type {
  ForwardRefExoticComponent,
  PropsWithoutRef,
  RefAttributes,
} from 'react';
import { forwardRef } from 'react';

import { cls } from './classNames';
import { BackIconButton } from './components/BackIconButton';
import { Divider } from './components/Divider';
import { DotsIconButton } from './components/DotsIconButton';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ServiceButtons } from './components/ServiceButtons';
import { defProps } from './constants';
import { CtxsProviders } from './ctxs';
import { hasLeftAndMainHandler } from './handlers/hasLeftAndMainHandler';
import { useFullScreened } from './hooks/useFullScreened';
import {
  containerClassName,
  StyledContent,
  StyledLeft,
  StyledMain,
} from './styled';
import type { ModalDFProps } from './types';

const ModalDFWithRef: ForwardRefExoticComponent<
  PropsWithoutRef<ModalDFProps> & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, ModalDFProps>((props, ref) => {
  const { fullScreen, contentContainerProps, children, ...rest } = props;

  const { fullScreened, toggleFullScreen } = useFullScreened(
    fullScreen,
    rest.opened,
  );

  const hasLeftAndMain = hasLeftAndMainHandler(children);

  const contProps = hasLeftAndMain
    ? ({ split: true, view: '30/70' } as const)
    : { stretch: true };

  // доп обертка <div> - нужна для появления скролла у нужного элемента (Main)
  const content = hasLeftAndMain ? children : <div>{children}</div>;

  return (
    <PopupProvider>
      <CtxsProviders
        {...{
          onClose: rest.onClose,
          fullScreened,
          toggleFullScreen,
        }}
      >
        <Modal ref={ref} {...{ ...defProps(props), ...rest }}>
          <Container
            roundedInner={false}
            {...contProps}
            {...contentContainerProps}
            className={mCls(
              cls.root,
              containerClassName,
              fullScreened && cls.fullScreened,
              // как раньше: className из contentContainerProps заменяет cls.container
              contentContainerProps?.className ?? cls.container,
            )}
          >
            {/* as never - из-за строгой типизации Container */}
            {content as never}
          </Container>
        </Modal>
      </CtxsProviders>
    </PopupProvider>
  );
});

// Явный тип с `typeof` частей: без него TypeScript разворачивает тип каждой
// части прямо в .d.ts компонента.
type ModalDFComponent = typeof ModalDFWithRef & {
  Left: typeof StyledLeft;
  Main: typeof StyledMain;
  Header: typeof Header;
  Footer: typeof Footer;
  Content: typeof StyledContent;
  Divider: typeof Divider;
  ServiceButtons: typeof ServiceButtons;
  DotsIconButton: typeof DotsIconButton;
  BackIconButton: typeof BackIconButton;
};

export const ModalDF: ModalDFComponent = Object.assign(ModalDFWithRef, {
  Left: StyledLeft,
  Main: StyledMain,
  Header,
  Footer,
  Content: StyledContent,
  Divider,
  ServiceButtons,
  DotsIconButton,
  BackIconButton,
});

ModalDF.displayName = 'ModalDF';
