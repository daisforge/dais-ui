const path = process.argv[2];
const req = (m) => require(require.resolve(m, { paths: [path] }));
const React = req('react');
const { renderToString } = req('react-dom/server');
const sc = req('styled-components');
const styled = sc.default;
const { ServerStyleSheet, css } = sc;

const Box = styled.div.attrs(({ className, ...rest }) => ({ className: 'Box-root', ...rest }))`
  box-sizing: border-box;
  ${({ $css }) => $css}
`;
const Derived = styled(Box)`
  background-color: white;
  border-radius: 8px;
`;
// atom-like plain component
const Atom = React.forwardRef((p, ref) => React.createElement(AtomRoot, { ...p, ref }));
const AtomRoot = styled.button`
  color: black;
  :hover { color: blue; }
  &[disabled] { opacity: 0.4; }
`;
const Old = styled(Atom)`
  ${({ $buttonStyles }) => $buttonStyles && css`${$buttonStyles};`}
`;
const New = styled(Atom)`
  ${({ $buttonStyles }) => $buttonStyles && css`&& { ${$buttonStyles} }`}
`;
const sheet = new ServerStyleSheet();
const html = renderToString(sheet.collectStyles(React.createElement('div', null,
  React.createElement(Derived, { $css: { backgroundColor: 'red', borderRadius: 0 }, className: 'user' }),
  React.createElement(Old, { $buttonStyles: { color: 'red' } }),
  React.createElement(New, { $buttonStyles: 'color: red;' }),
)));
console.log(html);
console.log(sheet.getStyleTags().replace(/}/g, '}\n'));
