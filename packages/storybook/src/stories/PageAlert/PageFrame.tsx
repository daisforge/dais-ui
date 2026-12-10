import { PageLayout } from '@ui-kit/layouts/PageLayout';
import { backgroundPrimary, surfaceSolidCard } from '@ui-kit/tokens';
import type { ReactNode } from 'react';
import styled from 'styled-components';

/** Имитация страницы: хедер, алерт на всю ширину и контент в PageLayout. */
const Page = styled.div`
  min-height: 20rem;
  background: ${backgroundPrimary};
`;

const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 3.5rem;
`;

const Placeholder = styled.div<{ $width: string }>`
  width: ${({ $width }) => $width};
  height: 2rem;
  border-radius: 0.75rem;
  background: ${surfaceSolidCard};
`;

const Group = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const Content = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  width: 100%;

  & > div {
    height: 10rem;
    border-radius: 1rem;
    background: ${surfaceSolidCard};
  }
`;

export function PageFrame({ alert }: { alert: ReactNode }) {
  return (
    <Page>
      <PageLayout paddingTop={0} paddingBottom={0} minHeight="auto">
        <Header>
          <Placeholder $width="7.5rem" />
          <Group>
            <Placeholder $width="2rem" />
            <Placeholder $width="6rem" />
            <Placeholder $width="6rem" />
          </Group>
          <Group>
            <Placeholder $width="2rem" />
            <Placeholder $width="2rem" />
            <Placeholder $width="2rem" />
          </Group>
        </Header>
      </PageLayout>
      {alert}
      <PageLayout paddingTop={16} minHeight="auto">
        <Content>
          <div />
          <div />
          <div />
        </Content>
      </PageLayout>
    </Page>
  );
}
