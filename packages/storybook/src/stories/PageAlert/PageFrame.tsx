import { br, s } from '@ui-kit/constants';
import { PageLayout } from '@ui-kit/layouts/PageLayout';
import { backgroundPrimary, surfaceSolidCard } from '@ui-kit/tokens';
import type { ReactNode } from 'react';
import styled from 'styled-components';

/** Имитация страницы: хедер, алерт на всю ширину и контент в PageLayout. */
const Page = styled.div`
  /* Во Flow ширина иначе по содержимому: с алертом шире, без него — уже. */
  width: 100%;
  background: ${backgroundPrimary};
`;

const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding-block: ${s.x6};
`;

const Placeholder = styled.div<{ $width: string }>`
  width: ${({ $width }) => $width};
  height: ${s.x16};
  border-radius: ${br.s};
  background: ${surfaceSolidCard};
`;

const Group = styled.div`
  display: flex;
  gap: ${s.x4};
`;

const Content = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${s.x8};
  width: 100%;

  & > div {
    height: ${s.x60};
    border-radius: ${br.m};
    background: ${surfaceSolidCard};
  }
`;

export function PageFrame({ alert }: { alert: ReactNode }) {
  return (
    <Page>
      <PageLayout paddingTop={0} paddingBottom={0} minHeight="auto">
        <Header>
          <Placeholder $width={s.x60} />
          <Group>
            <Placeholder $width={s.x16} />
            <Placeholder $width={s.x40} />
            <Placeholder $width={s.x40} />
          </Group>
          <Group>
            <Placeholder $width={s.x16} />
            <Placeholder $width={s.x16} />
            <Placeholder $width={s.x16} />
          </Group>
        </Header>
      </PageLayout>
      {alert}
      <PageLayout paddingTop={s.x8} minHeight="auto">
        <Content>
          <div />
          <div />
          <div />
        </Content>
      </PageLayout>
    </Page>
  );
}
