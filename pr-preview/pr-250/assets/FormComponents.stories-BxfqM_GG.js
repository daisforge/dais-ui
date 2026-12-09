import{b as e}from"./react-UEdzNlUe.js";import{F}from"./tableData-DKA5H0bF.js";import{s as p}from"./storySourceDoc-DI6d-aYW.js";import{t as I}from"./@hookform/resolvers-D1dedLC8.js";import{T as O}from"./TimePicker-DD7p3qSn.js";import{F as x}from"./FormAutocomplete-CCWNCIed.js";import{F as z}from"./FormCheckbox-CiFDtKo8.js";import{F as t}from"./FormCombobox-YjZD3Q1L.js";import{F as f}from"./FormMask-BEjlrBxf.js";import{F as k}from"./FormNumberFormat-DRDqNPgn.js";import{F as R,a as c}from"./FormRadioGroupBox-C54Qmwu0.js";import{F as P}from"./FormSegments-DWxVFime.js";import{F as m}from"./FormSelect-JatFxb3x.js";import{F as _}from"./FormSwitch-B-0hndil.js";import{F as g}from"./FormTextArea-Dhqn4ZrD.js";import{F as C}from"./FormTextField-CkkBpGkd.js";import{b as D,F as h}from"./react-hook-form-fQVN7FMv.js";import{z as u}from"./zod-mSkvzYyn.js";import{F as v,a as N}from"./FormDatePickers-BRKfVgS-.js";import{t as q}from"./@salutejs/sdds-finai-Dacuv2JO.js";const E=[{label:"Алексей Смирнов"},{label:"Екатерина Иванова"},{label:"Дмитрий Петров"},{label:"Ольга Васильева"},{label:"Сергей Сидоров"},{label:"Мария Кузнецова"},{label:"Андрей Попов"},{label:"Анна Николаева"},{label:"Иван Федоров"},{label:"Наталья Морозова"},{label:"Михаил Павлов"},{label:"Елена Романова"},{label:"Владимир Киселев"},{label:"Татьяна Захарова"},{label:"Николай Семенов"},{label:"Юлия Белова"},{label:"Александр Гусев"},{label:"Оксана Яковлева"},{label:"Игорь Егорова"},{label:"Вера Тихомирова"},{label:"Артем Григорьев"},{label:"Евгения Козлова"},{label:"Максим Лебедев"},{label:"Виктория Калашникова"},{label:"Константин Абрамов"},{label:"Светлана Новикова"},{label:"Юрий Волков"},{label:"Валентина Воробьева"},{label:"Павел Сергеев"},{label:"Людмила Виноградова"},{label:"Антон Соловьев"},{label:"Маргарита Цветкова"},{label:"Роман Трофимов"},{label:"Лариса Зайцева"},{label:"Евгений Никитин"},{label:"Галина Михайлова"},{label:"Владислав Антонов"},{label:"Дарья Филатова"},{label:"Олег Буров"},{label:"Инна Медведева"},{label:"Вячеслав Крылов"},{label:"Тамара Беляева"},{label:"Кирилл Марков"},{label:"Марина Пономарева"},{label:"Борис Захаров"},{label:"Жанна Савельева"},{label:"Федор Жуков"},{label:"Елизавета Логинова"},{label:"Виктор Рыбаков"},{label:"Лилия Макарова"}],n=[{value:"north_america",label:"Северная Америка"},{value:"south_america",label:"Южная Америка",items:[{value:"brazil",label:"Бразилия",items:[{value:"rio_de_janeiro",label:"Рио-де-Жанейро"},{value:"sao_paulo",label:"Сан-Паулу"}]},{value:"argentina",label:"Аргентина",items:[{value:"buenos_aires",label:"Буэнос-Айрес"},{value:"cordoba",label:"Кордова"}]},{value:"colombia",label:"Колумбия",items:[{value:"bogota",label:"Богота"},{value:"medellin",label:"Медельин"}]}]},{value:"europe",label:"Европа",items:[{value:"france",label:"Франция",items:[{value:"paris",label:"Париж"},{value:"lyon",label:"Лион"}]},{value:"germany",label:"Германия",items:[{value:"berlin",label:"Берлин"},{value:"munich",label:"Мюнхен"}]},{value:"italy",label:"Италия",items:[{value:"rome",label:"Рим"},{value:"milan",label:"Милан"}]},{value:"spain",label:"Испания",items:[{value:"madrid",label:"Мадрид"},{value:"barcelona",label:"Барселона"}]},{value:"united_kingdom",label:"Великобритания",items:[{value:"london",label:"Лондон"},{value:"manchester",label:"Манчестер"}]}]},{value:"asia",label:"Азия",items:[{value:"china",label:"Китай",items:[{value:"beijing",label:"Пекин"},{value:"shanghai",label:"Шанхай"}]},{value:"japan",label:"Япония",items:[{value:"tokyo",label:"Токио"},{value:"osaka",label:"Осака"}]},{value:"india",label:"Индия",items:[{value:"delhi",label:"Дели"},{value:"mumbai",label:"Мумбаи"}]},{value:"south_korea",label:"Южная Корея",items:[{value:"seoul",label:"Сеул"},{value:"busan",label:"Пусан"}]},{value:"thailand",label:"Таиланд",items:[{value:"bangkok",label:"Бангкок"},{value:"phuket",label:"Пхукет"}]}]},{value:"africa",label:"Африка",isDisabled:!0}],Z={title:"Формы/Компоненты формы",tags:["!autodocs"],component:()=>null},H=u.object({textfield:u.string().min(1,"Заполните обязательное поле").min(3,"обязательное больше 3"),mask:u.string().min(1,"Заполните обязательное поле").min(3,"обязательное больше 3"),textarea:u.string().min(1,"Заполните обязательное поле").min(3,"обязательное больше 3"),switch:u.boolean(),checkbox:u.boolean(),autocomplete:u.string().min(1,"Заполните обязательное поле").min(3,"обязательное больше 3"),combobox:u.string().min(1,"Заполните обязательное поле"),comboboxMultiple:u.array(u.string()).min(1,"Заполните обязательное поле"),select:u.string().min(1,"Заполните обязательное поле"),selectMulti:u.array(u.string()).min(1,"Заполните обязательное поле"),numberFormat:u.string().min(1,"Заполните обязательное поле"),date:u.string().min(1,"Заполните обязательное поле").min(7,"Неверно введённая дата"),dateRange:u.object({dateFrom:u.string().min(1,"Укажите начальную дату"),dateTo:u.string().min(1,"Укажите конечную дату")}).refine(r=>{if(!r.dateFrom||!r.dateTo)return!0;const a=b=>{const[W,G,L]=b.split(".");return new Date(`${L}-${G}-${W}`)},o=a(r.dateFrom),s=a(r.dateTo);return Number.isNaN(o.getTime())||Number.isNaN(s.getTime())?!0:s>=o}),gender:u.string().min(1,"Заполните обязательное поле"),status:u.array(u.string()).min(1,{message:"Заполните хотя бы одно поле."}).refine(r=>r.every(a=>a.trim().length>0),{message:"Значения не должны быть пустыми."})}),J=`
import {
  FormAutocomplete,
  FormCheckbox,
  FormCombobox,
  FormSelect,
  FormSwitch,
  FormTextArea,
  FormTextField,
  FormNumberFormat,
  FormDatePicker,
  FormDatePickerRange,
  FormRadioGroup,
  FormRadiobox,
  FormSegmentGroup,
  Button
} from '@daisforge/ui';
import { FormProvider, useForm } from 'react-hook-form';
`,i={name:"Компоненты формы",...p({preCode:J,previewSource:"shown"}),render:()=>{const r=D({reValidateMode:"onBlur",defaultValues:{textfield:"",mask:"",textarea:"",checkbox:!1,switch:!0,autocomplete:"",combobox:"",comboboxMultiple:[],select:"",selectMulti:[],numberFormat:"",date:"",dateRange:{dateFrom:"05.05.2024",dateTo:"07.05.2024"},gender:"male",status:["ready"]}}),a=o=>{alert(JSON.stringify(o,void 0,2))};return e.jsxDEV("form",{noValidate:!0,onSubmit:r.handleSubmit(a),style:{display:"flex",flexDirection:"column",gap:16},children:e.jsxDEV(h,{...r,children:[e.jsxDEV(C,{label:"FormTextField",name:"textfield",options:{minLength:{value:3,message:"значение должно быть длиннее 3"},required:!0}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:166,columnNumber:11},void 0),e.jsxDEV(f,{label:"FormMask",name:"mask",mask:"*-*-*",options:{minLength:{value:3,message:"значение должно быть длиннее 3"},required:!0}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:177,columnNumber:11},void 0),e.jsxDEV(g,{label:"FormTextArea",name:"textarea",autoResize:!0,options:{validate:o=>(o??"").includes("@")?!0:"должен содержаться символ @",maxLength:50,required:"Заполните обязательное поле"}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:189,columnNumber:11},void 0),e.jsxDEV(z,{name:"checkbox",label:"Checkbox",size:"m",options:{required:"Заполните обязательное поле"}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:204,columnNumber:11},void 0),e.jsxDEV(_,{name:"switch",label:"Switch",labelPosition:"after",options:{validate:o=>o?!0:"Заполните обязательное поле"}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:212,columnNumber:11},void 0),e.jsxDEV(x,{name:"autocomplete",suggestions:E,label:"FormAutocomplete",options:{minLength:{value:2,message:"обязательное больше 2"},required:"Заполните обязательное поле"}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:226,columnNumber:11},void 0),e.jsxDEV(t,{name:"combobox",label:"FormCombobox",items:n,options:{required:"Заполните обязательное поле"}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:238,columnNumber:11},void 0),e.jsxDEV(t,{label:"FormCombobox multiple",name:"comboboxMultiple",multiple:!0,items:n,options:{validate:o=>o.length<3?"минимум три выбранных элемента":!0,required:"Заполните обязательное поле"}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:246,columnNumber:11},void 0),e.jsxDEV(m,{style:{maxWidth:"50%"},label:"FormSelect",name:"select",items:n,options:{required:"Заполните обязательное поле"}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:261,columnNumber:11},void 0),e.jsxDEV(m,{label:"FormSelect multiple",name:"selectMulti",multiselect:!0,items:n,options:{validate:o=>o.length<3?"минимум три выбранных элемента":!0,required:"Заполните обязательное поле"}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:272,columnNumber:11},void 0),e.jsxDEV(k,{name:"numberFormat",label:"FormNumberFormat",size:"s",thousandSeparator:" ",decimalSeparator:".",options:{minLength:{value:3,message:"значение должно быть длиннее 3"},required:"Заполните обязательное поле"}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:287,columnNumber:11},void 0),e.jsxDEV(v,{name:"date",label:"Date",invalidFormatMessage:"некорректно",size:"s",options:{required:"обязательное поле",max:{value:F,message:"указанная дата за пределами максимально доступной"},min:{value:F-20*24*60*60*1e3,message:"указанная дата за пределами минимально доступной"}},placement:["left","top"],placeholder:"выберите дату",onChange:o=>{console.debug("FormDatePicker data",o)},style:{maxWidth:"559px"}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:301,columnNumber:11},void 0),e.jsxDEV(N,{name:"dateRange",label:"DateRange",isDoubleCalendar:!0,size:"s",invalidFormatMessage:"incorrect date",options:{required:"обязательное поле",min:{value:new Date(2024,0,1).getTime(),message:"мероприятия доступны с 2024 года"},max:{value:new Date(2024,11,31).getTime(),message:"только события 2024 года"},validate:{minDuration:o=>{if(!(o!=null&&o.dateFrom)||!(o!=null&&o.dateTo))return!0;const s=new Date(o.dateFrom.split(".").reverse().join("-")),b=new Date(o.dateTo.split(".").reverse().join("-"));return Number.isNaN(s.getTime())||Number.isNaN(b.getTime())?!0:b.getTime()-s.getTime()<7*864e5?"Минимальный период - 7 дней":!0},noWeekends:o=>{const s=new Date(o.dateFrom.split(".").reverse().join("-"));return[0,6].includes(s.getDay())?"Нельзя начинать в выходные":!0}}},style:{maxWidth:"559px"}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:327,columnNumber:11},void 0),e.jsxDEV(R,{hintText:"Подсказка",label:"Label",titleCaption:"TitleCaption",name:"gender",options:{required:"Заполните обязательное поле"},size:"s",children:[e.jsxDEV(c,{value:"male",label:"Мужской",size:"m"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:385,columnNumber:13},void 0),e.jsxDEV(c,{value:"female",label:"Женский",size:"m"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:386,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:375,columnNumber:11},void 0),e.jsxDEV(P,{name:"status",label:"Статус документа",titleCaption:"Выберите один",options:{required:"Выберите статус"},size:"s",hasBackground:!0,stretch:!0,pilled:!0,onChange:o=>console.debug("[FormSegmentGroup]:onChange:",o),hintHasArrow:!0,hintText:"Статус документа",items:[{label:"draft",value:"draft",view:"secondary"},{label:"ready",value:"ready",view:"secondary"},{label:"signed",value:"signed",view:"secondary"}]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:388,columnNumber:11},void 0),e.jsxDEV(q,{type:"submit",children:"Отправить"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:411,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:165,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:156,columnNumber:7},void 0)}},X=`
import {
  FormAutocomplete,
  FormCheckbox,
  FormCombobox,
  FormSelect,
  FormSwitch,
  FormTextArea,
  FormTextField,
  FormNumberFormat,
  FormDatePicker,
  FormDatePickerRange,
  FormRadioGroup,
  FormRadiobox,
  FormSegmentGroup,
  Button
} from '@daisforge/ui';
import { FormProvider, useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
`,l={name:"Пример формы заполнения c использованием библиотеки Zod для валидации",...p({preCode:X,previewSource:"shown"}),render:()=>{const r=D({reValidateMode:"onSubmit",defaultValues:{textfield:"",mask:"",textarea:"",switch:!0,autocomplete:"",combobox:"",comboboxMultiple:[],select:"",selectMulti:[],numberFormat:"",date:"",dateRange:{dateFrom:"",dateTo:""},gender:"male",status:["ready"]},resolver:I(H)}),a=o=>{alert(JSON.stringify(o,void 0,2))};return e.jsxDEV("form",{noValidate:!0,onSubmit:r.handleSubmit(a),style:{display:"flex",flexDirection:"column",gap:16},children:e.jsxDEV(h,{...r,children:[e.jsxDEV(C,{label:"FormTextField",name:"textfield"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:486,columnNumber:11},void 0),e.jsxDEV(f,{label:"FormMask",name:"mask",mask:"*-*-*"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:487,columnNumber:11},void 0),e.jsxDEV(g,{label:"FormTextArea",name:"textarea",autoResize:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:488,columnNumber:11},void 0),e.jsxDEV(z,{name:"checkbox",label:"Checkbox",size:"m"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:489,columnNumber:11},void 0),e.jsxDEV(_,{name:"switch",label:"Switch",labelPosition:"after"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:490,columnNumber:11},void 0),e.jsxDEV(x,{name:"autocomplete",suggestions:E,label:"FormAutocomplete"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:492,columnNumber:11},void 0),e.jsxDEV(t,{name:"combobox",label:"FormCombobox",items:n},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:497,columnNumber:11},void 0),e.jsxDEV(t,{label:"FormCombobox multiple",name:"comboboxMultiple",multiple:!0,items:n},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:498,columnNumber:11},void 0),e.jsxDEV(m,{label:"FormSelect",name:"select",items:n},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:504,columnNumber:11},void 0),e.jsxDEV(m,{style:{maxWidth:"50%"},label:"FormSelect multiple",name:"selectMulti",multiselect:!0,items:n},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:505,columnNumber:11},void 0),e.jsxDEV(k,{name:"numberFormat",label:"FormNumberFormat",size:"s",thousandSeparator:" ",decimalSeparator:"."},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:514,columnNumber:11},void 0),e.jsxDEV(v,{name:"date",label:"Date",invalidFormatMessage:"incorrect date",onChange:o=>{console.debug("FormDatePicker data",o)},style:{maxWidth:"559px"}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:521,columnNumber:11},void 0),e.jsxDEV(N,{name:"dateRange",label:"DateRange",invalidFormatMessage:"incorrect date",isDoubleCalendar:!0,max:new Date(F+2*24*60*60*1e3),size:"s",style:{maxWidth:"559px"}},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:533,columnNumber:11},void 0),e.jsxDEV(R,{name:"gender",label:"Лейбл группы",radioGroupMode:"row",hintText:"Подсказка",children:[e.jsxDEV(c,{value:"male",label:"Мужской",size:"m"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:550,columnNumber:13},void 0),e.jsxDEV(c,{value:"female",label:"Женский",size:"m"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:551,columnNumber:13},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:544,columnNumber:11},void 0),e.jsxDEV(P,{name:"status",label:"Статус документа",titleCaption:"Выберите один",size:"s",hasBackground:!0,stretch:!0,pilled:!0,onChange:o=>console.debug("[FormSegmentGroup]:onChange",o),hintHasArrow:!0,hintText:"Статус документа",items:[{label:"draft",value:"draft",view:"secondary",size:"s"},{label:"ready",value:"ready",view:"secondary",size:"s"},{label:"signed",value:"signed",view:"secondary",size:"s"}]},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:553,columnNumber:11},void 0),e.jsxDEV(q,{type:"submit",children:"Отправить"},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:578,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:485,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:476,columnNumber:7},void 0)}},$=`
import {
  FormAutocomplete,
  FormCombobox,
  FormDatePicker,
  FormDatePickerRange,
  FormMask,
  FormNumberFormat,
  FormSelect,
  FormTextArea,
  FormTextField,
  TimePicker,
} from '@daisforge/ui';
import { FormProvider, useForm } from 'react-hook-form';
`,d={name:"Заблокированные поля",...p({preCode:$,previewSource:"shown"}),render:()=>{const r=D({defaultValues:{textfield:"Значение",mask:"1-2-3",textarea:"Многострочное значение",autocomplete:"Алексей Смирнов",combobox:"north_america",comboboxMultiple:["north_america","paris"],select:"north_america",selectMulti:["north_america","paris"],numberFormat:"1234567.89",date:"05.05.2024",dateRange:{dateFrom:"05.05.2024",dateTo:"07.05.2024"}}});return e.jsxDEV("div",{style:{display:"flex",flexDirection:"column",gap:16},children:e.jsxDEV(h,{...r,children:[e.jsxDEV(C,{label:"FormTextField",name:"textfield",disabled:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:630,columnNumber:11},void 0),e.jsxDEV(f,{label:"FormMask",name:"mask",mask:"*-*-*",disabled:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:631,columnNumber:11},void 0),e.jsxDEV(g,{label:"FormTextArea",name:"textarea",disabled:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:632,columnNumber:11},void 0),e.jsxDEV(x,{label:"FormAutocomplete",name:"autocomplete",suggestions:E,disabled:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:633,columnNumber:11},void 0),e.jsxDEV(t,{label:"FormCombobox",name:"combobox",items:n,disabled:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:639,columnNumber:11},void 0),e.jsxDEV(t,{label:"FormCombobox multiple",name:"comboboxMultiple",multiple:!0,items:n,disabled:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:645,columnNumber:11},void 0),e.jsxDEV(m,{label:"FormSelect",name:"select",items:n,disabled:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:652,columnNumber:11},void 0),e.jsxDEV(m,{style:{maxWidth:"50%"},label:"FormSelect multiple",name:"selectMulti",multiselect:!0,items:n,disabled:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:653,columnNumber:11},void 0),e.jsxDEV(k,{label:"FormNumberFormat",name:"numberFormat",size:"s",thousandSeparator:" ",decimalSeparator:".",disabled:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:661,columnNumber:11},void 0),e.jsxDEV(v,{label:"FormDatePicker",name:"date",style:{maxWidth:"559px"},disabled:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:669,columnNumber:11},void 0),e.jsxDEV(N,{label:"FormDatePickerRange",name:"dateRange",size:"s",style:{maxWidth:"559px"},disabled:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:675,columnNumber:11},void 0),e.jsxDEV(O,{label:"TimePicker",value:"12:30",disabled:!0},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:682,columnNumber:11},void 0)]},void 0,!0,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:629,columnNumber:9},void 0)},void 0,!1,{fileName:"/home/runner/work/dais-ui/dais-ui/packages/storybook/src/stories/FormComponents/FormComponents.stories.tsx",lineNumber:628,columnNumber:7},void 0)}};var y,w,B;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Компоненты формы',
  ...storySourceDoc({
    preCode,
    previewSource: 'shown'
  }),
  render: () => {
    const form = useForm<FormValues>({
      reValidateMode: 'onBlur',
      defaultValues: {
        textfield: '',
        mask: '',
        textarea: '',
        checkbox: false,
        switch: true,
        autocomplete: '',
        combobox: '',
        comboboxMultiple: [],
        select: '',
        selectMulti: [],
        numberFormat: '',
        date: '',
        dateRange: {
          dateFrom: '05.05.2024',
          dateTo: '07.05.2024'
        },
        gender: 'male',
        status: ['ready']
      }
    });
    const onSubmit = (data: unknown) => {
      alert(JSON.stringify(data, undefined, 2));
    };
    return <form noValidate onSubmit={form.handleSubmit(onSubmit)} style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }}>
        <FormProvider {...form}>
          <FormTextField label="FormTextField" name="textfield" options={{
          minLength: {
            value: 3,
            message: 'значение должно быть длиннее 3'
          },
          required: true
        }} />
          <FormMask label="FormMask" name="mask" mask="*-*-*" options={{
          minLength: {
            value: 3,
            message: 'значение должно быть длиннее 3'
          },
          required: true
        }} />
          <FormTextArea label="FormTextArea" name="textarea" autoResize options={{
          validate: v => {
            if (!(v ?? '').includes('@')) {
              return 'должен содержаться символ @';
            }
            return true;
          },
          maxLength: 50,
          required: 'Заполните обязательное поле'
        }} />
          <FormCheckbox<FormValues> name="checkbox" label="Checkbox" size="m" options={{
          required: 'Заполните обязательное поле'
        }} />
          <FormSwitch name="switch" label="Switch" labelPosition="after" options={{
          validate: v => {
            if (!v) {
              return 'Заполните обязательное поле';
            }
            return true;
          }
        }} />

          <FormAutocomplete name="autocomplete" suggestions={mockData} label="FormAutocomplete" options={{
          minLength: {
            value: 2,
            message: 'обязательное больше 2'
          },
          required: 'Заполните обязательное поле'
        }} />
          <FormCombobox name="combobox" label="FormCombobox" items={items} options={{
          required: 'Заполните обязательное поле'
        }} />
          <FormCombobox label="FormCombobox multiple" name="comboboxMultiple" multiple items={items} options={{
          validate: v => {
            if (v.length < 3) {
              return 'минимум три выбранных элемента';
            }
            return true;
          },
          required: 'Заполните обязательное поле'
        }} />
          <FormSelect style={{
          maxWidth: '50%'
        }} label="FormSelect" name="select" items={items} options={{
          required: 'Заполните обязательное поле'
        }} />
          <FormSelect label="FormSelect multiple" name="selectMulti" multiselect items={items} options={{
          validate: v => {
            if (v.length < 3) {
              return 'минимум три выбранных элемента';
            }
            return true;
          },
          required: 'Заполните обязательное поле'
        }} />
          <FormNumberFormat name="numberFormat" label="FormNumberFormat" size="s" thousandSeparator=" " decimalSeparator="." options={{
          minLength: {
            value: 3,
            message: 'значение должно быть длиннее 3'
          },
          required: 'Заполните обязательное поле'
        }} />
          <FormDatePicker name="date" label="Date" invalidFormatMessage="некорректно" size="s" options={{
          required: 'обязательное поле',
          max: {
            value: FIXED_DATE_TIMESTAMP,
            message: 'указанная дата за пределами максимально доступной'
          },
          min: {
            value: FIXED_DATE_TIMESTAMP - 20 * 24 * 60 * 60 * 1000,
            message: 'указанная дата за пределами минимально доступной'
          }
        }} placement={['left', 'top']} placeholder="выберите дату" onChange={data => {
          // eslint-disable-next-line no-console
          console.debug('FormDatePicker data', data);
        }} style={{
          maxWidth: '559px'
        }} />
          <FormDatePickerRange name="dateRange" label="DateRange" isDoubleCalendar size="s" invalidFormatMessage="incorrect date" options={{
          required: 'обязательное поле',
          min: {
            value: new Date(2024, 0, 1).getTime(),
            message: 'мероприятия доступны с 2024 года'
          },
          max: {
            value: new Date(2024, 11, 31).getTime(),
            message: 'только события 2024 года'
          },
          validate: {
            minDuration: value => {
              if (!value?.dateFrom || !value?.dateTo) return true;
              const start = new Date(value.dateFrom.split('.').reverse().join('-'));
              const end = new Date(value.dateTo.split('.').reverse().join('-'));
              if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return true;
              return end.getTime() - start.getTime() < 7 * 86400000 ? 'Минимальный период - 7 дней' : true;
            },
            noWeekends: value => {
              const start = new Date(value.dateFrom.split('.').reverse().join('-'));
              return [0, 6].includes(start.getDay()) ? 'Нельзя начинать в выходные' : true;
            }
          }
        }} style={{
          maxWidth: '559px'
        }} />
          <FormRadioGroup hintText="Подсказка" label="Label" titleCaption="TitleCaption" name="gender" options={{
          required: 'Заполните обязательное поле'
        }} size="s">
            <FormRadiobox value="male" label="Мужской" size="m" />
            <FormRadiobox value="female" label="Женский" size="m" />
          </FormRadioGroup>
          <FormSegmentGroup name="status" label="Статус документа" titleCaption="Выберите один" options={{
          required: 'Выберите статус'
        }} size="s" hasBackground stretch pilled onChange={val =>
        // eslint-disable-next-line no-console
        console.debug('[FormSegmentGroup]:onChange:', val)} hintHasArrow hintText="Статус документа" items={[{
          label: 'draft',
          value: 'draft',
          view: 'secondary'
        }, {
          label: 'ready',
          value: 'ready',
          view: 'secondary'
        }, {
          label: 'signed',
          value: 'signed',
          view: 'secondary'
        }]} />
          <Button type="submit">Отправить</Button>
        </FormProvider>
      </form>;
  }
}`,...(B=(w=i.parameters)==null?void 0:w.docs)==null?void 0:B.source}}};var S,T,V;l.parameters={...l.parameters,docs:{...(S=l.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Пример формы заполнения c использованием библиотеки Zod для валидации',
  ...storySourceDoc({
    preCode: preCodeWithZod,
    previewSource: 'shown'
  }),
  render: () => {
    const form = useForm<FormValues>({
      reValidateMode: 'onSubmit',
      defaultValues: {
        textfield: '',
        mask: '',
        textarea: '',
        switch: true,
        autocomplete: '',
        combobox: '',
        comboboxMultiple: [],
        select: '',
        selectMulti: [],
        numberFormat: '',
        date: '',
        dateRange: {
          dateFrom: '',
          dateTo: ''
        },
        gender: 'male',
        status: ['ready']
      },
      resolver: zodResolver(SchemaForValues)
    });
    const onSubmit = (data: unknown) => {
      alert(JSON.stringify(data, undefined, 2));
    };
    return <form noValidate onSubmit={form.handleSubmit(onSubmit)} style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }}>
        <FormProvider {...form}>
          <FormTextField label="FormTextField" name="textfield" />
          <FormMask label="FormMask" name="mask" mask="*-*-*" />
          <FormTextArea label="FormTextArea" name="textarea" autoResize />
          <FormCheckbox<FormValues> name="checkbox" label="Checkbox" size="m" />
          <FormSwitch name="switch" label="Switch" labelPosition="after" />

          <FormAutocomplete name="autocomplete" suggestions={mockData} label="FormAutocomplete" />
          <FormCombobox name="combobox" label="FormCombobox" items={items} />
          <FormCombobox label="FormCombobox multiple" name="comboboxMultiple" multiple items={items} />
          <FormSelect label="FormSelect" name="select" items={items} />
          <FormSelect style={{
          maxWidth: '50%'
        }} label="FormSelect multiple" name="selectMulti" multiselect items={items} />
          <FormNumberFormat name="numberFormat" label="FormNumberFormat" size="s" thousandSeparator=" " decimalSeparator="." />
          <FormDatePicker name="date" label="Date" invalidFormatMessage="incorrect date" onChange={data => {
          // eslint-disable-next-line no-console
          console.debug('FormDatePicker data', data);
        }} style={{
          maxWidth: '559px'
        }} />
          <FormDatePickerRange name="dateRange" label="DateRange" invalidFormatMessage="incorrect date" isDoubleCalendar max={new Date(FIXED_DATE_TIMESTAMP + 2 * 24 * 60 * 60 * 1000)} size="s" style={{
          maxWidth: '559px'
        }} />
          <FormRadioGroup name="gender" label="Лейбл группы" radioGroupMode="row" hintText="Подсказка">
            <FormRadiobox value="male" label="Мужской" size="m" />
            <FormRadiobox value="female" label="Женский" size="m" />
          </FormRadioGroup>
          <FormSegmentGroup name="status" label="Статус документа" titleCaption="Выберите один" size="s" hasBackground stretch pilled onChange={val =>
        // eslint-disable-next-line no-console
        console.debug('[FormSegmentGroup]:onChange', val)} hintHasArrow hintText="Статус документа" items={[{
          label: 'draft',
          value: 'draft',
          view: 'secondary',
          size: 's'
        }, {
          label: 'ready',
          value: 'ready',
          view: 'secondary',
          size: 's'
        }, {
          label: 'signed',
          value: 'signed',
          view: 'secondary',
          size: 's'
        }]} />
          <Button type="submit">Отправить</Button>
        </FormProvider>
      </form>;
  }
}`,...(V=(T=l.parameters)==null?void 0:T.docs)==null?void 0:V.source}}};var j,A,M;d.parameters={...d.parameters,docs:{...(j=d.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'Заблокированные поля',
  ...storySourceDoc({
    preCode: preCodeDisabled,
    previewSource: 'shown'
  }),
  render: () => {
    const form = useForm({
      defaultValues: {
        textfield: 'Значение',
        mask: '1-2-3',
        textarea: 'Многострочное значение',
        autocomplete: 'Алексей Смирнов',
        combobox: 'north_america',
        comboboxMultiple: ['north_america', 'paris'],
        select: 'north_america',
        selectMulti: ['north_america', 'paris'],
        numberFormat: '1234567.89',
        date: '05.05.2024',
        dateRange: {
          dateFrom: '05.05.2024',
          dateTo: '07.05.2024'
        }
      }
    });
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }}>
        <FormProvider {...form}>
          <FormTextField label="FormTextField" name="textfield" disabled />
          <FormMask label="FormMask" name="mask" mask="*-*-*" disabled />
          <FormTextArea label="FormTextArea" name="textarea" disabled />
          <FormAutocomplete label="FormAutocomplete" name="autocomplete" suggestions={mockData} disabled />
          <FormCombobox label="FormCombobox" name="combobox" items={items} disabled />
          <FormCombobox label="FormCombobox multiple" name="comboboxMultiple" multiple items={items} disabled />
          <FormSelect label="FormSelect" name="select" items={items} disabled />
          <FormSelect style={{
          maxWidth: '50%'
        }} label="FormSelect multiple" name="selectMulti" multiselect items={items} disabled />
          <FormNumberFormat label="FormNumberFormat" name="numberFormat" size="s" thousandSeparator=" " decimalSeparator="." disabled />
          <FormDatePicker label="FormDatePicker" name="date" style={{
          maxWidth: '559px'
        }} disabled />
          <FormDatePickerRange label="FormDatePickerRange" name="dateRange" size="s" style={{
          maxWidth: '559px'
        }} disabled />
          <TimePicker label="TimePicker" value="12:30" disabled />
        </FormProvider>
      </div>;
  }
}`,...(M=(A=d.parameters)==null?void 0:A.docs)==null?void 0:M.source}}};const K=["ExampleWithoutValidator","WithZod","Disabled"],fe=Object.freeze(Object.defineProperty({__proto__:null,Disabled:d,ExampleWithoutValidator:i,WithZod:l,__namedExportsOrder:K,default:Z},Symbol.toStringTag,{value:"Module"}));export{fe as F};
