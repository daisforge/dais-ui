import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{_ as s,v as c}from"./@salutejs/sdds-finai-B3psDhW-.js";import{A4 as l,I4 as u,J4 as d,M3 as f,O3 as p,P4 as m,Q4 as h,Yg as g,c3 as _,e3 as v,f6 as y,n3 as b,o3 as x,u6 as S}from"./@salutejs/plasma-icons-Cfd541fI.js";import{n as C}from"./icons-DWX4duZ3.js";import{n as w,t as T}from"./Table-BTuU68GY.js";import{n as E,t as D}from"./storySourceDoc-CZAtbknf.js";import{n as O,t as k}from"./DocStoryTemplate-ChMYwOjz.js";var A=n({ControlBlockWithCustomFeatures:()=>F,__namedExportsOrder:()=>I,default:()=>N}),j,M,N,P,F,I;function L(){return(L=e((()=>{a(),O(),D(),c(),w(),C(),j=t(r(),1),M=i(),N={title:`Локальные компоненты/Table/ControlBlock`,tags:[`!autodocs`],parameters:{docs:{page:k}}},P=`
  import { ColumnConfig, Table } from '@daisforge/ui';
  import {
  IconBell,
  IconBellActive,
  IconCalendar,
  IconClock,
  IconEye,
  IconHeart,
  IconHeartStroke,
  IconInfo,
  IconLock,
  IconPersone,
  IconRefresh,
  IconReset,
  IconSettings,
  IconStar,
  } from '@daisforge/ui/icons';
 import { IconButton } from '@daisforge/ui';
 import React, { useMemo, useState } from 'react';

type AnalyticsMode = 'basic' | 'advanced';
type TimeRange = 'day' | 'week' | 'month';
type UserFilter = 'all' | 'my' | 'team';

`,F={...E({preCode:P,previewSource:`shown`}),render:()=>{let e=(0,j.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`}],[]),[t]=(0,j.useState)(o),[n,r]=(0,j.useState)(!1),[i,a]=(0,j.useState)(!0),[c,C]=(0,j.useState)(!1),[w,E]=(0,j.useState)(`basic`),[D,O]=(0,j.useState)(`week`),[k,A]=(0,j.useState)(`all`),[N,P]=(0,j.useState)(!1),[F,I]=(0,j.useState)(!1),[L,R]=(0,j.useState)(!1);return(0,M.jsx)(T,{tableConfig:{containerStyle:{height:700},fullScreenEnabled:!0,controlBlock:{customFeatures:[{value:`favorite`,label:n?`Удалить из избранного`:`В избранное`,Icon:h,onClick:()=>r(!n),mandatory:!0,details:{type:`switch`,label:`В избранном`,checked:n,onChange:()=>r(!n)}},{value:`refresh-feature`,CustomIconRender:()=>(0,M.jsx)(s,{size:`m`,onClick:()=>{alert(`Click on refresh-feature in ControlBlock`)},style:{width:`40px`,height:`40px`,display:`flex`,alignItems:`center`,justifyContent:`center`},children:(0,M.jsx)(g,{size:`s`})}),details:{type:`button`,label:`Обновить`,onClick:()=>alert(`Click for customFeatureRefresh2 in Sidebar`),icon:(0,M.jsx)(g,{size:`s`})}},{value:`notifications`,label:i?`Отключить уведомления`:`Включить уведомления`,Icon:i?m:u,onClick:()=>a(!i),details:{type:`switch`,label:`Уведомления`,checked:i,onChange:()=>a(!i)}},{value:`analytics-mode`,label:`Аналитика (${w===`basic`?`базовая`:`расширенная`})`,Icon:l,onClick:()=>{},details:{type:`select`,label:`Режим аналитики`,icon:(0,M.jsx)(l,{}),value:w,options:[{value:`basic`,label:`Базовая`},{value:`advanced`,label:`Расширенная`}],onChange:e=>E(e)}},{value:`lock-table`,label:c?`Разблокировать`:`Заблокировать`,Icon:b,onClick:()=>C(!c),details:{type:`button`,label:c?`Разблокировать`:`Заблокировать`,onClick:()=>C(!c),icon:(0,M.jsx)(b,{})}},{value:`time-range`,label:`Период: ${D}`,Icon:y,onClick:()=>{},details:{type:`select`,label:`Временной период`,icon:(0,M.jsx)(y,{}),value:D,options:[{value:`day`,label:`День`},{value:`week`,label:`Неделя`},{value:`month`,label:`Месяц`}],onChange:e=>O(e)}},{value:`user-filter`,label:`Пользователи: ${{all:`Все`,my:`Мои`,team:`Команда`}[k]}`,Icon:f,onClick:()=>{},details:{type:`select`,label:`Фильтр пользователей`,icon:(0,M.jsx)(f,{}),value:k,options:[{value:`all`,label:`Все`},{value:`my`,label:`Мои`},{value:`team`,label:`Команда`}],onChange:e=>A(e)}},{value:`favorites-only`,label:N?`Все записи`:`Только избранные`,Icon:N?_:x,onClick:()=>P(!N),details:{type:`switch`,label:`Только избранные`,checked:N,onChange:()=>P(!N)}},{value:`auto-refresh`,label:F?`Отключить автообновление`:`Включить автообновление`,Icon:v,onClick:()=>I(!F),details:{type:`switch`,label:`Автообновление`,checked:F,onChange:()=>I(!F)}},{value:`dark-mode`,label:L?`Светлая тема`:`Темная тема`,Icon:L?d:p,onClick:()=>R(!L),details:{type:`switch`,label:`Темная тема`,checked:L,onChange:()=>R(!L)}},{value:`time-tracker`,label:`Таймер`,Icon:S,onClick:()=>{},details:{type:`custom`,render:()=>(0,M.jsx)(`div`,{children:`Кастомный компонент таймера`})}}]}},columnConfig:e,rows:t})}},I=[`ControlBlockWithCustomFeatures`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const columns: readonly ColumnConfig<Row>[] = useMemo(() => [{
      key: 'id',
      name: 'ID'
    }, {
      key: 'task',
      name: 'Title'
    }, {
      key: 'priority',
      name: 'Priority'
    }, {
      key: 'issueType',
      name: 'Issue Type'
    }, {
      key: 'developer',
      name: 'Developer'
    }], []);
    const [rows] = useState(createRows);

    // Состояния для кастомных фич
    const [isFavorite, setIsFavorite] = useState(false);
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const [isLocked, setIsLocked] = useState(false);
    const [analyticsMode, setAnalyticsMode] = useState<AnalyticsMode>('basic');
    const [timeRange, setTimeRange] = useState<TimeRange>('week');
    const [userFilter, setUserFilter] = useState<UserFilter>('all');
    const [favoritesOnly, setFavoritesOnly] = useState(false);
    const [autoRefresh, setAutoRefresh] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const filterLabels = {
      all: 'Все',
      my: 'Мои',
      team: 'Команда'
    };
    return <Table tableConfig={{
      containerStyle: {
        height: 700
      },
      fullScreenEnabled: true,
      controlBlock: {
        customFeatures: [
        // Обязательная кастомная фича
        {
          value: 'favorite',
          label: isFavorite ? 'Удалить из избранного' : 'В избранное',
          Icon: IconStar,
          onClick: () => setIsFavorite(!isFavorite),
          mandatory: true,
          details: {
            type: 'switch',
            label: 'В избранном',
            checked: isFavorite,
            onChange: () => setIsFavorite(!isFavorite)
          }
        }, {
          value: 'refresh-feature',
          CustomIconRender: () => <EmbedIconButton size="m" onClick={() => {
            alert('Click on refresh-feature in ControlBlock');
          }} style={{
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
                    <IconRefresh size="s" />
                  </EmbedIconButton>,
          details: {
            type: 'button',
            label: 'Обновить',
            onClick: () => alert('Click for customFeatureRefresh2 in Sidebar'),
            icon: <IconRefresh size="s" />
          }
        },
        // Кастомные фичи
        {
          value: 'notifications',
          label: notificationsEnabled ? 'Отключить уведомления' : 'Включить уведомления',
          Icon: notificationsEnabled ? IconBellActive : IconBell,
          onClick: () => setNotificationsEnabled(!notificationsEnabled),
          details: {
            type: 'switch',
            label: 'Уведомления',
            checked: notificationsEnabled,
            onChange: () => setNotificationsEnabled(!notificationsEnabled)
          }
        }, {
          value: 'analytics-mode',
          label: \`Аналитика (\${analyticsMode === 'basic' ? 'базовая' : 'расширенная'})\`,
          Icon: IconInfo,
          // Замена IconChart на IconInfo
          onClick: () => {},
          // Добавлен обязательный onClick
          details: {
            type: 'select',
            label: 'Режим аналитики',
            icon: <IconInfo />,
            value: analyticsMode,
            options: [{
              value: 'basic',
              label: 'Базовая'
            }, {
              value: 'advanced',
              label: 'Расширенная'
            }],
            onChange: val => setAnalyticsMode(val as AnalyticsMode)
          }
        }, {
          value: 'lock-table',
          label: isLocked ? 'Разблокировать' : 'Заблокировать',
          Icon: IconLock,
          onClick: () => setIsLocked(!isLocked),
          details: {
            type: 'button',
            label: isLocked ? 'Разблокировать' : 'Заблокировать',
            onClick: () => setIsLocked(!isLocked),
            icon: <IconLock />
          }
        }, {
          value: 'time-range',
          label: \`Период: \${timeRange}\`,
          Icon: IconCalendar,
          onClick: () => {},
          // Добавлен обязательный onClick
          details: {
            type: 'select',
            label: 'Временной период',
            icon: <IconCalendar />,
            value: timeRange,
            options: [{
              value: 'day',
              label: 'День'
            }, {
              value: 'week',
              label: 'Неделя'
            }, {
              value: 'month',
              label: 'Месяц'
            }],
            onChange: val => setTimeRange(val as TimeRange)
          }
        }, {
          value: 'user-filter',
          label: \`Пользователи: \${filterLabels[userFilter]}\`,
          Icon: IconPersone,
          onClick: () => {},
          details: {
            type: 'select',
            label: 'Фильтр пользователей',
            icon: <IconPersone />,
            value: userFilter,
            options: [{
              value: 'all',
              label: 'Все'
            }, {
              value: 'my',
              label: 'Мои'
            }, {
              value: 'team',
              label: 'Команда'
            }],
            onChange: val => setUserFilter(val as UserFilter)
          }
        }, {
          value: 'favorites-only',
          label: favoritesOnly ? 'Все записи' : 'Только избранные',
          Icon: favoritesOnly ? IconHeart : IconHeartStroke,
          onClick: () => setFavoritesOnly(!favoritesOnly),
          details: {
            type: 'switch',
            label: 'Только избранные',
            checked: favoritesOnly,
            onChange: () => setFavoritesOnly(!favoritesOnly)
          }
        }, {
          value: 'auto-refresh',
          label: autoRefresh ? 'Отключить автообновление' : 'Включить автообновление',
          Icon: IconReset,
          onClick: () => setAutoRefresh(!autoRefresh),
          details: {
            type: 'switch',
            label: 'Автообновление',
            checked: autoRefresh,
            onChange: () => setAutoRefresh(!autoRefresh)
          }
        }, {
          value: 'dark-mode',
          label: darkMode ? 'Светлая тема' : 'Темная тема',
          Icon: darkMode ? IconEye : IconSettings,
          onClick: () => setDarkMode(!darkMode),
          details: {
            type: 'switch',
            label: 'Темная тема',
            checked: darkMode,
            onChange: () => setDarkMode(!darkMode)
          }
        }, {
          value: 'time-tracker',
          label: 'Таймер',
          Icon: IconClock,
          onClick: () => {},
          // Добавлен обязательный onClick
          details: {
            type: 'custom',
            render: () => <div>Кастомный компонент таймера</div>
          }
        }]
      }
    }} columnConfig={columns} rows={rows} />;
  }
}`,...F.parameters?.docs?.source}}}})))()}export{L as n,A as t};