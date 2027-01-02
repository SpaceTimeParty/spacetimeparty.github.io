import{KitchenModels as kitchenList,KitchenInfo,r as c,j as a,C as w,S as u,I as h,A as y,B as d,ao as C,a0 as f,O as g,a as N}from"./index-CdwlDJHr.js";import{S as T}from"./Fabricator-BcPAzV99.js";function HostMaintenance({item,busy,act}){
 const fault=item.machine_fault;
 const cause={outage:"Обрыв питания",breach:"Разгерметизация",manual:"Отказ оборудования",overload:"Перегрузка сети"};
 const control=(title,fn)=>a.jsx(d,{type:"button",variant:"secondary",size:"sm",disabled:busy,onClick:fn,children:title});
 if(fault)return a.jsxs("div",{className:"space-y-2",children:[
  a.jsx("p",{className:"text-sm text-amber-400",children:(cause[fault.cause]||"Поломка")+" · "+(fault.diagnosed?"Диагностика проведена":"Требуется диагностика")}),
  item.damageAllowed&&control("Восстановить прибор",()=>{
   if(confirm("Восстановить «"+item.label+"» без расхода запчастей? Питание комнаты не изменится."))
    act("maintenance",{object:item.id,op:"restore",fault:fault.id})
  })
 ]});
 return a.jsxs("div",{className:"flex flex-wrap gap-2",children:[
  control(item.enabled?"Отключить":"Включить",()=>act(item.enabled?"disable":"enable",{object:item.id})),
  item.enabled&&item.serviceable&&item.damageAllowed&&control("Вызвать поломку",()=>{
   if(confirm("Вывести «"+item.label+"» из строя? Для ремонта потребуется заменить одну деталь."))
    act("maintenance",{object:item.id,op:"break"})
  })
 ]})
}
function ZoneEditor({room,items,busy,save}){
 const initial=[...new Map(items.filter(i=>i.zone_id).map(i=>[i.zone_id,{id:i.zone_id,label:i.zone_label}])).values()];
 const original=room.zoneTitle?"common":initial.length?"group":"single";
 const [mode,setMode]=c.useState(original),[name,setName]=c.useState(room.zoneTitle||room.label);
 const [zones,setZones]=c.useState(initial.map(z=>({...z,key:z.id})));
 const [assign,setAssign]=c.useState(Object.fromEntries(items.map(i=>[i.id,i.zone_id||""])));
 const [notice,setNotice]=c.useState("");
 const groups=zones.map(z=>({id:z.id,label:z.label.trim(),members:items.filter(i=>assign[i.id]===z.key).map(i=>i.id)}));
 const style={width:"100%",padding:"10px",background:"#101b30",color:"#eef2ff",border:"1px solid #495569",borderRadius:10};
 const btn=(title,fn,on=false)=>a.jsx("button",{type:"button",className:"rounded-lg px-3 py-2 text-sm font-semibold",style:{background:on?"#5eead4":"#1e293b",color:on?"#020617":"#e2e8f0",minHeight:42},"aria-pressed":on,onClick:()=>{setNotice("");fn()},children:title},title);
 const input=(value,label,onChange)=>a.jsxs("label",{className:"block text-sm",children:[label,a.jsx("input",{style,value,maxLength:60,required:true,onChange:e=>onChange(e.target.value)})]});
 const codes=mode==="common"?Number(items.length>0):mode==="single"?items.length:groups.filter(g=>g.members.length).length+items.filter(i=>!zones.some(z=>z.key===assign[i.id])).length;
 async function apply(event){
   event.preventDefault();
   if(mode==="group"&&(!groups.length||groups.some(g=>!g.label||!g.members.length)))return setNotice("Назовите каждую зону и выберите для неё хотя бы один объект.");
   const ok=await save("save_zones",{room:room.id,previousTitle:room.zoneTitle??null,previous:Object.fromEntries(items.map(i=>[i.id,[i.zone_id,i.zone_label]])),common:mode==="common"?name.trim():null,groups:mode==="group"?groups:[]});
   if(ok)setNotice("Настройки сохранены");
 }
 return a.jsxs("section",{className:"my-3 space-y-3 rounded-xl border border-surface-200 p-3",children:[
 a.jsxs("details",{children:[a.jsx("summary",{className:"cursor-pointer font-semibold",children:"Рабочие зоны · "+({common:"Общий код",single:"Отдельные коды",group:"Группы"})[original]}),
 a.jsx("form",{onSubmit:apply,onChange:()=>setNotice(""),children:a.jsxs("fieldset",{className:"mt-3 space-y-3",disabled:busy,children:[
 a.jsx("div",{className:"flex flex-wrap gap-2",children:[["single","По отдельности"],["group","Группы"],["common","Один код на все"]].map(([key,title])=>btn(title,()=>setMode(key),mode===key))}),
 mode==="common"&&input(name,"Название общей зоны",setName),
 mode==="common"&&a.jsx("p",{className:"text-sm",children:"Новые объекты этой комнаты тоже попадут в зону."}),
 mode==="group"&&a.jsxs(a.Fragment,{children:[
 zones.map((z,index)=>a.jsxs("div",{className:"space-y-1",children:[input(z.label,"Зона "+(index+1),label=>setZones(zones.map(v=>v===z?{...z,label}:v))),btn("Удалить зону",()=>setZones(zones.filter(v=>v!==z)))]},z.key)),
 btn("+ Создать зону",()=>setZones([...zones,{key:crypto.randomUUID(),label:"Зона "+(zones.length+1)}])),
 items.map(i=>a.jsxs("label",{className:"block break-words text-sm",children:[i.label,a.jsxs("select",{style,value:zones.some(z=>z.key===assign[i.id])?assign[i.id]:"",onChange:e=>setAssign({...assign,[i.id]:e.target.value}),children:[a.jsx("option",{value:"",children:"Отдельный код"}),zones.map(z=>a.jsx("option",{value:z.key,children:z.label},z.key))]})]},i.id))]}),
 a.jsxs("p",{className:"text-sm",children:["Кодов для объектов в PDF — ",codes,". Старые коды отдельных объектов продолжат работать."]}),
 initial.some(z=>mode==="single"||mode==="common"&&original!=="common"||mode==="group"&&!zones.some(v=>v.id===z.id))&&a.jsx("p",{className:"text-sm text-amber-400",children:"Коды удалённых зон перестанут работать после сохранения."}),
 a.jsx(d,{type:"submit",size:"sm",children:"Сохранить зоны"}),notice&&a.jsx("p",{role:"status",children:notice})]})})]}),
 initial.map(z=>a.jsxs("div",{className:"space-y-1 break-words border-t border-surface-200 pt-2",children:[a.jsx("strong",{children:z.label}),a.jsx("p",{className:"text-sm",children:items.filter(i=>i.zone_id===z.id).map(i=>i.label).join(" · ")}),a.jsx(C,{object:z,kind:"zone"})]},z.id))]})
}
function A({expanded:v=!1,session:n}){const[o,S]=c.useState(),b=(o==null?void 0:o.rooms.map(e=>({value:e.id,label:e.label})))??[],[q,k]=c.useState([]),[l,m]=c.useState("container"),[i,p]=c.useState(!1),[j,x]=c.useState("");
const labPlans=[{"code":"console","label":"Исследовательская консоль","capacity":1,"parts":["sensor","manipulator"],"description":"Открывает чертежи по результатам двух анализов."},{"code":"analyzer","label":"Деструктивный анализатор","capacity":1,"parts":["laser","sensor","filter"],"description":"Разбирает образец из руки. Деталь расходуется."},{"code":"protolathe","label":"Протолат","capacity":6,"parts":["laser","manipulator","bin","motor"],"description":"Изготавливает изученные компоненты второго и третьего уровней."}],labDevice=labPlans.find(x=>l===x.code);const distributors={"food":"Питание","med":"Медикаменты","tools":"Инструменты","gear":"Экипировка"},vending=l.startsWith("vend-")?l.slice(5):null;const KitchenModels=[...kitchenList,{"code":"frame","label":"Монтажный каркас","capacity":8,"kw":0,"description":"Откройте каркас, положите детали по чертежу и возьмите ремкомплект в руку.","parts":[]}];const device=KitchenModels.find(row=>l==="kitchen-"+row.code);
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
async function t(e,r={}){p(!0),x("");try{return e==="bind"?await f(n,"bind",r):e!=="list"&&await g(n,e,r),S(await f(n,"map")),k(await g(n,"list")),!0}catch(s){return x(N(s,"Ошибка объекта")),!1}finally{p(!1)}}return a.jsx(w,{children:a.jsxs("details",{open:v||void 0,onToggle:e=>{e.target===e.currentTarget&&e.currentTarget.open&&t("list")},children:[a.jsx("summary",{className:"cursor-pointer font-semibold",children:"Объекты и рабочие зоны"}),roomTabs,roomId && a.jsx(ZoneEditor,{room:o.rooms.find(v=>v.id===roomId),items:items.filter(i=>!i.body),busy:i,save:t},JSON.stringify([roomId,o.rooms.find(v=>v.id===roomId).zoneTitle,items.map(i=>[i.id,i.zone_id,i.zone_label])])),roomId && a.jsxs("details",{className:"my-4",children:[
a.jsx("summary",{className:"cursor-pointer font-semibold",children:"Добавить объект · "+active.label}),
a.jsxs("form",{className:"my-4 space-y-3",onSubmit:async e=>{e.preventDefault();const r=e.currentTarget,s=new FormData(r);await t("create",{kind:labDevice?(l==="protolathe"?"fabricator":"container"):device||vending?"container":l,module:labDevice?.code,vending,kitchen:device?.code,label:s.get("label"),room:roomId,capacity:vending?1:device?.capacity??s.get("capacity"),access:s.getAll("access")})&&(r.reset(),m("container"))},children:[a.jsx(u,{id:"object-kind",label:"Тип объекта",value:l,onChange:e=>m(e.target.value),options:[{value:"container",label:"Контейнер"},{value:"armory",label:"Оружейный шкаф СБ"},{value:"fabricator",label:"Фабрикатор"},...labPlans.map(row=>({value:row.code,label:"Наука · "+row.label})),{value:"terminal",label:"Терминал доступов"},{value:"charger",label:"Зарядная станция"},...Object.entries(distributors).map(([key,label])=>({value:"vend-"+key,label:"Автомат · "+label})),...KitchenModels.map(row=>({value:"kitchen-"+row.code,label:"Кухня · "+row.label}))]}),l==="fabricator"&&a.jsx("p",{children:"Только первый фабрикатор получает 12 металла и 8 полимера. Ячейки определяют вместимость выхода."}),labDevice&&a.jsx("p",{className:"text-sm",children:labDevice.description}),device&&a.jsx("p",{className:"text-sm",children:device.description+(device.code==="sink"?"":" · Ячеек "+device.capacity)}),a.jsx(h,{key:l,defaultValue:l==="armory"?"Оружейный шкаф":vending?"Автомат · "+distributors[vending]:labDevice?.label||device?.label||"",id:"object-label",name:"label",label:"Название объекта",required:!0,maxLength:60,pattern:".*\\S.*"}),l!=="armory"&&!labDevice&&!device&&!vending&&l!=="terminal"&&a.jsx(a.Fragment,{children:l!=="charger"&&a.jsx(h,{id:"object-capacity",type:"number",label:"Ячейки (1–100)",name:"capacity",required:!0,min:1,max:100,defaultValue:6})}),l==="armory"?a.jsx("p",{className:"text-sm text-slate-300",children:"12 ячеек с оружием, боеприпасами, бронёй и наручниками. Для открытия нужен доступ «Безопасность». После создания доступы можно изменить."}):a.jsx(y,{}),a.jsx(d,{type:"submit",disabled:i,children:"Создать объект"})]})]}),j&&a.jsx("p",{role:"alert",children:j}),a.jsx(d,{size:"sm",variant:"secondary",disabled:i,onClick:()=>void t("list"),children:"Обновить объекты"}),
active && a.jsxs("h3",{className:"font-semibold",children:[active.label," · ",items.length]}),
active && !items.length && a.jsx("p",{role:"status",children:"В этой комнате пока нет объектов."}),
items.map(e=>{var r;return a.jsxs("div",{className:"space-y-2 border-t border-surface-200 py-3",children:[a.jsx("h3",{className:"break-words font-bold",children:e.label}),e.kitchen&&a.jsx(KitchenInfo,{model:e.kitchen,powered:e.enabled}),a.jsxs("p",{children:[e.kitchen?.code==="sink"?"Источник воды":e.vending?"Автомат · "+distributors[e.vending]:e.charger?"Зарядная станция":e.kind==="terminal"?"Терминал":`Ячеек: ${e.capacity} · ${e.opened?"Открыт":"Закрыт"}`," · ",((r=e.required_access)==null?void 0:r.join(" и "))||"Без карты"]}),a.jsxs("details",{children:[a.jsx("summary",{className:"cursor-pointer",children:"Изменить доступы объекта"}),a.jsxs("form",{onSubmit:s=>{s.preventDefault(),t("requirements",{object:e.id,previous:e.required_access,access:new FormData(s.currentTarget).getAll("access")})},children:[a.jsx(y,{selected:e.required_access}),a.jsx(d,{size:"sm",type:"submit",disabled:i,children:"Сохранить доступы"})]},JSON.stringify(e.required_access))]}),a.jsx(u,{id:"bind-"+e.id,label:"Комната объекта",disabled:i,options:b,value:e.room_id,onChange:s=>void t("bind",{object:e.id,room:s.target.value})}),e.factory&&a.jsxs(a.Fragment,{children:[a.jsxs("p",{children:[e.module==="protolathe"?"Протолат · заказов ":"Фабрикатор · заказов ",e.factory.queue.length]}),a.jsx(T,{id:e.id,busy:i,factory:e.factory,add:s=>t("restock",{...s}),ship:s=>t("shipment",{...s})})]}),e.zone_id?a.jsx("p",{className:"text-sm",children:"Зона · "+e.zone_label}):a.jsx(C,{object:e,kind:"object"}),a.jsx(HostMaintenance,{item:e,busy:i,act:t})]},e.id)})]})})}export{A as ObjectSetup};
