import{j as e,B as p,r as g,I as h}from"./index-CdwlDJHr.js";function j({factory:s}){return e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex items-center justify-between gap-2 rounded-lg bg-slate-800 px-3 py-2 text-sm text-slate-200",children:["Бюджет станции",e.jsxs("strong",{className:"tabular-nums text-emerald-300",children:[s.balance," кр."]})]}),s.eta!=null&&e.jsxs("p",{role:"status",className:"text-sm",children:["Поставка через ",s.eta," с · +6 металла, +4 полимера"]})]})}function v({factory:s,busy:r,deliver:c}){const i=s.contracts??[];return i.length?e.jsxs("section",{"aria-label":"Контракты станции",className:"space-y-3 rounded-xl border border-slate-700 bg-slate-950 p-3 text-slate-100",children:[e.jsx(j,{factory:s}),e.jsxs("h4",{className:"text-sm font-semibold",children:["Контракты станции · ",i.filter(a=>a.done).length,"/",i.length]}),e.jsx("p",{className:"text-xs leading-relaxed text-slate-300",children:"Откройте контейнер. Сдача изымает одно изделие из него и пополняет общий бюджет один раз за раунд."}),e.jsx("ul",{className:"divide-y divide-slate-700",children:i.map(a=>{const t=a.product;return e.jsxs("li",{className:"flex items-center justify-between gap-2 py-2 text-sm",children:[e.jsx("span",{children:a.label}),a.done?e.jsx("span",{className:"text-xs text-emerald-300",children:"Выполнен"}):t?e.jsxs(p,{size:"sm",disabled:r,"aria-label":"Сдать · "+a.label,onClick:()=>c(t),children:["Сдать +",a.reward]}):e.jsxs("span",{className:"shrink-0 text-amber-200",children:["+",a.reward," кр."]})]},a.code)})})]}):null}function b({factory:s}){return e.jsxs("div",{className:"flex flex-wrap gap-2 text-sm font-semibold tabular-nums",children:[e.jsxs("span",{className:"rounded-lg bg-slate-800 px-3 py-2 text-cyan-200",children:["Металл · ",s.metal]}),e.jsxs("span",{className:"rounded-lg bg-slate-800 px-3 py-2 text-amber-200",children:["Полимер · ",s.polymer]})]})}function y({factory:s,id:r,busy:c,add:i,ship:a}){const[t,d]=g.useState(0),x=s.balance??0,o=s.eta!=null;return e.jsxs("form",{onChange:m=>{const n=new FormData(m.currentTarget);d(2*Number(n.get("metal"))+3*Number(n.get("polymer")))},className:"space-y-2",onSubmit:async m=>{m.preventDefault();const n=m.currentTarget;await i({object:r,revision:s.revision,...Object.fromEntries(new FormData(n))})&&(n.reset(),d(0))},children:[e.jsx(j,{factory:s}),e.jsx(b,{factory:s}),e.jsx("p",{className:"text-sm",children:"Сразу · металл по 2 кр., полимер по 3 кр."}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsx(h,{id:"metal-"+r,label:"Добавить металл",name:"metal",type:"number",min:0,max:999-s.metal-(o?6:0),required:!0,defaultValue:0}),e.jsx(h,{id:"polymer-"+r,label:"Добавить полимер",name:"polymer",type:"number",min:0,max:999-s.polymer-(o?4:0),required:!0,defaultValue:0})]}),e.jsxs("p",{className:"text-sm",role:"status",children:["Стоимость · ",t," кр.",t>x&&" · Недостаточно средств"]}),e.jsx(p,{size:"sm",disabled:c||!t||t>x,type:"submit",children:"Пополнить запасы"}),a&&!o&&e.jsxs("div",{className:"space-y-2 border-t border-surface-200 pt-2",children:[e.jsx("p",{className:"text-sm",children:"Поставка за 30 с · 6 металла и 4 полимера. Доступна после старта игры."}),e.jsx(p,{size:"sm",type:"button",variant:"secondary",disabled:c||x<18||s.metal>993||s.polymer>995,onClick:()=>void a({object:r,revision:s.revision}),children:"Заказать поставку · 18 кр."})]})]})}function ResearchBoard({factory,items,study,order,busy,powered,orderBlock,focus,showFamily}){
 const {projects,science,specialist,probe}=factory.research;
 const held=code=>items.find(row=>row.catalogCode===code&&row.place==="hands"&&!row.incoming&&!row.reserved);
 const [selected,select]=g.useState(focus||projects.find(row=>!row.studied&&held(row.sample))?.branch||projects.find(row=>!row.unlocked)?.branch||projects[0]?.branch);
 const [note,report]=g.useState("");
 const branches=[...new Set(projects.map(row=>row.branch))];
 const probeRecipe=factory.recipes.find(row=>row.code==="probe");
 const offerProbe=science&&!specialist&&!probe&&probeRecipe&&!items.some(item=>item.catalogCode==="probe"&&!item.incoming);
 const hint=!science?"Для анализа наденьте ID-карту с доступом «Наука».":specialist?"Ваша профессия позволяет изучать образцы без ручного анализатора.":!probe?"Возьмите анализатор в одну руку, а образец в другую.":"Анализатор готов. Возьмите образец во вторую руку.";
 const effect={laser:"Скорость +15%",sensor:"Скорость +15%",motor:"Скорость +15%",manipulator:"Скорость +15%",filter:"Скорость +15%",cold:"Скорость +15%",bin:"Вместимость +4 ячейки",capacitor:"Расход энергии −15%"};
 async function analyse(row,item){
  if(!confirm("Исследовать «"+item.label+"»? Деталь будет израсходована. Результат сохранится для всей станции до конца раунда."))return;
  report("");
  const result=await study({piece:item.id,revision:item.revision});
  if(result)report(result.unlocked?result.title+" · открыты оба чертежа уровня "+result.level+".":"Образец изучен. Для открытия чертежей нужен ещё один тип детали.");
 }
 function sample(row){
  const recipe=factory.recipes.find(r=>r.code===row.sample);
  const piece=held(row.sample);
  const carried=items.some(i=>i.catalogCode===row.sample&&!i.incoming&&!i.reserved);
  if(!recipe)return null;
  return e.jsxs("div",{className:"space-y-2 border-t border-slate-700 pt-3",children:[
   e.jsx("p",{className:"font-medium",children:recipe.label}),
   row.studied?e.jsx("p",{className:"text-teal-300",children:"Исследовано"}):piece?
    e.jsx(p,{type:"button",size:"sm",disabled:busy||!powered||!science||!(specialist||probe),onClick:()=>analyse(row,piece),children:"Исследовать образец"}):
    carried?e.jsx("p",{className:"text-amber-300",children:"Деталь в инвентаре. Возьмите её в руку."}):
    e.jsxs(e.Fragment,{children:[
     e.jsx("p",{className:"text-xs text-slate-300",children:"Металл "+recipe.metal+" · Полимер "+recipe.polymer+" · "+recipe.seconds+" с"}),
     e.jsx(p,{type:"button",size:"sm",variant:"secondary",disabled:busy||!!orderBlock||factory.metal<recipe.metal||factory.polymer<recipe.polymer,onClick:()=>order(recipe.code),children:"Изготовить образец"})
    ]})
  ]},row.sample)
 }
 return e.jsxs("div",{className:"space-y-3 text-sm",children:[
  e.jsx("p",{className:"font-semibold text-teal-300",children:"Открыто чертежей · "+projects.filter(row=>row.unlocked).length+" из "+projects.length}),
  e.jsx("p",{children:"Исследуйте по одной детали каждого типа в выбранном направлении. Образцы расходуются. Чертежи доступны всей станции до конца раунда."}),
  e.jsx("p",{className:"text-slate-300",children:hint}),
  offerProbe&&e.jsx(p,{type:"button",size:"sm",variant:"secondary",disabled:busy||!!orderBlock||factory.metal<probeRecipe.metal||factory.polymer<probeRecipe.polymer,onClick:()=>order("probe"),children:"Изготовить анализатор · металл "+probeRecipe.metal+", полимер "+probeRecipe.polymer}),
  note&&e.jsx("p",{role:"status",className:"text-teal-300",children:note}),
  branches.map(branch=>{
   const all=projects.filter(row=>row.branch===branch);
   const level=all.find(row=>!row.unlocked)?.level_no;
   const rows=all.filter(row=>row.level_no===(level||3));
   const open=branch===selected;
   const summary=level?"Уровень "+level+" · "+rows.filter(row=>row.studied).length+" из 2":"Все чертежи открыты";
   return e.jsxs("section",{className:"rounded-xl border border-slate-700 p-3 space-y-3",children:[
    e.jsxs("button",{type:"button",className:"w-full text-left","aria-expanded":open,onClick:()=>select(open?"":branch),children:[
     e.jsx("span",{className:"block font-semibold",children:(open?"▾ ":"▸ ")+all[0].title}),
     e.jsx("span",{className:level?"text-slate-300":"text-teal-300",children:summary})
    ]}),
    open&&e.jsxs(e.Fragment,{children:[
     e.jsx("p",{className:"font-semibold",children:level?"Откроются чертежи":"Доступны для изготовления"}),
     rows.map(row=>e.jsxs("div",{children:[
      e.jsx("p",{children:row.label}),
      e.jsx("p",{className:"text-xs text-slate-300",children:effect[row.family]+" за уровень"})
     ]},row.blueprint)),
     level?e.jsxs(e.Fragment,{children:[
      e.jsx("p",{className:"font-semibold",children:"Необходимые образцы"}),
      rows.map(sample)
     ]}):rows.map(row=>e.jsx(p,{type:"button",size:"sm",variant:"secondary",onClick:()=>showFamily("part_"+row.family),children:"К чертежам · "+row.label.split(" · ур.")[0]},row.family))
    ]})
   ]},branch)
  })
 ]})
}
function f({factory:s,busy:r,powered:c,free:i,order:a,chemical:t,items=[],study}){const [family,pick]=g.useState("");
const {queue:d,recipes:x,metal:o,polymer:m}=s,n=c?d.length>=5?"Очередь заполнена":i<=d.length?"Освободите выходной контейнер":"":"Нет питания · производство на паузе";
 const groups=new Map();
 for(const row of x)if(row.code.startsWith("part_"))groups.set(row.code.slice(0,-1),row.label.split(" · ур.")[0]);
 const active=groups.has(family)?family:"";
 const science=!t&&s.research&&study;
 const studying=science&&family.startsWith("research:");
 const locked=active&&science?s.research.projects.filter(row=>!row.unlocked&&"part_"+row.family===active):[];
 const shown=active?x.filter(row=>row.code.slice(0,-1)===active).sort((a,b)=>a.code.localeCompare(b.code)):x.filter(row=>!row.code.startsWith("part_"));
 return e.jsxs("section",{"aria-label":t?"Химстанция":"Фабрикатор",className:"space-y-3 rounded-xl border border-slate-700 bg-slate-950 p-3 text-slate-100",children:[e.jsxs("div",{className:"flex justify-between gap-2 text-sm font-semibold",children:[e.jsx("h4",{children:t?"Изготовление инъекторов":"Фабрикатор"}),e.jsxs("span",{className:"text-slate-300",children:["Очередь · ",d.length,"/5"]})]}),e.jsx(b,{factory:s}),!!d.length&&e.jsx("ol",{className:"space-y-2 text-sm",children:d.map((l,u)=>e.jsxs("li",{children:[e.jsxs("div",{className:"flex justify-between gap-2",children:[e.jsxs("span",{children:[u+1,". ",l.label]}),e.jsxs("span",{className:"shrink-0 tabular-nums",children:[l.remaining," с"]})]}),!u&&e.jsx("div",{className:"mt-1 h-1.5 overflow-hidden rounded-full bg-slate-700",children:e.jsx("div",{className:"h-full bg-cyan-400",style:{width:100*(1-l.remaining/l.seconds)+"%"}})})]},u))}),n&&e.jsx("p",{role:"status",className:"text-sm text-amber-300",children:n}),groups.size>0&&e.jsxs("div",{className:"space-y-2",children:[
 e.jsxs("div",{className:"flex flex-wrap gap-2",children:[
 e.jsx(p,{type:"button",size:"sm",variant:active||studying?"secondary":"primary","aria-pressed":!active&&!studying,onClick:()=>pick(""),children:"Предметы"}),
 e.jsx(p,{type:"button",size:"sm",variant:active?"primary":"secondary","aria-pressed":!!active,onClick:()=>pick(active||groups.keys().next().value),children:"Компоненты"}),
 science&&e.jsx(p,{type:"button",size:"sm",variant:studying?"primary":"secondary","aria-pressed":!!studying,onClick:()=>pick("research:"),children:"Исследования"})
 ]}),
 active&&e.jsxs("label",{className:"block text-sm",children:["Тип детали",
 e.jsx("select",{value:active,onChange:event=>pick(event.target.value),className:"mt-1 w-full rounded-lg bg-slate-800 p-3 text-white",children:Array.from(groups,([key,label])=>e.jsx("option",{value:key,children:label},key))})]}),
 active&&e.jsx("p",{className:"text-sm text-slate-300",children:"За каждый уровень выше первого "+(active==="part_bin"?"вместимость растёт на 4 ячейки.":active==="part_capacitor"?"расход энергии снижается на 15%.":"скорость работы растёт на 15%.")})
 ]}),
 studying?e.jsx(ResearchBoard,{factory:s,items,study,order:a,busy:r,powered:c,orderBlock:n,focus:family.slice(9),showFamily:pick}):e.jsx("div",{className:"divide-y divide-slate-700",children:shown.map(l=>e.jsxs("div",{className:"flex items-center justify-between gap-2 py-2",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-medium",children:l.label}),e.jsxs("p",{className:"text-xs text-slate-300",children:["Металл ",l.metal," · Полимер ",l.polymer," · ",l.seconds," с"]})]}),e.jsx(p,{size:"sm","aria-label":"Заказать · "+l.label,disabled:r||!!n||o<l.metal||m<l.polymer,onClick:()=>a(l.code),children:"Заказать"})]},l.code))}),
 locked.length>0&&e.jsxs("div",{className:"space-y-2 rounded-xl border border-slate-700 p-3 text-sm",children:[
  e.jsx("p",{children:"Закрытые чертежи · "+locked.map(row=>"ур. "+row.level_no).join(", ")}),
  e.jsx(p,{type:"button",size:"sm",variant:"secondary",onClick:()=>pick("research:"+locked[0].branch),children:"Исследовать · "+locked[0].title})
 ]}),
 e.jsx("p",{className:"text-xs text-slate-300",children:"Заказ расходует материалы и занимает одну ячейку. Готовые вещи заберите из контейнера ниже."})]})}export{v as C,f as F,y as S};
