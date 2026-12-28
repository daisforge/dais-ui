import {
  Component,
  type ComponentType,
  type ReactNode,
  Suspense,
  useEffect,
  useState,
} from 'react';
import styled from 'styled-components';

import { type Api, countSheets, PROBE_CLASS } from './api';

// Вес правила — один класс, как у .df-overrides-order-probe в probe.css
const OrderProbe = styled.span`
  --df-overrides-order: sc;
`;

class ErrorBoundary extends Component<
  { onError: (error: unknown) => void; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    this.props.onError(error);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const Ready = ({ onReady }: { onReady: () => void }) => {
  useEffect(onReady, [onReady]);
  return null;
};

/**
 * Оболочка приложения потребителя, общая для обеих страниц. Сначала рендерит
 * свой styled-компонент, и только вторым проходом — случай: как страницу, на
 * которую перешли из уже работающего приложения. К этому моменту тег
 * styled-components в документе есть.
 */
export const Shell = ({
  api,
  CaseView,
}: {
  api: Api;
  CaseView: ComponentType;
}) => {
  const [shellCommitted, setShellCommitted] = useState(false);

  useEffect(() => {
    api.facts.beforeCase = countSheets();
    setShellCommitted(true);
  }, [api]);

  return (
    <>
      <OrderProbe className={PROBE_CLASS} />
      {shellCommitted && (
        <ErrorBoundary
          onError={(error) => {
            api.status = 'error';
            api.error = String(error);
          }}
        >
          <Suspense fallback={null}>
            <CaseView />
            <Ready
              onReady={() => {
                api.status = 'ready';
              }}
            />
          </Suspense>
        </ErrorBoundary>
      )}
    </>
  );
};
