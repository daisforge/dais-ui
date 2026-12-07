import{j as e}from"./react-DYHuXpTF.js";import{F}from"./tableData-DKA5H0bF.js";import{s as p}from"./storySourceDoc-DI6d-aYW.js";import{t as I}from"./@hookform/resolvers-DWtKLEPx.js";import{T as O}from"./TimePicker-DOywA7tb.js";import{F as x}from"./FormAutocomplete-BRMx_fb8.js";import{F as P}from"./FormCheckbox-B6Itvqlw.js";import{F as n}from"./FormCombobox-Cr0wmJIu.js";import{F as g}from"./FormMask-DuSdI46n.js";import{F as D}from"./FormNumberFormat-DxWbnOle.js";import{F as N,a as c}from"./FormRadioGroupBox-Dt6ovY2a.js";import{F as _}from"./FormSegments-UA77Jqj9.js";import{F as m}from"./FormSelect-DIkjVmyM.js";import{F as q}from"./FormSwitch-C8hcpxdH.js";import{F as h}from"./FormTextArea-DfwGShLR.js";import{F as v}from"./FormTextField-BkXh2za9.js";import{b as f,F as C}from"./react-hook-form-B7X3zJ5q.js";import{z as a}from"./zod-mSkvzYyn.js";import{F as E,a as B}from"./FormDatePickers-DAJ7zpo0.js";import{t as W}from"./@salutejs/sdds-finai-Iq9PsQYe.js";const k=[{label:"Алексей Смирнов"},{label:"Екатерина Иванова"},{label:"Дмитрий Петров"},{label:"Ольга Васильева"},{label:"Сергей Сидоров"},{label:"Мария Кузнецова"},{label:"Андрей Попов"},{label:"Анна Николаева"},{label:"Иван Федоров"},{label:"Наталья Морозова"},{label:"Михаил Павлов"},{label:"Елена Романова"},{label:"Владимир Киселев"},{label:"Татьяна Захарова"},{label:"Николай Семенов"},{label:"Юлия Белова"},{label:"Александр Гусев"},{label:"Оксана Яковлева"},{label:"Игорь Егорова"},{label:"Вера Тихомирова"},{label:"Артем Григорьев"},{label:"Евгения Козлова"},{label:"Максим Лебедев"},{label:"Виктория Калашникова"},{label:"Константин Абрамов"},{label:"Светлана Новикова"},{label:"Юрий Волков"},{label:"Валентина Воробьева"},{label:"Павел Сергеев"},{label:"Людмила Виноградова"},{label:"Антон Соловьев"},{label:"Маргарита Цветкова"},{label:"Роман Трофимов"},{label:"Лариса Зайцева"},{label:"Евгений Никитин"},{label:"Галина Михайлова"},{label:"Владислав Антонов"},{label:"Дарья Филатова"},{label:"Олег Буров"},{label:"Инна Медведева"},{label:"Вячеслав Крылов"},{label:"Тамара Беляева"},{label:"Кирилл Марков"},{label:"Марина Пономарева"},{label:"Борис Захаров"},{label:"Жанна Савельева"},{label:"Федор Жуков"},{label:"Елизавета Логинова"},{label:"Виктор Рыбаков"},{label:"Лилия Макарова"}],o=[{value:"north_america",label:"Северная Америка"},{value:"south_america",label:"Южная Америка",items:[{value:"brazil",label:"Бразилия",items:[{value:"rio_de_janeiro",label:"Рио-де-Жанейро"},{value:"sao_paulo",label:"Сан-Паулу"}]},{value:"argentina",label:"Аргентина",items:[{value:"buenos_aires",label:"Буэнос-Айрес"},{value:"cordoba",label:"Кордова"}]},{value:"colombia",label:"Колумбия",items:[{value:"bogota",label:"Богота"},{value:"medellin",label:"Медельин"}]}]},{value:"europe",label:"Европа",items:[{value:"france",label:"Франция",items:[{value:"paris",label:"Париж"},{value:"lyon",label:"Лион"}]},{value:"germany",label:"Германия",items:[{value:"berlin",label:"Берлин"},{value:"munich",label:"Мюнхен"}]},{value:"italy",label:"Италия",items:[{value:"rome",label:"Рим"},{value:"milan",label:"Милан"}]},{value:"spain",label:"Испания",items:[{value:"madrid",label:"Мадрид"},{value:"barcelona",label:"Барселона"}]},{value:"united_kingdom",label:"Великобритания",items:[{value:"london",label:"Лондон"},{value:"manchester",label:"Манчестер"}]}]},{value:"asia",label:"Азия",items:[{value:"china",label:"Китай",items:[{value:"beijing",label:"Пекин"},{value:"shanghai",label:"Шанхай"}]},{value:"japan",label:"Япония",items:[{value:"tokyo",label:"Токио"},{value:"osaka",label:"Осака"}]},{value:"india",label:"Индия",items:[{value:"delhi",label:"Дели"},{value:"mumbai",label:"Мумбаи"}]},{value:"south_korea",label:"Южная Корея",items:[{value:"seoul",label:"Сеул"},{value:"busan",label:"Пусан"}]},{value:"thailand",label:"Таиланд",items:[{value:"bangkok",label:"Бангкок"},{value:"phuket",label:"Пхукет"}]}]},{value:"africa",label:"Африка",isDisabled:!0}],Z={title:"Формы/Компоненты формы",tags:["!autodocs"],component:()=>null},H=a.object({textfield:a.string().min(1,"Заполните обязательное поле").min(3,"обязательное больше 3"),mask:a.string().min(1,"Заполните обязательное поле").min(3,"обязательное больше 3"),textarea:a.string().min(1,"Заполните обязательное поле").min(3,"обязательное больше 3"),switch:a.boolean(),checkbox:a.boolean(),autocomplete:a.string().min(1,"Заполните обязательное поле").min(3,"обязательное больше 3"),combobox:a.string().min(1,"Заполните обязательное поле"),comboboxMultiple:a.array(a.string()).min(1,"Заполните обязательное поле"),select:a.string().min(1,"Заполните обязательное поле"),selectMulti:a.array(a.string()).min(1,"Заполните обязательное поле"),numberFormat:a.string().min(1,"Заполните обязательное поле"),date:a.string().min(1,"Заполните обязательное поле").min(7,"Неверно введённая дата"),dateRange:a.object({dateFrom:a.string().min(1,"Укажите начальную дату"),dateTo:a.string().min(1,"Укажите конечную дату")}).refine(t=>{if(!t.dateFrom||!t.dateTo)return!0;const r=b=>{const[V,G,L]=b.split(".");return new Date(`${L}-${G}-${V}`)},u=r(t.dateFrom),l=r(t.dateTo);return Number.isNaN(u.getTime())||Number.isNaN(l.getTime())?!0:l>=u}),gender:a.string().min(1,"Заполните обязательное поле"),status:a.array(a.string()).min(1,{message:"Заполните хотя бы одно поле."}).refine(t=>t.every(r=>r.trim().length>0),{message:"Значения не должны быть пустыми."})}),J=`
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
`,i={name:"Компоненты формы",...p({preCode:J,previewSource:"shown"}),render:()=>{const t=f({reValidateMode:"onBlur",defaultValues:{textfield:"",mask:"",textarea:"",checkbox:!1,switch:!0,autocomplete:"",combobox:"",comboboxMultiple:[],select:"",selectMulti:[],numberFormat:"",date:"",dateRange:{dateFrom:"05.05.2024",dateTo:"07.05.2024"},gender:"male",status:["ready"]}}),r=u=>{alert(JSON.stringify(u,void 0,2))};return e.jsx("form",{noValidate:!0,onSubmit:t.handleSubmit(r),style:{display:"flex",flexDirection:"column",gap:16},children:e.jsxs(C,{...t,children:[e.jsx(v,{label:"FormTextField",name:"textfield",options:{minLength:{value:3,message:"значение должно быть длиннее 3"},required:!0}}),e.jsx(g,{label:"FormMask",name:"mask",mask:"*-*-*",options:{minLength:{value:3,message:"значение должно быть длиннее 3"},required:!0}}),e.jsx(h,{label:"FormTextArea",name:"textarea",autoResize:!0,options:{validate:u=>(u??"").includes("@")?!0:"должен содержаться символ @",maxLength:50,required:"Заполните обязательное поле"}}),e.jsx(P,{name:"checkbox",label:"Checkbox",size:"m",options:{required:"Заполните обязательное поле"}}),e.jsx(q,{name:"switch",label:"Switch",labelPosition:"after",options:{validate:u=>u?!0:"Заполните обязательное поле"}}),e.jsx(x,{name:"autocomplete",suggestions:k,label:"FormAutocomplete",options:{minLength:{value:2,message:"обязательное больше 2"},required:"Заполните обязательное поле"}}),e.jsx(n,{name:"combobox",label:"FormCombobox",items:o,options:{required:"Заполните обязательное поле"}}),e.jsx(n,{label:"FormCombobox multiple",name:"comboboxMultiple",multiple:!0,items:o,options:{validate:u=>u.length<3?"минимум три выбранных элемента":!0,required:"Заполните обязательное поле"}}),e.jsx(m,{style:{maxWidth:"50%"},label:"FormSelect",name:"select",items:o,options:{required:"Заполните обязательное поле"}}),e.jsx(m,{label:"FormSelect multiple",name:"selectMulti",multiselect:!0,items:o,options:{validate:u=>u.length<3?"минимум три выбранных элемента":!0,required:"Заполните обязательное поле"}}),e.jsx(D,{name:"numberFormat",label:"FormNumberFormat",size:"s",thousandSeparator:" ",decimalSeparator:".",options:{minLength:{value:3,message:"значение должно быть длиннее 3"},required:"Заполните обязательное поле"}}),e.jsx(E,{name:"date",label:"Date",invalidFormatMessage:"некорректно",size:"s",options:{required:"обязательное поле",max:{value:F,message:"указанная дата за пределами максимально доступной"},min:{value:F-20*24*60*60*1e3,message:"указанная дата за пределами минимально доступной"}},placement:["left","top"],placeholder:"выберите дату",onChange:u=>{console.debug("FormDatePicker data",u)},style:{maxWidth:"559px"}}),e.jsx(B,{name:"dateRange",label:"DateRange",isDoubleCalendar:!0,size:"s",invalidFormatMessage:"incorrect date",options:{required:"обязательное поле",min:{value:new Date(2024,0,1).getTime(),message:"мероприятия доступны с 2024 года"},max:{value:new Date(2024,11,31).getTime(),message:"только события 2024 года"},validate:{minDuration:u=>{if(!(u!=null&&u.dateFrom)||!(u!=null&&u.dateTo))return!0;const l=new Date(u.dateFrom.split(".").reverse().join("-")),b=new Date(u.dateTo.split(".").reverse().join("-"));return Number.isNaN(l.getTime())||Number.isNaN(b.getTime())?!0:b.getTime()-l.getTime()<7*864e5?"Минимальный период - 7 дней":!0},noWeekends:u=>{const l=new Date(u.dateFrom.split(".").reverse().join("-"));return[0,6].includes(l.getDay())?"Нельзя начинать в выходные":!0}}},style:{maxWidth:"559px"}}),e.jsxs(N,{hintText:"Подсказка",label:"Label",titleCaption:"TitleCaption",name:"gender",options:{required:"Заполните обязательное поле"},size:"s",children:[e.jsx(c,{value:"male",label:"Мужской",size:"m"}),e.jsx(c,{value:"female",label:"Женский",size:"m"})]}),e.jsx(_,{name:"status",label:"Статус документа",titleCaption:"Выберите один",options:{required:"Выберите статус"},size:"s",hasBackground:!0,stretch:!0,pilled:!0,onChange:u=>console.debug("[FormSegmentGroup]:onChange:",u),hintHasArrow:!0,hintText:"Статус документа",items:[{label:"draft",value:"draft",view:"secondary"},{label:"ready",value:"ready",view:"secondary"},{label:"signed",value:"signed",view:"secondary"}]}),e.jsx(W,{type:"submit",children:"Отправить"})]})})}},X=`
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
`,s={name:"Пример формы заполнения c использованием библиотеки Zod для валидации",...p({preCode:X,previewSource:"shown"}),render:()=>{const t=f({reValidateMode:"onSubmit",defaultValues:{textfield:"",mask:"",textarea:"",switch:!0,autocomplete:"",combobox:"",comboboxMultiple:[],select:"",selectMulti:[],numberFormat:"",date:"",dateRange:{dateFrom:"",dateTo:""},gender:"male",status:["ready"]},resolver:I(H)}),r=u=>{alert(JSON.stringify(u,void 0,2))};return e.jsx("form",{noValidate:!0,onSubmit:t.handleSubmit(r),style:{display:"flex",flexDirection:"column",gap:16},children:e.jsxs(C,{...t,children:[e.jsx(v,{label:"FormTextField",name:"textfield"}),e.jsx(g,{label:"FormMask",name:"mask",mask:"*-*-*"}),e.jsx(h,{label:"FormTextArea",name:"textarea",autoResize:!0}),e.jsx(P,{name:"checkbox",label:"Checkbox",size:"m"}),e.jsx(q,{name:"switch",label:"Switch",labelPosition:"after"}),e.jsx(x,{name:"autocomplete",suggestions:k,label:"FormAutocomplete"}),e.jsx(n,{name:"combobox",label:"FormCombobox",items:o}),e.jsx(n,{label:"FormCombobox multiple",name:"comboboxMultiple",multiple:!0,items:o}),e.jsx(m,{label:"FormSelect",name:"select",items:o}),e.jsx(m,{style:{maxWidth:"50%"},label:"FormSelect multiple",name:"selectMulti",multiselect:!0,items:o}),e.jsx(D,{name:"numberFormat",label:"FormNumberFormat",size:"s",thousandSeparator:" ",decimalSeparator:"."}),e.jsx(E,{name:"date",label:"Date",invalidFormatMessage:"incorrect date",onChange:u=>{console.debug("FormDatePicker data",u)},style:{maxWidth:"559px"}}),e.jsx(B,{name:"dateRange",label:"DateRange",invalidFormatMessage:"incorrect date",isDoubleCalendar:!0,max:new Date(F+2*24*60*60*1e3),size:"s",style:{maxWidth:"559px"}}),e.jsxs(N,{name:"gender",label:"Лейбл группы",radioGroupMode:"row",hintText:"Подсказка",children:[e.jsx(c,{value:"male",label:"Мужской",size:"m"}),e.jsx(c,{value:"female",label:"Женский",size:"m"})]}),e.jsx(_,{name:"status",label:"Статус документа",titleCaption:"Выберите один",size:"s",hasBackground:!0,stretch:!0,pilled:!0,onChange:u=>console.debug("[FormSegmentGroup]:onChange",u),hintHasArrow:!0,hintText:"Статус документа",items:[{label:"draft",value:"draft",view:"secondary",size:"s"},{label:"ready",value:"ready",view:"secondary",size:"s"},{label:"signed",value:"signed",view:"secondary",size:"s"}]}),e.jsx(W,{type:"submit",children:"Отправить"})]})})}},$=`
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
`,d={name:"Заблокированные поля",...p({preCode:$,previewSource:"shown"}),render:()=>{const t=f({defaultValues:{textfield:"Значение",mask:"1-2-3",textarea:"Многострочное значение",autocomplete:"Алексей Смирнов",combobox:"north_america",comboboxMultiple:["north_america","paris"],select:"north_america",selectMulti:["north_america","paris"],numberFormat:"1234567.89",date:"05.05.2024",dateRange:{dateFrom:"05.05.2024",dateTo:"07.05.2024"}}});return e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:16},children:e.jsxs(C,{...t,children:[e.jsx(v,{label:"FormTextField",name:"textfield",disabled:!0}),e.jsx(g,{label:"FormMask",name:"mask",mask:"*-*-*",disabled:!0}),e.jsx(h,{label:"FormTextArea",name:"textarea",disabled:!0}),e.jsx(x,{label:"FormAutocomplete",name:"autocomplete",suggestions:k,disabled:!0}),e.jsx(n,{label:"FormCombobox",name:"combobox",items:o,disabled:!0}),e.jsx(n,{label:"FormCombobox multiple",name:"comboboxMultiple",multiple:!0,items:o,disabled:!0}),e.jsx(m,{label:"FormSelect",name:"select",items:o,disabled:!0}),e.jsx(m,{style:{maxWidth:"50%"},label:"FormSelect multiple",name:"selectMulti",multiselect:!0,items:o,disabled:!0}),e.jsx(D,{label:"FormNumberFormat",name:"numberFormat",size:"s",thousandSeparator:" ",decimalSeparator:".",disabled:!0}),e.jsx(E,{label:"FormDatePicker",name:"date",style:{maxWidth:"559px"},disabled:!0}),e.jsx(B,{label:"FormDatePickerRange",name:"dateRange",size:"s",style:{maxWidth:"559px"},disabled:!0}),e.jsx(O,{label:"TimePicker",value:"12:30",disabled:!0})]})})}};var S,T,y;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
}`,...(y=(T=i.parameters)==null?void 0:T.docs)==null?void 0:y.source}}};var j,w,A;s.parameters={...s.parameters,docs:{...(j=s.parameters)==null?void 0:j.docs,source:{originalSource:`{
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
}`,...(A=(w=s.parameters)==null?void 0:w.docs)==null?void 0:A.source}}};var M,z,R;d.parameters={...d.parameters,docs:{...(M=d.parameters)==null?void 0:M.docs,source:{originalSource:`{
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
}`,...(R=(z=d.parameters)==null?void 0:z.docs)==null?void 0:R.source}}};const K=["ExampleWithoutValidator","WithZod","Disabled"],ge=Object.freeze(Object.defineProperty({__proto__:null,Disabled:d,ExampleWithoutValidator:i,WithZod:s,__namedExportsOrder:K,default:Z},Symbol.toStringTag,{value:"Module"}));export{ge as F};
