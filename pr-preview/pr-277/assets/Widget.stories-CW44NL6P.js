import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{t as n}from"./react-Gwvb4P4p.js";import{Ia as r,Ii as i,Ji as a,La as o,Li as s,Ma as c,Na as l,Yi as u,_i as d,da as f,fi as p,gi as m,pi as h,ua as g}from"./@salutejs/sdds-finai-bNyL-VdZ.js";import{_V as _,hV as v}from"./@salutejs/plasma-icons-DoO0V_wL.js";import{n as y}from"./icons-CTBMd2U2.js";import{c as b,m as x}from"./constants-k-vhEGuj.js";import{di as S,ui as C}from"./@sddsjs/sdds_finai-udfAlXuc.js";import"./color-C4YDvKZV.js";import{n as w,t as T}from"./storySourceDoc-CZAtbknf.js";import{c as E,s as D}from"./utils-CxMJRDHR.js";import{n as O,t as k}from"./Widget-CO9_FCVh.js";var A=t({WidgetFooterAlignBug:()=>F,WidgetStory:()=>N,WidgetStoryText:()=>P,__namedExportsOrder:()=>I,default:()=>M}),j,M,N,P,F,I;function L(){return(L=e((()=>{T(),o(),l(),f(),u(),s(),d(),h(),O(),b(),y(),S(),D(),j=n(),M={title:`Layout Organisms/Widget`,parameters:{docs:{toc:!0}},tags:[`!autodocs`],component:k},N={name:`Widget`,...w({previewSource:`shown`,preCode:`
import {
  Avatar,
  backgroundPrimary,
  Badge,
  Button,
  Flow,
  IconButton,
  s,
  Widget,
} from '@daisforge/ui';
import { IconChevronLeft, IconChevronRight } from '@daisforge/ui/icons';

    `}),render:()=>(0,j.jsx)(`div`,{style:{backgroundColor:C.backgroundPrimary},children:(0,j.jsxs)(k,{$css:{marginInline:`auto`,height:600},children:[(0,j.jsx)(k.Header,{onClose:()=>{},fullScreened:!1,toggleFullScreened:()=>{},title:`Обработка документов по задаче №2`,titleLeftSlot:(0,j.jsx)(r,{size:`l`,name:`Задача №2`}),rightBlock:(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(k.IconButtonDots,{size:`xs`,dropdownProps:{items:[{label:`label 1`,value:`1`},{label:`label 2`,value:`2`}]}}),(0,j.jsx)(k.Divider,{}),(0,j.jsxs)(m,{mainAxisGap:x.x2,children:[(0,j.jsx)(p,{view:`secondary`,size:`xs`,children:(0,j.jsx)(_,{size:`xs`})}),(0,j.jsx)(p,{view:`secondary`,size:`xs`,children:(0,j.jsx)(v,{size:`xs`})})]})]}),badge:{text:`Бейдж`},bottomBlock:(0,j.jsxs)(`div`,{style:{display:`flex`,gap:x.x2},children:[(0,j.jsx)(c,{size:`s`,transparent:!0,view:`accent`,text:`В работе`}),(0,j.jsx)(c,{size:`s`,transparent:!0,view:`negative`,text:`2-й раз`})]})}),(0,j.jsx)(k.Content,{children:(0,j.jsx)(`div`,{style:{height:`2000px`,backgroundColor:`goldenrod`},children:(0,j.jsx)(`span`,{style:{position:`absolute`,right:0,width:`4px`,backgroundColor:`teal`}})})}),(0,j.jsx)(k.Footer,{leftBlock:(0,j.jsxs)(m,{mainAxisGap:x.x4,children:[(0,j.jsx)(g,{text:`Кнопка 1`,size:`s`,view:`secondary`}),(0,j.jsx)(k.IconButtonDots,{size:`s`})]}),rightBlock:(0,j.jsxs)(m,{mainAxisGap:x.x4,children:[(0,j.jsx)(g,{text:`Кнопка`,size:`s`,view:`secondary`}),(0,j.jsx)(g,{text:`Главная кнопка`,size:`s`,view:`accent`})]})})]})})},P={name:`WidgetTextContent`,...w({previewSource:`shown`,preCode:`
import {
  Avatar,
  backgroundPrimary,
  Badge,
  Button,
  Flow,
  IconButton,
  s,
  Widget,
} from '@daisforge/ui';
import { IconChevronLeft, IconChevronRight } from '@daisforge/ui/icons';

    `}),render:()=>(0,j.jsx)(`div`,{style:{backgroundColor:C.backgroundPrimary},children:(0,j.jsxs)(k,{$css:{marginInline:`auto`,height:600},children:[(0,j.jsx)(k.Header,{onClose:()=>{},fullScreened:!1,toggleFullScreened:()=>{},title:`Обработка документов по задаче №2`,titleLeftSlot:(0,j.jsx)(r,{size:`l`,name:`Задача №2`}),rightBlock:(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(k.IconButtonDots,{size:`xs`,dropdownProps:{items:[{label:`label 1`,value:`1`},{label:`label 2`,value:`2`}]}}),(0,j.jsx)(k.Divider,{}),(0,j.jsxs)(m,{mainAxisGap:x.x2,children:[(0,j.jsx)(p,{view:`secondary`,size:`xs`,children:(0,j.jsx)(_,{size:`xs`})}),(0,j.jsx)(p,{view:`secondary`,size:`xs`,children:(0,j.jsx)(v,{size:`xs`})})]})]}),badge:{text:`Бейдж`},bottomBlock:(0,j.jsxs)(`div`,{style:{display:`flex`,gap:x.x2},children:[(0,j.jsx)(c,{size:`s`,transparent:!0,view:`accent`,text:`В работе`}),(0,j.jsx)(c,{size:`s`,transparent:!0,view:`negative`,text:`2-й раз`})]})}),(0,j.jsx)(k.Content,{children:(0,j.jsxs)(`div`,{style:{height:`2000px`},children:[(0,j.jsx)(`span`,{children:E()}),(0,j.jsx)(`span`,{style:{position:`absolute`,right:0,width:`4px`,backgroundColor:`teal`}})]})}),(0,j.jsx)(k.Footer,{leftBlock:(0,j.jsxs)(m,{mainAxisGap:x.x4,children:[(0,j.jsx)(g,{text:`Кнопка 1`,size:`s`,view:`secondary`}),(0,j.jsx)(k.IconButtonDots,{size:`s`})]}),rightBlock:(0,j.jsxs)(m,{mainAxisGap:x.x4,children:[(0,j.jsx)(g,{text:`Кнопка`,size:`s`,view:`secondary`}),(0,j.jsx)(g,{text:`Главная кнопка`,size:`s`,view:`accent`})]})})]})})},F={name:`Footer leftBlock — проблема вертикального центрирования`,...w({previewSource:`shown`,preCode:`
import {
  backgroundPrimary,
  Button,
  Checkbox,
  Counter,
  Flow,
  s,
  Widget,
} from '@daisforge/ui';

    `}),render:()=>(0,j.jsx)(`div`,{style:{backgroundColor:C.backgroundPrimary},children:(0,j.jsxs)(k,{$css:{marginInline:`auto`,height:400},children:[(0,j.jsx)(k.Header,{onClose:()=>{},fullScreened:!1,toggleFullScreened:()=>{},title:`Footer leftBlock — баг вертикального центрирования`}),(0,j.jsx)(k.Content,{children:(0,j.jsx)(`div`,{style:{padding:x.x8},children:(0,j.jsx)(`p`,{children:`Посмотри на футер: в leftBlock — Checkbox и Counter, в rightBlock — кнопки. Контент leftBlock прижат к верху ячейки, а не центрирован по вертикали относительно rightBlock.`})})}),(0,j.jsx)(k.Footer,{leftBlock:(0,j.jsxs)(`div`,{style:{display:`flex`,gap:x.x4,alignItems:`center`},children:[(0,j.jsx)(a,{size:`s`,label:`Выбрать всё`}),(0,j.jsx)(i,{count:5,view:`accent`,size:`xs`})]}),rightBlock:(0,j.jsxs)(m,{mainAxisGap:x.x4,children:[(0,j.jsx)(g,{text:`Отмена`,size:`s`,view:`secondary`}),(0,j.jsx)(g,{text:`Применить`,size:`s`,view:`accent`})]})})]})})},I=[`WidgetStory`,`WidgetStoryText`,`WidgetFooterAlignBug`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Widget',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode: \`
import {
  Avatar,
  backgroundPrimary,
  Badge,
  Button,
  Flow,
  IconButton,
  s,
  Widget,
} from '@daisforge/ui';
import { IconChevronLeft, IconChevronRight } from '@daisforge/ui/icons';

    \`
  }),
  render: () => <div style={{
    backgroundColor: backgroundPrimary
  }}>
      <Widget $css={{
      marginInline: 'auto',
      height: 600
    }}>
        <Widget.Header onClose={() => {}} fullScreened={false} toggleFullScreened={() => {}} title="Обработка документов по задаче №2" titleLeftSlot={<Avatar size="l" name="Задача №2" />} rightBlock={<>
              <Widget.IconButtonDots size="xs" dropdownProps={{
          items: [{
            label: 'label 1',
            value: '1'
          }, {
            label: 'label 2',
            value: '2'
          }]
        }} />
              <Widget.Divider />
              <Flow mainAxisGap={s.x2}>
                <IconButton view="secondary" size="xs">
                  <IconChevronLeft size="xs" />
                </IconButton>
                <IconButton view="secondary" size="xs">
                  <IconChevronRight size="xs" />
                </IconButton>
              </Flow>
            </>} badge={{
        text: 'Бейдж'
      }} bottomBlock={<div style={{
        display: 'flex',
        gap: s.x2
      }}>
              <Badge size="s" transparent view="accent" text="В работе" />
              <Badge size="s" transparent view="negative" text="2-й раз" />
            </div>} />

        <Widget.Content>
          <div style={{
          height: '2000px',
          backgroundColor: 'goldenrod'
        }}>
            <span style={{
            position: 'absolute',
            right: 0,
            width: '4px',
            backgroundColor: 'teal'
          }} />
          </div>
        </Widget.Content>

        <Widget.Footer leftBlock={<Flow mainAxisGap={s.x4}>
              <Button text="Кнопка 1" size="s" view="secondary" />
              <Widget.IconButtonDots size="s" />
            </Flow>} rightBlock={<Flow mainAxisGap={s.x4}>
              <Button text="Кнопка" size="s" view="secondary" />
              <Button text="Главная кнопка" size="s" view="accent" />
            </Flow>} />
      </Widget>
    </div>
}`,...N.parameters?.docs?.source},description:{story:"#####ℹ️ Для просмотра примера нажми `Show code`.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'WidgetTextContent',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode: \`
import {
  Avatar,
  backgroundPrimary,
  Badge,
  Button,
  Flow,
  IconButton,
  s,
  Widget,
} from '@daisforge/ui';
import { IconChevronLeft, IconChevronRight } from '@daisforge/ui/icons';

    \`
  }),
  render: () => <div style={{
    backgroundColor: backgroundPrimary
  }}>
      <Widget $css={{
      marginInline: 'auto',
      height: 600
    }}>
        <Widget.Header onClose={() => {}} fullScreened={false} toggleFullScreened={() => {}} title="Обработка документов по задаче №2" titleLeftSlot={<Avatar size="l" name="Задача №2" />} rightBlock={<>
              <Widget.IconButtonDots size="xs" dropdownProps={{
          items: [{
            label: 'label 1',
            value: '1'
          }, {
            label: 'label 2',
            value: '2'
          }]
        }} />
              <Widget.Divider />
              <Flow mainAxisGap={s.x2}>
                <IconButton view="secondary" size="xs">
                  <IconChevronLeft size="xs" />
                </IconButton>
                <IconButton view="secondary" size="xs">
                  <IconChevronRight size="xs" />
                </IconButton>
              </Flow>
            </>} badge={{
        text: 'Бейдж'
      }} bottomBlock={<div style={{
        display: 'flex',
        gap: s.x2
      }}>
              <Badge size="s" transparent view="accent" text="В работе" />
              <Badge size="s" transparent view="negative" text="2-й раз" />
            </div>} />

        <Widget.Content>
          <div style={{
          height: '2000px'
        }}>
            <span>{longText()}</span>
            <span style={{
            position: 'absolute',
            right: 0,
            width: '4px',
            backgroundColor: 'teal'
          }} />
          </div>
        </Widget.Content>

        <Widget.Footer leftBlock={<Flow mainAxisGap={s.x4}>
              <Button text="Кнопка 1" size="s" view="secondary" />
              <Widget.IconButtonDots size="s" />
            </Flow>} rightBlock={<Flow mainAxisGap={s.x4}>
              <Button text="Кнопка" size="s" view="secondary" />
              <Button text="Главная кнопка" size="s" view="accent" />
            </Flow>} />
      </Widget>
    </div>
}`,...P.parameters?.docs?.source},description:{story:"#####ℹ️ Для просмотра примера нажми `Show code`.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Footer leftBlock — проблема вертикального центрирования',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode: \`
import {
  backgroundPrimary,
  Button,
  Checkbox,
  Counter,
  Flow,
  s,
  Widget,
} from '@daisforge/ui';

    \`
  }),
  render: () => <div style={{
    backgroundColor: backgroundPrimary
  }}>
      <Widget $css={{
      marginInline: 'auto',
      height: 400
    }}>
        <Widget.Header onClose={() => {}} fullScreened={false} toggleFullScreened={() => {}} title="Footer leftBlock — баг вертикального центрирования" />

        <Widget.Content>
          <div style={{
          padding: s.x8
        }}>
            <p>
              Посмотри на футер: в leftBlock — Checkbox и Counter, в rightBlock
              — кнопки. Контент leftBlock прижат к верху ячейки, а не
              центрирован по вертикали относительно rightBlock.
            </p>
          </div>
        </Widget.Content>

        <Widget.Footer leftBlock={<div style={{
        display: 'flex',
        gap: s.x4,
        alignItems: 'center'
      }}>
              <Checkbox size="s" label="Выбрать всё" />
              <Counter count={5} view="accent" size="xs" />
            </div>} rightBlock={<Flow mainAxisGap={s.x4}>
              <Button text="Отмена" size="s" view="secondary" />
              <Button text="Применить" size="s" view="accent" />
            </Flow>} />
      </Widget>
    </div>
}`,...F.parameters?.docs?.source},description:{story:`#####ℹ️ Bug MYBRUN: leftBlock контент не центрируется по вертикали.

Checkbox + Counter в leftBlock прижаты к верху,
а кнопки в rightBlock выше — видно смещение.`,...F.parameters?.docs?.description}}}})))()}export{L as n,A as t};