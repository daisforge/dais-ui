import React from 'react';
import { createRoot } from 'react-dom/client';
import styled from 'styled-components';
import { ModalDF } from '/path/to/repo/dist/packages/ui-kit/components/ModalDF/index.mjs';
import { Widget, WidgetContent } from '/path/to/repo/dist/packages/ui-kit/components/Widget/index.mjs';
import { PopupProvider } from '/path/to/repo/dist/packages/ui-kit/components/Popup/index.mjs';

const MyContent = styled(WidgetContent)`
  padding-left: 0px;
  margin-right: 0px;
`;
const Wrap = styled.div`
  .Widget__content { flex-grow: 0; }
`;
const Probe = styled.div`color: red;`;

function App() {
  return (
    <PopupProvider>
      <Wrap>
        <Widget>
          <MyContent data-testid="wc">content</MyContent>
        </Widget>
      </Wrap>
      <ModalDF opened onClose={() => {}} contentContainerProps={{ css: { maxWidth: '500px', minWidth: '300px' } }}>
        <ModalDF.Main>
          <ModalDF.Header title="t" />
          <ModalDF.Content>body</ModalDF.Content>
        </ModalDF.Main>
      </ModalDF>
    </PopupProvider>
  );
}

(window as any).mountProbe = () => {
  const el = document.createElement('div');
  document.body.appendChild(el);
  createRoot(el).render(<Probe>probe</Probe>);
};
(window as any).mountApp = () => {
  const el = document.createElement('div');
  document.body.appendChild(el);
  createRoot(el).render(<App />);
};
