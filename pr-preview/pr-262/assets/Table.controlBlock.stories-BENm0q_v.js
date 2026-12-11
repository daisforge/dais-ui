import{n as e,o as t,r as n}from"./rolldown-runtime-DUjHZjTj.js";import{n as r,t as i}from"./react-Gwvb4P4p.js";import{f as a,o}from"./tableData-DMob1pHF.js";import{_ as s,v as c}from"./@salutejs/sdds-finai-D-dERdoI.js";import{B3 as l,H3 as u,I3 as d,J3 as f,Q6 as p,S3 as m,W3 as h,X3 as g,b6 as _,e8 as v,g6 as y,h_ as b,v3 as x,w3 as S}from"./@salutejs/plasma-icons-BP_VGhwK.js";import{n as C}from"./icons-C3MAYLVt.js";import{n as w,t as T}from"./Table-Drt4VNYM.js";import{n as E,t as D}from"./storySourceDoc-CZAtbknf.js";import{n as O,t as k}from"./DocStoryTemplate-Bj1_QENN.js";var A=n({ControlBlockWithCustomFeatures:()=>I,__namedExportsOrder:()=>L,default:()=>N}),j,M,N,P,F,I,L;function R(){return(R=e((()=>{a(),O(),D(),c(),w(),C(),j=t(r(),1),M=i(),N={title:`Локальные компоненты/Table/ControlBlock`,tags:[`!autodocs`],parameters:{docs:{page:k}}},P=`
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

`,F=()=>(0,M.jsx)(s,{size:`m`,onClick:()=>{alert(`Click on refresh-feature in ControlBlock`)},style:{width:`40px`,height:`40px`,display:`flex`,alignItems:`center`,justifyContent:`center`},children:(0,M.jsx)(b,{size:`s`})}),I={...E({preCode:P,previewSource:`shown`}),render:()=>{let e=(0,j.useMemo)(()=>[{key:`id`,name:`ID`},{key:`task`,name:`Title`},{key:`priority`,name:`Priority`},{key:`issueType`,name:`Issue Type`},{key:`developer`,name:`Developer`}],[]),[t]=(0,j.useState)(o),[n,r]=(0,j.useState)(!1),[i,a]=(0,j.useState)(!0),[s,c]=(0,j.useState)(!1),[C,w]=(0,j.useState)(`basic`),[E,D]=(0,j.useState)(`week`),[O,k]=(0,j.useState)(`all`),[A,N]=(0,j.useState)(!1),[P,I]=(0,j.useState)(!1),[L,R]=(0,j.useState)(!1);return(0,M.jsx)(T,{tableConfig:{containerStyle:{height:700},fullScreenEnabled:!0,controlBlock:{customFeatures:[{value:`favorite`,label:n?`Удалить из избранного`:`В избранное`,Icon:l,onClick:()=>r(!n),mandatory:!0,details:{type:`switch`,label:`В избранном`,checked:n,onChange:()=>r(!n)}},{value:`refresh-feature`,CustomIconRender:F,details:{type:`button`,label:`Обновить`,onClick:()=>alert(`Click for customFeatureRefresh2 in Sidebar`),icon:(0,M.jsx)(b,{size:`s`})}},{value:`notifications`,label:i?`Отключить уведомления`:`Включить уведомления`,Icon:i?m:S,onClick:()=>a(!i),details:{type:`switch`,label:`Уведомления`,checked:i,onChange:()=>a(!i)}},{value:`analytics-mode`,label:`Аналитика (${C===`basic`?`базовая`:`расширенная`})`,Icon:x,onClick:()=>{},details:{type:`select`,label:`Режим аналитики`,icon:(0,M.jsx)(x,{}),value:C,options:[{value:`basic`,label:`Базовая`},{value:`advanced`,label:`Расширенная`}],onChange:e=>w(e)}},{value:`lock-table`,label:s?`Разблокировать`:`Заблокировать`,Icon:h,onClick:()=>c(!s),details:{type:`button`,label:s?`Разблокировать`:`Заблокировать`,onClick:()=>c(!s),icon:(0,M.jsx)(h,{})}},{value:`time-range`,label:`Период: ${E}`,Icon:v,onClick:()=>{},details:{type:`select`,label:`Временной период`,icon:(0,M.jsx)(v,{}),value:E,options:[{value:`day`,label:`День`},{value:`week`,label:`Неделя`},{value:`month`,label:`Месяц`}],onChange:e=>D(e)}},{value:`user-filter`,label:`Пользователи: ${{all:`Все`,my:`Мои`,team:`Команда`}[O]}`,Icon:_,onClick:()=>{},details:{type:`select`,label:`Фильтр пользователей`,icon:(0,M.jsx)(_,{}),value:O,options:[{value:`all`,label:`Все`},{value:`my`,label:`Мои`},{value:`team`,label:`Команда`}],onChange:e=>k(e)}},{value:`favorites-only`,label:A?`Все записи`:`Только избранные`,Icon:A?g:f,onClick:()=>N(!A),details:{type:`switch`,label:`Только избранные`,checked:A,onChange:()=>N(!A)}},{value:`auto-refresh`,label:P?`Отключить автообновление`:`Включить автообновление`,Icon:u,onClick:()=>I(!P),details:{type:`switch`,label:`Автообновление`,checked:P,onChange:()=>I(!P)}},{value:`dark-mode`,label:L?`Светлая тема`:`Темная тема`,Icon:L?d:y,onClick:()=>R(!L),details:{type:`switch`,label:`Темная тема`,checked:L,onChange:()=>R(!L)}},{value:`time-tracker`,label:`Таймер`,Icon:p,onClick:()=>{},details:{type:`custom`,render:()=>(0,M.jsx)(`div`,{children:`Кастомный компонент таймера`})}}]}},columnConfig:e,rows:t})}},L=[`ControlBlockWithCustomFeatures`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
          CustomIconRender: RefreshFeatureIcon,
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
}`,...I.parameters?.docs?.source}}}})))()}export{R as n,A as t};