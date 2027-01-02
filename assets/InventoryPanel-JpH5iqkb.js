const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/jsQR-BqqCoSSp.js","assets/index-CdwlDJHr.js","assets/index-IbC05s8k.css"])))=>i.map(i=>d[i]);
import{AilmentReport,MedicalJournal,VirologyDesk,QuarantineNotice,KitchenModels,KitchenInfo,IdFace,c as le,r as l,j as e,p as we,_ as De,m as ae,n as de,B as k,o as oe,C as X,R as Le,M as U,D as Pe,q as Me,s as Te,a as K,H as _e,t as Re,v as $e,w as He,x as Ve,y as Be,z as Ae,E as Ie,F as Ge,G as Ke,L as Oe,J as se,K as Qe,N as Xe,O as ce,Q as he,V as G,W as Ye,X as Je,Y as Ue,Z as ue,$ as Ze,a0 as Ce,a1 as es,a2 as ss,a3 as Se,a4 as as,a5 as B,a6 as ts,a7 as ns,a8 as re,a9 as qe,aa as me,ab as cs,P as rs,ac as ie,ad as is,ae as ls,af as ds,ag as os,ah as xs,ai as hs,aj as us,ak as ms,al as fs,am as js}from"./index-CdwlDJHr.js";import{F as ps,C as bs}from"./Fabricator-BcPAzV99.js";import{a as ze,r as ee,R as gs}from"./RoomShape-DnlFD_Dj.js";/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vs=le("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ks=le("Hand",[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2",key:"1fvzgz"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2",key:"1kc0my"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8",key:"10h0bg"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",key:"1s1gnw"}]]);/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ys=le("Pocket",[["path",{d:"M4 3h16a2 2 0 0 1 2 2v6a10 10 0 0 1-10 10A10 10 0 0 1 2 11V5a2 2 0 0 1 2-2z",key:"1mz881"}],["polyline",{points:"8 10 12 14 16 10",key:"w4mbv5"}]]);/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ns=le("Wrench",[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]]);function xe({onScan:n,parse:c=we}){const w=c===we,N=l.useRef(null),[m,p]=l.useState(w?"Наведите камеру на код бейджа игрока":"Наведите камеру на код комнаты, объекта, контроллера или бейджа"),j=l.useRef(n);return l.useEffect(()=>{j.current=n},[n]),l.useEffect(()=>{let C=!1,r,x;function t(){C=!0,window.clearTimeout(x),r==null||r.getTracks().forEach(f=>f.stop())}async function h(){const{default:f}=await De(async()=>{const{default:M}=await import("./jsQR-BqqCoSSp.js").then(q=>q.j);return{default:M}},__vite__mapDeps([0,1,2])),b=N.current;if(!b||C)return;if(r=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}}),C)return t();b.srcObject=r,await b.play();const d=document.createElement("canvas"),y=d.getContext("2d",{willReadFrequently:!0});if(!y)throw new Error;const u=()=>{if(!C){if(b.videoWidth&&b.videoHeight){const M=d.width=Math.min(640,b.videoWidth),q=d.height=Math.round(b.videoHeight*M/b.videoWidth);y.drawImage(b,0,0,M,q);const s=f(y.getImageData(0,0,M,q).data,M,q);if(s){const E=c(s.data);if(E){t(),j.current(E);return}p(w?"Покажите код бейджа игрока.":"Код не распознан. Покажите один игровой код или бейдж.")}}x=window.setTimeout(u,180)}};u()}return h().catch(()=>{C||p("Камера недоступна. Проверьте разрешение и защищённое подключение."),t()}),t},[c,w]),e.jsxs(e.Fragment,{children:[e.jsx("p",{role:"status",children:m}),e.jsx("video",{ref:N,muted:!0,playsInline:!0,className:"w-full max-h-[55vh] rounded-xl"})]})}const bodyLabels=["Голова","Корпус","Левая рука","Правая рука","Левая нога","Правая нога"];
const bodyShapes=[
 "M40 4H60V8H64V30H58V36H42V30H36V8H40Z",
 "M39 39H61V43H68V75H64V95H36V75H32V43H39Z",
 "M71 44H81V49H85V72H88V101H74V76H71Z",
 "M29 44H19V49H15V72H12V101H26V76H29Z",
 "M52 99H67V136H70V151H52Z",
 "M48 99H33V136H30V151H48Z"
];
function BodyChart({data,chosen,onSelect}){
 const [local,pick]=l.useState(0);
 if(!data?.trauma||!data?.burns)return null;
 const active=onSelect?chosen:local;
 const choose=index=>(onSelect||pick)(active===index?0:index);
 const totals=bodyLabels.map((name,i)=>data.trauma[i]+data.burns[i]);
 const tone=i=>totals[i]>=20?"#fb7185":totals[i]>0?"#fbbf24":"#2dd4bf";
 return e.jsxs("div",{className:"space-y-2 rounded-xl border border-slate-700 bg-slate-900 p-3 text-slate-100",children:[
  e.jsx("h3",{className:"text-sm font-semibold",children:"Карта повреждений"}),
  e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"minmax(68px, 1fr) minmax(146px, 1.65fr)",alignItems:"center",gap:8},children:[
   e.jsx("svg",{viewBox:"0 0 100 156","aria-hidden":true,style:{width:"100%",maxHeight:236},children:bodyShapes.map((path,i)=>e.jsx("path",{d:path,fill:tone(i),fillOpacity:totals[i]||active===i+1?0.86:0.2,stroke:active===i+1?"white":tone(i),strokeWidth:active===i+1?2:1,style:{cursor:"pointer"},onClick:()=>choose(i+1)},i))}),
   e.jsx("div",{className:"space-y-1",children:bodyLabels.map((name,i)=>e.jsxs("button",{type:"button","aria-pressed":active===i+1,"aria-label":name+", травмы "+data.trauma[i]+", ожоги "+data.burns[i],onClick:()=>choose(i+1),className:"flex w-full items-center justify-between gap-1 rounded-lg px-2 py-2 text-left text-xs "+(active===i+1?"bg-slate-600":"bg-slate-800"),children:[
     e.jsx("span",{children:name}),e.jsx("strong",{style:{color:tone(i)},children:totals[i]||"—"})
   ]},name))})
  ]}),
  e.jsx("p",{className:"text-xs text-slate-300",children:active?bodyLabels[active-1]+" · Травмы "+data.trauma[active-1]+" · Ожоги "+data.burns[active-1]:"Выберите часть тела, чтобы посмотреть травмы и ожоги."}),
  onSelect&&e.jsx("p",{className:"text-xs text-teal-300",children:active?"Инъектор сначала лечит выбранную область. Повторное нажатие отменит выбор.":"Без выбора лечение начинается с самой повреждённой области."})
 ]})
}
function SurfaceHealth({data:n}){
 return e.jsxs("section",{className:"space-y-2 rounded-xl border border-slate-700 bg-slate-900 p-3 text-sm",children:[
  e.jsx("strong",{children:n.condition||"Общее состояние"}),
  n.lowOxygen&&e.jsx("p",{className:"text-rose-300",children:"Не хватает кислорода. Покиньте опасную зону."}),
  n.polluted&&e.jsx("p",{className:"text-rose-300",children:"Загрязнение воздуха. Нужна защита."}),
  (n.symptoms||[]).map(s=>e.jsx("p",{children:s},s)),
  n.armLimited&&e.jsx("p",{className:"text-amber-300",children:"Сила удара снижена."}),
  n.legLimited&&e.jsx("p",{className:"text-amber-300",children:"После перехода понадобится передышка."}),
  e.jsx("p",{className:"text-xs text-slate-400",children:"Поверхностный осмотр. Для точного диагноза возьмите ручной медицинский сканер в руку и повторите осмотр."})
 ]})
}
const surgeryNames=["Сердце","Лёгкие","Печень","Почки","Мозг"];
const bionicModules={
 arm_prosthesis:["Протез руки","Снимает штраф к урону этой руки. Раны по-прежнему требуют лечения."],
 leg_prosthesis:["Протез ноги","Убирает задержку шага из-за этой ноги. Раны по-прежнему требуют лечения."],
 optic_implant:["Оптический имплант","Компенсирует близорукость без очков. Сама мутация сохраняется."],
 lung_implant:["Дыхательный имплант","Вдвое снижает отравление от грязного воздуха. Не даёт кислород. С адаптацией эффект не складывается."]
};
const bionicSites=["optic_implant","lung_implant","arm_prosthesis","arm_prosthesis","leg_prosthesis","leg_prosthesis"];
function Bionics({scan,inventory,busy,act}){
 if(!Array.isArray(scan.bionics))return null;
 const h=l.createElement,installed=scan.bionics,usable=i=>!i.reserved&&!i.incoming;
 const hand=code=>inventory.items.some(i=>i.catalogCode===code&&i.place==="hands"&&usable(i));
 const interactive=!inventory.operation&&scan.death===undefined;
 const canOffer=scan.badge!==inventory.badge&&interactive;
 const reason=scan.unconscious?"Пациент должен быть в сознании, чтобы согласиться.":scan.blood<=35||scan.bleeding?.some(v=>v>0)?"Стабилизируйте пациента и остановите кровотечение.":!hand("surgkit")?"Возьмите хирургический набор во вторую руку.":"";
 const offer=(title,site,args,danger=false)=>h(k,{type:"button",size:"sm",disabled:busy||!!reason,variant:danger?"danger":"secondary",
  onClick:()=>act("operation",{action:"offer",site,badge:scan.badge,...args})},title);
 const choices=!canOffer?[]:bionicSites.map((code,index)=>{
  const site=index+1,record=installed.find(b=>b.site===site),absent=record?.code==="absent";
  const fracture=site>=3&&!record&&Math.abs(scan.limbs?.[index]??0)===2;
  if(record&&!absent){
   if(site>2)return null;
   return h("div",{key:site,className:"space-y-2 border-t border-slate-700 py-2"},
    h("strong",null,bionicModules[code][0]),h("p",{className:"text-sm"},"После извлечения эффект исчезнет. Нужен свободный карман пациента."),
    offer("Предложить извлечение",site,{intervention:"extract"}));
  }
  if(site>=3&&!fracture&&!absent)return null;
  const item=inventory.items.find(i=>i.catalogCode===code&&usable(i)&&["pockets","pack"].includes(i.place));
  const [name,effect]=bionicModules[code];
  return h("div",{key:site,className:"space-y-2 border-t border-slate-700 py-2"},
   h("strong",null,name," · ",bodyLabels[index]),
   h("p",{className:"text-sm text-slate-300"},effect),
   item?offer("Предложить установку",site,{component:item.id}):
    h("p",{className:"text-sm text-amber-300"},"Нет модуля в карманах или рюкзаке"),
   fracture&&h("details",null,
    h("summary",{className:"cursor-pointer py-2 text-rose-300"},"Ампутация · "+bodyLabels[index]),
    h("p",{className:"mb-2 text-sm"},lossWarning(site)),
    offer("Предложить ампутацию",site,{intervention:"amputate"},true)))
 }).filter(Boolean);
 if(!choices.length&&!installed.length)return null;
 return h("section",{className:"space-y-2 rounded-xl border border-slate-700 p-3"},
  h("strong",null,"Протезы и импланты"),
  installed.map(({code,site,wear=0})=>{
   const absent=code==="absent",prosthesis=site>=3&&!absent;
   const level=absent||wear===100?2:wear>=50?1:0;
   const status=absent?"Конечность отсутствует":bionicModules[code][0]+(prosthesis?" · износ "+wear+"%":"");
   const effect=level?(wear===100?"Протез не работает. ":"")+(site<5?"Урон от удара снижен на "+(level*3)+".":"Задержка между переходами увеличена на "+(level*4)+" с."):bionicModules[code][1];
   return h("div",{key:site,className:"space-y-1 border-t border-slate-700 py-2 text-sm"},
    h("p",{className:level?"text-amber-300":"text-teal-300"},bodyLabels[site-1]," · ",status),
    h("p",{className:"text-slate-300"},effect),
    interactive&&prosthesis&&wear>0&&(hand("mend")?h(k,{type:"button",size:"sm",disabled:busy,
      onClick:()=>act("service_prosthesis",{site,badge:scan.badge,wear})},"Починить протез"):
     h("p",{className:"text-amber-300"},"Для ремонта возьмите ремкомплект и сканер в руки.")))
  }),
  choices.length>0&&h("details",null,
   h("summary",{className:"cursor-pointer py-2 text-cyan-300"},"Операции с протезами и имплантами"),
   h("p",{className:"text-sm"},"Нужны работающая медкапсула, доступ к ней, сканер и хирургический набор в руках. Для установки положите модуль с фабрикатора в карман или надетый рюкзак."),
   reason&&h("p",{className:"my-2 text-amber-300"},reason),choices))
}
function lossWarning(site){
 return "Конечность будет утрачена до конца раунда. Повреждения этой зоны исчезнут. До установки протеза "+(site<5?"урон от удара снизится на 6.":"задержка между переходами увеличится на 8 с.")
}
function OperatingRoom({op,busy,act}){
 const [now,tick]=l.useState(Date.now);
 l.useEffect(()=>{const timer=setInterval(()=>tick(Date.now()),1000);return()=>clearInterval(timer)},[]);
 const seconds=Math.max(0,Math.ceil((Date.parse(op.expires)-now)/1000));
 const run=action=>act("operation",{action,id:op.id,phase:op.phase});
 const device=bionicModules[op.device],amputation=op.intervention==="amputate",extraction=op.intervention==="extract";
 const title=amputation?"Ампутация · "+bodyLabels[op.site-1]:device?(extraction?"Извлечение · ":"Установка · ")+device[0]+" · "+bodyLabels[op.site-1]:surgeryNames[op.organ-1];
 const special=amputation?["amputate","Ампутировать"]:extraction?["extract","Извлечь имплант"]:device?["install","Установить модуль"]:["repair","Регенератор"];
 const stages=["Согласие пациента","Наркоз","Разрез","Остановка кровотечения",amputation?"Ампутация":extraction?"Извлечение импланта":device?"Установка модуля":"Восстановление органа","Закрытие раны"];
 const tools=[special,["cut","Скальпель"],["close","Шовный аппарат"],["clamp","Зажим"]];
 const button=(a,title)=>e.jsx(k,{size:"sm",disabled:busy||!seconds,onClick:()=>run(a),children:title},a);
 return e.jsxs("section",{className:"space-y-3 rounded-xl border border-slate-700 bg-slate-900 p-3 text-slate-100",children:[
 e.jsxs("strong",{children:["Операция · ",title]}),
 amputation?e.jsx("p",{className:"text-rose-300",children:lossWarning(op.site)}):device&&e.jsx("p",{className:"text-sm",children:extraction?"Эффект исчезнет. Имплант вернётся в карман пациента.":device[1]}),
 e.jsxs("p",{children:[op.incoming?"Хирург · ":"Пациент · ",op.name]}),
 e.jsxs("p",{role:"status",children:[stages[op.phase]," · ",seconds," с"]}),
 !seconds?e.jsx("p",{children:"Время вышло. Дождитесь обновления состояния."}):
 op.incoming?op.phase===0?e.jsxs("div",{className:"space-y-2",children:[
 e.jsx("p",{children:"Во время наркоза действия недоступны. Прерывание после разреза может вызвать кровотечение."}),
 button("agree",amputation?"Согласиться на ампутацию":extraction?"Согласиться на извлечение":"Согласиться"),button("cancel","Отказаться")]}):e.jsx("p",{children:op.phase===1?"Ожидайте наркоза в медкапсуле.":"Вы под наркозом. Операция продолжается."}):
 e.jsxs("div",{className:"space-y-2",children:[
 op.phase===0?e.jsx("p",{children:"Ожидаем ответа пациента."}):op.phase===1?button("sleep","Включить наркоз"):
 e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"text-xs text-amber-300",children:"После разреза ошибка, остановка или истечение времени вызовут кровотечение."}),
 e.jsx("div",{className:"grid grid-cols-2 gap-2",children:tools.map(([a,label])=>button(a,label))})]}),
 e.jsx(k,{size:"sm",variant:"ghost",disabled:busy,onClick:()=>run("cancel"),children:op.phase>=3?"Прервать с риском кровотечения":"Отменить"})]})]})
}
function SurgeryOffer({scan,inventory,busy,act}){
 if(scan.badge===inventory.badge||inventory.operation||!scan.surgical?.some(Boolean))return null;
 const kit=inventory.items.some(it=>it.catalogCode==="surgkit"&&it.place==="hands"&&!it.reserved&&!it.incoming);
 return e.jsxs("section",{className:"space-y-2 rounded-xl border border-slate-700 p-3",children:[
 e.jsx("strong",{children:"Требуется операция"}),
 e.jsx("p",{className:"text-sm",children:"Стабилизируйте пациента и остановите кровотечение. Нужны работающая медкапсула, доступ к ней, сканер и хирургический набор в руках."}),
 scan.surgical.map((flag,i)=>flag&&e.jsx(k,{disabled:busy||!kit,size:"sm",onClick:()=>act("operation",{action:"offer",organ:i+1,badge:scan.badge}),children:(scan.unconscious?"Начать под наркозом · ":"Предложить операцию · ")+surgeryNames[i]},i))]})
}
function OrganReport({values,surgical}){
 if(!Array.isArray(values)||values.length!==5)return null;
 const names=["Сердце","Лёгкие","Печень","Почки","Мозг"];
 const hints=["Ускоренная кровопотеря. Перевяжите раны и лечите травму корпуса.","Опасна нехватка кислорода. Восстановите дыхание и проверьте корпус.","Отравление нарастает быстрее. Выйдите из загрязнённой зоны и примените детокс.","Токсины выводятся медленнее. Проверьте объём крови и устраните отравление.","Повышен риск потери сознания. Проверьте дыхание и травмы головы."];
 return e.jsxs("section",{className:"space-y-2 rounded-xl border border-slate-700 bg-slate-900 p-3 text-sm text-slate-100",children:[
 e.jsx("h3",{className:"font-semibold",children:"Повреждения органов"}),
 names.map((name,i)=>{const v=values[i],tone=v>=60?"text-rose-300":v>=20?"text-amber-300":v?"text-slate-300":"text-teal-300";
 return e.jsxs("div",{children:[e.jsxs("div",{className:"flex justify-between gap-2",children:[e.jsx("span",{children:name}),e.jsxs("span",{className:tone,children:[v>=60?"Тяжёлое":v>=20?"Умеренное":v?"Остаточное":"Норма"," · ",v,"%"]})]}),
 surgical?.[i]&&e.jsx("p",{className:"text-xs text-rose-300",children:"Нужна операция"}),v>=20&&e.jsx("p",{className:"text-xs text-slate-300",children:hints[i]})]},name)})
 ]})
}
function LimbReport({limbs=[]}){
 return limbs.map((value,i)=>value?e.jsx("p",{className:value>0?"text-amber-300":"text-teal-300",children:bodyLabels[i]+" · "+(Math.abs(value)===2?"перелом":"вывих")+(value<0?" · наложена шина":"")},i):null)
}
const medOrder=["trauma","burns","oxygen","toxin"];
const blendRecipes=[
 ["trauma","burns","Восстановление тканей"],["trauma","oxygen","Экстренная помощь"],
 ["trauma","toxin","Очищение ран"],["burns","oxygen","После пожара"],
 ["burns","toxin","Химический ожог"],["oxygen","toxin","Чистое дыхание"]];
function medNames(list){return list.filter(Boolean).map(code=>Me[code].split(" · ")[0]).join(" + ")}
const reagentNames=["Виталит","Криолит","Аэрин","Сорбекс"];
const labFormulas=[[2,1,0,0],[0,2,1,0],[0,0,2,1],[1,0,0,2]];
const emptyFlask=[0,0,0,0];
function formulaText(values){return reagentNames.map((name,i)=>values[i]?name+" × "+values[i]:null).filter(Boolean).join(" + ")||"Пустая колба"}
function isTablet(v){return v.catalogCode?.startsWith("pill_")}
function LabDesk({session,device,hands,powered,busy,refresh}){
 const [supply,setSupply]=l.useState(null),[pending,setPending]=l.useState(false),[note,setNote]=l.useState("");
 const [chosen,choose]=l.useState("");
 const free=hands.filter(v=>!v.reserved&&!v.incoming);
 const flasks=free.filter(v=>v.catalogCode==="beaker");
 const flask=flasks.find(v=>v.id===chosen)||flasks[0],cell=free.find(v=>v.catalogCode==="chemcell");
 const contents=flask?.flask||emptyFlask;
 const total=contents.reduce((a,b)=>a+b,0);
 const product=medOrder[labFormulas.findIndex(values=>values.every((x,i)=>x===contents[i]))];
 const blocked=busy||pending||!powered;
 const seq=l.useRef(0);
 async function run(mode,item,reagent){
  const id=++seq.current;
  setPending(true);setNote("");
  try{
   const result=await Te(session,"lab",{device,mode,id:item?.id,revision:item?.revision,reagent});
   if(id!==seq.current)return;
   setSupply(result.supply);
   if(result.product)setNote((mode==="pack"?"Готовы три таблетки · ":"Готов инъектор · ")+medNames([result.product]));
   if(mode==="empty")setNote("Колба очищена");
  }catch(err){if(id===seq.current)setNote(K(err,"Станция недоступна"))}
  finally{try{if(mode!=="read")await refresh()}finally{if(id===seq.current)setPending(false)}}
 }
 l.useEffect(()=>{if(powered)void run("read");return()=>{seq.current++}},[device,powered,session]);
 return e.jsxs("section",{className:"space-y-3 rounded-xl border border-slate-700 bg-slate-900 p-3 text-slate-100",children:[
 e.jsx("h3",{className:"font-semibold",children:"Химический раздатчик"}),
 e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[
 e.jsx("span",{children:powered?"Запас станции · "+(supply??"…")+" / 12":"Нет питания"}),
 e.jsx(k,{size:"sm",variant:"secondary",disabled:blocked,onClick:()=>run("read"),children:"Обновить"})]}),
 cell?e.jsx(k,{size:"sm",disabled:blocked||supply>6,onClick:()=>run("load",cell),children:supply>6?"Картридж не помещается":"Загрузить картридж · +6"}):e.jsx("p",{className:"text-sm",children:"Для пополнения возьмите картридж реагентов в руку."}),
 e.jsxs("details",{children:[e.jsx("summary",{children:"Рецепты · три порции на препарат"}),labFormulas.map((values,i)=>e.jsxs("div",{className:"py-2 text-sm",children:[e.jsx("strong",{children:Me[medOrder[i]]}),e.jsx("p",{children:formulaText(values)})]},i))]}),
 !flask?e.jsx("p",{children:"Возьмите лабораторную колбу в руку. Колбу и картридж можно изготовить на этой станции."}):e.jsxs(e.Fragment,{children:[
 flasks.length>1&&e.jsx("select",{"aria-label":"Выбор колбы",className:"w-full rounded-lg bg-slate-800 p-3",value:flask.id,onChange:ev=>choose(ev.target.value),children:flasks.map((v,i)=>e.jsx("option",{value:v.id,children:"Колба "+(i+1)+" · "+formulaText(v.flask||emptyFlask)},v.id))}),
 e.jsxs("p",{children:["Колба · ",total," / 3 · ",formulaText(contents)]}),
 total<3&&e.jsx("div",{className:"grid grid-cols-2 gap-2",children:reagentNames.map((name,i)=>e.jsx(k,{size:"sm",variant:"secondary",disabled:blocked||!supply,onClick:()=>run("dispense",flask,i+1),children:"+ "+name},name))}),
 product&&e.jsxs(e.Fragment,{children:[
 e.jsx("strong",{children:Me[product]}),
 hands.length>1?e.jsx("p",{children:"Освободите вторую руку для готового препарата."}):e.jsxs("div",{className:"flex flex-wrap gap-2",children:[
 e.jsx(k,{size:"sm",disabled:blocked,onClick:()=>run("pack",flask),children:"Спрессовать 3 таблетки"}),
 e.jsx(k,{size:"sm",disabled:blocked,onClick:()=>run("injector",flask),children:"Наполнить инъектор"})]})]}),
 total===3&&!product&&e.jsx("p",{className:"text-amber-300",children:"Состав не совпадает с рецептом."}),
 total>0&&e.jsx(k,{variant:"ghost",size:"sm",disabled:blocked,onClick:()=>{if(window.confirm("Вылить содержимое колбы? Реагенты будут потеряны."))void run("empty",flask)},children:"Опустошить колбу"})]}),
 note&&e.jsx("p",{role:"status",children:note})]})
}
function MixingDesk({session,device,hands,powered,busy,refresh}){
 const [pending,setPending]=l.useState(false),[note,setNote]=l.useState("");
 const inputs=hands.filter(v=>v.medicine&&!isTablet(v)&&!v.secondaryMed&&v.doses===3&&!v.reserved&&!v.incoming);
 const pair=blendRecipes.find(([a,b])=>inputs.some(v=>v.medicine===a)&&inputs.some(v=>v.medicine===b));
 async function mix(){
  if(!pair||pending)return;
  const [a,b]=inputs;setPending(true);setNote("");
  try{const r=await Te(session,"mix",{device,first:a.id,firstRevision:a.revision,second:b.id,secondRevision:b.revision});setNote("Готово · "+r.label)}
  catch(err){setNote(K(err,"Смешивание недоступно"))}
  finally{setPending(false);await refresh()}
 }
 return e.jsxs("section",{className:"space-y-3 rounded-xl border border-slate-700 p-3",children:[
 e.jsx("h3",{className:"font-semibold",children:"Смешивание препаратов"}),
 e.jsx("p",{className:"text-sm",children:"Возьмите в руки два разных полных инъектора. Получится один с тремя делениями. Каждое содержит оба препарата."}),
 e.jsxs("details",{children:[e.jsx("summary",{children:"Рецепты смесей"}),blendRecipes.map(([a,b,name])=>e.jsxs("div",{className:"py-2 text-sm",children:[e.jsx("strong",{children:name}),e.jsx("p",{children:medNames([a,b])})]},name))]}),
 pair&&e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{children:medNames(pair.slice(0,2))}),e.jsx(k,{disabled:pending||busy||!powered,onClick:mix,children:powered?"Смешать · "+pair[2]:"Нет питания"})]}),
 note&&e.jsx("p",{role:"status",children:note})]})
}
function DosePicker({v,scan,blocked,inject,self}){
 const [dose,setDose]=l.useState(1);
 const pill=isTablet(v);const meds=[v.medicine,v.secondaryMed].filter(Boolean);
 const risk=scan.detailed&&scan.courses&&meds.filter(code=>scan.courses[medOrder.indexOf(code)]+2*dose>6);
 return e.jsxs("div",{className:"space-y-2 rounded-xl border border-slate-700 p-3",children:[
 e.jsx("strong",{children:medNames(meds)}),
 e.jsxs("p",{className:"text-sm",children:[pill?"Осталось таблеток · ":"Осталось делений · ",v.doses," из 3"]}),
 pill?e.jsx("p",{className:"text-sm",children:scan.unconscious?"Пациент без сознания. Используйте инъектор.":"Одна таблетка действует 10 секунд."}):e.jsxs("label",{className:"block text-sm",children:["Ввести делений",e.jsx("select",{value:dose,disabled:blocked,onChange:ev=>setDose(Number(ev.target.value)),className:"w-full rounded-lg bg-slate-800 p-3 text-white",children:Array.from({length:v.doses},(_,i)=>e.jsx("option",{value:i+1,children:(i+1)+" · "+10*(i+1)+" с действия"},i))})]}),
 risk?.length>0&&e.jsx("p",{className:"text-amber-300",role:"alert",children:"По данным осмотра возможна передозировка · "+medNames(risk)}),
 e.jsx(k,{size:"sm",disabled:blocked||pill&&scan.unconscious,onClick:()=>inject(dose),children:pill?(self?"Принять таблетку":"Предложить таблетку"):self||scan.unconscious?"Ввести препарат":"Запросить согласие"})]})
}
function Courses({values}){
 return e.jsxs("section",{className:"space-y-1 text-sm",children:[
 e.jsx("strong",{children:"Действующие препараты на момент сканирования"}),
 medOrder.map((code,i)=>values[i]>0&&e.jsx("p",{children:medNames([code])+" · ещё до "+values[i]*5+" с"},code))]})
}
function TraitLabel({trait}){
 const tint=trait.kind==="Положительная"?"text-teal-300":trait.kind==="Отрицательная"?"text-rose-300":"text-sky-300";
 return e.jsxs("div",{className:"space-y-1",children:[
  e.jsx("span",{className:"text-xs "+tint,children:trait.kind}),
  e.jsx("strong",{className:"block",children:trait.title}),
  e.jsx("p",{className:"text-sm",children:trait.note})
 ]})
}
function TraitRequests({inventory,busy,act}){
 return e.jsxs(e.Fragment,{children:[
 (inventory.traitRequests||[]).map(r=>e.jsxs("section",{className:"space-y-2 rounded-xl border border-teal-500 bg-slate-900 p-3 text-slate-100",children:[
  e.jsx("strong",{children:r.incoming?r.name+" предлагает "+(r.desired?"активировать мутацию":"подавить мутацию"):"Ожидаем ответа · "+r.name}),
  e.jsx(TraitLabel,{trait:r.trait}),r.desired&&e.jsx("p",{className:"text-amber-300",children:"Нагрузка +"+r.trait.cost+". Если итог выше 4, возможна дополнительная отрицательная мутация."}),
  e.jsx("p",{className:"text-xs",children:"Запрос действует одну минуту. Оставайтесь рядом с медкапсулой."}),
  e.jsxs("div",{className:"flex flex-wrap gap-2",children:[
   r.incoming&&e.jsx(k,{size:"sm",disabled:busy,onClick:()=>act("traits",{op:"yes",request:r.id}),children:"Согласиться"}),
   e.jsx(k,{size:"sm",disabled:busy,variant:"secondary",onClick:()=>act("traits",{op:r.incoming?"no":"cancel",request:r.id}),children:r.incoming?"Отказаться":"Отменить"})
  ]})
 ]},r.id)),
 inventory.traits?.length>0&&e.jsxs("details",{className:"space-y-2 rounded-xl bg-slate-900 p-3 text-slate-100",children:[
  e.jsx("summary",{children:"Мои активные мутации · "+inventory.traits.length}),
  e.jsx("p",{children:"Нестабильность · "+(inventory.strain??"неизвестна")}),inventory.traits.map(t=>e.jsx(TraitLabel,{trait:t},t.title))
 ]})
 ]})
}
function TraitLab({session,scan,inventory,refresh}){
 const h=l.createElement,[report,set]=l.useState(),[busy,lock]=l.useState(false),[error,fail]=l.useState(""),[index,choose]=l.useState(0);
 const self=scan.badge===inventory.badge,pending=inventory.traitRequests?.some(x=>!x.incoming);
 const row=report?.slots[index],total=report?.slots.filter(x=>x.lamps===7).length;
 async function run(op,lamp){
  lock(true);fail("");
  try{
   const r=await Te(session,"traits",{op,badge:scan.badge,slot:row?.slot,rev:row?.rev,desired:!row?.active,lamp});set(r);
   if(op==="switch")await refresh()
  }catch(err){fail(K(err,"Исследование недоступно"));set(undefined)}
  finally{lock(false)}
 }
 const btn=(title,act)=>h(k,{type:"button",size:"sm",disabled:busy,onClick:act},title);
 return h("section",{className:"space-y-3 rounded-xl border border-slate-700 bg-slate-900 p-3 text-sm text-slate-100"},
 h("div",{className:"flex flex-wrap items-center justify-between gap-2"},h("strong",null,"Банк образцов"),btn(row?"Обновить":"Исследовать",()=>run("open"))),
 !row&&h("p",null,"Сканер должен быть в руке. У свободной медкапсулы можно исследовать образцы даже без пациента."),
 error&&h("p",{role:"alert",className:"text-rose-300"},error),
 row&&h(l.Fragment,null,
 h("p",null,"Изучено · ",total," / ",report.slots.length," · Нестабильность · ",report.score),
 h("select",{className:"w-full rounded-lg bg-slate-800 p-3 text-white","aria-label":"Образец",disabled:busy,value:index,onChange:ev=>choose(+ev.target.value)},report.slots.map((x,i)=>h("option",{key:x.slot,value:i},(i+1)+". "+(x.trait?.title||"Неизвестный образец")+(x.active?" · активен":"")))),
 row.lamps!==7&&h(l.Fragment,null,h("p",null,"Зажгите все индикаторы. Каждая кнопка переключает себя и соседние. Открытия доступны всем генетикам раунда."),
 h("div",{className:"grid grid-cols-3 gap-2"},[1,2,3].map(n=>{const lit=!!(row.lamps&(1<<(n-1)));return h("button",{key:n,type:"button","aria-pressed":lit,"aria-label":"Индикатор "+n,disabled:busy,onClick:()=>run("press",n),className:"rounded-lg border py-3 text-xl "+(lit?"border-teal-500 bg-teal-400 text-slate-950":"border-slate-700 bg-slate-800 text-slate-300")},lit?"●":"○")}))),
 row.trait&&h(l.Fragment,null,h(TraitLabel,{trait:row.trait}),
 h("p",null,"Нагрузка · ",row.trait.cost,". При превышении 4 единиц активация добавит случайную отрицательную мутацию, если остались доступные."),
 pending?h("p",null,"Ожидаем ответа пациента. После ответа обновите банк."):btn((self?"":"Предложить · ")+(row.active?"Подавить":"Активировать"),()=>run("switch"))),
 report.risk&&h("p",{role:"alert"},"Осложнение · ",report.risk),
 total<report.slots.length&&btn("Следующий неизвестный",()=>{const n=report.slots.findIndex((x,i)=>i>index&&x.lamps!==7);choose(n>=0?n:report.slots.findIndex(x=>x.lamps!==7))})
 ))
}
function EvidenceLog({session,device,disabled}){
 const h=l.createElement,[rows,show]=l.useState(),[pending,lock]=l.useState(false),[error,fail]=l.useState("");
 const actions={open:"открытие",close:"закрытие",put:"предмет положен",take:"предмет взят",break:"взлом замка"};
 async function read(){
  if(disabled||pending)return;
  lock(true);fail("");show(undefined);
  try{const data=await Te(session,"power",{op:"prints",id:device});show(data.history??[])}
  catch(err){fail(K(err,"Следы недоступны"))}
  finally{lock(false)}
 }
 return h("div",{className:"space-y-2"},
  h("div",{className:"flex flex-wrap gap-2"},
   h(k,{size:"sm",type:"button",disabled:disabled||pending,onClick:read},pending?"Проверяем…":rows?"Проверить снова":"Проверить отпечатки"),
   rows&&h(k,{size:"sm",type:"button",variant:"ghost",onClick:()=>show(undefined)},"Скрыть")),
  error&&h("p",{role:"alert"},error),
  rows&&h("div",{"aria-live":"polite",className:"space-y-2 text-sm"},
    h("p",{className:"text-cyan-300"},rows.length?"Последние отпечатки · сначала новые":"Следов не найдено"),
    rows.map((row,index)=>h("div",{key:index,className:"border-t border-slate-700 py-2 break-words"},
      h("strong",null,row.name),h("p",null,new Date(row.at).toLocaleTimeString("ru-RU")," · ",actions[row.action]??"касание")))))
}
function Powers({session,inventory:c,refresh,visit}){
 const h=l.createElement,[view,set]=l.useState(null),[busy,lock]=l.useState(false),[answer,show]=l.useState(),[msg,write]=l.useState("");
 const has=n=>c.traits?.some(x=>x.code===n), hands=c.items.filter(x=>x.place==="hands"&&!x.reserved&&!x.incoming);
 const evidence=hands.some(x=>x.catalogCode==="evidence");
 const edible=["station_scrap","glass","uniform","gloves","beaker","evidence","bandage"];
 const uses=hands.filter(x=>x.catalogCode==="mutagen"||has(21)&&edible.includes(x.catalogCode));
 const text=op=>({message:"Передать мысль",empathy:"Эмпатия",bag:"Рюкзак",watch:"Наблюдать",peek:"Рентген",break:"Выломать замок",vent:"Вентиляция",smash:"Выбить шлюз",prints:"Отпечатки",mutate:"Применить мутаген",consume:"Съесть"})[op];
 async function run(op,id,revision){
  if(busy)return;
  if(["mutate","consume","break","smash"].includes(op)&&!window.confirm(text(op)+"? "+(op==="mutate"?"Возможны отрицательные мутации.":"Отменить действие нельзя.")))return;
  lock(true);show(undefined);
  try{
   const r=await Te(session,"power",{op,id,revision,text:msg});
   if(op==="menu")set(r);else{show(r);if(op==="message")write("");if(["smash","vent","break","mutate","consume","uncuff"].includes(op)){set(null);await refresh()}}
  }catch(err){show({note:K(err,"Действие недоступно")})}
  finally{lock(false)}
 }
 const btn=(name,action)=>h(k,{key:name,type:"button",size:"sm",variant:"secondary",disabled:busy,onClick:action},name);
 const act=(op,x)=>btn(text(op),()=>run(op,x.id,x.revision));
 const line=(x,...actions)=>actions.some(Boolean)?h("div",{key:x.id,className:"space-y-2 border-t border-slate-700 py-2"},h("strong",null,x.name),h("div",{className:"flex flex-wrap gap-2"},...actions)):null;
 if(!uses.length&&!evidence&&![1,2,3,4,8,12,20].some(has)&&!answer)return null;
 return h("section",{className:"space-y-3 rounded-xl bg-slate-900 p-3 text-sm text-slate-100"},
 h("div",{className:"flex flex-wrap gap-2"},btn(view?"Обновить":"Способности и действия",()=>run("menu")),view&&btn("Свернуть",()=>set(null))),
 c.cuffed&&has(4)&&!has(14)&&btn("Разорвать наручники",()=>run("uncuff")),answer&&h("div",{role:"status"},h("strong",null,answer.note),answer.list?.map((t,i)=>h("p",{key:i},t)),answer.list===null&&h("p",null,"Ничего не видно")),
 view&&h(l.Fragment,null,
 uses.map(x=>line({...x,name:x.label},act(x.catalogCode==="mutagen"?"mutate":"consume",x))),
 has(2)&&h("input",{value:msg,placeholder:"Мысль для передачи",maxLength:200,className:"w-full rounded-lg bg-slate-800 p-3",onChange:ev=>write(ev.target.value)}),
 view.people?.map(x=>line(x,has(2)&&act("message",x),x.near&&has(8)&&act("empathy",x),x.near&&has(3)&&act("bag",x))),
 view.devices?.map(x=>line(x,has(1)&&btn("Телекинез",()=>visit(x.id)),has(3)&&act("peek",x),has(4)&&x.locker&&act("break",x))),
 has(20)&&h("p",{className:"text-sm text-cyan-300"},view.vents?.length?"Вентиляция · выходы из этой комнаты":"В этой комнате нет воздуховодов."),
 view.vents?.map(x=>line({...x,id:"vent-"+x.revision},has(20)&&act("vent",x))),
 view.gates?.map(x=>line(x,has(4)&&act("smash",x))),
 view.rooms?.map(x=>line(x,act("watch",x))),
 evidence&&h("p",null,"Чтобы проверить отпечатки, выберите шкаф с пакетом для улик в руке.")
 ))
}
function PlaguePanel({session,data,refresh}){
 const h=l.createElement,[busy,lock]=l.useState(false),[error,fail]=l.useState(""),[notice,show]=l.useState("");
 async function run(op,target){
  if(busy)return;
  lock(true);fail("");show("");
  try{
   await Te(session,"plague",{op,target});
   show(({rise:"Вы стали зомби.",move:"Переход выполнен.",bite:"Укус нанесён.",defend:"Удар нанесён."})[op])
  }catch(err){fail(K(err,"Действие недоступно"))}
  finally{try{await refresh()}finally{lock(false)}}
 }
 function action(label,op,id,wait=0){
  return h(k,{type:"button",key:op+id,size:"sm",disabled:busy||wait>0,onClick:()=>run(op,id)},label+(wait>0?" · "+wait+" с":""))
 }
 const walker=data.mode==="walker";
 return h("section",{className:"space-y-2 rounded-xl border border-rose-900 bg-slate-950 p-4 text-sm text-slate-100"},
  h("strong",{className:"text-rose-300"},data.mode==="defend"?"Зомби в этой комнате":"Некротизирующая чума"),
  data.mode==="waiting"&&h("p",null,"Если реанимация не удастся, после окончания отсчёта можно будет стать зомби."),
  data.mode==="offer"&&h(l.Fragment,null,h("p",null,"Можно вернуться в игру в роли зомби. Вещи останутся у тела. При замене персонажа роль закончится."),action("Стать зомби","rise")),
  data.mode==="finished"&&h("p",null,"Вас остановили. Можно запросить нового персонажа."),
  data.mode==="defend"&&h(l.Fragment,null,
   h("p",null,"Чтобы остановить зомби, ударьте его дважды. Между ударами по одной цели должно пройти 6 секунд."),
   data.targets.map(t=>h("div",{key:t.id,className:"space-y-1 break-words"},h("p",null,t.name+" · Осталось ударов — "+t.strength),action("Ударить","defend",t.id,t.wait)))),
  walker&&h(l.Fragment,null,
   h("p",{className:"break-words"},data.room+" · Стойкость "+data.strength+"/2"),
   h("p",null,"Укус изнашивает костюм и наносит 10 урона. Работающий гермокостюм снижает урон до 5. После укуса подождите 20 секунд, после перехода — 5 секунд."),
   data.wait>0&&h("p",{className:"text-amber-300"},"До действия · "+data.wait+" с"),
   h("p",{className:"font-semibold"},"Экипаж рядом"),
   data.targets.length?data.targets.map(t=>h("div",{key:t.id,className:"space-y-1 break-words"},h("p",null,t.name),action("Укусить","bite",t.id,data.wait))):h("p",null,"В комнате никого нет."),
   h("p",{className:"font-semibold"},"Можно пройти"),
   data.paths.length?h("div",{className:"flex flex-wrap gap-2"},data.paths.map(t=>action(t.label,"move",t.id,data.wait))):h("p",null,"Нет открытых шлюзов со свободным проходом.")),
  error&&h("p",{role:"alert",className:"text-rose-300"},error),
  notice&&h("p",{role:"status",className:"text-teal-300"},notice))
}
function We({session:n,inventory:c,refresh:w,menu:N,bedside:m}){const[priority,setPriority]=l.useState(0);const aid=c.items.filter(it=>["bandage","tourniquet","bloodbag"].includes(it.catalogCode)&&it.place==="hands"&&!it.reserved&&!it.incoming);const hasScanner=c.items.some(it=>it.catalogCode==="medscan"&&it.place==="hands"&&!it.reserved&&!it.incoming),splint=c.items.find(it=>it.catalogCode==="splint"&&it.place==="hands"&&!it.reserved&&!it.incoming);var z,W,O,_;const p=ae(),[j,C]=l.useState(),[r,x]=l.useState(!1),t=p==null?void 0:p.page;l.useEffect(()=>{t&&t!==(m?"object":"health")&&x(!1)},[t,m]);const[h,f]=l.useState(!1),[b,d]=l.useState(""),[y,u]=l.useState(""),[M,q]=l.useState(""),s=(z=c.vitals)==null?void 0:z.notice,E=!((W=c.vitals)!=null&&W.unconscious),L=c.items.filter(v=>v.medicine&&v.place==="hands"&&!v.reserved&&!v.incoming),S=c.items.find(v=>v.defibrillator&&v.place==="hands"&&!v.reserved&&!v.incoming),P=(O=c.requests)==null?void 0:O.some(v=>!v.incoming);l.useEffect(()=>{if(j?.detailed&&!hasScanner)C(void 0)},[j,hasScanner]);async function F(v,$){f(!0),x(!1),C(void 0),u(""),d("");try{const A=await Te(n,v,$);v==="virology"&&u(A?.studied?"Исследование началось. Через "+A.seconds+" секунд откройте «Вирусология · Вакцины».":A?.made?"Готово 3 дозы. Прививку можно сделать в разделе «Здоровье».":"Прививка сделана. Защита действует 5 минут."),v==="rest"&&u(A?.tired?"Сон не идёт. Стало лишь немного легче.":"Вы отдохнули. Боль от ушибов утихла."),v==="traits"&&u(A?.changed?A.risk?"Осложнение · "+A.risk:"Мутация изменена.":"Запрос закрыт."),v==="illness"&&A?.treated&&u("Болезнь вылечена. Иммунитет действует 5 минут."),v==="service_prosthesis"&&A?.serviced&&u("Протез отремонтирован. Повторите осмотр."),v==="operation"&&u(A?.done?"Операция завершена. Повторите сканирование.":A?.bleed?"Операция прервана. Перевяжите рану!":A?.stopped?"Операция отменена.":""),v==="finish"&&u("Реанимация завершена. Персонаж жив."),v==="abort"&&u("Процедура прервана"),v==="diagnose"&&(setPriority(0),C(A)),A?.aid?u(({bandage:"Рана перевязана.",tourniquet:"Жгут наложен на две минуты. Перевяжите рану до его снятия.",bloodbag:"Переливание завершено."})[A.aid]):A?.splint?u("Конечность зафиксирована. Для восстановления тканей нужен регенератор."):v==="inject"&&!A.pending&&u((A.pill?"Таблетка принята":"Инъекция выполнена")+(A.overdose?". Передозировка!":""))}catch(A){d(K(A,"Действие недоступно"))}finally{await w(),f(!1)}}const o=l.useRef(null);return e.jsxs("section",{className:"space-y-2",children:[E&&c.geneticist&&!j&&e.jsx("p",{className:"text-sm",children:"Генетика · возьмите сканер в руку и просканируйте себя или бейдж пациента рядом с работающей медкапсулой."}),E&&e.jsx(VirologyDesk,{data:c.virology,busy:h,act:F}),E&&!m&&c.virology?.medic&&e.jsx(MedicalJournal,{session:n},n+"-"+c.badge+"-"+c.virology.specialist),E&&e.jsx(TraitRequests,{inventory:c,busy:h,act:F}),E&&!m&&c.restWait!=null&&e.jsxs("div",{className:"space-y-1 text-sm",children:[
 e.jsx(k,{type:"button",size:"sm",variant:"secondary",disabled:h||c.restWait>0,onClick:()=>F("rest",{}),children:c.restWait>0?"Отдых через "+c.restWait+" с":"Отдохнуть"}),
 e.jsx("p",{className:"text-slate-300",children:"Помогает при ушибах. Проведите 30 секунд в комнате вне боя. Повторно — через 2 минуты."})]}),c.cuffed&&e.jsx("p",{className:"text-amber-300",children:"Наручники блокируют переходы между комнатами."}),c.vision&&e.jsx("p",{className:"text-amber-300",children:"Всё расплывается. Наденьте очки."}),c.operation&&e.jsx(OperatingRoom,{op:c.operation,busy:h,act:F}),N&&E&&de.createPortal(e.jsx(k,{disabled:h,onClick:()=>{N.close(),p==null||p.go("health"),oe(o.current),F("diagnose",{badge:N.badge})},children:hasScanner?"Сканировать пациента":"Осмотреть пациента"}),N.target),!m&&s&&M!==s.id&&e.jsxs(X,{className:"space-y-2",children:[e.jsxs("p",{role:"status",children:[s.pill?"Таблетка принята · ":"Инъекция выполнена · ",s.name]}),s.overdose&&e.jsx("p",{className:"text-rose-500",children:"Передозировка · токсический урон"}),e.jsx(k,{size:"sm",variant:"ghost",onClick:()=>q(s.id),children:"Скрыть"})]}),E&&e.jsxs(e.Fragment,{children:[!m&&c.rescue&&e.jsx(Le,{attempt:c.rescue,busy:h,act:(v,$)=>void F(v,{attempt:$})},c.rescue.id),!m&&((_=c.requests)==null?void 0:_.map(v=>e.jsxs(X,{className:"space-y-2",children:[e.jsx("p",{role:"status",children:v.incoming?v.pill?v.name+" предлагает таблетку":v.aid?v.name+" предлагает помощь · "+v.aid:v.splint?`${v.name} предлагает наложить шину`:`${v.name} предлагает вам инъекцию`:`Ожидаем согласия · ${v.name}`}),e.jsxs("p",{className:"text-sm",children:["Запрос действует 45 секунд. ",v.aid||v.splint?"Оставайтесь рядом до подтверждения.":v.meds?medNames(v.meds)+(v.pill?" · одна таблетка":" · делений · "+v.dose)+". Оставайтесь рядом. Возможна передозировка.":"Оставайтесь рядом."]}),e.jsxs("div",{className:"flex flex-wrap gap-2",children:[v.incoming&&e.jsx(k,{size:"sm",disabled:h,onClick:()=>void F("accept",{request:v.id}),children:"Согласиться"}),e.jsx(k,{size:"sm",variant:"secondary",disabled:h,onClick:()=>void F(v.incoming?"decline":"cancel",{request:v.id}),children:v.incoming?"Отказаться":"Отменить запрос"})]})]},v.id))),e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsx(k,{size:"sm",variant:"secondary",disabled:h,onClick:()=>x(!0),children:m?"Сканировать пациента":"Диагностика по коду"}),e.jsx(k,{size:"sm",variant:"ghost",disabled:h,onClick:()=>void F("diagnose",{badge:c.badge}),children:hasScanner?"Сканировать себя":"Осмотреть себя"})]}),e.jsx("div",{ref:o}),b&&e.jsx("p",{role:"alert",className:"text-rose-500",children:b}),y&&e.jsx("p",{role:"status",children:y}),e.jsx(U,{open:r,onClose:()=>x(!1),title:"Бейдж пациента",children:r&&e.jsx(xe,{onScan:v=>void F("diagnose",{badge:v})})}),j&&(!j.detailed||hasScanner)&&e.jsxs(X,{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("strong",{children:[j.detailed?"Диагностика · ":"Осмотр · ",j.name]}),e.jsx(k,{size:"sm",variant:"ghost",onClick:()=>C(void 0),children:"Закрыть"})]}),j.appearance&&e.jsx("p",{className:"text-sm",children:j.appearance}),j.detailed&&hasScanner&&c.geneticist&&!j.unconscious&&j.death===void 0&&e.jsx(TraitLab,{session:n,scan:j,inventory:c,refresh:w},j.badge),j.death!==void 0?e.jsxs(e.Fragment,{children:[e.jsx(Pe,{seconds:j.death,disabled:h||!!c.rescue,start:S&&(()=>void F("rescue",{badge:j.badge,id:S.id,revision:S.revision}))},j.badge),j.death>0&&!S&&e.jsx("p",{children:"Возьмите дефибриллятор в руку."})]}):e.jsxs(e.Fragment,{children:[e.jsxs("p",{children:[j.unconscious?"Без сознания":"В сознании"," · на момент осмотра"]}),j.detailed?e.jsxs("div",{className:"grid grid-cols-2 gap-2 text-sm",children:[e.jsxs("span",{children:["Травмы · ",j.trauma]}),e.jsxs("span",{children:["Ожоги · ",j.burns]}),e.jsxs("span",{children:["Кислородный · ",j.hypoxia]}),e.jsxs("span",{children:["Токсический · ",j.toxicity]})]}):e.jsx(SurfaceHealth,{data:j}),j.detailed&&j.blood!=null&&e.jsxs("section",{className:"space-y-1 text-sm",children:[e.jsxs("strong",{children:["Объём крови · ",j.blood,"%"]}),bodyLabels.map((name,i)=>j.bleeding[i]>0?e.jsx("p",{className:"text-rose-300",children:name+" · "+(j.clamped[i]>0?"жгут, осталось "+j.clamped[i]+" с":"потеря "+j.bleeding[i]+"% за 5 с")},name):null)]}),j.detailed&&hasScanner&&j.death===undefined&&e.jsx(AilmentReport,{rows:j.conditions,busy:h,book:c.virology?.book,onStudy:c.virology?.medic?id=>F("virology",{op:"study",badge:j.badge,id}):void 0,onTreat:id=>F("illness",{op:"treat",badge:j.badge,id})}),j.detailed&&hasScanner&&e.jsx(OrganReport,{values:j.organs,surgical:j.surgical}),j.detailed&&hasScanner&&e.jsx(SurgeryOffer,{scan:j,inventory:c,busy:h,act:F}),j.detailed&&hasScanner&&e.jsx(Bionics,{scan:j,inventory:c,busy:h,act:F}),e.jsx(LimbReport,{limbs:j.limbs}),e.jsx(BodyChart,{data:j.wounds,chosen:priority,onSelect:L.length||splint||aid.length?setPriority:null}),j.active&&j.detailed&&hasScanner&&j.courses&&e.jsx(Courses,{values:j.courses}),e.jsx(k,{size:"sm",variant:"secondary",disabled:h,onClick:()=>void F("diagnose",{badge:j.badge}),children:hasScanner?"Повторить сканирование":"Повторить осмотр"}),aid.length>0&&e.jsxs("section",{className:"space-y-2",children:[
aid.some(it=>it.catalogCode!=="bloodbag")&&e.jsxs("label",{className:"block text-sm",children:["Место перевязки или жгута",e.jsxs("select",{className:"w-full rounded-lg bg-slate-800 p-3 text-white",value:priority,onChange:ev=>setPriority(Number(ev.target.value)),children:[e.jsx("option",{value:0,children:"Выберите часть тела"}),bodyLabels.map((name,i)=>e.jsx("option",{value:i+1,children:name},name))]})]}),
aid.map(it=>e.jsx(k,{size:"sm",disabled:h||P||(it.catalogCode==="tourniquet"?priority<3:it.catalogCode==="bandage"&&!priority),onClick:()=>F("inject",{badge:j.badge,id:it.id,revision:it.revision,part:it.catalogCode==="bloodbag"?null:priority}),children:({bandage:"Перевязать рану",tourniquet:"Наложить жгут на конечность · 2 мин",bloodbag:"Перелить кровь"})[it.catalogCode]},it.id)),
e.jsx("p",{className:"text-sm",children:"Жгут даёт время на перевязку. Переливание само по себе не остановит кровотечение."})]}),splint&&e.jsxs("div",{className:"space-y-2",children:[
 e.jsxs("label",{className:"block text-sm",children:["Фиксирующая шина",e.jsxs("select",{className:"w-full rounded-lg bg-slate-800 p-3 text-white",value:priority>=3?priority:0,onChange:ev=>setPriority(Number(ev.target.value)),children:[e.jsx("option",{value:0,children:"Выберите конечность"}),bodyLabels.slice(2).map((name,i)=>e.jsx("option",{value:i+3,children:name},name))]})]}),
 e.jsx(k,{size:"sm",disabled:h||P||priority<3,onClick:()=>F("inject",{badge:j.badge,id:splint.id,revision:splint.revision,part:priority}),children:"Наложить шину"})
 ]}),!L.length&&!splint&&!aid.length&&e.jsx("p",{className:"text-sm",children:"Для первой помощи возьмите в руку бинт, жгут, пакет крови, таблетки, инъектор или шину."}),!!L.length&&e.jsx("p",{className:"text-sm",children:j.badge===c.badge?"Препарат подействует сразу.":j.unconscious?"Пациенту без сознания доступны только инъекции.":"Пациент должен согласиться на лечение."}),L.length>0&&e.jsx("p",{className:"text-sm",children:"Одно деление добавляет 10 с действия каждого компонента. Свыше 30 с по любому компоненту — передозировка и токсический урон."}),L.map(v=>e.jsx(DosePicker,{v,scan:j,self:c.badge===j.badge,blocked:h||P,inject:dose=>void F("inject",{badge:j.badge,id:v.id,revision:v.revision,part:priority||null,dose})},v.revision))]})]})]})]})}function ws({vitals:n}){return e.jsx(SurfaceHealth,{data:n})}const Ee={amber:"bg-amber-400",cyan:"bg-cyan-400",violet:"bg-violet-400"};function Cs({panel:n,busy:c,act:w,close:N}){const[m,p]=l.useState({}),[j,C]=l.useState();async function r(x){const t=await w("probe",x);t&&p(h=>({...h,[x]:t}))}return e.jsxs("section",{className:"space-y-3 rounded-xl bg-slate-950 p-3 text-slate-100",children:[e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsxs("h3",{className:"break-words font-bold",children:["Контроллер · ",n.label]}),e.jsx(k,{variant:"secondary",size:"sm",disabled:c,onClick:N,children:"Отойти"})]}),e.jsxs("p",{className:"text-sm text-slate-300",children:["В руках: ",n.tools.map(x=>$e[x]).join(", ")||"нет подходящих инструментов"]}),e.jsx("p",{className:"text-xs text-slate-300",children:"Цвета одинаковы по всей станции до конца раунда. Разрыв может заблокировать выход."}),He.map(x=>{const t=n.broken.includes(x),h=m[x],f=(j==null?void 0:j.color)===x&&j.revision===n.revision;return e.jsxs("div",{className:"space-y-2 border-t border-slate-700 pt-3",children:[e.jsxs("div",{className:"flex justify-between gap-2 text-sm",children:[e.jsx("strong",{children:Ve[x]}),e.jsxs("span",{children:[t?"Разорван":"Цел",h&&" · "+Be[h]]})]}),e.jsxs("div",{className:"flex items-center gap-1","aria-hidden":!0,children:[e.jsx("div",{className:`h-2 flex-1 rounded-full ${Ee[x]}`}),t&&e.jsx("span",{className:"text-xs text-rose-300",children:"×"}),e.jsx("div",{className:`h-2 flex-1 rounded-full ${Ee[x]}`})]}),e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsx(k,{size:"sm",variant:"secondary",disabled:c||!n.tools.includes("probe"),onClick:()=>void r(x),children:"Проверить"}),t?e.jsx(k,{size:"sm",disabled:c||!n.tools.includes("mend"),onClick:()=>void w("mend",x),children:"Восстановить"}):e.jsx(k,{size:"sm",variant:"danger",disabled:c||!n.tools.includes("cut"),onClick:()=>{f?(C(void 0),w("cut",x)):C({color:x,revision:n.revision})},children:f?"Подтвердить разрыв":"Разорвать"}),f&&e.jsx(k,{size:"sm",variant:"secondary",onClick:()=>C(void 0),children:"Отмена"})]})]},x)})]})}function Ss({map:n}){var x;const c=l.useRef(null),w=Math.min(...n.rooms.map(t=>t.x)),N=Math.min(...n.rooms.map(t=>t.y)),m=new Map(n.rooms.map(t=>[t.id,{x:(ze(ee(t)).x-w)*156,y:(ze(ee(t)).y-N)*108}])),p=Math.max(...n.rooms.map(t=>t.x-w+(t.width??1)))*156,j=Math.max(...n.rooms.map(t=>t.y-N+(t.height??1)))*108,{x:C,y:r}=m.get(n.current??((x=n.rooms[0])==null?void 0:x.id))??{};return l.useEffect(()=>{!c.current||C===void 0||r===void 0||(c.current.scrollLeft=C-c.current.clientWidth/2,c.current.scrollTop=r-c.current.clientHeight/2)},[C,r]),e.jsxs("div",{children:[e.jsx("div",{ref:c,className:"max-h-80 overflow-auto rounded-xl border border-surface-200 bg-slate-950",role:"region","aria-label":"Схема станции",tabIndex:0,children:e.jsxs("div",{className:"relative mx-auto",style:{width:p,height:j,backgroundImage:"radial-gradient(#334155 1px, transparent 1px)",backgroundSize:"12px 12px"},children:[e.jsx("svg",{width:p,height:j,className:"absolute inset-0","aria-hidden":!0,children:n.links.map(t=>{var u,M,q;const h=m.get(t.a),f=m.get(t.b);if(!h||!f)return null;const b=se((u=n.power)==null?void 0:u[t.a])||se((M=n.power)==null?void 0:M[t.b]),d=(q=n.gates)==null?void 0:q[t.id],y=t.locked||(d==null?void 0:d.danger)&&!d.forced;return e.jsx("line",{x1:h.x,y1:h.y,x2:f.x,y2:f.y,stroke:b?"#64748b":y?"#fb7185":t.access?"#fbbf24":"#94a3b8",strokeWidth:"4",strokeDasharray:y||b?"5 4":void 0},t.id)})}),n.rooms.map(t=>{var b,d,y;const h=m.get(t.id),f=n.current===t.id;return e.jsxs("div",{children:[t.cells&&e.jsx("div",{className:"absolute",style:{left:(t.x-w)*156,top:(t.y-N)*108,width:ee(t).width*156,height:ee(t).height*108},children:e.jsx(gs,{box:ee(t),fill:f?"#083344":"#1e293b",stroke:f?"#67e8f9":"#64748b"})}),e.jsxs("div",{"aria-current":f?"location":void 0,title:t.label,style:{left:h==null?void 0:h.x,top:h==null?void 0:h.y,width:t.cells?140:(t.width??1)*156-28,height:t.cells?100:(t.height??1)*108-14},className:`absolute flex overflow-hidden -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-xl border p-2 text-center text-xs font-semibold ${t.cells?"border-transparent text-white":f?"border-cyan-300 bg-cyan-950 text-cyan-50":"border-slate-500 bg-slate-800 text-slate-100"}`,children:[f&&e.jsx(Qe,{size:14,className:"text-cyan-300"}),e.jsx("span",{className:"line-clamp-3 break-all",children:t.label}),((d=(b=n.air)==null?void 0:b[t.id])==null?void 0:d.breached)&&e.jsx("span",{className:"text-rose-300",children:"Пробоина"}),((y=n.power)==null?void 0:y[t.id])&&e.jsx("span",{className:"font-normal text-amber-300",children:n.power[t.id].source!=="grid"&&Ie[n.power[t.id].source]}),!n.current&&e.jsxs("span",{className:"font-normal text-slate-300",children:[t.width??1," × ",t.height??1]})]})]},t.id)})]})}),e.jsx("p",{className:"mt-1 text-xs text-surface-500",children:"Серый — свободно · Жёлтый — нужна ID-карта · Пунктир — нет прохода"})]})}function zs({map:n,rights:c,busy:w,move:N,force:m}){var h,f,b;const p=ae(),[j,C]=l.useState(!!p),r=(h=n.power)==null?void 0:h[n.current??""],x=(f=n.air)==null?void 0:f[n.current??""],t=Ae(n,c);return e.jsxs("div",{className:"space-y-2 border-b border-surface-200 pb-3",children:[e.jsxs("h2",{className:"text-lg font-bold",children:["Вы здесь · ",(b=n.rooms.find(d=>d.id===n.current))==null?void 0:b.label]}),r&&e.jsxs("p",{role:"status",className:r.source==="grid"?"text-primary-500":"text-amber-500",children:["Питание · ",Ie[r.source]," · ",r.percent,"%",r.seconds!==null&&" · Осталось ≈ "+Ge(r.seconds)]}),x&&e.jsx(Ke,{air:x}),e.jsxs("details",{open:j,onToggle:d=>C(d.currentTarget.open),children:[e.jsx("summary",{className:"mb-2 cursor-pointer text-sm font-medium",children:"Карта станции"}),j&&(!p||p.page==="map")&&e.jsx(Ss,{map:n})]}),n.blocked&&e.jsx("p",{role:"status",children:"Ведущий заблокировал перемещение."}),t.length===0&&e.jsx("p",{className:"text-sm",children:"Нет соседних комнат"}),e.jsx("div",{className:"flex flex-wrap gap-2",children:t.map(({room:d,reason:y,canForce:u,forced:M})=>e.jsxs("div",{className:"space-y-1",children:[e.jsx(k,{size:"sm",variant:"secondary",leftIcon:y?e.jsx(Oe,{size:15}):void 0,disabled:w||!!y,onClick:()=>N(d.id),children:y?d.label+" · "+y:"Перейти · "+d.label}),M&&e.jsx("p",{className:"text-xs text-amber-600",children:"Обход автоматики включён"}),u&&m&&e.jsxs("details",{children:[e.jsx("summary",{className:"cursor-pointer text-sm",children:"Инженер · открыть принудительно"}),e.jsx("p",{className:"my-1 text-sm",children:"Воздух начнёт смешиваться. Отключить защиту на 30 секунд и перейти?"}),e.jsxs(k,{disabled:w,size:"sm",onClick:()=>m(d.id),children:["Открыть и перейти · ",d.label]})]})]},d.id))})]})}function cookingPlan(book,goal,count){
 const stock={...book.stock},todo=[],missing={};
 for(const job of book.jobs)stock[job.code]=(stock[job.code]||0)+job.count*book.items[job.code].yield;
 function requirePart(code,units,path){
   const take=Math.min(stock[code]||0,units);stock[code]=(stock[code]||0)-take;units-=take;
   if(!units)return;
   const item=book.items[code];
   if(!item?.steps||path.includes(code)){missing[code]=(missing[code]||0)+units;return}
   const runs=Math.ceil(units/item.yield);
   expand(code,runs,[...path,code]);
   stock[code]+=runs*item.yield-units;
 }
 function expand(code,runs,path){
   const item=book.items[code];
   for(const [part,n] of Object.entries(item.parts))requirePart(part,n*runs,path);
   const max=Math.min(5,Math.floor(10/item.yield));
   for(let left=runs;left>0;left-=max)todo.push({code,count:Math.min(max,left)})
 }
 expand(goal,count,[goal]);return {todo,missing}
}
function KitchenChallenge({job,machine,busy,blocked,title,advance}){
 const [mode,setMode]=l.useState("idle"),[answer,setAnswer]=l.useState(""),needle=l.useRef(null);
 const target=job.rev.slice(0,8).match(/../g).map(hex=>parseInt(hex,16)%3);
 const heat=["stove","grill","fryer","microwave","candy","fridge"].includes(machine.type);
 const moves=machine.type==="sink"?["Промыть","Встряхнуть","Слить"]:job.code==="dough"?["Сложить","Прижать","Повернуть"]:machine.type==="processor"?["Смешать","Взбить","Измельчить"]:["Нарезать","Собрать","Перевернуть"];
 const step=answer.length,hits=target.filter((n,i)=>String(n)===answer[i]).length;
 l.useEffect(()=>{
   if(mode!=="preview")return;
   const timer=setTimeout(()=>setMode("play"),3500);
   return ()=>clearTimeout(timer)
 },[mode]);
 l.useEffect(()=>{
   if(!heat||mode!=="play"||step===4)return;
   let frame;
   const start=performance.now();
   function draw(now){
     if(!needle.current)return;
     const pos=1-Math.abs(1-((now-start)/1500)%2);
     needle.current.style.left=(pos*100)+"%";
     frame=requestAnimationFrame(draw)
   }
   frame=requestAnimationFrame(draw);
   return ()=>cancelAnimationFrame(frame)
 },[step,mode,heat]);
 const button=(label,fn,disabled=false)=>e.jsx(k,{size:"sm",type:"button",disabled:busy||disabled,onClick:fn,children:label},label);
 const row="flex flex-wrap gap-2";
 if(mode==="idle")return e.jsxs("div",{className:row,children:[
   button(heat?"Поймать температуру":"Повторить движения",()=>setMode(heat?"play":"preview"),!machine.powered),
   button(title,()=>advance(),blocked),
   e.jsx("p",{className:"text-xs",children:"Испытание по желанию. Без него оценка этапа нейтральная. Отличное блюдо даёт на 25% больше сытости, неудачное — на 25% меньше."})
 ]});
 if(mode==="preview")return e.jsxs("div",{role:"status",children:["Запомните порядок",e.jsx("p",{className:"font-bold",children:target.map(i=>moves[i]).join(" → ")})]});
 if(step===4)return e.jsxs("div",{className:"space-y-2",children:[
   e.jsx("p",{role:"status",children:"Попаданий "+hits+" из 4 · "+(hits===4?"отлично":hits===3?"обычно":"неудачно")}),
   button(title,()=>advance(answer),blocked)
 ]});
 return e.jsxs("div",{className:"space-y-2",children:[
   e.jsx("p",{children:(step+1)+" из 4 · "+(heat?"Остановите метку в зелёной зоне":"Повторите порядок")}),
   heat?e.jsxs(e.Fragment,{children:[
     e.jsxs("div",{style:{height:28,position:"relative",background:"#334155",overflow:"hidden",borderRadius:8},children:[
       e.jsx("div",{style:{position:"absolute",height:"100%",width:"33.3333%",left:target[step]*100/3+"%",background:"#059669"}}),
       e.jsx("div",{ref:needle,style:{position:"absolute",top:0,height:"100%",width:5,background:"white",left:"0%",transform:"translateX(-50%)"}},step)
     ]}),
     button("Стоп",()=>setAnswer(answer+Math.min(2,Math.floor(parseFloat(needle.current.style.left)*3/100))))
   ]}):e.jsx("div",{className:row,children:moves.map((label,i)=>button(label,()=>setAnswer(answer+i)))}),
   e.jsx("p",{children:answer.split("").map((a,i)=>heat?(+a===target[i]?"✓":"×"):moves[+a]).join(" · ")})
 ]})
}
function Cookbook({session,zone,anchor,refresh,visit,visible}){
 const [show,toggle]=l.useState(false),[book,update]=l.useState(null),[busy,lock]=l.useState(false),
 [error,fail]=l.useState(""),[note,report]=l.useState(""),[query,search]=l.useState(""),[tab,filter]=l.useState("Все"),
 [goal,choose]=l.useState(""),[count,setCount]=l.useState(1),[now,tick]=l.useState(Date.now()),
 [stars,setStars]=l.useState(()=>{try{const a=JSON.parse(localStorage.getItem("kitchen-favorites")||"[]");return Array.isArray(a)?a:[]}catch{return []}});
 const generation=l.useRef(0),editing=l.useRef(false),scope=zone?{zone}:{object:anchor};
 function star(code){const list=stars.includes(code)?stars.filter(id=>id!==code):[...stars,code];setStars(list);try{localStorage.setItem("kitchen-favorites",JSON.stringify(list))}catch{}}
 async function loadBook(full=false){
  const n=++generation.current;
  try{
   const data=await ce(session,"cook",{...scope,op:full?"book":"refresh"});
   if(n!==generation.current)return;
   const stamp=Date.now();
   update(prev=>({...prev,...data,jobs:data.jobs.map(job=>({...job,until:stamp+job.seconds*1000}))}));tick(stamp)
  }catch(err){if(n===generation.current){fail(K(err,"Кухня недоступна"))}}
 }
 l.useEffect(()=>{
  if(!show||!visible)return;
  fail("");loadBook(true);
  const poll=setInterval(()=>{if(!document.hidden&&!editing.current)loadBook(false)},12000);

  const timer=setInterval(()=>tick(Date.now()),1000);
  return ()=>{++generation.current;clearInterval(poll);clearInterval(timer)}
 },[show,visible,session,zone,anchor]);
 async function act(action,params){
  if(editing.current)return;editing.current=true;lock(true);fail("");report("");++generation.current;
  try{
    const reply=await ce(session,action,{...scope,...params});
    if(action==="fill_water")report("Бутылка воды в руке");
    if(action==="cook"){
     const where=book.machines.find(m=>m.id===reply.machine);
     report(reply.finished?(reply.quality>0?"Отлично! ":reply.quality<0?"Неудачно. ":"")+(where?.type==="sink"?"Промытый рис в руке":"Готово · "+where?.label+". Блюдо лежит внутри."):"Этап запущен · "+where?.label);
    }
    await refresh()
  }catch(err){fail(K(err,"Не удалось выполнить действие"))}
  finally{await loadBook(!book?.items);editing.current=false;lock(false)}
 }
 const btn=(title,fn,off=false,primary=false,key=title)=>e.jsx(k,{type:"button",size:"sm",disabled:busy||off,variant:primary?"primary":"secondary",onClick:fn,children:title},key);
 const panel="space-y-2 rounded-xl border border-surface-200 p-3";
 const flex="flex flex-wrap items-center gap-2";
 const heading=e.jsxs("div",{className:flex,children:[btn(show?"Свернуть книгу":"Книга рецептов",()=>toggle(!show),false,true),show&&btn("Обновить",()=>{fail("");loadBook(true)})]});
 if(!show)return heading;
 const alert=error&&e.jsx("p",{role:"alert",className:"text-error-500",children:error});
 if(!book?.items)return e.jsxs("section",{className:panel,children:[heading,alert,!error&&"Загружаем рецепты…"]});
 const {items,stock,machines,jobs}=book;
 const name=type=>KitchenModels.find(m=>m.code===type)?.label||"Прибор";
 const available=(type)=>machines.some(m=>m.type===type&&m.powered);
 const free=type=>machines.some(m=>m.type===type&&m.powered&&!jobs.some(j=>j.machine===m.id&&j.until>now));
 const ready=(code,n)=>Object.entries(items[code].parts).every(([part,q])=>(stock[part]||0)>=q*n);
 const launchable=(code,n)=>ready(code,n)&&items[code].steps.every(available)&&free(items[code].steps[0]);
 const select=code=>{choose(code);setCount(1);report("");fail("")};
 const item=items[goal],plan=item&&cookingPlan(book,goal,count);
 const recipes=Object.keys(items).filter(id=>items[id].steps);
 const norm=value=>value.toLowerCase().replaceAll("ё","е").trim();
 const shown=recipes.filter(id=>{
   const food=items[id];
   return (tab==="Все"||tab==="Доступные"&&launchable(id,1)||tab==="Избранное"&&stars.includes(id)||tab==="Заготовки"&&["Полуфабрикаты","Бакалея"].includes(food.category))&&
   norm([food.label,food.category,...Object.keys(food.parts).map(part=>items[part]?.label)].join(" ")).includes(norm(query))
 }).sort((a,b)=>items[a].label.localeCompare(items[b].label,"ru"));
 function stage(job){
  const food=items[job.code],machine=machines.find(m=>m.id===job.machine),next=food.steps[job.stage];
  const seconds=Math.max(0,Math.ceil((job.until-now)/1000));
  return e.jsxs("div",{className:panel,children:[
   e.jsx("strong",{children:food.label+" × "+job.count*food.yield}),
   e.jsx("p",{children:machine.label+" · Этап "+job.stage+" из "+food.steps.length+(job.score>0?" · выше нормы":job.score<0?" · ниже нормы":"")}),
   e.jsx(KitchenChallenge,{job,machine,busy,title:!machine.powered?"Нет питания":seconds?"Осталось "+seconds+" с":next?"Далее · "+name(next):"Завершить приготовление",advance:play=>act("cook",{op:"next",id:job.id,rev:job.rev,...(play?{play}:{})}),blocked:!machine.powered||seconds>0||!!next&&!free(next)},job.rev)
  ]},job.id)
 }

 function start(row,index){
   const food=items[row.code],can=launchable(row.code,row.count);
   const missing=food.steps.filter(t=>!available(t));
   const why=missing.length?"Недоступно · "+missing.map(name).join(", "):!ready(row.code,row.count)?"Нужны ингредиенты":!free(food.steps[0])?"Прибор занят":"Начать";
   return e.jsxs("div",{className:panel,children:[
    e.jsx("strong",{children:(index+1)+". "+food.label+" × "+row.count*food.yield}),
    e.jsx("p",{children:food.steps.map(name).join(" → ")}),
    e.jsx("div",{className:"text-sm",children:Object.entries(food.parts).map(([id,num])=>e.jsx("p",{className:(stock[id]||0)>=num*row.count?"text-teal-400":"text-amber-400",children:items[id].label+" · "+(stock[id]||0)+" / "+num*row.count},id))}),
    btn(why,()=>act("cook",{op:"start",product:row.code,count:row.count,id:crypto.randomUUID()}),!can,true)
   ]},row.code+index)
 }
 return e.jsxs("section",{className:"space-y-3 rounded-xl border border-surface-200 p-3 text-sm",children:[
  heading,alert,note&&e.jsx("p",{role:"status",className:"text-teal-400",children:note}),
  e.jsxs("details",{children:[
    e.jsx("summary",{className:"cursor-pointer py-2 font-semibold",children:"Запасы и приборы · "+machines.length}),
    e.jsx("p",{children:"Сначала расходуются целые продукты из открытых приборов и шкафов зоны, затем из рук, карманов и надетого рюкзака. Раздача исключена."}),
    machines.map(m=>e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-surface-200 py-2",children:[
     e.jsx("span",{children:m.label+(!m.powered?" · нет питания":"")}),
     m.type==="sink"?btn("Набрать воду",()=>act("fill_water",{object:m.id,id:crypto.randomUUID()})):e.jsxs("div",{className:flex,children:[
     btn(m.open?"Закрыть":"Открыть",()=>act(m.open?"close":"open",{object:m.id})),
     btn("К прибору",()=>{toggle(false);visit(m.id)})]})]},m.id)),
    e.jsx("p",{className:"py-2",children:Object.entries(stock).filter(([id])=>items[id]).map(([id,q])=>items[id].label+" × "+q).join(" · ")||"Продукты пока недоступны."})
  ]}),
  jobs.length>0&&e.jsxs("section",{className:"space-y-2",children:[e.jsx("h3",{className:"font-bold",children:"На кухне · "+jobs.length}),jobs.map(stage)]}),
  item?e.jsxs(e.Fragment,{children:[
   e.jsxs("div",{className:flex,children:[btn("← К рецептам",()=>select("")),btn(stars.includes(goal)?"★ В избранном":"☆ В избранное",()=>star(goal))]}),
   e.jsx("h3",{className:"text-lg font-bold",children:item.label}),
   e.jsxs("div",{className:flex,children:[btn("−",()=>setCount(count-1),count<=1),e.jsx("strong",{children:"Партий · "+count}),btn("+",()=>setCount(count+1),count>=5||(count+1)*item.yield>10)]}),
   e.jsx("p",{children:"Выход · "+item.yield*count+" шт."+(item.portions?" · Порций "+item.portions*count*item.yield:"")+(item.satiety?" · Сытость +"+item.satiety:"")}),
   Object.keys(plan.missing).length>0&&e.jsx("p",{className:"text-amber-400",children:"Не хватает · "+Object.entries(plan.missing).map(([id,num])=>items[id].label+" × "+num).join(", ")}),
   jobs.some(j=>j.code===goal)&&e.jsx("p",{children:"Это блюдо уже готовится. Ниже можно начать ещё одну партию."}),
   plan.todo.map(start)
  ]}):e.jsxs(e.Fragment,{children:[
    e.jsx("input",{type:"search",value:query,onChange:ev=>search(ev.target.value),"aria-label":"Поиск рецептов",placeholder:"Блюдо или ингредиент",className:"w-full rounded-lg border border-surface-200 bg-surface-50 p-3"}),
    e.jsx("div",{className:flex,children:["Все","Доступные","Заготовки","Избранное"].map(v=>btn(v,()=>filter(v),false,tab===v))}),
    e.jsx("p",{children:shown.length?"Рецептов · "+shown.length:"Нет рецептов. Проверьте фильтр и открытые запасы."}),
    e.jsx("div",{style:{maxHeight:"45dvh",overflowY:"auto"},children:shown.map(id=>e.jsxs("button",{type:"button",className:"block w-full border-b border-surface-200 py-3 text-left",onClick:()=>select(id),children:[
     e.jsx("strong",{children:(stars.includes(id)?"★ ":"")+items[id].label}),
     e.jsx("span",{className:"block text-xs "+(launchable(id,1)?"text-teal-400":"text-surface-500"),children:(launchable(id,1)?"Можно готовить · ":"")+items[id].steps.map(name).join(" → ")})]},id))})
  ]})
 ]})
}
const partTitles={"cold":"Холодильный модуль","bin":"Материальный контейнер","capacitor":"Конденсатор","motor":"Электродвигатель","manipulator":"Манипулятор","laser":"Микролазер","sensor":"Сенсор","filter":"Фильтр"},constructionPlans=[{"code":"console","label":"Исследовательская консоль","capacity":1,"parts":["sensor","manipulator"],"description":"Открывает чертежи по результатам двух анализов."},{"code":"analyzer","label":"Деструктивный анализатор","capacity":1,"parts":["laser","sensor","filter"],"description":"Разбирает образец из руки. Деталь расходуется."},{"code":"protolathe","label":"Протолат","capacity":6,"parts":["laser","manipulator","bin","motor"],"description":"Изготавливает изученные компоненты второго и третьего уровней."},{"code":"factory","label":"Фабрикатор","capacity":6,"parts":["laser","manipulator","bin","sensor"]},{"code":"chem","label":"Химстанция","capacity":6,"parts":["filter","manipulator","bin","sensor"]},{"code":"bed","label":"Медкапсула","capacity":1,"parts":["sensor","manipulator","filter"]},{"code":"fridge","label":"Холодильник","parts":["cold","cold","bin","bin","capacitor"]},{"code":"processor","label":"Кухонный комбайн","parts":["motor","manipulator","manipulator","bin","capacitor"]},{"code":"stove","label":"Кухонная плита","parts":["laser","laser","sensor","bin","capacitor"]},{"code":"grill","label":"Гриль","parts":["laser","laser","sensor","capacitor"]},{"code":"microwave","label":"Микроволновка","parts":["laser","capacitor"]},{"code":"fryer","label":"Фритюрница","parts":["laser","filter","bin","capacitor"]},{"code":"candy","label":"Кондитерский аппарат","parts":["manipulator","manipulator","laser","cold","bin"]}];
function RepairPanel({faults,rights,hands,busy,run,hasProbe}){
 if(!faults?.length)return null;
 const ready=hands.filter(item=>!item.reserved&&!item.incoming);
 const mend=ready.some(item=>item.repairKit||item.catalogCode==="mend");
 const causes={sabotage:"Следы диверсии",outage:"Обрыв питания",breach:"Разгерметизация",manual:"Отказ оборудования",overload:"Перегрузка сети"};
 return e.jsxs("section",{className:"rounded-xl border border-amber-500 p-3 space-y-3 text-sm",children:[
  e.jsx("h3",{className:"text-base font-bold text-amber-400",children:"Неисправности в комнате"}),
  faults.map(row=>{
   const missing=(row.access||[]).filter(code=>!rights.includes(code));
   const part=row.part;
   const spare=part&&ready.find(item=>item.catalogCode?.startsWith("part_"+part.type));
   const title=row.label+(row.number?" №"+row.number:"");
   const action=(op,extra={})=>run("maintenance",{object:row.id,fault:row.fault,op,...extra});
   const replacement=part&&partTitles[part.type];
   const button=(label,fn,off=false)=>e.jsx(k,{type:"button",size:"sm",disabled:busy||off,onClick:fn,children:label});
   return e.jsxs("div",{className:"space-y-2 border-t border-surface-200 pt-2",children:[
    e.jsx("h4",{className:"font-semibold break-words",children:title}),
    missing.length?e.jsx("p",{children:"Нужны доступы · "+missing.join(", ")}):
    !row.diagnosed?e.jsxs(e.Fragment,{children:[
     e.jsx("p",{children:"Прибор остановлен. Возьмите анализатор в руку. Результат проверки увидят и другие игроки в комнате."}),
     button("Провести диагностику",()=>action("diagnose"),!hasProbe&&!ready.some(item=>item.catalogCode==="probe"))
    ]}):e.jsxs(e.Fragment,{children:[
     e.jsx("p",{className:"text-amber-400",children:(causes[row.cause]||"Неисправность")+" · "+(part?replacement+" · ур. "+part.tier:"Сработала защита")}),
     e.jsx("p",{children:part?"Нужны ремкомплект и запчасть того же типа любого уровня. Сломанная деталь будет утилизирована.":"Возьмите ремкомплект в руку. Сброс защиты не требует деталей. Проверьте питание комнаты."}),
     part?button(spare?"Установить · "+spare.label:"Нужна запчасть · "+replacement,()=>{
      if(confirm("Заменить «"+replacement+"» ур. "+part.tier+" на «"+spare.label+"»? Старая деталь не вернётся."))
       action("repair",{piece:spare.id,revision:spare.revision})
     },!spare||!mend):button("Сбросить защиту",()=>action("repair"),!mend)
    ]})
   ]},row.fault)
  })
 ]})
}
const borgLabels={"engineering":"Инженерный борг","medical":"Медицинский борг","security":"Охранный борг","service":"Сервисный борг"};
function RoboticsBench({object,hands,busy,powered,run}){
 const h=l.createElement,data=object.lab.robotics;
 const [module,specialize]=l.useState("engineering");
 const [chip,select]=l.useState(""),[notice,show]=l.useState("");
 const items=hands.filter(it=>!it.reserved&&!it.incoming),cards=items.filter(it=>it.kind==="card");
 const card=cards.find(it=>it.id===chip);
 l.useEffect(()=>{if(chip&&!card)select("")},[chip,card]);
 const parts=data.parts,full=parts.length===4;
 const ready=powered&&!busy;
 async function apply(op,item,person){
  if(op==="connect"&&(!confirm("Установить мозг игрока «"+person.label+"»? Специализация — "+borgLabels[module]+". "+(item?"ID-карта будет встроена в корпус без возможности извлечения.":"Без ID-карты боргу будут доступны только общие проходы и приборы."))))return;
  if(op==="make"&&!confirm("Израсходовать «"+item.label+"», 1 металл и 1 полимер? Лишние уровни компонента не улучшат борга."))return;
  show("");
  const result=await run("borg_build",{op,module,frame:data.revision,token:person?.token,piece:item?.id,revision:item?.revision});
  if(result?.success){
   if(op==="connect")select("");
   show(op==="make"?"Деталь готова и находится в руке.":op==="mount"?"Деталь установлена.":"Борг подключён. Управление передано игроку.")
  }
 }
 return h("details",{className:"rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm text-slate-100"},
  h("summary",{className:"cursor-pointer font-semibold text-teal-400"},"Робототехника · корпус "+parts.length+"/4"),
  h("div",{className:"mt-3 space-y-3"},
   !data.unlocked?h("p",null,"Откройте на консоли робототехнику второго уровня. Изучите электродвигатель и манипулятор первого уровня."):
   h(l.Fragment,null,
    !powered&&h("p",{className:"text-amber-400"},"Нет питания"),
    notice&&h("p",{role:"status",className:"text-teal-400"},notice),
    !full&&h("p",null,"Возьмите компонент в руку. На каждую деталь нужен 1 металл и 1 полимер из протолата. Корпус общий для всей комнаты."),
    data.plans.map(plan=>{
     const done=parts.includes(plan.code),part=items.find(it=>it.catalogCode===plan.code);
     const input=items.filter(it=>[1,2,3].some(t=>t>=plan.tier&&it.catalogCode==="part_"+plan.family+t)).sort((a,b)=>a.catalogCode.localeCompare(b.catalogCode))[0];
     return h("div",{key:plan.code,className:"space-y-2 border-t border-slate-700 pt-2"},
      h("p",{className:done?"text-teal-400":"font-medium"},plan.caption+(done?" · установлено":"")),
      !done&&!part&&h("p",{className:"text-xs text-slate-300"},partTitles[plan.family]+" · от ур. "+plan.tier),
      !done&&(part||input)&&h(k,{size:"sm",type:"button",disabled:!ready||!part&&(object.factory.metal<1||object.factory.polymer<1),onClick:()=>apply(part?"mount":"make",part||input)},part?"Установить":"Изготовить из детали «"+input.label+"»")
     )
    }),
    full&&h(l.Fragment,null,
     h("strong",null,"Мозговой интерфейс"),
     h("label",{className:"block"},"Специализация",h("select",{disabled:busy,"aria-label":"Специализация борга",className:"mt-1 w-full rounded-lg bg-slate-800 p-3",value:module,onChange:ev=>specialize(ev.target.value)},
      Object.entries(borgLabels).map(([id,label])=>h("option",{value:id,key:id},label)))),
     h("p",{className:"text-slate-300"},({engineering:"Диагностика и ремонт приборов",medical:"Сканирование и первая помощь",security:"Защита участников боя и отпор зомби",service:"Доставка готовых блюд"})[module]),
     h("p",null,"После окончания реанимации игрок может дать согласие во вкладке «Здоровье». Связь со всей станцией действует три минуты."),
     h("p",null,"Чтобы дать боргу доступы, возьмите запасную ID-карту в руку. Встроенную карту нельзя извлечь."),
     cards.length>0&&h("label",null,"ID-карта",h("select",{className:"mt-1 w-full rounded-lg bg-slate-800 p-3",value:card?.id||"",onChange:ev=>select(ev.target.value)},
      h("option",{value:""},"Без карты"),cards.map((v,i)=>h("option",{key:v.id,value:v.id},v.label+" · "+(i+1))))),
     data.candidates?.length?data.candidates.map(c=>h(k,{key:c.token,type:"button",disabled:!ready||!!chip&&!card,onClick:()=>apply("connect",card,c)},"Установить мозг · "+c.label)):h("p",{role:"status"},"Пока никто не дал согласия.")
    )
   )
  )
 )
}
function BorgTasks({data,action}){
 const h=l.createElement,crew=data.crew||[];
 if(data.module==="medical")return h(l.Fragment,null,
  h("p",null,"Встроенный сканер показывает состояние пациента. Первая помощь снимает до 10 единиц более сильного повреждения — травм или ожогов."),
  !crew.length&&h("p",null,"В комнате нет пациентов."),
  crew.map(p=>h("div",{key:p.id,className:"space-y-2"},h("strong",null,p.label),
   h("div",{className:"flex flex-wrap gap-2"},action("Сканировать · −5%","scan",p.id,null,data.charge<5),action("Первая помощь · −20%","aid",p.id,null,data.charge<20)))));
 if(data.module==="security")return h(l.Fragment,null,
  h("p",null,"В бою можно прикрыть участника до следующего удара или начала его хода. Вне боя можно отбиваться от зомби."),
  !crew.length&&!data.threats.length&&h("p",null,"В комнате спокойно."),
  crew.map(p=>h("div",{key:p.id},p.guarded?p.label+" · под защитой":action("Прикрыть · "+p.label+" · −15%","guard",p.id,null,data.charge<15))),
  data.threats.map(p=>action("Отбить атаку зомби · "+p.label+" · −10%","repel",p.id,null,data.charge<10)));
 if(data.module==="service")return h(l.Fragment,null,
  data.tray?h(l.Fragment,null,
   h("strong",null,"На подносе · "+data.tray),
   h("p",null,"Передайте блюдо в свободный карман игрока в этой комнате."),
   !crew.length&&h("p",null,"Рядом нет получателей."),
   h("p",null,"Также можно оставить блюдо в открытом шкафу со свободным местом."),
   (data.cupboards||[]).map(box=>action("Оставить · "+box.label,"store",box.id)),
   crew.map(p=>h("div",{key:p.id},p.free?action("Передать · "+p.label+" · −5%","deliver",p.id,null,data.charge<5):p.label+" · карманы заняты"))
  ):h(l.Fragment,null,
   h("p",null,"Для доставки возьмите одно готовое однопорционное блюдо из открытого доступного контейнера."),
   !data.food.length&&h("p",null,"Подходящих блюд в комнате нет."),
   data.food.map(d=>action("Взять · "+d.label+" · "+d.source+" · −5%","collect",d.id,null,data.charge<5,d.revision))
  )
 );
 return h(l.Fragment,null,
  h("h4",{className:"font-semibold"},"Обслуживание"),
  data.devices.length?data.devices.map(d=>h("div",{key:d.id,className:"space-y-2"},
   h("p",null,d.label),d.diagnosed&&d.spare?h("p",null,"Нужна замена. Передайте инженеру название детали — "+(partTitles[d.spare]||"неизвестно")+"."):
   action(d.diagnosed?"Починить · −20%":"Проверить · −5%",d.diagnosed?"repair":"diagnose",d.id,d.fault,data.charge<(d.diagnosed?20:5))
  )):h("p",null,"Доступных поломок нет."))
}
const borgNodes={drive:"Привод",tools:"Рабочий модуль",charger:"Зарядный разъём"};
const borgSpare={drive:"motor",tools:"manipulator",charger:"capacitor"};
function BorgCondition({row}){
 const h=l.createElement;
 return h("div",{className:"space-y-1 text-sm"},
  h("p",{className:row.hull===0?"font-semibold text-rose-300":"text-slate-200"},"Корпус · "+row.hull+"%"+(row.hull===0?" · Отключён до ремонта":"")),
  h("div",{className:"h-1.5 overflow-hidden rounded-full bg-slate-700"},h("div",{className:row.hull>25?"h-full bg-teal-400":"h-full bg-rose-500",style:{width:row.hull+"%"}})),
  row.faults?.length>0&&h("p",{className:"break-words text-amber-400"},"Неисправности · "+row.faults.map(id=>borgNodes[id]).join(", "))
 )
}
function BorgService({row,hands,busy,rights,run}){
 const h=l.createElement,[draft,write]=l.useState(""),[note,show]=l.useState("");
 const items=hands.filter(it=>!it.reserved&&!it.incoming),held=code=>items.find(it=>it.catalogCode===code);
 const kit=held("mend"),probe=held("probe"),emulator=held("law_emulator");
 const act=async(op,item,area)=>{
  if(busy)return;
  if(op==="emulate"&&!confirm("Установить нулевой закон боргу «"+row.label+"»? Эмулятор будет израсходован."))return;
  if(op==="part"&&!confirm("Израсходовать «"+item.label+"» и восстановить узел «"+borgNodes[area]+"»?"))return;
  show("");
  const ok=await run("borg_maintenance",{op,unit:row.unit,chassis:row.chassis,area,piece:item?.id,revision:item?.revision,law:op==="emulate"?draft.trim():undefined});
  if(ok?.success){
   if(op==="emulate")write("");
   show(({patch:"Корпус отремонтирован.",part:"Узел восстановлен.",swap:"Снятый аккумулятор у вас в руке.",emulate:"Нулевой закон установлен.",clean:"Нулевой закон снят."})[op])
  }
 };
 const button=(label,op,item,area,disabled=false)=>h(k,{type:"button",key:area||item?.id||op,size:"sm",disabled:busy||disabled,onClick:()=>act(op,item,area)},label);
 return h("details",{className:"rounded-xl border border-slate-700 p-3 text-sm"},
  h("summary",{className:"cursor-pointer break-words font-semibold text-teal-400"},row.label+" · "+borgLabels[row.module]+" · "+row.hull+"%"),
  h("div",{className:"mt-3 space-y-3"},
   h(BorgCondition,{row}),
   note&&h("p",{role:"status",className:"text-teal-400"},note),
   (row.hull<100||row.faults.length>0)&&!kit&&h("p",null,"Для ремонта возьмите ремкомплект в руку."),
   row.hull<100&&kit&&button("Починить корпус · +25%","patch"),
   row.faults.map(area=>{
    const f=borgSpare[area],part=[1,2,3].map(t=>held("part_"+f+t)).find(Boolean);
    return h("div",{key:area,className:"space-y-1"},h("p",null,borgNodes[area]+" · нужен "+partTitles[f].toLowerCase()),
     kit&&part&&button("Установить · "+part.label,"part",part,area))
   }),
   h("p",null,"Заряд · "+row.charge+"%"),
   row.charge<100&&h("p",null,"Для замены возьмите более заряженный аккумулятор. Старый останется в руке."),
   items.filter(it=>it.catalogCode==="cell"&&it.borgCharge>row.charge).map(it=>button("Заменить · "+it.borgCharge+"%","swap",it)),
   probe&&rights.includes("Наука")&&button("Проверить и снять подмену законов","clean",probe),
   emulator&&h("div",{className:"space-y-2 border-t border-slate-700 pt-2"},
    h("label",null,"Нулевой закон",h("textarea",{rows:3,maxLength:240,className:"mt-1 w-full rounded-lg bg-slate-800 p-3 text-white",value:draft,onChange:ev=>write(ev.target.value.replace(/[\r\n\t]+/g," "))})),
    h("p",null,"Действует только на этого борга. Приоритет выше остальных законов. Эмулятор одноразовый."),
    button("Установить закон","emulate",emulator,undefined,!draft.trim())
   )
  )
 )
}
function BorgTargets({rows,busy,move}){
 const h=l.createElement;
 return h("section",{className:"space-y-3 rounded-xl border border-slate-700 p-3 text-sm"},
  h("h4",{className:"font-semibold"},"Борги в комнате"),
  h("p",null,"Удар стоит 1 очко действия. Корпус теряет 25 прочности. При ударе по узлу он ломается, а корпус теряет 10."),
  rows.map(row=>h("details",{key:row.unit,className:"space-y-2"},
   h("summary",{className:"cursor-pointer break-words"},row.label+" · "+borgLabels[row.module]+" · "+row.hull+"%"),
   h("div",{className:"flex flex-wrap gap-2"},Object.entries({hull:"Корпус",...borgNodes}).map(([area,name])=>
    h(k,{type:"button",key:area,size:"sm",variant:"danger",disabled:busy||!row.hull||row.faults.includes(area),onClick:()=>move("borg_attack",{unit:row.unit,chassis:row.chassis,area})},name)))
  ))
 )
}
function BorgControls({session,data,badge,refresh}){
 const h=l.createElement,[busy,lock]=l.useState(false),[error,fail]=l.useState(""),[note,show]=l.useState("");
 const faults=data.faults||[];
 const active=data.mode==="active",waiting=data.mode==="waiting",law=data.law;
 async function act(op,target,fault,revision){
  if(busy||op==="shutdown"&&!confirm("Отключиться от корпуса? Корпус, карта и содержимое подноса будут потеряны."))return;
  lock(true);fail("");show("");
  try{
   const r=await ce(session,"borg_drive",{op,target,fault,badge,token:data.token,revision,version:law.version});
   if(op==="scan")show("Осмотр · "+r.name+" · травмы "+r.trauma+", ожоги "+r.burns+", нехватка кислорода "+r.hypoxia+", отравление "+r.toxicity+", кровь "+r.blood+"%"+(r.bleeding?" · кровотечение":""));
   if(op==="aid")show(r.name+" · повреждения уменьшены на "+r.healed);
   if(op==="store")show("Блюдо оставлено в шкафу.");
   if(op==="deliver")show("Блюдо передано.");
  }catch(err){fail(K(err,"Действие недоступно"))}
  finally{try{await refresh()}finally{lock(false)}}
 }
 function action(label,op,target,fault,disabled=false,revision){
  return h(k,{key:op+(target||""),size:"sm",type:"button",variant:op==="shutdown"?"secondary":"primary",
   disabled:busy||disabled||op!=="shutdown"&&op!=="ack"&&data.wait>0,onClick:()=>act(op,target,fault,revision)},label)
 }
 return h("section",{className:"space-y-3 rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm text-slate-100"},
  h("h3",{className:"font-semibold text-teal-400"},active?borgLabels[data.module]+" · "+data.room:"Возвращение в роли борга"),
  active&&h(BorgCondition,{row:data}),
  law.zero&&h("p",{className:"break-words rounded-lg border border-amber-500 p-2 text-amber-300"},"Нулевой закон · "+law.zero+" · Высший приоритет"),
  h("details",{open:!active||law.pending,key:law.version||"standard"},
   h("summary",{className:"cursor-pointer"},law.personal?"Личные законы · по приоритету":"Законы станции · по приоритету"),
   h("ol",{className:"list-decimal space-y-1 pl-5"},law.rules.map((rule,i)=>h("li",{className:"break-words",key:i},rule)))),
  error&&h("p",{role:"alert",className:"text-rose-300"},error),
  active? h(l.Fragment,null,
   law.pending?h(l.Fragment,null,h("p",{role:"status",className:"text-amber-400"},"Перед продолжением прочтите действующие законы."),action("Законы прочитаны","ack")):
   data.hull===0?h("p",{role:"status"},"Позовите члена экипажа с ремкомплектом. После ремонта вы снова сможете управлять этим корпусом."):
   h(l.Fragment,null,
    note&&h("p",{role:"status",className:"text-teal-400"},note),
    h("p",null,"Заряд · "+data.charge+"% · "+(data.powered?"Есть питание":"Нет питания")),
    h("p",null,"Доступы · "+(data.rights.join(", ")||"нет")),
    data.wait>0&&h("p",{role:"status"},"Готовность через "+data.wait+" с"),
    data.charge<100&&faults.includes("charger")&&h("p",null,"Попросите экипаж заменить аккумулятор или восстановить разъём."),
    data.charge<100&&data.powered&&!faults.includes("charger")&&action("Подзарядиться · +25%","charge"),
    faults.includes("tools")?h("p",null,"Для рабочего модуля нужен манипулятор."):h(BorgTasks,{data,action}),
    h("h4",{className:"font-semibold"},"Перейти в комнату"),
    h("div",{className:"flex flex-wrap gap-2"},faults.includes("drive")?"Для ремонта привода нужен электродвигатель.":data.paths.length?data.paths.map(t=>action(t.label,"move",t.id)):"Нет доступных переходов")
   ),
   action("Отключиться от корпуса","shutdown")
  ):waiting?h(l.Fragment,null,h("p",{role:"status"},"Ожидание установки мозга · "+data.seconds+" с. Можно отозвать согласие."),action("Отозвать согласие","withdraw")):
   h(l.Fragment,null,h("p",null,"На три минуты разрешить учёному подключить ваш мозг к готовому корпусу на станции. До подключения можно отказаться. Вещи останутся у тела."),action("Согласиться на подключение","offer"))
 )
}
function ScienceStation({object,hands,busy,powered,run}){
 const {lab}=object,analyzing=object.module==="analyzer";
 const [note,notify]=l.useState(""),[wait,setWait]=l.useState(lab.wait);
 l.useEffect(()=>{setWait(lab.wait)},[lab.wait,object.lab_ready]);
 l.useEffect(()=>{
  if(!wait)return;
  const timer=setTimeout(()=>setWait(value=>Math.max(0,value-1)),1000);
  return()=>clearTimeout(timer)
 },[wait]);
 const held=code=>hands.find(i=>!i.reserved&&!i.incoming&&i.catalogCode===code);
 const reason=!powered?"Нет питания":!lab.science?"Наденьте ID-карту с доступом «Наука».":wait?"Прибор будет готов через "+wait+" с":"";
 const rows=lab.projects;
 const disabled=busy||!!reason;
 async function analyze(item){
  if(!confirm("Разобрать «"+item.label+"» для исследования? Образец будет израсходован."))return;
  notify("");
  const result=await run("study_component",{piece:item.id,revision:item.revision});
  if(result)notify(result.title+(result.ready?" · оба образца изучены. Откройте чертежи на консоли.":" · образец изучен. Нужна вторая деталь."))
 }
 async function publish(row){
  notify("");
  const result=await run("publish_components",{branch:row.branch,level:row.level_no});
  if(result?.unlocked)notify(result.title+" · чертежи уровня "+result.level+" открыты на всех протолатах.")
 }
 return e.jsxs("section",{className:"space-y-3 rounded-xl border border-surface-200 p-3 text-sm",children:[
  e.jsx("h4",{className:"font-semibold text-teal-400",children:"Открыто чертежей · "+rows.filter(r=>r.unlocked).length+" из "+rows.length}),
  e.jsx("p",{children:analyzing?"Возьмите образец в руку. Анализ уничтожает деталь. Первый уровень изготовьте на фабрикаторе, второй — на протолате.":"Для каждого направления нужны два разных образца с деструктивного анализатора. Открытые чертежи доступны всей станции до конца раунда."}),
  lab.specialist&&e.jsx("p",{className:"text-xs text-slate-300",children:"Ваша профессия вдвое сокращает перерыв между запусками."}),
  reason&&e.jsx("p",{role:"status",className:"text-amber-400",children:reason}),
  note&&e.jsx("p",{role:"status",className:"text-teal-400",children:note}),
  [...new Set(rows.map(r=>r.branch))].map(branch=>{
   const all=rows.filter(r=>r.branch===branch),next=all.find(r=>!r.unlocked);
   const level=next?.level_no||3,targets=all.filter(r=>r.level_no===level);
   const done=targets.filter(r=>r.studied).length;
   return e.jsxs("div",{className:"border-t border-surface-200 pt-3 space-y-2",children:[
    e.jsx("h5",{className:"font-semibold",children:all[0].title}),
    e.jsx("p",{className:!next||done===2?"text-teal-400":"text-slate-300",children:!next?"Открыты все уровни":("Чертежи уровня "+level+" · образцы "+done+" / 2")}),
    next&&targets.map(row=>{
     const item=held(row.sample),name=partTitles[row.family];
     return e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[
      e.jsx("span",{children:name+" · ур. "+(level-1)}),
      row.studied?e.jsx("span",{className:"text-teal-400",children:"Изучено"}):
      analyzing&&item?e.jsx(k,{type:"button",size:"sm",disabled,onClick:()=>analyze(item),children:"Исследовать"}):
      e.jsx("span",{className:"text-amber-400",children:analyzing?"Нужна деталь в руке":"Нужен образец"})
     ]},row.sample)
    }),
    next&&done===2&&(analyzing?e.jsx("p",{children:"Откройте чертежи на исследовательской консоли."}):e.jsx(k,{type:"button",size:"sm",disabled,onClick:()=>publish(next),children:"Открыть чертежи · ур. "+level})),
    !next&&e.jsx("p",{className:"text-xs text-slate-300",children:targets.map(row=>partTitles[row.family]).join(" · ")})
   ]},branch)
  })
 ]})
}
function ScienceNav({group,selected,rights,busy,visit}){
 if(!group||!group.items.some(row=>row.science))return null;
 return e.jsx("nav",{"aria-label":"Научная зона",className:"flex flex-wrap gap-2",children:group.items.map(row=>
  e.jsx(k,{type:"button",size:"sm",variant:row.id===selected?"primary":"secondary",disabled:busy||!row.enabled||row.id===selected||(row.access||[]).some(a=>!rights.includes(a)),onClick:()=>visit(row.id),children:row.label},row.id)
 )})
}
function RoomConstruction({items,built,rights,room,active,deploy,visit}){
 if(!Array.isArray(built))return null;
 const usable=code=>items.find(row=>row.catalogCode===code&&row.place==="hands"&&!row.reserved&&!row.incoming);
 const kit=usable("frame_kit"),tool=usable("mend");
 const missing=(kit?.frameAccess||[]).filter(code=>!rights.includes(code));
 const canRestore=kit?.packedFrame&&constructionPlans.find(plan=>plan.code===kit.framePlan);
 const blocked=!active||!kit||!tool||!room||!!missing.length;
 const carrying=!!kit||items.some(row=>row.catalogCode==="frame_kit"&&!row.incoming);
 if(!built.length&&!carrying&&!tool)return null;
 const title=room?.label||"Текущая комната";
 return e.jsxs("section",{className:"rounded-xl border border-surface-200 p-3 space-y-3",children:[
  e.jsxs("h3",{className:"font-semibold break-words",children:["Строительство · ",title]}),
  (carrying||tool)&&e.jsxs("div",{className:"space-y-2 text-sm",children:[
   e.jsx("p",{children:!carrying?"На фабрикаторе изготовьте комплект каркаса за 3 ед. металла и 2 ед. полимера.":!kit||!tool?"Возьмите в руки комплект каркаса и ремкомплект.":missing.length?"Нужна ID-карта с доступами · "+missing.join(", "):kit.packedFrame?
    kit.label+". "+(canRestore?"Для сборки нужны все снятые детали в надетом рюкзаке. ":"")+"Доступы · "+(kit.frameAccess?.join(", ")||"для всех"):
    "Новый каркас будет доступен всем в комнате. После установки выберите чертёж и вложите детали."}),
   canRestore&&e.jsx(k,{type:"button",size:"sm",disabled:blocked,onClick:()=>{
    if(confirm("Собрать «"+canRestore.label+"» в комнате «"+title+"» из снятых деталей?"))
     deploy({room:room.id,piece:kit.id,revision:kit.revision,restore:true})
   },children:"Собрать заново · "+canRestore.label}),
   carrying&&e.jsx(k,{type:"button",size:"sm",variant:canRestore?"secondary":"primary",disabled:blocked,onClick:()=>{
    if(confirm("Установить каркас в комнате «"+title+"»? "+(kit.packedFrame?"Детали останутся у вас. Доступы сохранятся.":"Будет израсходован один комплект каркаса. Ремкомплект останется в руке.")))
     deploy({room:room.id,piece:kit.id,revision:kit.revision})
   },children:canRestore?"Установить только каркас":"Установить каркас"})
  ]}),
  built.length>0&&e.jsxs("div",{className:"space-y-2",children:[
   e.jsx("p",{className:"text-sm",children:"Построено в комнате · "+built.length}),
   e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,145px),1fr))",gap:8},children:built.map(item=>{
    const missing=(item.access||[]).filter(code=>!rights.includes(code));
    return e.jsxs("button",{type:"button",className:"rounded-xl border border-surface-200 p-3 text-left disabled:opacity-60",disabled:!active||!item.enabled||!!missing.length,onClick:()=>visit(item.id),children:[
     e.jsx("span",{className:"block break-words font-semibold",children:item.label+" №"+item.number}),
     e.jsx("span",{className:"block text-xs",children:!item.enabled?"Отключён":missing.length?"Нужны доступы · "+missing.join(", "):"Открыть"})
    ]},item.id)
   })})
  ]})
 ]})
}
function FrameMount({object,hands,used,run,busy}){
 const ready=code=>hands.find(i=>i.catalogCode===code&&!i.reserved&&!i.incoming);
 const kit=ready("frame_kit"),tool=ready("mend");
 if(kit?.packedFrame||!object.opened||object.kind!=="container"||object.module||object.body||object.charger||object.vending||object.factory||object.kitchen||object.assembly)return null;
 const blocked=used>0?"Сначала освободите шкаф.":!tool||!kit?"Возьмите в руки ремкомплект и комплект каркаса.":"После установки выберите чертёж и вложите детали.";
 return e.jsxs("details",{className:"rounded-xl border border-surface-200 p-3 space-y-3 text-sm",children:[
  e.jsx("summary",{className:"cursor-pointer py-2 font-semibold",children:"Построить оборудование"}),
  e.jsx("p",{children:"Изготовьте комплект каркаса на фабрикаторе за 3 ед. металла и 2 ед. полимера. "+blocked}),
  e.jsx(k,{size:"sm",type:"button",disabled:busy||!tool||!kit||used!==0,onClick:()=>{
   if(confirm("Заменить шкаф «"+object.label+"» на монтажный каркас? Комплект будет израсходован. QR-код и доступы сохранятся. Вернуть шкаф нельзя."))
    run("service",{model:"cabinet",op:"mount",piece:kit.id,revision:kit.revision})
  },children:"Установить каркас"})
 ]})
}
function workshopHint(code){
 if(code==="bed")return "Каждый уровень детали выше первого добавляет 15% к скорости подготовки следующей партии доз. В комнате используется самая быстрая из доступных свободных капсул.";
 if(code==="console"||code==="analyzer")return "Каждый уровень детали выше первого добавляет 15% к скорости подготовки прибора к следующему запуску.";
 if(code==="factory"||code==="chem"||code==="protolathe")return "За каждый уровень выше первого материальный контейнер добавляет 4 ячейки, остальные детали добавляют 15% к скорости изготовления по рецептам. Новый станок собирается без запасов материалов.";
 return "За каждый уровень выше первого контейнер добавляет 4 ячейки, конденсатор снижает расход на 15%, остальные детали добавляют 15% скорости.";
}
function workshopChange(model,p,item){
 const diff=Number(item.catalogCode.slice(-1))-p.tier;
 if(p.type==="bin")return "Ячеек "+model.capacity+" → "+(model.capacity+4*diff);
 if(p.type==="capacitor")return diff>0?"Расход энергии снизится":"Расход энергии вырастет";
 return "Скорость "+model.speed+"% → "+(model.speed+diff*15)+"%";
}
function TransportOption({object,model,items,hands,inventory,service,button,stock}){
 const frame=model.code==="frame",count=frame?items.length:model.parts.length;
 if(!object.opened)return null;
 const bag=inventory.find(item=>item.place==="back"&&!item.incoming&&!item.reserved);
 const used=bag?inventory.filter(row=>row.bag===bag.id).reduce((n,row)=>n+(row.size==="medium"?2:1),0):0;
 const free=bag?Math.max(0,6-used):0;
 const reason=hands.length>=2?"Освободите вторую руку для каркаса.":stock?"Израсходуйте материалы и реагенты.":!frame&&items.length?"Освободите прибор.":count&&!bag?"Наденьте рюкзак для деталей.":count>free?"Места в рюкзаке не хватает. Нужно ячеек — "+count+", свободно — "+free+".":"";
 const title=frame?"Забрать каркас":"Разобрать для переноса";
 const note=count?"Каркас займёт свободную руку. Детали отправятся в рюкзак · "+count+" яч.":"Каркас займёт свободную руку.";
 return e.jsxs("div",{className:"border-t border-surface-200 pt-3 space-y-2",children:[
  e.jsx("p",{className:reason?"text-amber-400":"",children:reason||note}),
  button(title,()=>{
   if(confirm(title+"? "+note+" Доступы и личный QR-код сохранятся. Переставить каркас можно с карты.")){
    service("pack",frame?{contents:Object.fromEntries(items.map(row=>[row.id,row.revision]))}:{})
   }
  },!!reason)
 ]})
}
function Workshop({object,items,hands,run,busy,inventory=[]}){
 const model=object.kitchen||object.assembly,frame=model.code==="frame";
 const waiting=object.factory?.queue?.length>0||object.factory?.eta!=null;
 const stock=object.factory?.metal>0||object.factory?.polymer>0||object.reagent_supply>0;
 const [target,select]=l.useState("factory");
 if(!frame&&!model.parts?.length)return null;
 const plan=constructionPlans.find(x=>x.code===target);
 const tool=hands.some(p=>!p.reserved&&!p.incoming&&p.catalogCode==="mend");
 const match=(row,type)=>row.catalogCode?.startsWith("part_"+type);
 const button=(label,action,off=false)=>e.jsx(k,{size:"sm",type:"button",variant:"secondary",disabled:busy||waiting||!tool||!object.opened||off,onClick:action,children:label},label);
 function service(op,params={}){return run("service",{model:model.code,version:model.version,op,...params})}
 const needs=[...new Set(plan.parts)].map(type=>({type,want:plan.parts.filter(t=>t===type).length,have:items.filter(i=>match(i,type)).length}));
 return e.jsxs("details",{open:frame&&object.build_no?true:undefined,className:"rounded-xl border border-surface-200 p-3 space-y-3 text-sm",children:[
  e.jsx("summary",{className:"cursor-pointer py-2 font-semibold",children:frame?"Сборка оборудования":"Обслуживание · "+(model.speed||100)+"% скорости"}),
  !object.opened&&e.jsx("p",{children:"Откройте корпус прибора."}),
  !tool&&e.jsx("p",{children:"Для работы возьмите ремкомплект в руку."}),
  e.jsx("p",{children:workshopHint(frame?target:model.code)}),
  frame?e.jsxs(e.Fragment,{children:[
   e.jsx("select",{"aria-label":"Чертёж",value:target,onChange:ev=>select(ev.target.value),className:"w-full rounded-xl bg-surface-100 p-3",children:constructionPlans.map(p=>e.jsx("option",{value:p.code,children:p.label},p.code))}),
   needs.map(row=>e.jsx("p",{className:row.want===row.have?"text-teal-400":"text-amber-400",children:partTitles[row.type]+" · "+(object.opened?row.have+" / ":"")+row.want},row.type)),
   e.jsx("p",{children:"Положите в каркас только детали по чертежу. Подойдёт любой уровень."}),
   button("Собрать · "+plan.label,()=>service("build",{target}),items.length!==plan.parts.length||needs.some(r=>r.have!==r.want))
  ]}):e.jsxs(e.Fragment,{children:[
   waiting&&e.jsx("p",{className:"text-amber-400",children:"Дождитесь изготовления и поставок."}),
   e.jsx("p",{children:(model.station?"Освободите прибор. ":"Завершите готовку и освободите прибор. ")+"Возьмите сменную деталь во вторую руку. Снятая деталь останется в руке."}),
   model.parts.map((p,slot)=>e.jsxs("div",{className:"space-y-1",children:[
    e.jsx("p",{children:(slot+1)+". "+partTitles[p.type]+" · ур. "+p.tier}),
    hands.filter(i=>!i.reserved&&!i.incoming&&match(i,p.type)&&i.catalogCode!=="part_"+p.type+p.tier).map(i=>button("Установить · "+i.label+" · "+workshopChange(model,p,i),()=>service("swap",{slot,piece:i.id,revision:i.revision}),items.length>0))
   ]},slot)),
   stock&&e.jsx("p",{className:"text-amber-400",children:"Для разборки израсходуйте материалы и реагенты."}),
   button("Разобрать на детали",()=>{if(confirm("Разобрать прибор? Все детали останутся в каркасе. QR-код и доступы сохранятся."))service("strip")},items.length>0||stock)
  ]}),
  e.jsx(TransportOption,{object,model,items,hands,inventory,service,button,stock})
 ]})
}
function CargoDesk({session,device,refresh,embedded=false}){
 const [open,toggle]=l.useState(embedded),[data,set]=l.useState(null),[busy,lock]=l.useState(false),
 [note,report]=l.useState(""),[dept,department]=l.useState("Сервис"),[pack,pick]=l.useState("mixed"),
 [memo,write]=l.useState(""),[now,tick]=l.useState(Date.now()),[tab,select]=l.useState(device?"В работе":"Каталог");
 const pending=l.useRef(false);
 l.useEffect(()=>{if(embedded)send()},[session,embedded]);
 async function send(op="read",params={}){
  if(pending.current)return;
  pending.current=true;lock(true);report("");
  try{
    const result=await ce(session,"cargo",{op,...params,...(device?{object:device}:{})});
    const stamp=Date.now();
    set({...result,stamp});tick(stamp);
    if(op==="request"){write("");select("В работе");report("Заявка отправлена в снабжение")}
    if(op==="claim"||op==="approve"){
      report(op==="approve"?"Заказ оплачен":"Груз получен");
      await refresh()
    }
  }catch(err){report(K(err,"Не удалось обновить заявки"));if(device)set(null)}
  finally{pending.current=false;lock(false)}
 }
 l.useEffect(()=>{
   if(!open||!data?.orders.some(r=>r.state==="paid"&&r.seconds>0))return;
   const timer=setInterval(()=>tick(Date.now()),1000);
   return ()=>clearInterval(timer)
 },[open,data]);
 const btn=(label,click,disabled=false,key=label)=>e.jsx(k,{type:"button",size:"sm",variant:"secondary",disabled:busy||disabled,onClick:click,children:label},key);
 const row="flex flex-wrap items-center gap-2",input="w-full rounded-xl bg-slate-800 p-3 text-white";
 const title=device?"Грузовой терминал":"Заявки в снабжение";
 const current=data?.packs.find(x=>x.code===pack);
 const contents=p=>p.goods.length?Array.from(new Set(p.goods),code=>data.labels[code]+" × "+p.goods.filter(x=>x===code).length).join(", "):"Металл "+p.metal+" · Полимер "+p.polymer;
 function order(r){
   const p=data.packs.find(x=>x.code===r.pack),waiting=r.state==="pending",paid=r.state==="paid";
   const left=Math.max(0,Math.ceil((data.stamp+r.seconds*1000-now)/1000));
   const act=(op,extra={})=>send(op,{id:r.id,rev:r.rev,...extra});
   return e.jsxs("article",{className:"space-y-2 border-t border-slate-600 py-3",children:[
    e.jsx("strong",{children:p.label+" · "+p.price+" кр."}),
    e.jsx("p",{className:"break-words",children:r.dept+" · "+r.name+(r.note?" · "+r.note:"")}),
    e.jsx("p",{children:contents(p)}),
    e.jsx("p",{className:"text-teal-400",children:paid?(left?"До прибытия "+left+" с":"Груз прибыл"):({pending:"На рассмотрении",cancelled:"Отозвана",denied:"Отклонена",done:"Выдано"})[r.state]}),
    waiting&&e.jsxs("div",{className:row,children:[
     device&&btn(data.balance<p.price?"Недостаточно средств":"Оплатить · "+p.price+" кр.",()=>{if(confirm("Оплатить заказ «"+p.label+"» за "+p.price+" кр. из бюджета станции?"))act("approve")},data.balance<p.price),
     device&&btn("Отклонить",()=>act("deny")),
     !device&&r.mine&&btn("Отозвать",()=>act("cancel"))
    ]}),
    paid&&!left&&device&&e.jsx("div",{className:row,children:r.remaining.length?r.remaining.map((code,i)=>btn("В руку · "+data.labels[code],()=>act("claim",{index:i+1}),false,i)):btn("Загрузить в этот фабрикатор",()=>act("claim"))}),
    paid&&!left&&!device&&e.jsx("p",{children:"За выдачей обратитесь в снабжение."})
   ]},r.id)
 }
 const orders=data?.orders.filter(r=>(tab==="В работе")===["pending","paid"].includes(r.state));
 return e.jsxs("section",{className:"space-y-3 rounded-xl border border-surface-200 p-3 text-sm",children:[
  e.jsxs("div",{className:row,children:[embedded?e.jsx("strong",{children:title}):btn(open?"Свернуть · "+title:title,()=>{toggle(!open);if(!open)send()}),open&&btn("Обновить",()=>send())]}),
  open&&note&&e.jsx("p",{role:"status",children:note}),
  open&&busy&&!data&&"Загрузка…",
  open&&data&&e.jsxs(e.Fragment,{children:[
   e.jsx("strong",{children:"Бюджет станции · "+data.balance+" кр."}),
   e.jsx("div",{className:row,children:(device?["В работе","История"]:["Каталог","В работе","История"]).map(t=>btn(t,()=>select(t),tab===t))}),
   tab==="Каталог"?e.jsxs(e.Fragment,{children:[
    e.jsxs("label",{className:"block",children:["Отдел-получатель",e.jsx("select",{className:input,value:dept,onChange:ev=>department(ev.target.value),children:data.departments.map(d=>e.jsx("option",{value:d,children:d},d))})]}),
    e.jsxs("label",{className:"block",children:["Груз",e.jsx("select",{className:input,value:pack,onChange:ev=>pick(ev.target.value),children:data.packs.map(p=>e.jsx("option",{value:p.code,children:p.label+" · "+p.price+" кр."},p.code))})]}),
    e.jsx("p",{children:contents(current)}),
    e.jsx("p",{children:"Доставка за "+current.seconds+" с после оплаты. До трёх заявок на рассмотрении."}),
    e.jsx("input",{className:input,value:memo,maxLength:120,placeholder:"Комментарий к заявке",onChange:ev=>write(ev.target.value)}),
    btn("Отправить заявку",()=>send("request",{id:crypto.randomUUID(),pack,department:dept,note:memo}))
   ]}):e.jsxs(e.Fragment,{children:[
    e.jsx("p",{children:tab==="История"?"Завершённые заявки за последний час":device?"Для новых заявок нажмите «Обновить». Забрать груз можно у любого грузового терминала.":"Здесь видны только ваши заявки. Нажмите «Обновить» для проверки статуса."}),
    orders.length?orders.map(order):"Заявок нет"
   ]})
  ]})
 ]})
}
function RoomScrap({session,room,full,active,refresh,setBusy}){
 const [taken,mark]=l.useState(false),[note,show]=l.useState(""),pending=l.useRef(false);
 async function search(){
   if(pending.current||taken||!active||full)return;
   pending.current=true;setBusy(true);show("");
   try{
     const result=await ce(session,"salvage",{room});
     mark(true);
     show(result.found?"Технический лом в руке. Отнесите его к фабрикатору.":"Эту комнату уже осмотрели. Лома не осталось.");
     if(result.found)await refresh()
   }catch(err){show(K(err,"Не удалось осмотреть комнату"))}
   finally{pending.current=false;setBusy(false)}
 }
 return e.jsxs("div",{className:"space-y-2 rounded-xl border border-surface-200 p-3 text-sm",children:[
  e.jsx("strong",{children:"Сбор сырья"}),
  !taken&&e.jsx("p",{children:"Одна находка на весь экипаж в каждой комнате за раунд. После переработки получите 2 металла и 1 полимер."}),
  !taken&&e.jsx(k,{size:"sm",type:"button",variant:"secondary",disabled:!active||full,onClick:search,children:full?"Освободите руку":"Искать лом в комнате"}),
  !!note&&e.jsx("p",{role:"status",children:note})
 ]})
}
function ScrapTray({factory,hands,powered,busy,run}){
 const [pending,choose]=l.useState("");
 if(!factory.recovery)return null;
 const valid=hands.filter(i=>!i.reserved&&!i.incoming&&Object.hasOwn(factory.recovery,i.catalogCode));
 return e.jsxs("details",{className:"space-y-2 rounded-xl border border-surface-200 p-3 text-sm",children:[
   e.jsx("summary",{className:"cursor-pointer py-2 font-semibold",children:"Переработка · "+valid.length}),
   e.jsx("p",{children:"Возьмите лом или снятый компонент в руку. Переработка уничтожит предмет и пополнит запас этого фабрикатора."}),
   !powered&&e.jsx("p",{children:"Нет питания"}),
   valid.map(i=>{
     const [metal,polymer]=factory.recovery[i.catalogCode];
     const over=factory.metal+metal+(factory.eta!=null?6:0)>999||factory.polymer+polymer+(factory.eta!=null?4:0)>999;
     const selected=pending===i.revision;
     return e.jsxs("div",{className:"space-y-2 border-t border-surface-200 py-2",children:[
       e.jsx("strong",{children:i.label}),
       e.jsx("p",{children:"Металл +"+metal+" · Полимер +"+polymer}),
       over?e.jsx("p",{children:"Нет места с учётом поставки"}):e.jsxs("div",{className:"flex flex-wrap gap-2",children:[
         e.jsx(k,{type:"button",size:"sm",disabled:busy||!powered,onClick:()=>{
           if(!selected)return choose(i.revision);
           choose("");return run("recycle",{id:i.id,itemRevision:i.revision,revision:factory.revision})
         },children:selected?"Подтвердить переработку":"Переработать"}),
         selected&&e.jsx(k,{type:"button",size:"sm",variant:"secondary",onClick:()=>choose(""),children:"Отмена"})
       ]})
     ]},i.id)
   })
 ]})
}
function Vending({session,device,hands,refresh}){
 const [data,set]=l.useState(null),[busy,lock]=l.useState(false),[error,fail]=l.useState(""),[tab,select]=l.useState("Товары"),[now,tick]=l.useState(Date.now());
 const pending=l.useRef(false),wires=["Красный","Жёлтый","Синий"];
 async function send(op="read",params={}){
   if(pending.current)return;
   pending.current=true;lock(true);fail("");
   try{
     const result=await ce(session,"vend",{object:device,op,rev:data?.rev,...params});
     const stamp=Date.now();set({...result,stamp});tick(stamp);
     if(op==="buy"||op==="fill")await refresh()
   }catch(err){fail(K(err,"Автомат недоступен"));set(null)}
   finally{pending.current=false;lock(false)}
 }
 l.useEffect(()=>{send()},[device]);
 const remaining=key=>data?Math.max(0,Math.ceil((data.stamp+1000*data[key]-now)/1000)):0;
 const jam=remaining("blocked"),free=remaining("free"),running=jam+free>0;
 l.useEffect(()=>{if(!running)return;const timer=setInterval(()=>tick(Date.now()),500);return()=>clearInterval(timer)},[running]);
 const row="flex flex-wrap items-center justify-between gap-2";
 const btn=(text,action,off=false,key=text)=>e.jsx(k,{size:"sm",type:"button",variant:"secondary",disabled:busy||off,onClick:action,children:text},key);
 const title=e.jsxs("div",{className:row,children:[e.jsx("strong",{children:data?"На счёте · "+data.balance+" кр.":"Торговый автомат"}),btn("Обновить",()=>send())]});
 if(!data)return e.jsxs("section",{className:"space-y-2",children:[title,busy?"Загрузка…":e.jsx("p",{role:"alert",children:error})]});
 const tabs=data.manage?["Товары","Пополнение","Проводка"]:["Товары","Проводка"];
 const current=tabs.includes(tab)?tab:"Товары";
 function product(p){
   const price=free?0:p.price;
   const item=hands.find(i=>i.catalogCode===p.code&&!i.reserved&&!i.incoming&&!i.eaten);
   const loading=current==="Пополнение";
   const reason=jam?"Блокировка":loading?(p.left>=p.slots?"Полка заполнена":!item?"Нужен товар в руке":""):!p.left?"Распродано":hands.length>=2?"Освободите руку":price&&!data.card?"Нужна своя ID-карта":price>data.balance?"Не хватает кредитов":"";
   return e.jsxs("article",{className:"space-y-2 border-t border-surface-200 py-3",children:[
     e.jsxs("div",{className:row,children:[e.jsx("strong",{children:p.label}),e.jsx("span",{children:"Остаток "+p.left+" / "+p.slots})]}),
     e.jsxs("div",{className:row,children:[
       e.jsx("span",{className:"text-teal-400",children:price?price+" кр.":"Бесплатно"}),
       btn(reason||(loading?"Добавить 1":price?"Купить":"Забрать"),()=>{
         if(loading)return send("fill",{code:p.code,item:item.id,revision:item.revision});
         if(!price||confirm("Купить «"+p.label+"» за "+price+" кр.?"))return send("buy",{code:p.code,price})
       },!!reason)
     ]})
   ]},p.code)
 }
 return e.jsxs("section",{className:"space-y-3 rounded-xl border border-surface-200 p-3 text-sm",children:[
  title,data.note&&e.jsx("p",{role:"status",children:data.note}),
  running&&e.jsx("p",{className:"text-amber-400",children:jam?"Блокировка · "+jam+" с":"Одна бесплатная выдача · "+free+" с"}),
  e.jsx("div",{className:row,children:tabs.map(name=>btn(name,()=>select(name),name===current))}),
  current==="Пополнение"&&e.jsx("p",{children:"Возьмите в руку целый товар обычного качества. За одно действие добавляется одна единица."}),
  current==="Проводка"?e.jsxs(e.Fragment,{children:[
   e.jsx("p",{children:"Держите анализатор и кусачки в руках, затем нажмите «Обновить». Правильный провод даёт одну бесплатную выдачу на 30 с. Ошибка блокирует автомат на 45 с."}),
   running?btn(data.tools.includes("mend")?"Восстановить автомат":"Нужен ремкомплект в руке",()=>send("repair"),!data.tools.includes("mend")):e.jsxs(e.Fragment,{children:[
    e.jsx("p",{children:data.wire==null?"Назначение проводов неизвестно":"Анализатор · провод оплаты — "+wires[data.wire].toLowerCase()}),
    e.jsx("div",{className:row,children:wires.map((color,wire)=>btn(color,()=>{if(confirm("Перерезать провод «"+color+"»?"))send("cut",{wire})},!data.tools.includes("cut")))})
   ]})
  ]}):data.goods.map(product)
 ]})
}
function Es({session:n,inventory:c,refresh:w,onBadge:N}){var Y,R,Z,fe,je,pe,be,ge,ve,ke,ye,Ne;const m=l.useContext(Xe),p=l.useRef(null),j=l.useRef(null),[C,r]=l.useState(!1),[x,t]=l.useState(""),[h,f]=l.useState(),b=x.startsWith("controller:")?x.slice(11):"",[d,y]=l.useState(),[u,M]=l.useState(),[q,s]=l.useState(""),[E,L]=l.useState(!1),[S,P]=l.useState(!1),F=l.useRef(0),o=ae(),z=o==null?void 0:o.reportAccess,W=o==null?void 0:o.showObject;const [knownZones,setKnownZones]=l.useState([]),[activeZone,chooseZone]=l.useState("");
const here=u?.station?.current;
const [repairNote,setRepairNote]=l.useState(null);
l.useEffect(()=>{if(!repairNote)return;const timeout=setTimeout(()=>setRepairNote(null),5000);return()=>clearTimeout(timeout)},[repairNote]);
const nearby=knownZones.filter(zone=>zone.room===here);
const selectedZone=nearby.find(zone=>zone.id===activeZone);
function remember(zone){
 setKnownZones(prev=>[...prev.filter(v=>v.room===zone.room&&v.id!==zone.id),zone]);
}
l.useEffect(()=>{if(here){setKnownZones(prev=>prev.filter(z=>z.room===here));if(activeZone&&!knownZones.some(z=>z.id===activeZone&&z.room===here))chooseZone("")}},[here]);
const building=l.useRef(false);
async function openConstruction(params,id){
 if(!_||building.current)return;
 building.current=true;P(true);s("");F.current++;
 try{
  const response=await ce(n,params?"deploy_frame":"read",params||{object:id});
  if(!response?.object?.id)throw new Error("Обновите карту и выберите прибор");
  F.current++;chooseZone("");f(void 0);y(response);M(response);t(response.object.id);
  if(o)o.go("object");else oe(j.current)
 }catch(error){s(K(error,"Проверьте комнату и снаряжение"))}
 finally{
  try{if(params)await w()}finally{building.current=false;P(false)}
 }
}
function zoneMenu(){
 if(!selectedZone)return null;
 return e.jsxs("section",{className:"space-y-3 rounded-xl border border-surface-200 p-3",children:[
 e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[
 e.jsx("h3",{className:"break-words font-bold",children:selectedZone.label}),
 e.jsx(k,{size:"sm",variant:"ghost",disabled:S,onClick:()=>J("zone:"+activeZone),children:"Обновить"})]}),
 e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,145px),1fr))",gap:8},children:selectedZone.items.map(item=>{
 const need=(item.access||[]).filter(v=>!u.rights.includes(v)),broken=u.malfunctions?.some(row=>row.id===item.id);
 return e.jsxs("button",{type:"button",className:"rounded-xl border border-surface-200 p-3 text-left disabled:opacity-60",disabled:!_||!item.enabled&&!broken||!!need.length,"aria-pressed":x===item.id,onClick:()=>J(item.id,false,activeZone),children:[
 e.jsx("span",{className:"block break-words font-semibold",children:item.label}),
 e.jsx("span",{className:"block text-xs",children:broken?"Неисправность":!item.enabled?"Отключён":need.length?"Нужны доступы · "+need.join(", "):x===item.id?"Выбран":"Открыть"})]},item.id)
 })})]})
}
l.useEffect(()=>z==null?void 0:z(u),[u,z]),l.useEffect(()=>W==null?void 0:W(!!x||!!selectedZone),[x,W,selectedZone]),l.useEffect(()=>()=>{z==null||z(void 0),W==null||W(!1)},[z,W]);function O(){chooseZone("");t(""),f(void 0),y(void 0),s(""),o==null||o.go("map")}const _=!S&&!!((Y=u==null?void 0:u.station)!=null&&Y.current)&&!((R=c.vitals)!=null&&R.unconscious)&&c.death===void 0,v=l.useCallback(()=>{s(""),r(!0)},[]);l.useEffect(()=>{if(!(!m||!_||C))return m(()=>v),()=>m(null)},[m,_,C,v]);const $=l.useCallback(async()=>{var D;const i=++F.current;try{const I=b?"":x,[H,V]=await Promise.all([ce(n,I?"read":activeZone?"zone":"status",{object:I||null,zone:activeZone||null}),b?he(n,"read",{code:b}):void 0]);if(i!==F.current)return;(D=H==null?void 0:H.station)!=null&&D.combat&&L(!1),f(V),y(I?H:void 0),M(H),H.zone&&remember(H.zone)}catch(I){if(i!==F.current)return;if(activeZone&&!x&&I?.message?.includes("Зона недоступна")){setKnownZones(prev=>prev.filter(z=>z.id!==activeZone));chooseZone("")}y(void 0),M(void 0),f(void 0),t(""),s(K(I,"Объект недоступен"))}},[n,x,b,activeZone]);l.useEffect(()=>{$()},[$,c]);async function A(i,D){s(""),P(!0),F.current++;try{await Ce(n,i,D)}catch(I){s(K(I,"Действие недоступно"))}finally{await w(),await $(),P(!1)}}async function Q(i,D={}){
 s("");P(!0);
 let packed=false;
 try{
  const result=await ce(n,i,{object:x,...D});
  if(i==="study_component"||i==="publish_components"||i==="borg_build"||i==="borg_maintenance")return result;
  if(i==="maintenance"&&D.op==="disrupt"&&result?.success){
   setRepairNote(null);
   setKnownZones(prev=>prev.map(z=>({...z,items:z.items.map(item=>item.id===D.object?{...item,enabled:false}:item)})))
  }
  if(i==="maintenance"&&D.op==="repair"&&result?.success){
   setRepairNote({room:here,label:u?.malfunctions?.find(item=>item.id===D.object)?.label||"Прибор"});
   setKnownZones(prev=>prev.map(z=>({...z,items:z.items.map(item=>item.id===D.object?{...item,enabled:true}:item)})))
  }
  if(i==="service"&&D.op==="pack"&&result?.packed){
   packed=true;F.current++;
   setKnownZones(prev=>prev.map(z=>({...z,items:z.items.filter(item=>item.id!==x)})).filter(z=>z.items.length));
   M(prev=>prev&&({...prev,built:prev.built?.filter(item=>item.id!==x)}));
   O()
  }
 }catch(I){s(K(I,"Действие недоступно"))}
 finally{
  try{
   if(["borg_maintenance","borg_build","study_component","maintenance","recycle","service","take","put","fill_water"].includes(i))await w();
   if(!packed)await $()
  }finally{P(!1)}
 }
}async function te(i,D){if(!h||!b)return null;s(""),P(!0),F.current++;try{const I=await he(n,i,{code:b,revision:h.revision,color:D});return f(I),I.diagnosis}catch(I){return s(K(I,"Контроллер недоступен")),null}finally{await $(),P(!1)}}async function ne(i,D,part){const I=u==null?void 0:u.station.combat;if(!(!I||S)){s(""),P(!0),F.current++;try{const H=await es(n,i,{room:I.room,revision:I.revision,...(["borg_attack","shoot","reload","laser_mode","swap_ammo"].includes(i)?D:{slot:D,part})});L(!H),M(V=>V&&{...V,station:{...V.station,combat:H}})}catch(H){s(K(H,"Ход недоступен"))}finally{await $(),P(!1)}}}async function J(i,D=!1,group=""){var H;r(!1),P(!0),s(""),F.current++;const I=(H=u==null?void 0:u.station)==null?void 0:H.current;if(!I){P(!1),s("Дождитесь загрузки карты");return}try{if(i.startsWith("zone:")){
 const V=await ce(n,"zone",{zone:i.slice(5)});
 f(void 0);y(void 0);M(V);t("");remember(V.zone);chooseZone(V.zone.id)
 }else if(group){
 const V=await ce(n,"read",{object:i,zone:group});
 f(void 0);y(V);M(V);t(i);chooseZone(group)
 }else if(i.startsWith("controller:")){chooseZone("");const V=await he(n,"scan",{code:i.slice(11),from:I});y(void 0),f(V),t(i)}else if(i.startsWith("room:"))f(void 0),await Ce(n,D?"force":"move",{from:I,room:i.slice(5)}),t(""),y(void 0),chooseZone(""),setKnownZones([]),M(await ce(n,"status"));else{const V=await ce(n,"scan",{from:I,object:i});chooseZone("");f(void 0),y(V),M(V),t(i)}}catch(V){s(K(V,"Переход недоступен")),await $()}finally{P(!1)}}async function a(i){if(r(!1),i.startsWith("badge:")){N==null||N(i.slice(6));return}o==null||o.go(i.startsWith("room:")?"map":"object"),await J(i),o||oe(i.startsWith("room:")?p.current:j.current)}const T=c.items.filter(i=>i.place==="hands"),g=d==null?void 0:d.object;return e.jsxs(e.Fragment,{children:[e.jsxs(G,{page:"combat",children:[o&&!E&&!((Z=u==null?void 0:u.station)!=null&&Z.combat)&&e.jsx(X,{children:"Сейчас вы не участвуете в бою."}),E&&!((fe=u==null?void 0:u.station)!=null&&fe.combat)&&e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{role:"status",children:"Бой завершён"}),e.jsx(k,{size:"sm",variant:"ghost",onClick:()=>L(!1),children:"Скрыть"})]}),u?.station?.combat&&T.some(it=>it.catalogCode==="agent_blade"&&!it.reserved&&!it.incoming)&&e.jsx("p",{className:"text-sm text-amber-300",children:"Энергоклинок · +8 травм по персонажу без защиты"}),u?.station?.combat&&c.fieldImplant?.code==="agent_reflex"&&e.jsx("p",{className:"text-sm text-teal-300",children:"Рефлекс · усиленная защита"}),((je=u==null?void 0:u.station)==null?void 0:je.combat)&&e.jsx(Ye,{fight:u.station.combat,busy:S,move:(i,D,part)=>void ne(i,D,part)}),u?.station?.combat?.queue?.[0]?.mine&&u.borgs?.some(row=>row.hull>0)&&e.jsx(BorgTargets,{rows:u.borgs.filter(row=>row.hull>0),busy:S,move:ne})]}),e.jsx(G,{page:"map",children:e.jsxs(X,{className:"space-y-3",children:[(u==null?void 0:u.station)&&e.jsx(Je,{map:u.station,items:c.items,busy:S,run:A}),e.jsx("div",{ref:p}),(u==null?void 0:u.station)&&e.jsx(zs,{map:u.station,rights:u.rights,busy:S,force:i=>void J("room:"+i,!0),move:i=>void J("room:"+i)}),here&&repairNote?.room===here&&e.jsx("p",{role:"status",className:"text-teal-400",children:repairNote.label+" · неисправность устранена"}),here&&u.borgs?.length>0&&e.jsxs("section",{className:"space-y-2",children:[e.jsx("h4",{className:"font-semibold",children:"Борги в комнате"}),u.borgs.map(row=>e.jsx(BorgService,{row,hands:T,busy:!_||!!u.station.combat,rights:u.rights,run:Q},row.unit))]}),here&&e.jsx(RepairPanel,{faults:u.malfunctions,hasProbe:u.hasProbe,rights:u.rights,hands:T,busy:!_||!!u.station.combat,run:Q}),here&&e.jsx(RoomConstruction,{room:u.station.rooms.find(item=>item.id===here),built:u.built,items:c.items,rights:u.rights,active:_&&!u.station.combat,deploy:params=>openConstruction(params),visit:id=>openConstruction(null,id)},here+"build"),here&&_&&e.jsx(Powers,{session:n,inventory:c,refresh:w,visit:id=>{o?.go("object");J(id)}},here),here&&_&&e.jsx(CargoDesk,{session:n},n),here&&e.jsx(RoomScrap,{session:n,room:here,full:T.length>=2,active:_,refresh:w,setBusy:P},here),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("h2",{className:"font-semibold",children:"Карта и объекты"}),e.jsx(k,{size:"sm",disabled:!_,onClick:v,children:"Сканировать код"})]}),(be=(pe=u==null?void 0:u.station)==null?void 0:pe.bodies)==null?void 0:be.map(i=>e.jsxs(k,{size:"sm",variant:"secondary",disabled:S,onClick:()=>{y(void 0),f(void 0),s(""),chooseZone(""),t(i.id),o==null||o.go("object")},children:["Осмотреть · ",i.label]},i.id)),u&&e.jsxs("p",{className:"break-words text-sm",children:["Доступы карты — ",u.rights.join(", ")||"нет",u.manager&&" · Оператор терминала"]}),nearby.map(zone=>e.jsx(k,{size:"sm",disabled:!_,onClick:()=>a("zone:"+zone.id),children:zone.label},zone.id)),o&&x&&e.jsx(k,{onClick:()=>o.go("object"),children:"Вернуться к объекту"})]})}),e.jsxs(G,{page:"object",children:[e.jsx("div",{ref:j}),((selectedZone?.items.some(it=>it.kitchen&&!["counter","sink","frame"].includes(it.kitchen))&&!h)||(!selectedZone&&g?.kitchen&&!["sink","counter","frame"].includes(g.kitchen.code)))&&e.jsx(Cookbook,{session:n,visible:!o||o.page==="object",zone:selectedZone?.id,anchor:selectedZone?undefined:g.id,refresh:async()=>{await w();await $()},visit:id=>selectedZone?J(id,false,selectedZone.id):void 0},selectedZone?.id||g?.id),!g&&zoneMenu(),!g&&d?.faultFocus&&e.jsx(RepairPanel,{hasProbe:d.hasProbe,faults:d.malfunctions?.filter(row=>row.id===d.faultFocus),rights:d.rights,hands:T,busy:!_||!!d.station?.combat,run:Q}),o&&!g&&!h&&(S?e.jsx("p",{children:"Проверяем код…"}):e.jsx(k,{onClick:O,children:"К карте"})),b&&h&&e.jsx("p",{className:"text-sm text-amber-300",children:"Работа с проводкой под напряжением вызывает ожог. Шоковый иммунитет защищает от него."}),b&&h&&e.jsx(Cs,{panel:h,busy:S,act:te,close:O},b),g&&d&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"flex items-center justify-between border-t border-surface-200 pt-2",children:[e.jsx("h3",{className:"break-words font-bold",children:g.build_no?g.label+" №"+g.build_no:g.label}),e.jsx(k,{size:"sm",variant:"ghost",disabled:S,onClick:selectedZone?()=>{t("");y(void 0);s("")}:O,children:selectedZone?"К зоне":"Отойти"})]}),e.jsx(ScienceNav,{group:selectedZone,selected:g.id,rights:d.rights,busy:S,visit:id=>J(id,false,activeZone)}),g.kind==="container"&&!g.body&&T.some(it=>it.catalogCode==="evidence"&&!it.reserved)&&e.jsx(EvidenceLog,{session:n,device:g.id,disabled:S},g.id),g.kitchen&&e.jsx(KitchenInfo,{model:g.kitchen,powered:!se(d.station.power?.[g.room_id])}),e.jsx(DisruptDevice,{object:g,hands:T,run:Q,busy:S}),e.jsx(FrameMount,{object:g,hands:T,used:d.used,run:Q,busy:S},g.id+"mount"),(g.kitchen||g.assembly)&&e.jsx(Workshop,{object:g,items:d.items||[],hands:T,run:Q,busy:S,inventory:c.items},g.id),g.vending?e.jsx(Vending,{session:n,device:g.id,hands:T,refresh:w},g.id):g.kitchen?.code==="sink"?e.jsx(k,{disabled:S||T.length>=2,onClick:()=>Q("fill_water",{id:crypto.randomUUID()}),children:T.length>=2?"Освободите руку":"Набрать бутылку воды"}):g.charger?e.jsx(l.Suspense,{fallback:null,children:e.jsx(Ue,{session:n,station:g.id,items:c.items,refresh:w,powered:!se((ge=d.station.power)==null?void 0:ge[g.room_id])},g.id)}):g.kind==="terminal"?e.jsxs(e.Fragment,{children:[e.jsx("p",{children:"Наденьте свою карту доступа и возьмите изменяемую карту в руку."}),d.cards.map(i=>e.jsxs("div",{className:"space-y-2 border-t border-surface-100 py-2",children:[e.jsx("strong",{children:i.label}),e.jsxs("p",{children:["Доступы карты в руке: ",i.rights.join(", ")||"нет"]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:d.rights.map(D=>{const I=i.rights.includes(D);return e.jsxs(k,{size:"sm",variant:I?"secondary":"primary",disabled:S,onClick:()=>void Q(I?"revoke":"grant",{id:i.id,revision:i.revision,access:D}),children:[I?"Отозвать":"Выдать"," · ",D]},D)})})]},i.id))]}):e.jsxs(e.Fragment,{children:[g.module==="bed"&&e.jsxs("section",{className:"space-y-2 rounded-xl border border-primary-400 p-3",children:[e.jsx("h4",{className:"font-semibold",children:"Осмотр и лечение"}),se((ve=d.station.power)==null?void 0:ve[g.room_id])?e.jsx("p",{children:"Капсула без питания"}):e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"text-sm",children:"Для операции возьмите сканер и хирургический набор, затем отсканируйте бейдж пациента."}),e.jsx(We,{bedside:!0,session:n,inventory:c,refresh:w},g.id)]})]}),g.module==="chem"&&e.jsx(LabDesk,{session:n,device:g.id,hands:T,busy:S,powered:!se(d.station.power?.[g.room_id]),refresh:async()=>{await w();await $()}},g.id+"lab"),g.module==="chem"&&e.jsx(MixingDesk,{session:n,device:g.id,hands:T,busy:S,powered:!se(d.station.power?.[g.room_id]),refresh:async()=>{await w();await $()}},g.id+"mix"),g.lab&&g.module!=="protolathe"&&e.jsx(ScienceStation,{object:g,hands:T,busy:S||!!d.station.combat,powered:!se(d.station.power?.[g.room_id]),run:Q},g.id+"science"),g.lab?.robotics&&g.factory&&e.jsx(RoboticsBench,{object:g,hands:T,busy:S||!!d.station.combat,powered:!se(d.station.power?.[g.room_id]),run:Q},g.id+"borg"),g.factory&&e.jsx(ps,{chemical:g.module==="chem",lathe:g.module==="protolathe",factory:g.factory,busy:S,powered:!se((ke=d.station.power)==null?void 0:ke[g.room_id]),free:g.capacity-(d.used??0),order:i=>{var D;return void Q("order",{recipe:i,revision:(D=g.factory)==null?void 0:D.revision})}}),g.factory&&g.module!=="chem"&&e.jsx(CargoDesk,{session:n,device:g.id,refresh:async()=>{await w();await $()}},g.id+"cargo"),g.factory&&g.module!=="chem"&&e.jsx(ScrapTray,{factory:g.factory,hands:T,powered:!se(d.station.power?.[g.room_id]),busy:S,run:Q},g.id),g.factory&&!g.module&&e.jsx(bs,{factory:g.factory,busy:S,deliver:i=>void Q("deliver",i)}),!g.body&&e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("p",{children:g.lab&&!g.factory?"Корпус прибора":[g.opened?"Открыт":"Закрыт"," · ",d.used," / ",g.capacity]}),e.jsx(k,{size:"sm",variant:"secondary",disabled:S,onClick:()=>void Q(g.opened?"close":"open"),children:g.kitchen||g.lab&&!g.factory?g.opened?"Закрыть":"Открыть":g.opened?"Закрыть контейнер":"Открыть контейнер"})]}),g.opened&&(!g.lab||g.factory)&&e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"text-sm",children:g.body?"Вещи можно забрать в свободную руку. Рюкзак забирается с содержимым.":g.factory?"Заберите готовую вещь в свободную руку.":"Вещи перемещаются через руки. Малый предмет занимает 1 ячейку, средний 2, крупный 3."}),((ye=d.items)==null?void 0:ye.length)===0&&e.jsx("p",{children:g.body?"Вещей не осталось":"Контейнер пуст"}),(Ne=d.items)==null?void 0:Ne.map(i=>e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsxs("span",{children:[i.label,i.mode&&" · "+i.mode,i.remaining!=null?" · Осталось "+i.remaining:" × "+i.quantity," · ",ue[i.size]," яч."]}),e.jsx(k,{size:"sm",disabled:S||T.length>=2,onClick:()=>void Q("take",{id:i.id,revision:i.revision}),children:"Забрать"})]},i.id)),T.length===2&&e.jsx("p",{children:"Чтобы забрать предмет, освободите руку."}),g.kitchen&&g.kitchen.code!=="fridge"&&g.kitchen.kw>0&&se(d.station.power?.[g.room_id])&&e.jsx("p",{children:"Без питания можно только забрать продукты."}),!g.body&&!g.factory&&T.filter(i=>{if(i.reserved)return false;if(!g.kitchen||["table","cupboard"].includes(g.kitchen.code))return true;if(g.kitchen.code==="frame")return i.catalogCode?.startsWith("part_");if(g.kitchen.code==="counter")return i.satiety>0||i.catalogCode==="water";return (i.portions>0||i.cookingIngredient)&&(g.kitchen.code==="fridge"||!se(d.station.power?.[g.room_id]))}).map(i=>e.jsxs(k,{size:"sm",variant:"secondary",disabled:S||(d.used??0)+ue[i.size]>g.capacity,onClick:()=>void Q("put",{id:i.id,revision:i.revision}),children:["Положить · ",i.label," (",ue[i.size]," яч.)"]},i.id))]})]})]})]}),q&&e.jsx("p",{role:"alert",className:"text-error-500",children:q}),C&&de.createPortal(e.jsx(U,{open:!0,onClose:()=>r(!1),title:"Сканер",children:e.jsx(xe,{parse:Ze,onScan:i=>void a(i)})}),document.body)]})}function Fs({session:n,inventory:c,refresh:w,menu:N}){var E,L,S,P,F;const m=ae(),[p,j]=l.useState(),[C,r]=l.useState(""),[x,t]=l.useState(!1),[h,f]=l.useState(),b=l.useRef(0),d=l.useCallback(async()=>{const o=++b.current;try{const z=await ss(n);o===b.current&&j(z)}catch{o===b.current&&j(void 0)}},[n]);l.useEffect(()=>{const o=()=>{document.hidden||d()};o();const z=window.setInterval(o,2500);return document.addEventListener("visibilitychange",o),()=>{window.clearInterval(z),document.removeEventListener("visibilitychange",o)}},[d]),l.useEffect(()=>{if(!(p!=null&&p.alerts.length))return;const o=requestAnimationFrame(()=>{if(!document.hidden)for(const z of p.alerts)z.seen||Se(n,"seen",{inspection:z.id}).catch(()=>{})});return()=>cancelAnimationFrame(o)},[n,p]);async function y(o,z){f(void 0),t(!0),r("");try{await Se(n,o,z),o==="take"&&await w()}catch(W){r(K(W,"Ошибка осмотра"))}finally{await d(),t(!1)}}function u(o){N&&(N.close(),m==null||m.go("character"),oe(M.current),y(o,{badge:N.badge}))}const M=l.useRef(null),q=(p==null?void 0:p.active)&&!((E=c==null?void 0:c.vitals)!=null&&E.unconscious),s=q?p==null?void 0:p.outgoing:null;return p?e.jsxs("section",{ref:M,className:"space-y-2",children:[N&&q&&!s&&N.badge!==(c==null?void 0:c.badge)&&de.createPortal(e.jsxs(e.Fragment,{children:[e.jsx(k,{disabled:x,onClick:()=>u("start"),children:"Начать обыск"}),p.canHide&&e.jsx(k,{disabled:x,onClick:()=>u("pockets"),children:"Скрыто осмотреть карманы"})]}),N.target),q&&p.alerts.length>0&&e.jsx("div",{className:"fixed inset-x-2 top-3 z-[70] mx-auto max-h-[60vh] max-w-md overflow-y-auto rounded-xl bg-surface-50 p-4 shadow-xl",role:"alert",children:p.alerts.map(o=>e.jsxs("div",{className:"flex items-center justify-between gap-2 py-2",children:[e.jsxs("strong",{children:["Вас обыскивает ",o.name]}),e.jsx(k,{size:"sm",variant:"danger",onClick:()=>void y("interrupt",{inspection:o.id}),children:"Прервать"})]},o.id))}),(m==null?void 0:m.page)==="overview"&&(c==null?void 0:c.death)===void 0&&!((L=c==null?void 0:c.vitals)!=null&&L.unconscious)&&e.jsx(k,{className:"w-full",variant:"secondary",onClick:()=>f("badge"),children:"Показать мой бейдж"}),e.jsxs("div",{hidden:!!m&&m.page!=="character"&&(c==null?void 0:c.death)===void 0&&!((S=c==null?void 0:c.vitals)!=null&&S.unconscious),className:"space-y-2",children:[e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsx(k,{size:"sm",onClick:()=>f("badge"),children:"Мой бейдж"}),q&&!s&&e.jsxs(e.Fragment,{children:[e.jsx(k,{size:"sm",variant:"secondary",onClick:()=>f("start"),disabled:x,children:"Обыск по коду"}),p.canHide&&e.jsx(k,{size:"sm",variant:"secondary",onClick:()=>f("pockets"),disabled:x,children:"Скрыто · карманы"})]})]}),C&&e.jsx("p",{role:"alert",className:"text-error-500",children:C}),s&&e.jsxs(X,{children:[e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsxs("h2",{className:"font-bold",children:[s.mode==="pockets"?"Карманы":"Обыск"," · ",s.name," · ",s.seconds," с"]}),e.jsx(k,{variant:"ghost",size:"sm",onClick:()=>void y("stop",{inspection:s.id}),children:"Завершить"})]}),s.blocked?e.jsx("p",{children:"Условия изменились. Осмотр недоступен."}):s.wait===null?e.jsx("p",{children:"Ждём показа уведомления игроку."}):s.wait>0?e.jsxs("p",{children:["Игрок может прервать обыск. Подождите ",s.wait," с."]}):((P=s.items)==null?void 0:P.length)===0&&e.jsx("p",{children:"Доступных предметов нет."}),(F=s.items)==null?void 0:F.map(o=>{const z=c?as(o,c.items):[];return e.jsxs("div",{className:"space-y-2 border-t border-surface-200 py-3",children:[e.jsxs("p",{children:[B[o.place].label," · ",o.label,o.quantity>1&&` × ${o.quantity}`]}),o.kind==="back"&&e.jsx("p",{children:"Рюкзак забирается целиком."}),e.jsxs("div",{className:"flex flex-wrap gap-2",children:[z.length?"Забрать в":"Нет свободного места",z.map(W=>e.jsx(k,{size:"sm",disabled:x,onClick:()=>void y("take",{inspection:s.id,id:o.id,revision:o.revision,place:W}),children:B[W].label},W))]})]},o.id)})]})]}),e.jsxs(U,{open:h==="badge",title:"Мой бейдж",onClose:()=>f(void 0),children:[e.jsx(ts,{value:"space-badge:"+p.badge,size:224,marginSize:4,className:"mx-auto max-w-full"}),e.jsx("p",{className:"mt-3 text-center",children:"Бейдж для передачи вещей и осмотра в этом раунде."})]}),e.jsx(U,{open:!!q&&(h==="start"||h==="pockets"),onClose:()=>f(void 0),title:h==="pockets"?"Скрытый осмотр карманов":"Обыск",children:(h==="start"||h==="pockets")&&e.jsx(xe,{onScan:o=>void y(h,{badge:o})})})]}):e.jsx("p",{role:"status",children:"Проверяем доступ к осмотру…"})}const Fe=[{place:"hands",icon:ks,action:"Взять в руки",hint:"Каждый предмет занимает одну руку."},{place:"pack",icon:is,action:"Положить в рюкзак",hint:"Маленький предмет занимает одну ячейку, средний — две."},{place:"pockets",icon:ys,action:"Положить в карманы",hint:"В карманы помещаются только маленькие предметы."},{place:"belt",icon:Ns,action:"Повесить на пояс",hint:"На пояс можно крепить маленькие и средние инструменты."}];function Ps(n,c,w){if(n.reserved)return"Ожидает передачи";if(n.kind==="back"&&c!=="hands"&&c!=="back")return"Рюкзак можно надеть или взять в руки";if(c==="belt"&&!n.tool)return"На пояс крепятся только инструменты";if(c==="pockets"&&n.size!=="small")return"Для карманов слишком большой";const N=ie(c,n);return Number.isFinite(N)?N>w?"Нужно ячеек — "+N+", свободно — "+w:"":"Слишком большой"}const gearInfo={
 armor_vest:["Бронежилет","Тело","Снижает урон по корпусу на 6. Два незащищённых попадания в корпус ломают броню."],
 stun_baton:["Оглушающая дубинка","Руки","Удар стоит 1 очко действия. Два уровня оглушения выводят цель из боя на 30 секунд."],
 stun_gun:["Электрошокер","Руки","Разряд стоит 2 очка действия и даёт 2 уровня оглушения. Заряжается ремкомплектом вне боя."],
 med_mask:["Медицинская маска","Голова","Защищает окружающих от ваших болезней, передаваемых в комнате. Самого владельца не защищает."],
 respirator:["Респиратор","Голова","Защищает вас от болезней, передаваемых в комнате, и от загрязнения воздуха. Не даёт кислород."],
 sealed_suit:["Гермокостюм","Одежда","Пока в баллоне есть воздух, защищает обе стороны от передачи болезней в комнате, блокирует передачу беспокойства при ударе по вам и снижает урон от укуса зомби с 10 до 5."],
 med_gloves:["Медицинские перчатки","Перчатки","Блокируют Магнитис при передаче инструмента и ложный ГБС при осмотре другого персонажа."],
 gloves:["Перчатки","Перчатки","Блокируют Магнитис при передаче инструмента."],
 filter:["Шлем с фильтром","Голова","Защищает от загрязнения воздуха. От болезней в комнате нужен респиратор."]
};
function wearEffect(item){
 if(item.catalogCode==="stun_gun")return item.wear===2?"Нет заряда. Для зарядки нужен ремкомплект.":"Заряд · 1 из 2.";
 if(item.wear===2)return "Сломано. Защита отключена.";
 if(item.wear!==1)return "";
 switch(item.catalogCode){
  case "sealed_suit":return "Утечка. Воздух расходуется вдвое быстрее.";
  case "respirator":return "Повреждён. Фильтрует загрязнение, но не защищает от болезней.";
  case "med_gloves":return "Повреждены. Работают как обычные перчатки.";
  default:return "Износ. Следующий незащищённый удар по этому месту сломает вещь."
 }
}
function gearAir(item){
 if(item.wear===2)return "Баллон отключён · запас "+item.tankSeconds+" с";
 return "Воздуха на "+(item.wear===1?Math.ceil(item.tankSeconds/10)*5:item.tankSeconds)+" с";
}
const fieldNotes={
 agent_blade:"Держите в руке. Удар по персонажу без защиты наносит ещё 8 травм. Второй клинок бонуса не даёт.",
 agent_suit:"Наденьте на тело. При обыске форма и особые вещи Синдиката выглядят как обычные предметы. Их всё ещё можно забрать.",
 agent_fault:"Возьмите в руку, подойдите к прибору и откройте корпус. Модуль ломает одну деталь и расходуется. Нужны обычные доступы.",
 agent_shadow:"Скрытый осмотр карманов без визора.",
 agent_reflex:"При действующей защите удар наносит на 5 травм меньше. Базовый урон не опускается ниже 3."
};
function FieldItem({item,inventory,busy,act}){
 const code=item.catalogCode, note=fieldNotes[code];
 if(!note||item.reserved||item.incoming)return null;
 const h=l.createElement, chip=code==="agent_shadow"||code==="agent_reflex";
 return h("div",{className:"space-y-2 text-sm text-slate-300"},h("p",null,note),
  chip&&(inventory.fieldImplant?h("p",null,"Слот специального импланта занят."):item.place!=="hands"?h("p",null,"Для установки возьмите имплант в руку."):
   h(k,{type:"button",size:"sm",disabled:busy,onClick:()=>{
    if(window.confirm("Установить себе «"+item.label+"»? Снять его можно только с уничтожением."))act(item,"install_implant")
   }},"Установить себе")))
}
function FieldImplant({chip,busy,act}){
 if(!chip)return null;
 const h=l.createElement;
 return h("details",{className:"space-y-2 rounded-xl border border-slate-700 p-3 text-sm"},
  h("summary",{className:"cursor-pointer"},"Специальный имплант · "+chip.label),
  h("p",null,fieldNotes[chip.code]),
  h(k,{type:"button",variant:"danger",size:"sm",disabled:busy,onClick:()=>{
   if(window.confirm("Уничтожить «"+chip.label+"» и освободить слот? Телекристаллы не вернутся."))act(chip,"discard_implant")
  }},"Уничтожить имплант"))
}
function DisruptDevice({object,hands,run,busy}){
 const item=hands.find(x=>x.catalogCode==="agent_fault"&&!x.reserved&&!x.incoming);
 const model=object.kitchen||object.assembly;
 if(!item||!model?.parts?.some(p=>p.type!=="bin")||object.body||object.charger||object.vending)return null;
 return e.jsx(k,{size:"sm",variant:"danger",type:"button",disabled:busy||!object.opened,
  onClick:()=>{
   if(window.confirm("Вывести из строя «"+object.label+"»? Модуль будет израсходован. Это не разборка прибора."))
    run("maintenance",{op:"disrupt",object:object.id,id:item.id,revision:item.revision,model:model.code,version:model.version})
  },children:object.opened?"Применить диверсионный модуль":"Для диверсии откройте корпус"})
}
function AmmoCard({item,inventory,busy,act}){
 const h=l.createElement,ammo=item.ammo,code=item.catalogCode,gun=["pistol","laser_pistol","shotgun"].includes(code);
 const laser=["laser_pistol","laser_pack"].includes(code),shotgun=["shotgun","shotgun_mag"].includes(code);
 const ready=gun&&item.place==="hands"&&!item.reserved&&!item.incoming;
 const button=(label,op)=>h(k,{size:"sm",type:"button",disabled:busy,onClick:()=>act(item,op)},label);
 const mode=shotgun?"Дробь · 42 травмы за 2 ОД":laser?
   (ammo.nonlethal?"Оглушающий луч · 2 уровня за 2 ОД":"Боевой луч · 22 ожога за 1 ОД"):
   (ammo.nonlethal?"Резиновые пули · 1 уровень оглушения за 1 ОД":"Боевые пули · 26 травм за 1 ОД");
 return h("div",{className:"space-y-2 rounded-lg border border-slate-700 p-3 text-sm"},
  h("strong",null,(laser?"Заряд":"Патроны")+" · "+ammo.left+" из "+ammo.capacity),
  h("p",null,gun?mode+". Для выстрела возьмите оружие в руку и откройте «Бой».":(laser?"Для лазерного пистолета.":shotgun?"Для дробовика.":ammo.nonlethal?"Резиновые пули для пистолета.":"Боевые пули для пистолета.")+" Держите в руке, кармане или на поясе."),
  ready&&(inventory.inCombat?h("p",null,"Управляйте оружием во вкладке «Бой»."):
   h("div",{className:"flex flex-wrap gap-2"},
    laser&&button(ammo.nonlethal?"Включить боевой режим":"Включить оглушение","laser_mode"),
    code==="pistol"&&(ammo.alternate?button((ammo.nonlethal?"Зарядить боевые":"Зарядить резиновые")+" ("+ammo.alternate+")","swap_ammo"):
      h("p",{className:"text-xs"},"Для смены пуль положите другой магазин в руку, карман или на пояс.")),
    ammo.left<ammo.capacity&&(ammo.reserve>ammo.left?
      button("Перезарядить · "+ammo.left+" → "+ammo.reserve,"reload"):
      h("p",null,laser?"Нужна батарея с большим зарядом в руке, кармане или на поясе.":"Нужен более полный магазин того же типа в руке, кармане или на поясе.")),
    ammo.left>0&&(!!ammo.alternate||ammo.reserve>ammo.left)&&h("p",{className:"text-xs"},"Остаток вернётся в освободившийся слот."))))
}
function GearRepair({item,inventory,busy,act}){
 if(!item.wear)return null;
 const h=l.createElement,available=!item.reserved&&!item.incoming,reachable=item.place===item.kind||item.place==="hands",
  ready=inventory.items.some(x=>x.repairKit&&x.place==="hands"&&!x.reserved&&!x.incoming);
 return h("div",{className:"space-y-2 rounded-lg border border-slate-700 bg-slate-900 p-3 text-sm text-slate-100"},
  h("p",{className:item.wear===2?"text-rose-300":"text-amber-300"},wearEffect(item)),
  available&&(!reachable?h("p",null,"Для ремонта возьмите вещь в руку или наденьте её."):
   !ready?h("p",null,"Возьмите ремкомплект в свободную руку. Ремонт доступен вне боя."):
   h(k,{type:"button",size:"sm",disabled:busy,onClick:()=>act(item,"repair_gear")},item.catalogCode==="stun_gun"?"Зарядить":"Починить"))
 )
}
function GearSummary({inventory}){
 const h=l.createElement,items=inventory.items.filter(x=>!x.incoming&&!x.reserved&&x.place===x.kind);
 const active=(inventory.protection||[]).filter(code=>gearInfo[code]);
 if(items.some(x=>x.catalogCode==="armor_vest"&&x.wear!==2)&&!active.includes("armor_vest"))active.push("armor_vest");
 if(items.some(x=>x.catalogCode==="filter"&&x.wear!==2))active.push("filter");
 const suit=items.find(x=>x.catalogCode==="sealed_suit"),empty=suit&&suit.tankSeconds===0&&suit.wear!==2;
 const damaged=items.filter(x=>x.wear>0);
 if(!active.length&&!empty&&!damaged.length)return null;
 return h("section",{className:"space-y-2 text-sm"},
  damaged.length>0&&h("div",{className:"space-y-1 rounded-xl border border-amber-400/40 bg-amber-950 p-3 text-amber-100"},
   damaged.map(item=>h("p",{key:item.id,className:"break-words"},item.label+" · "+wearEffect(item))),
   h("p",{className:"text-xs"},"Вне боя возьмите ремкомплект в руку и откройте повреждённую вещь в инвентаре.")),
  empty&&h("p",{className:"rounded-lg border border-amber-400/40 bg-amber-950 p-2 text-amber-100",role:"status"},"Баллон пуст. Гермокостюм не защищает. Заправьте его в комнате с работающим жизнеобеспечением."),
  active.length>0&&h("details",{className:"space-y-2 rounded-xl border border-slate-700 bg-slate-900 p-3 text-slate-100"},
   h("summary",{className:"cursor-pointer font-semibold text-teal-300"},"Защита · "+active.map(code=>gearInfo[code][0]).join(", ")),
   active.map(code=>h("div",{key:code},h("strong",null,gearInfo[code][0]),h("p",null,gearInfo[code][2]))),
   h("p",{className:"text-xs text-slate-300"},"Экипировка не лечит начавшиеся болезни. От камбузной лихорадки она не защищает.")),
  suit&&!empty&&suit.wear!==2&&h("p",{className:suit.tankSeconds<=(suit.wear?120:60)?"text-amber-400":"text-sm"},gearAir(suit)))
}
function Ms({items:n,busy:c,row:w,move:N}){const[m,p]=l.useState("hands"),[j,C]=l.useState(!1),r=ns(n),x=Fe.find(s=>s.place===m),t=re(m,n),h=m==="pack"&&(!r||r.reserved),f=n.filter(s=>!s.incoming&&s.place&&qe(s,n)),b=f.filter(s=>s.place===m),d=f.filter(s=>s.place!==m&&(x||s.kind===m)).map(s=>{const L=(s.kind==="back"&&n.some(S=>S.bag===s.id&&S.reserved)?"Сначала завершите передачу содержимого":"")||Ps(s,h?"back":m,h?1:t);return{item:s,why:L}}).sort((s,E)=>+!!s.why-+!!E.why),y=d.filter(({item:s})=>s.kind==="back"),u=(x==null?void 0:x.action)??(m==="card"?"Выбрать ID-карту":"Надеть"),M=s=>{p(s),C(!1)};async function q(s,E){await N(s,E)&&C(!1)}return e.jsxs("div",{className:"space-y-3",children:[e.jsx("p",{className:"text-sm text-surface-500",children:"Откройте нужное место, чтобы посмотреть вещи или положить предмет."}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:Fe.map(({place:s,icon:E})=>{const{label:L,capacity:S}=B[s],P=s==="pack"&&(!r||r.reserved),F=S-re(s,n),o=f.filter(z=>z.place===s).map(z=>z.label).join(", ");return e.jsxs("button",{type:"button","aria-label":"Открыть · "+L,"aria-pressed":m===s,onClick:()=>M(s),className:"min-w-0 rounded-xl border p-3 text-left focus-visible:ring-2 "+(m===s?"border-primary-400 bg-primary-500/10":"border-surface-200 bg-surface-50"),children:[e.jsxs("span",{className:"flex items-center gap-1.5 text-sm font-semibold",children:[e.jsx(E,{size:16,className:"shrink-0"}),L,!P&&e.jsxs("span",{className:"ml-auto whitespace-nowrap text-xs",children:[F,"/",S]})]}),e.jsx("span",{className:"my-2 flex gap-1","aria-hidden":!0,children:Array.from({length:S},(z,W)=>e.jsx("span",{className:"h-1.5 flex-1 rounded-full "+(!P&&W<F?"bg-primary-400":"bg-surface-200")},W))}),e.jsx("span",{className:"block truncate text-xs text-surface-500",children:P?r?"Передаётся":"Не надет":o||"Пусто"})]},s)})}),e.jsxs("details",{open:!x||void 0,className:"rounded-xl border border-surface-200 p-3",children:[e.jsx("summary",{className:"cursor-pointer font-semibold",children:"Экипировка"}),e.jsx("div",{className:"mt-2 grid grid-cols-2 gap-2",children:me.filter(s=>s in cs).map(s=>{const E=f.find(L=>L.place===s);return e.jsxs("button",{type:"button","aria-pressed":m===s,onClick:()=>M(s),className:"min-w-0 rounded-lg border p-2 text-left text-sm "+(m===s?"border-primary-400":"border-surface-200"),children:[B[s].label,e.jsx("span",{className:"block truncate text-xs text-surface-500",children:(E==null?void 0:E.label)??"Свободно"})]},s)})})]}),e.jsxs(X,{className:"space-y-3",children:[e.jsxs("h3",{className:"flex flex-wrap items-center justify-between gap-1 font-semibold",children:[B[m].label,!h&&e.jsxs("span",{className:"text-xs font-normal text-surface-500",children:["Свободно ",t," из ",B[m].capacity]})]}),h?e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"text-sm",children:r?"Рюкзак зарезервирован до завершения передачи.":"Чтобы открыть рюкзак, наденьте его на спину."}),!r&&y.map(({item:s,why:E})=>e.jsx(k,{disabled:c||!!E,onClick:()=>void q(s,"back"),children:E?s.label+" · "+E:"Надеть и открыть · "+s.label},s.id)),!r&&!y.length&&e.jsx("p",{className:"text-sm",children:"У вас пока нет рюкзака."}),r&&e.jsx(k,{variant:"secondary",onClick:()=>M("back"),children:"Открыть снаряжение на спине"})]}):e.jsxs(e.Fragment,{children:[x&&e.jsx("p",{className:"text-sm text-surface-500",children:x.hint}),t>0?e.jsxs(e.Fragment,{children:[e.jsx(k,{type:"button",className:"w-full",disabled:c,"aria-expanded":j,leftIcon:j?e.jsx(vs,{size:18}):e.jsx(rs,{size:18}),onClick:()=>C(!j),children:j?"Скрыть выбор":u}),j&&e.jsxs("div",{className:"space-y-2 rounded-xl bg-surface-0 p-3",children:[e.jsx("p",{className:"text-sm font-semibold",children:"Выберите предмет"}),d.length===0&&e.jsx("p",{className:"text-sm",children:x?"В других местах нет доступных вещей.":"Нет подходящей экипировки."}),d.map(({item:s,why:E})=>e.jsxs("button",{type:"button",disabled:c||!!E,onClick:()=>void q(s,m),className:"block w-full rounded-lg border border-surface-200 p-3 text-left enabled:hover:border-primary-400 disabled:opacity-70",children:[e.jsxs("span",{className:"block break-words font-medium",children:[ s.label,s.quantity>1&&" × "+s.quantity,e.jsx(IdFace,{item:s}),s.portions>0&&e.jsx("span",{className:"block text-xs",children:"Всего порций · "+s.portions})]}),e.jsxs("span",{className:"text-sm text-surface-500",children:[s.place&&B[s.place].label," · ",E||ie(m,s)+" яч."]})]},s.id))]})]}):e.jsx("p",{className:"text-sm",children:"Нет свободного места. Сначала переложите вещь."}),b.length?b.map(w):e.jsx("p",{className:"text-sm text-surface-500",children:"Здесь пока пусто."})]})]})]})}const Rs={hands:"Взять в руки",pack:"В рюкзак",pockets:"В карманы",belt:"На пояс",back:"Надеть рюкзак",head:"Надеть на голову",gloves:"Надеть перчатки",body:"Надеть одежду",feet:"Обуться",card:"Вставить ID-карту"};function HungerMeter({data,compact=false}){
 if(!data)return null;
 const {value,rate,grace}=data;
 const state=!rate?"Голод отключён":value>90?"Сыт":value>60?"Норма":value>40?"Лёгкий голод":value>20?"Голод":value>0?"Сильный голод":"Истощение";
 const color=!rate?"#94a3b8":value<=20?"#fb7185":value<=40?"#fbbf24":"#5eead4";
 return e.jsxs("div",{className:"space-y-2 rounded-xl border border-surface-200 p-3 text-sm",children:[
  e.jsxs("div",{className:"flex flex-wrap justify-between gap-1",children:[e.jsxs("strong",{children:["Сытость · ",value,"/100"]}),e.jsx("span",{style:{color},children:state})]}),
  e.jsx("div",{role:"meter","aria-label":"Сытость","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":value,className:"h-2 overflow-hidden rounded-full bg-slate-700",children:e.jsx("div",{style:{width:value+"%",background:color,height:"100%"}})}),
  rate>0&&value===0?e.jsx("p",{role:"alert",children:"До урона от голода — "+Math.floor(grace/60)+" мин "+grace%60+" с. Съешьте порцию еды в инвентаре."}):
  !compact&&rate>0&&e.jsx("p",{children:"Расход · "+rate.toLocaleString("ru-RU")+" в минуту. Без еды до истощения около "+Math.ceil(value/rate)+" мин."})]})
}
function CrewWallet({session,inventory,refresh,busy,embedded=false}){
 const [open,toggle]=l.useState(embedded),[data,set]=l.useState(null),[pending,lock]=l.useState(false),[message,report]=l.useState(""),[price,write]=l.useState("5"),[tab,select]=l.useState("Купить");
 const guard=l.useRef(false);
 l.useEffect(()=>{if(embedded)send()},[session,embedded]);
 async function send(op="read",params={}){
  if(guard.current||busy)return;
  guard.current=true;lock(true);report("");
  try{
   const result=await ce(session,"wallet",{op,...params});
   set(result);
   if(op==="buy"){report("Покупка в руке");await refresh()}
   if(op==="sell")report("Предложение опубликовано на пять минут");
   if(op==="cancel")report("Предложение снято")
  }catch(err){set(null);report(K(err,"Обновите данные счёта"))}
  finally{guard.current=false;lock(false)}
 }
 const button=(title,fn,off=false)=>e.jsx(k,{size:"sm",type:"button",variant:"secondary",disabled:off||busy||pending,onClick:fn,children:title},title);
 const hands=inventory.items.filter(i=>i.place==="hands"&&!i.incoming);
 const stock=hands.filter(i=>!i.reserved&&i.catalogCode&&!i.eaten&&!["back","card"].includes(i.kind));
 const row="flex flex-wrap gap-2 items-center justify-between";
 const cost=Number(price),valid=Number.isInteger(cost)&&cost>=1&&cost<=999;
 const offers=data?.offers.filter(i=>i.mine===(tab==="Продать"))||[];
 function product(name,n){return name+(n>1?" × "+n:"")}
 return e.jsxs("section",{className:"space-y-3 rounded-xl border border-surface-200 p-3 text-sm",children:[
  e.jsxs("div",{className:row,children:[
   embedded?e.jsx("strong",{children:"Личный счёт"}):button(open?"Свернуть счёт":"Личный счёт и торговля",()=>{toggle(!open);if(!open){set(null);send()}}),
   open&&button("Обновить",()=>send())
  ]}),
  open&&message&&e.jsx("p",{role:"status",children:message}),
  open&&pending&&"Проверяем счёт…",
  open&&data&&e.jsxs(e.Fragment,{children:[
   e.jsx("strong",{className:"text-lg text-teal-400",children:data.balance+" кр."}),
   e.jsx("p",{children:"Стартовые 20 кр. · Зарплата +5 кр. каждые 10 мин. Начислено "+data.salary+" кр."}),
   !data.card&&e.jsx("p",{className:"text-amber-400",children:"Для торговли наденьте свою именную ID-карту."}),
   e.jsx("div",{className:row,children:["Купить","Продать","История"].map(t=>button(t,()=>select(t),tab===t))}),
   tab==="История"?data.history.length?data.history.map(h=>e.jsxs("div",{className:row,children:[product(h.label,h.units),e.jsx("strong",{children:(h.amount>0?"+":"")+h.amount+" кр."})]},h.id)):"Пока нет сделок":e.jsxs(e.Fragment,{children:[
    tab==="Продать"?e.jsxs(e.Fragment,{children:[
     e.jsx("p",{children:"Покупатели в этой комнате могут купить всю стопку в течение 5 минут. Держите товар в руке. Деньги поступят при покупке."}),
     e.jsxs("label",{className:"block",children:["Цена за всю стопку, кр.",e.jsx("input",{className:"w-full rounded-lg bg-slate-800 p-3 text-white",type:"number",min:1,max:999,inputMode:"numeric",value:price,onChange:ev=>write(ev.target.value)})]}),
     !stock.length&&"Возьмите целый предмет из каталога в руку. Карты и рюкзаки не продаются.",
     stock.filter(i=>!offers.some(o=>o.item===i.id)).map(i=>e.jsxs("div",{className:row,children:[product(i.label,i.quantity),button("Выставить",()=>send("sell",{item:i.id,revision:i.revision,price:cost}),!valid||!data.card)]},i.id))
    ]}):e.jsx("p",{children:offers.length?"Предложения в вашей комнате. Цена указана за всю стопку.":"В комнате пока нет предложений. Нажмите «Обновить», чтобы проверить снова."}),
    offers.map(o=>e.jsxs("div",{className:"space-y-2 border-t border-surface-200 py-2",children:[
     e.jsx("strong",{children:product(o.label,o.units)+" · "+o.price+" кр."}),
     e.jsx("p",{children:o.mine?"Ваше предложение":o.seller}),
     o.mine?button("Снять с продажи",()=>send("cancel",{id:o.id})):button(hands.length>=2?"Освободите руку":data.balance<o.price?"Недостаточно кредитов":"Купить",()=>{if(confirm("Купить «"+product(o.label,o.units)+"» за "+o.price+" кр.?"))send("buy",{id:o.id})},!data.card||hands.length>=2||data.balance<o.price)
    ]},o.id))
   ]})
  ]})
 ]})
}
const PdaRadio=l.lazy(()=>import("./Radio-Big6wbov.js").then(mod=>({default:mod.PdaComms})));
const pdaBook={"items":{"water":["Вода",1],"potato":["Картофель",1],"tomato":["Помидор",1],"carrot":["Морковь",1],"onion":["Лук",1],"cabbage":["Капуста",1],"cucumber":["Огурец",1],"pepper":["Сладкий перец",1],"chili":["Острый перец",1],"eggplant":["Баклажан",1],"corn":["Кукуруза",1],"pumpkin":["Тыква",1],"beet":["Свёкла",1],"garlic":["Чеснок",1],"lettuce":["Салат",1],"mint":["Мята",1],"mushroom":["Грибы",1],"apple":["Яблоко",1],"banana":["Банан",1],"orange":["Апельсин",1],"lemon":["Лимон",1],"lime":["Лайм",1],"grape":["Виноград",1],"cherry":["Вишня",1],"berry":["Клубника",1],"melon":["Арбуз",1],"pineapple":["Ананас",1],"pear":["Груша",1],"blueberry":["Черника",1],"wheat":["Пшеница",1],"soy":["Соя",1],"cane":["Сахарный тростник",1],"cocoa":["Какао-бобы",1],"coffee":["Кофейные зёрна",1],"rice":["Рис",1],"vanilla":["Ваниль",1],"sunflower":["Подсолнечник",1],"meat":["Сырое мясо",1],"chicken":["Куриное мясо",1],"fish":["Рыба",1],"shrimp":["Креветки",1],"bacon":["Сырой бекон",1],"egg":["Яйцо",1],"milk":["Молоко",1],"cream":["Сливки",1],"butter":["Сливочное масло",1],"cheese":["Сыр",1],"flour":["Мука",1],"sugar":["Сахар",1],"salt":["Соль",1],"blackpepper":["Чёрный перец",1],"oil":["Растительное масло",1],"yeast":["Дрожжи",1],"starch":["Крахмал",1],"vinegar":["Уксус",1],"gelatin":["Желатин",1],"honey":["Мёд",1],"mince":["Фарш",1],"rawpatty":["Сырая котлета",1],"patty":["Готовая котлета",1],"dough":["Тесто",1],"yeastdough":["Дрожжевое тесто",1],"sweetdough":["Сладкое тесто",1],"rolled":["Раскатанное тесто",1],"bun":["Булочка",1],"breadslice":["Ломтик хлеба",6],"crumbs":["Панировочные сухари",1],"friesraw":["Картофельная соломка",1],"sauce":["Томатный соус",1],"mayo":["Майонез",1],"grated":["Тёртый сыр",1],"chocolate":["Шоколад",1],"frosting":["Крем",1],"tofu":["Тофу",1],"washed":["Промытый рис",1],"cookedrice":["Варёный рис",1],"puree":["Фруктовое пюре",1],"boiledegg":["Варёное яйцо",1],"friedegg":["Яичница",1],"omelet":["Омлет",1],"friedbacon":["Жареный бекон",1],"steak":["Стейк",1],"friedfish":["Жареная рыба",1],"chickensteak":["Куриный стейк",1],"bakedpotato":["Печёный картофель",1],"fries":["Картофель фри",1],"popcorn":["Попкорн",1],"mash":["Картофельное пюре",1],"boiledpotato":["Варёный картофель",1],"burger":["Бургер",1],"cheeseburger":["Чизбургер",1],"doubleburger":["Двойной бургер",1],"fishburger":["Фишбургер",1],"vegaburger":["Вегабургер",1],"chickenburger":["Куриный бургер",1],"sandwich":["Сэндвич",1],"toast":["Горячий сэндвич",1],"nuggets":["Наггетсы",1],"rings":["Луковые кольца",1],"cheesyfries":["Сырный картофель",1],"vegsoup":["Овощной суп",1],"tomatosoup":["Томатный суп",1],"chickensoup":["Куриный суп",1],"mushroomsoup":["Грибной суп",1],"meatballsoup":["Суп с фрикадельками",1],"borsch":["Борщ",1],"fishsoup":["Рыбный суп",1],"pumpkinsoup":["Тыквенный суп",1],"bread":["Хлеб",1],"meatpie":["Мясной пирог",1],"applepie":["Яблочный пирог",1],"cherrypie":["Вишнёвый пирог",1],"mushroompie":["Грибной пирог",1],"bananabread":["Банановый хлеб",1],"margherita":["Пицца «Маргарита»",1],"meatpizza":["Мясная пицца",1],"mushroompizza":["Грибная пицца",1],"hawaiian":["Гавайская пицца",1],"vegpizza":["Овощная пицца",1],"casserole":["Картофельная запеканка",1],"vegsalad":["Овощной салат",1],"fruit":["Фруктовый салат",1],"caesar":["Салат с курицей",1],"greek":["Греческий салат",1],"vinaigrette":["Винегрет",1],"sushi":["Суши с рыбой",1],"shrimpsushi":["Суши с креветкой",1],"roll":["Ролл с огурцом",1],"cookie":["Печенье",1],"chococookie":["Шоколадное печенье",1],"donut":["Пончик",1],"jellydonut":["Пончик с начинкой",1],"muffin":["Кекс",1],"waffle":["Вафли",1],"carrotcake":["Морковный торт",1],"chococake":["Шоколадный торт",1],"cheesecake":["Чизкейк",1],"vanillaice":["Ванильное мороженое",1],"chocoice":["Шоколадное мороженое",1],"candy":["Леденец",1],"jelly":["Фруктовое желе",1],"berries":["Ягодное желе",1],"sorbet":["Арбузный сорбет",1],"pudding":["Кофейный пудинг",1],"pearhoney":["Груша с мёдом",1],"grapesalad":["Салат с виноградом",1],"eggplantgrill":["Острые баклажаны",1]},"parts":{"flour":{"wheat":2},"sugar":{"cane":1},"oil":{"sunflower":2},"starch":{"potato":2},"mince":{"meat":1},"rawpatty":{"mince":1,"salt":1},"patty":{"rawpatty":1},"dough":{"flour":1,"water":1,"egg":1},"yeastdough":{"flour":1,"water":1,"yeast":1},"sweetdough":{"flour":1,"egg":1,"sugar":1,"milk":1},"rolled":{"dough":1},"bun":{"yeastdough":1},"breadslice":{"bread":1},"crumbs":{"breadslice":1},"friesraw":{"potato":1},"sauce":{"tomato":1,"salt":1},"mayo":{"egg":1,"oil":1,"vinegar":1},"grated":{"cheese":1},"chocolate":{"cocoa":1,"sugar":1,"milk":1},"frosting":{"cream":1,"sugar":1},"tofu":{"soy":1,"water":1},"washed":{"rice":1,"water":1},"cookedrice":{"washed":1},"puree":{"apple":1},"boiledegg":{"egg":1,"water":1},"friedegg":{"egg":1,"oil":1},"omelet":{"egg":2,"milk":1},"friedbacon":{"bacon":1},"steak":{"meat":1,"salt":1},"friedfish":{"fish":1,"oil":1},"chickensteak":{"chicken":1,"salt":1},"bakedpotato":{"potato":1},"fries":{"friesraw":1,"oil":1,"salt":1},"popcorn":{"corn":1,"oil":1},"mash":{"boiledpotato":1,"milk":1},"boiledpotato":{"potato":1,"water":1},"burger":{"bun":1,"patty":1},"cheeseburger":{"bun":1,"patty":1,"cheese":1},"doubleburger":{"bun":1,"patty":2,"cheese":1},"fishburger":{"bun":1,"friedfish":1,"lettuce":1},"vegaburger":{"bun":1,"tofu":1,"tomato":1},"chickenburger":{"bun":1,"chickensteak":1,"mayo":1},"sandwich":{"breadslice":2,"cheese":1,"tomato":1},"toast":{"breadslice":2,"cheese":1,"friedbacon":1},"nuggets":{"chicken":1,"crumbs":1,"egg":1,"oil":1},"rings":{"onion":1,"flour":1,"egg":1,"oil":1},"cheesyfries":{"fries":1,"grated":1},"vegsoup":{"water":1,"carrot":1,"potato":1,"onion":1},"tomatosoup":{"water":1,"tomato":2,"salt":1},"chickensoup":{"water":1,"chicken":1,"carrot":1,"onion":1},"mushroomsoup":{"water":1,"mushroom":1,"cream":1},"meatballsoup":{"water":1,"mince":1,"potato":1,"onion":1},"borsch":{"water":1,"beet":1,"cabbage":1,"meat":1},"fishsoup":{"water":1,"fish":1,"potato":1},"pumpkinsoup":{"water":1,"pumpkin":1,"cream":1},"bread":{"yeastdough":1},"meatpie":{"dough":1,"mince":1,"onion":1},"applepie":{"sweetdough":1,"apple":1},"cherrypie":{"sweetdough":1,"cherry":1},"mushroompie":{"dough":1,"mushroom":1,"cheese":1},"bananabread":{"dough":1,"banana":1,"sugar":1},"margherita":{"rolled":1,"sauce":1,"grated":1},"meatpizza":{"rolled":1,"sauce":1,"grated":1,"meat":1},"mushroompizza":{"rolled":1,"sauce":1,"grated":1,"mushroom":1},"hawaiian":{"rolled":1,"grated":1,"friedbacon":1,"pineapple":1},"vegpizza":{"rolled":1,"sauce":1,"pepper":1,"tomato":1},"casserole":{"potato":1,"mince":1,"cheese":1},"vegsalad":{"tomato":1,"cucumber":1,"lettuce":1},"fruit":{"apple":1,"banana":1,"orange":1},"caesar":{"chickensteak":1,"lettuce":1,"cheese":1,"mayo":1},"greek":{"tomato":1,"cucumber":1,"cheese":1,"oil":1},"vinaigrette":{"beet":1,"carrot":1,"potato":1,"oil":1},"sushi":{"cookedrice":1,"fish":1},"shrimpsushi":{"cookedrice":1,"shrimp":1},"roll":{"cookedrice":1,"cucumber":1},"cookie":{"sweetdough":1},"chococookie":{"sweetdough":1,"chocolate":1},"donut":{"sweetdough":1,"oil":1},"jellydonut":{"donut":1,"puree":1},"muffin":{"sweetdough":1,"butter":1},"waffle":{"sweetdough":1,"butter":1},"carrotcake":{"sweetdough":1,"carrot":1,"frosting":1},"chococake":{"sweetdough":1,"chocolate":1,"frosting":1},"cheesecake":{"sweetdough":1,"cheese":1,"cream":1},"vanillaice":{"cream":1,"sugar":1,"vanilla":1},"chocoice":{"cream":1,"chocolate":1},"candy":{"sugar":1,"water":1},"jelly":{"gelatin":1,"puree":1},"berries":{"berry":1,"blueberry":1,"gelatin":1,"water":1},"sorbet":{"melon":1,"mint":1,"lime":1,"sugar":1},"pudding":{"coffee":1,"milk":1,"starch":1,"sugar":1},"pearhoney":{"pear":1,"honey":1,"lemon":1},"grapesalad":{"grape":1,"cheese":1,"lettuce":1},"eggplantgrill":{"eggplant":1,"chili":1,"garlic":1,"blackpepper":1,"oil":1}},"routes":{"flour":["processor"],"sugar":["processor"],"oil":["processor"],"starch":["processor"],"mince":["processor"],"dough":["processor"],"yeastdough":["processor"],"sweetdough":["processor"],"crumbs":["processor"],"sauce":["processor"],"mayo":["processor"],"frosting":["processor"],"tofu":["processor"],"puree":["processor"],"rawpatty":["table"],"rolled":["table"],"breadslice":["table"],"friesraw":["table"],"grated":["table"],"burger":["table"],"fishburger":["table"],"chickenburger":["table"],"sandwich":["table"],"vegsalad":["table"],"fruit":["table"],"caesar":["table"],"greek":["table"],"vinaigrette":["table"],"sushi":["table"],"shrimpsushi":["table"],"roll":["table"],"jellydonut":["table"],"grapesalad":["table"],"patty":["grill"],"friedegg":["grill"],"friedbacon":["grill"],"steak":["grill"],"friedfish":["grill"],"chickensteak":["grill"],"toast":["grill"],"waffle":["grill"],"eggplantgrill":["grill"],"bun":["stove"],"cookedrice":["stove"],"bakedpotato":["stove"],"boiledpotato":["stove"],"bread":["stove"],"bananabread":["stove"],"cookie":["stove"],"chococookie":["stove"],"muffin":["stove"],"pearhoney":["stove"],"boiledegg":["microwave"],"popcorn":["microwave"],"cheesyfries":["microwave"],"chocolate":["candy"],"candy":["candy"],"fries":["fryer"],"donut":["fryer"],"omelet":["processor","stove"],"mash":["stove","processor"],"cheeseburger":["table","microwave"],"doubleburger":["table","microwave"],"vegaburger":["grill","table"],"nuggets":["table","fryer"],"rings":["table","fryer"],"vegsoup":["table","stove"],"tomatosoup":["table","stove"],"chickensoup":["table","stove"],"mushroomsoup":["table","stove"],"meatballsoup":["table","stove"],"borsch":["table","stove"],"fishsoup":["table","stove"],"pumpkinsoup":["table","stove"],"meatpie":["table","stove"],"applepie":["table","stove"],"cherrypie":["table","stove"],"mushroompie":["table","stove"],"margherita":["table","stove"],"meatpizza":["table","stove"],"mushroompizza":["table","stove"],"hawaiian":["table","stove"],"vegpizza":["table","stove"],"casserole":["table","stove"],"cheesecake":["table","stove"],"carrotcake":["stove","table"],"chococake":["stove","table"],"vanillaice":["processor","candy"],"chocoice":["processor","candy"],"sorbet":["processor","candy"],"jelly":["candy","fridge"],"berries":["candy","fridge"],"pudding":["stove","fridge"],"washed":["sink"]}};
function PdaGuide(){
 const [query,set]=l.useState(""),[tab,select]=l.useState("Памятка");
 const {items,parts,routes}=pdaBook;
 const normal=x=>x.toLowerCase().replaceAll("ё","е").trim();
 const name=id=>KitchenModels.find(m=>m.code===id)?.label||"Прибор";
 const found=Object.keys(routes).filter(id=>normal([items[id][0],...Object.keys(parts[id]).map(x=>items[x][0]),...routes[id].map(name)].join(" ")).includes(normal(query))).sort((a,b)=>items[a][0].localeCompare(items[b][0],"ru"));
 const topics=[
 ["Как пользоваться КПК","Нажмите «КПК» внизу экрана, чтобы вернуться к приложениям. Устройство всегда при вас. Заряд в строке состояния относится к рации или гарнитуре."],
 ["Сканер и двери","Нажмите «Сканер» внизу экрана. Для зоны достаточно одного кода. Для закрытого объекта нужны все указанные доступы на одной надетой ID-карте. Если доступы не заданы, карта не нужна."],
 ["Связь","В «Экипаже» можно найти сотрудника по имени или профессии и написать ему. Личные сообщения требуют питания и работающего ретранслятора в комнате. Объявления и канал профессии находятся в «Связи»."],
 ["Банк и торговля","В начале раунда на счёте 20 кредитов. Каждые 10 минут начисляется 5. Для торговли наденьте свою именную ID-карту. Держите товар в руке, пока покупатель в той же комнате не оплатит всю стопку."],
 ["Снабжение","Выберите отдел и груз. Для оплаты и выдачи нужен обычный фабрикатор и доступ «Снабжение» или «Командование». Расходы идут из бюджета станции."],
 ["Сбор сырья","На карте можно искать лом. Одна находка на комнату за раунд. Переработка в фабрикаторе даёт 2 металла и 1 полимер."],
 ["Кухня","Откройте шкафы и холодильник, затем книгу рецептов в рабочей зоне. Она учитывает целые продукты и заготовки. Испытания добровольные. Качество меняет сытость на 25% в любую сторону."],
 ["Сборка техники","На фабрикаторе изготовьте комплект каркаса и детали. Возьмите комплект каркаса и ремкомплект в руки. На карте нажмите «Установить каркас». Вернуться к прибору можно с карты в той же комнате. Также можно взять готовый каркас или переоборудовать пустой шкаф. Выберите чертёж, вложите детали и соберите прибор с ремкомплектом в руке. Для переноса откройте прибор, наденьте рюкзак и нажмите «Разобрать для переноса». В другой комнате на карте выберите «Собрать заново»."]
 ];
 return e.jsxs("section",{className:"space-y-3",children:[
  e.jsx("div",{className:"flex gap-2",children:["Памятка","Рецепты"].map(t=>e.jsx(k,{size:"sm",variant:t===tab?"primary":"secondary",onClick:()=>select(t),children:t},t))}),
  tab==="Памятка"?topics.map(([title,body])=>e.jsxs("details",{className:"rounded-xl bg-slate-900 p-3",children:[e.jsx("summary",{className:"cursor-pointer font-semibold",children:title}),e.jsx("p",{className:"mt-2 text-sm text-slate-300",children:body})]},title)):e.jsxs(e.Fragment,{children:[
   e.jsx("input",{className:"w-full rounded-lg bg-slate-800 p-3 text-white",type:"search",placeholder:"Блюдо, продукт или прибор","aria-label":"Найти рецепт",value:query,onChange:ev=>set(ev.target.value)}),
   e.jsx("p",{className:"text-sm text-slate-400",children:"Найдено · "+found.length+" из "+Object.keys(routes).length+". Для приготовления откройте кухонную зону."}),
   found.map(id=>e.jsxs("details",{className:"rounded-xl bg-slate-900 p-3",children:[
    e.jsx("summary",{className:"cursor-pointer font-semibold",children:items[id][0]+" × "+items[id][1]}),
    e.jsx("p",{className:"my-2 text-sm text-teal-300",children:routes[id].map(name).join(" → ")}),
    Object.entries(parts[id]).map(([part,n])=>e.jsx("p",{className:"text-sm",children:items[part][0]+" × "+n},part))
   ]},id))
  ]})
 ]})
}
function PdaApps({session,inventory,refresh,busy,nav}){
 if(nav.page==="guide")return e.jsx(PdaGuide,{});
 if(nav.page==="bank")return e.jsx(CrewWallet,{session,inventory,refresh,busy,embedded:true});
 if(nav.page==="cargo")return e.jsx(CargoDesk,{session,embedded:true});
 if(nav.page==="mail"||nav.page==="crew")return e.jsx(l.Suspense,{fallback:"Открываем связь…",children:e.jsx(PdaRadio,{session,directory:nav.page==="crew",recipient:nav.recipient||"",write:id=>nav.go("mail",id)},nav.page+nav.recipient)});
 return null
}
function CrewPda({session,inventory,refresh,busy}){
 const [open,toggle]=l.useState(false),[app,pick]=l.useState("Банк"),[recipient,to]=l.useState("");

 function launch(name,id=""){to(id);pick(name)}
 return e.jsxs("section",{className:"rounded-2xl border border-slate-700 bg-slate-950 p-3 text-slate-100 space-y-3",children:[
   e.jsxs("button",{type:"button",className:"flex w-full items-center justify-between gap-3 text-left","aria-expanded":open,onClick:()=>toggle(!open),children:[
    e.jsxs("span",{className:"min-w-0 break-words",children:[
     e.jsx("strong",{className:"text-teal-300",children:"Персональный КПК"}),
     e.jsx("span",{className:"block text-xs text-slate-300",children:open?inventory.character:"Личный счёт · Связь · Снабжение"})
    ]}),e.jsx("span",{className:"text-sm",children:open?"Свернуть":"Открыть"})
   ]}),
   open&&e.jsxs(e.Fragment,{children:[
    e.jsx("nav",{"aria-label":"Приложения КПК",className:"grid grid-cols-2 gap-2",children:["Банк","Сообщения","Экипаж","Снабжение"].map(name=>e.jsx("button",{type:"button","aria-pressed":app===name,onClick:()=>launch(name),className:"rounded-xl px-2 py-3 text-sm font-semibold "+(app===name?"bg-teal-300 text-slate-950":"bg-slate-800"),children:name},name))}),
    app==="Банк"?e.jsx(CrewWallet,{session,inventory,refresh,busy,embedded:true}):app==="Снабжение"?e.jsx(CargoDesk,{session,embedded:true}):e.jsx(l.Suspense,{fallback:"Открываем связь…",children:e.jsx(PdaRadio,{session,directory:app==="Экипаж",recipient,write:id=>launch("Сообщения",id)},app+recipient)})
   ]})
 ]})
}
function Ds({session:n}){var ne,J;const[c,w]=l.useState(""),[N,m]=l.useState(null),p=l.useRef(null),j=()=>w(""),C=N&&c?{badge:c,target:N,close:j}:void 0,[r,x]=l.useState(),t=ae(),h=t==null?void 0:t.reportInventory;l.useEffect(()=>h==null?void 0:h(r),[r,h]);const[f,b]=l.useState(),[d,y]=l.useState(!1),[u,M]=l.useState(""),[q,s]=l.useState(""),[E,L]=l.useState(""),S=l.useRef(0),P=l.useCallback(async()=>{var T;const a=++S.current;try{const g=await ls(n);if(a!==S.current)return;x(g),((T=g.vitals)!=null&&T.unconscious||g.death!==void 0)&&(b(void 0),w("")),L("")}catch(g){if(a!==S.current)return;x(void 0),w(""),b(void 0),L(K(g,"Ошибка загрузки"))}},[n]);l.useEffect(()=>{P();const a=window.setInterval(()=>{document.hidden||P()},5e3);return()=>{window.clearInterval(a)}},[P]);async function F(a,T,g={}){y(!0),s(""),M(""),b(void 0);try{const reply=await us(n,T,{id:a.id,revision:a.revision,...g});if(T==="install_implant"&&reply?.installed)M(a.label+" · установлен");if(T==="discard_implant"&&reply?.discarded)M("Слот импланта свободен");if(T==="laser_mode"&&reply?.reloaded)M(a.ammo.nonlethal?"Включён боевой режим":"Включено оглушение");if(T==="swap_ammo"&&reply?.reloaded)M(a.ammo.nonlethal?"Заряжены боевые пули":"Заряжены резиновые пули");if(T==="reload"&&reply?.reloaded)M(a.label+" · Оружие перезаряжено");if(T==="repair_gear"&&reply?.repaired)M(a.label+" · Ремонт завершён");if(T==="eat")M(a.label+" · Сытость +"+reply.gain.toLocaleString("ru-RU")+" · "+reply.value+"/100");return !0}catch(Y){return s(K(Y,"Ошибка действия")),!1}finally{await P(),y(!1)}}const o=e.jsx(Fs,{menu:C,session:n,inventory:r,refresh:P});if(!r)return e.jsxs(e.Fragment,{children:[o,e.jsx("p",{role:"status",children:E||"Загрузка инвентаря…"})]});const z=e.jsxs(e.Fragment,{children:[r.virology?.zones?.length>0&&e.jsx(G,{page:"map",children:e.jsx(QuarantineNotice,{zones:r.virology.zones})}),e.jsx(G,{page:"overview",children:e.jsxs(e.Fragment,{children:[e.jsx(QuarantineNotice,{zones:r.virology?.zones}),r.hunger?.rate>0&&r.hunger.value<=40&&e.jsx(HungerMeter,{data:r.hunger,compact:true}),e.jsx(ds,{events:r.incidents})]})}),!!((ne=r.staff)!=null&&ne.length)&&e.jsx(G,{page:"more",children:e.jsx(os,{session:n},r.staff.join(","))})]});if(r.death!==void 0)return e.jsxs(e.Fragment,{children:[z,e.jsxs(G,{page:"health",children:[r.borg&&e.jsx(BorgControls,{session:n,data:r.borg,badge:r.badge,refresh:P},r.borg.mode+(r.borg.module||"")+(r.borg.law?.version||"")),r.plague&&e.jsx(PlaguePanel,{session:n,data:r.plague,refresh:P}),r.borg?.mode!=="active"&&r.plague?.mode!=="walker"&&e.jsx(Pe,{seconds:r.death}),r.death===0&&r.replacement&&e.jsx(xs,{session:n,state:r.badge,data:r.replacement,refresh:P}),r.death>0&&e.jsx("p",{children:"Покажите свой бейдж игроку с дефибриллятором в этой комнате."}),o]})]});const W=e.jsxs(e.Fragment,{children:[r.traitMail?.length>0&&e.jsxs("details",{className:"rounded-lg bg-slate-900 p-3 text-sm text-slate-100",children:[e.jsx("summary",{children:r.traitMail[0]}),r.traitMail.slice(1).map((text,i)=>e.jsx("p",{children:text},i))]}),e.jsx(HungerMeter,{data:r.hunger}),r.vitals&&e.jsx(ws,{vitals:r.vitals}),e.jsx(GearSummary,{inventory:r})]}),O=e.jsx(We,{menu:C,session:n,inventory:r,refresh:P});if((J=r.vitals)!=null&&J.unconscious)return e.jsxs(e.Fragment,{children:[z,e.jsxs(G,{page:"health",children:[W,O,o]})]});const{items:_}=r,v=_.filter(a=>a.incoming);async function $(a,T){const g=await F(a,"move",{place:T});return g&&M(a.label+" → "+B[T].label),g}const A=a=>a.kind==="back"&&_.some(T=>T.bag===a.id&&T.reserved),Q=_.filter(a=>!a.incoming&&!a.reserved&&a.place&&qe(a,_)&&!A(a));function te(a){const T=A(a),g=me.filter(R=>ie(R,a)<=re(R,_)),Y=me.filter(R=>R!==a.place&&ie(R,a)<=re(R,_));return e.jsxs("div",{className:"space-y-2 border-t border-surface-100 py-3",children:[e.jsxs("div",{className:"break-words font-medium",children:[a.label,e.jsx(IdFace,{item:a}),a.kind==="supply"&&` × ${a.quantity}`,a.portions>0&&e.jsx("span",{className:"block text-xs",children:"Всего порций · "+a.portions})]}),a.kind==="back"&&e.jsxs("p",{className:"text-sm",children:["Внутри предметов: ",a.contents,". Передаётся целиком.",a.place==="hands"&&" Наденьте, чтобы открыть."]}),e.jsxs("p",{className:"text-sm text-surface-500",children:[a.kind!=="item"&&ms[a.kind]+" · ",fs[a.size],a.tool&&" · инструмент",a.charge!==void 0&&` · заряд ${a.charge}%`,a.defibrillator&&" · Дефибриллятор",a.catalogCode==="beaker"&&" · "+formulaText(a.flask||emptyFlask),a.medicine&&" · "+medNames([a.medicine,a.secondaryMed])+" · "+a.doses+"/3",a.wear!==2&&a.breathing&&" · "+Re[a.breathing],a.tankSeconds!==void 0&&" · "+gearAir(a),a.reserved&&(a.incoming?" · Отправитель: ":" · Ожидает принятия: "),a.partner]}),fieldNotes[a.catalogCode]&&e.jsx(FieldItem,{item:a,inventory:r,busy:d,act:F}),a.ammo&&e.jsx(AmmoCard,{item:a,inventory:r,busy:d,act:F}),a.wear>0&&e.jsx(GearRepair,{item:a,inventory:r,busy:d,act:F}),!a.wear&&gearInfo[a.catalogCode]&&e.jsxs("p",{className:"text-xs text-slate-400",children:["Слот «",gearInfo[a.catalogCode][1],"» · ",gearInfo[a.catalogCode][2],a.wear===0?a.catalogCode==="stun_gun"?" Заряд · 2 из 2.":" Прочность · 2 из 2.":""]}),T&&e.jsx("p",{children:"Сначала завершите передачу вещей из рюкзака."}),!a.reserved&&!a.incoming&&a.satiety>0&&a.portions>0&&r.hunger&&qe(a,_)&&e.jsx(k,{type:"button",size:"sm",disabled:d||r.hunger.value>=100,onClick:()=>F(a,"eat"),children:r.hunger.value>=100?"Вы сыты":"Съесть порцию · +"+Math.min(a.satiety,100-r.hunger.value)}),!a.reserved&&a.kind==="supply"&&e.jsxs(e.Fragment,{children:[a.quantity>1&&e.jsxs("details",{children:[e.jsx("summary",{className:"cursor-pointer",children:"Разделить стопку"}),g.length?e.jsxs("form",{className:"flex flex-wrap gap-2 py-2",onSubmit:R=>{R.preventDefault();const Z=new FormData(R.currentTarget);F(a,"split",{amount:Number(Z.get("amount")),place:Z.get("place")})},children:[e.jsx("input",{"aria-label":"Сколько отделить",type:"number",name:"amount",required:!0,min:1,max:a.quantity-1,defaultValue:1,className:"w-16 rounded-lg bg-surface-100 p-2"}),e.jsx("select",{name:"place","aria-label":"Куда положить",className:"rounded-lg bg-surface-100 p-2",children:g.map(R=>e.jsx("option",{value:R,children:B[R].label},R))}),e.jsx(k,{type:"submit",size:"sm",disabled:d,children:"Отделить"})]}):e.jsx("p",{children:"Освободите место для второй стопки."})]}),js(a,_).map(R=>e.jsxs(k,{variant:"secondary",size:"sm",disabled:d,onClick:()=>void F(a,"merge",{target:R.id,targetRevision:R.revision}),children:["Объединить · ",R.place&&B[R.place].label," × ",R.quantity]},R.id))]}),!T&&(!a.reserved||a.incoming)&&e.jsxs("div",{className:"flex flex-wrap gap-2",children:[Y.length>0?e.jsx("span",{className:"w-full text-sm",children:a.incoming?"Принять в":"Куда переместить?"}):a.incoming&&e.jsx("p",{children:"Освободите место для этого предмета"}),Y.map(R=>e.jsx(k,{variant:"secondary",size:"sm",disabled:d,onClick:()=>a.incoming?void F(a,"accept",{place:R}):void $(a,R),children:a.incoming?B[R].label:Rs[R]},R))]}),a.reserved?e.jsx(k,{variant:"ghost",size:"sm",disabled:d,onClick:()=>void F(a,"cancel"),children:a.incoming?"Отклонить":"Отменить передачу"}):!T&&e.jsx(k,{size:"sm",disabled:d,onClick:()=>b(a),children:a.kind==="back"?"Передать рюкзак по коду":"Передать по коду"})]},a.id)}return e.jsxs(e.Fragment,{children:[z,t&&e.jsx(PdaApps,{session:n,inventory:r,refresh:P,busy:d,nav:t},n+":"+r.badge),!t&&r.character&&e.jsxs("h2",{className:"font-semibold",children:["Персонаж · ",r.character]}),e.jsx(G,{page:"radio",children:_.map(a=>a.device&&!a.incoming&&!a.reserved&&a.place===(a.device==="headset"?"head":"hands")?e.jsx(l.Suspense,{fallback:null,children:e.jsx(hs,{session:n,id:a.id,revision:a.revision,device:a.device,refresh:P,items:_,charge:a.charge,runtime:a.runtime})},a.id):null)}),e.jsxs(G,{page:"health",children:[r.plague&&e.jsx(PlaguePanel,{session:n,data:r.plague,refresh:P}),W,O]}),o,e.jsxs("section",{className:"space-y-3",children:[e.jsx(Es,{session:n,inventory:r,refresh:P,onBadge:w}),c&&de.createPortal(e.jsx(U,{open:!0,title:"Бейдж игрока",onClose:j,className:"max-h-[85dvh] overflow-y-auto",children:e.jsxs("div",{className:"space-y-3",children:[e.jsx("p",{children:c===r.badge?"Это ваш бейдж.":"Бейдж считан. Выберите действие."}),e.jsx("div",{ref:m,className:"grid gap-2"}),c!==r.badge&&e.jsxs("details",{children:[e.jsx("summary",{className:"cursor-pointer py-2 font-semibold",children:"Передать предмет"}),!Q.length&&e.jsx("p",{children:"Нет доступных предметов."}),Q.map(a=>e.jsxs(k,{className:"my-1 w-full",disabled:d,onClick:()=>{j(),t==null||t.go("inventory"),oe(p.current),F(a,"offer",{badge:c})},children:["Передать · ",a.label,a.place&&" · "+B[a.place].label]},a.id))]}),e.jsx(k,{variant:"ghost",onClick:j,children:"Отмена"})]})}),document.body),e.jsxs(G,{page:"inventory",children:[e.jsx("div",{className:"flex items-center justify-between",children:e.jsx("h2",{ref:p,className:t?"sr-only":"text-xl font-bold",children:"Инвентарь"})}),q&&e.jsx("p",{role:"alert",className:"text-error-500",children:q}),v.length>0&&e.jsxs(X,{children:[e.jsx("h3",{className:"font-bold",children:"Вам передают"}),v.map(te)]}),u&&e.jsx("p",{role:"status",className:"break-words text-sm text-primary-400",children:u}),e.jsx(HungerMeter,{data:r.hunger,compact:true}),!t&&e.jsx(CrewPda,{session:n,inventory:r,refresh:P,busy:d},n+":"+r.badge),e.jsx(GearSummary,{inventory:r}),e.jsx(FieldImplant,{chip:r.fieldImplant,busy:d,act:F}),e.jsx(Ms,{items:_,busy:d,move:$,row:te})]}),e.jsx(U,{open:!!f,title:`Передать · ${f==null?void 0:f.label}`,onClose:()=>b(void 0),children:f&&e.jsx(xe,{onScan:a=>void F(f,"offer",{badge:a})})})]})]})}export{Ds as InventoryPanel};
