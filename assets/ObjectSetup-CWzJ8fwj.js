import{r as c,j as a,C as w,S as u,I as h,A as y,B as d,ao as C,a0 as f,O as g,a as N}from"./index-CdwlDJHr.js";import{S as T}from"./Fabricator-BcPAzV99.js";function A({expanded:v=!1,session:n}){const[o,S]=c.useState(),b=(o==null?void 0:o.rooms.map(e=>({value:e.id,label:e.label})))??[],[q,k]=c.useState([]),[l,m]=c.useState("container"),[i,p]=c.useState(!1),[j,x]=c.useState("");
const [selected, selectRoom] = c.useState("");
const groups = new Map(b.map(({value}) => [value, []]));
const unassigned = [];
for (const item of q) (groups.get(item.room_id) ?? unassigned).push(item);
const tabs = b.map(({value,label}) => ({id:value,label,items:groups.get(value)}));
if (unassigned.length) tabs.push({id:"unassigned",label:"Без комнаты",items:unassigned});
const active = tabs.find(tab => tab.id === selected) ?? tabs[0];
const roomId = active && groups.has(active.id) ? active.id : "";
const items = active?.items ?? [];
const roomTabs = a.jsx("nav",{
  "aria-label":"Комнаты станции",
  style:{display:"flex",gap:8,overflowX:"auto",padding:"6px 2px 12px",maxWidth:"100%",scrollSnapType:"x proximity"},
  children:tabs.map(tab=>a.jsx("button",{
    type:"button",
    disabled:i,
    "aria-pressed":tab.id===active.id,
    onClick:event=>{
      selectRoom(tab.id);
      event.currentTarget.scrollIntoView?.({behavior:"smooth",block:"nearest",inline:"nearest"});
    },
    style:{flex:"0 0 auto",maxWidth:"85%",overflowWrap:"anywhere",scrollSnapAlign:"start",
      minHeight:44,borderRadius:10,padding:"9px 13px",fontSize:14,fontWeight:600,
      background:tab.id===active.id?"#5eead4":"#1e293b",color:tab.id===active.id?"#020617":"#e2e8f0"},
    children:[tab.label," · ",tab.items.length]
  },tab.id))
});
async function t(e,r={}){p(!0),x("");try{return e==="bind"?await f(n,"bind",r):e!=="list"&&await g(n,e,r),S(await f(n,"map")),k(await g(n,"list")),!0}catch(s){return x(N(s,"Ошибка объекта")),!1}finally{p(!1)}}return a.jsx(w,{children:a.jsxs("details",{open:v||void 0,onToggle:e=>{e.target===e.currentTarget&&e.currentTarget.open&&t("list")},children:[a.jsx("summary",{className:"cursor-pointer font-semibold",children:"Контейнеры и терминалы"}),roomTabs,roomId && a.jsxs("details",{className:"my-4",children:[
a.jsx("summary",{className:"cursor-pointer font-semibold",children:"Добавить объект · "+active.label}),
a.jsxs("form",{className:"my-4 space-y-3",onSubmit:async e=>{e.preventDefault();const r=e.currentTarget,s=new FormData(r);await t("create",{kind:l,label:s.get("label"),room:roomId,capacity:s.get("capacity"),access:s.getAll("access")})&&(r.reset(),m("container"))},children:[a.jsx(u,{id:"object-kind",label:"Тип объекта",value:l,onChange:e=>m(e.target.value),options:[{value:"container",label:"Контейнер"},{value:"fabricator",label:"Фабрикатор"},{value:"terminal",label:"Терминал доступов"},{value:"charger",label:"Зарядная станция"}]}),l==="fabricator"&&a.jsx("p",{children:"Только первый фабрикатор получает 12 металла и 8 полимера. Ячейки определяют вместимость выхода."}),a.jsx(h,{id:"object-label",name:"label",label:"Название объекта",required:!0,maxLength:60,pattern:".*\\S.*"}),l!=="terminal"&&a.jsx(a.Fragment,{children:l!=="charger"&&a.jsx(h,{id:"object-capacity",type:"number",label:"Ячейки (1–100)",name:"capacity",required:!0,min:1,max:100,defaultValue:6})}),a.jsx(y,{}),a.jsx(d,{type:"submit",disabled:i,children:"Создать объект"})]})]}),j&&a.jsx("p",{role:"alert",children:j}),a.jsx(d,{size:"sm",variant:"secondary",disabled:i,onClick:()=>void t("list"),children:"Обновить объекты"}),
active && a.jsxs("h3",{className:"font-semibold",children:[active.label," · ",items.length]}),
active && !items.length && a.jsx("p",{role:"status",children:"В этой комнате пока нет объектов."}),
items.map(e=>{var r;return a.jsxs("div",{className:"space-y-2 border-t border-surface-200 py-3",children:[a.jsx("h3",{className:"break-words font-bold",children:e.label}),a.jsxs("p",{children:[e.charger?"Зарядная станция":e.kind==="terminal"?"Терминал":`Ячеек: ${e.capacity} · ${e.opened?"Открыт":"Закрыт"}`," · ",((r=e.required_access)==null?void 0:r.join(" и "))||"Без карты"]}),a.jsxs("details",{children:[a.jsx("summary",{className:"cursor-pointer",children:"Изменить доступы объекта"}),a.jsxs("form",{onSubmit:s=>{s.preventDefault(),t("requirements",{object:e.id,previous:e.required_access,access:new FormData(s.currentTarget).getAll("access")})},children:[a.jsx(y,{selected:e.required_access}),a.jsx(d,{size:"sm",type:"submit",disabled:i,children:"Сохранить доступы"})]},JSON.stringify(e.required_access))]}),a.jsx(u,{id:"bind-"+e.id,label:"Комната объекта",disabled:i,options:b,value:e.room_id,onChange:s=>void t("bind",{object:e.id,room:s.target.value})}),e.factory&&a.jsxs(a.Fragment,{children:[a.jsxs("p",{children:["Фабрикатор · заказов ",e.factory.queue.length]}),a.jsx(T,{id:e.id,busy:i,factory:e.factory,add:s=>t("restock",{...s}),ship:s=>t("shipment",{...s})})]}),a.jsx(C,{object:e,kind:"object"}),a.jsx(d,{variant:"secondary",size:"sm",disabled:i,onClick:()=>void t(e.enabled?"disable":"enable",{object:e.id}),children:e.enabled?"Отключить":"Включить"})]},e.id)})]})})}export{A as ObjectSetup};
