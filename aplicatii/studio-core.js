/* Architecture Lab 7.1 — source-aware coordination, not compliance. */
(function(root){
const kinds={ 'architecture-lab-heating-load':'heat','preliminary-ahu':'ahu','architecture-lab-dhw-v1':'dhw','architecture-lab-a13-v1':'cool','architecture-lab-cooling-system-v1':'coolSystem','architecture-lab-energy-concept-v1':'energy','architecture-lab-plant-room-v1':'plant','architecture-lab-clash-v1':'clash','architecture-lab-access-v1':'access'};
const modules={heat:'3.1',ahu:'2.5',dhw:'3.4',cool:'4.2',coolSystem:'4.3',energy:'5.5',plant:'6.1',clash:'6.2',access:'6.3'};
const number=x=>typeof x==='number'&&Number.isFinite(x)&&x>=0;
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
function classify(j){assert(j&&typeof j==='object'&&!Array.isArray(j),'object');const k=kinds[j.schema||j.kind];assert(k,'unsupported schema');return k;}
function evaluate(j,selection={heat:'B',energy:0}){let k=classify(j),i=j.inputs,r;
 switch(k){
 case 'heat': {const a=StudioHeat.parseProject(j);let s=selection.heat;assert(['A','B'].includes(s),'heat scenario');r=StudioHeat.calcHeat(a[s]);return {area:r.area,load:r.total,air:a[s].q,scenario:s};}
 case 'ahu': {assert(j.version===1&&j.m&&j.v&&number(j.s)&&number(j.e)&&j.s>0&&j.e>0,'AHU fields');let m=AHU_CATALOG.find(x=>x.id===j.m.id);assert(m&&Object.keys(m).every(key=>m[key]===j.m[key]),'catalog record mismatch');let v=j.v;assert(['al','aw','ah','end','service','other','vertical'].every(x=>number(v[x])),'AHU reserves');return {supply:j.s,extract:j.e,model:m.model,reference:m.q,basis:m.basis,source:m.source,edition:m.edition};}
 case 'dhw': r=DHW.calculate(i);return {people:i.people,day:r.day,energy:r.energy,deficit:r.deficit,tank:i.tank,heat:i.heat};
 case 'cool': r=StudioCool.calculate(j.data);return {area:j.data.area,load:r.total/1000};
 case 'coolSystem': r=StudioCoolingSystem.calc(j.data);return {load:j.data.load,capacity:r.limit,margin:r.delta,system:j.data.system};
 case 'energy': {assert(Number.isInteger(selection.energy)&&selection.energy>=0&&selection.energy<3,'energy scenario');r=EnergyConcept.calc(i)[selection.energy];let c=i.cases[selection.energy];return {area:c.hp.area,load:c.hp.load,annualGrid:r.grid,annualDemand:r.demand,roof:r.roof,roofAvailable:i.solar.roof,roofFit:r.roofFit,designOK:r.designOK,groundOK:r.groundOK,scenario:selection.energy,source:r.source,dhwDaily:i.solar.daily};}
 case 'plant': r=PlantRoom.calc(i);return {area:i.area,roomArea:r.area,items:i.items.map(x=>({name:x.name,w:x.w,l:x.l,h:x.h,mass:x.mass,source:x.source})),doorW:i.doorW,doorH:i.doorH,ok:r.ok,mass:r.mass};
 case 'clash': r=Clash.calc(i);return {area:i.area,hard:r.hard,near:r.near,complete:r.complete,shaftArea:r.shaftArea,shaft:i.shaft.map(x=>({id:x.id,w:x.w,d:x.d}))};
 case 'access': r=Access.calc(i);return {area:i.area,selected:i.items[i.selected],doorW:i.doorW,doorH:i.doorH,margin:i.turn-r.diagonal,ok:r.ok,threshold:i.threshold};
 }
}
function compare(project,records,selection){const r={},checks=[];const add=(id,status,values=[])=>checks.push({id,status,values});
 for(const [k,j] of Object.entries(records)){assert(classify(j)===k,'record key');r[k]=evaluate(j,selection);}
 const equal=(id,a,b,tol=.01)=>{if(number(a)&&number(b))add(id,Math.abs(a-b)<=tol?'match':'review',[a,b]);else add(id,'missing');};
 add('room-data',project.valid?'match':'review');
 equal('air-balance',project.supply,project.extract);
 for(const k of ['heat','cool','energy','plant','clash','access'])equal('area-'+k,project.area,r[k]?.area);
 equal('heat-air',project.supply,r.heat?.air);equal('ahu-supply',project.supply,r.ahu?.supply);equal('ahu-extract',project.extract,r.ahu?.extract);
 equal('heat-energy',r.heat?.load,r.energy?.load);equal('cool-system',r.cool?.load,r.coolSystem?.load);equal('dhw-people',project.people,r.dhw?.people);equal('dhw-energy',r.dhw?.energy,r.energy?.dhwDaily);
 if(r.ahu)add('ahu-reference',Math.max(r.ahu.supply,r.ahu.extract)<=r.ahu.reference?'match':'review',[Math.max(r.ahu.supply,r.ahu.extract),r.ahu.reference]);
 if(r.coolSystem)add('cool-capacity',r.coolSystem.margin>=0?'match':'review',[r.coolSystem.margin]);
 if(r.dhw)add('dhw-storage',r.dhw.deficit<=.000001?'match':'review',[r.dhw.deficit]);
 if(r.energy){add('energy-roof',r.energy.roofFit?'match':'review',[r.energy.roof,r.energy.roofAvailable]);add('energy-design',r.energy.designOK&&r.energy.groundOK?'match':'review');}
 if(r.plant)add('plant-fit',r.plant.ok?'match':'review',[r.plant.roomArea]);
 if(r.clash){add('clash-fit',r.clash.complete&&r.clash.hard===0&&r.clash.near===0?'match':'review',[r.clash.hard,r.clash.near]);const d=r.clash.shaft.filter(x=>project.ducts.some(y=>y.id===x.id));add('duct-shaft',d.length===0?'missing':d.every(x=>{const a=project.ducts.filter(y=>y.id===x.id);return a.length===1&&((a[0].w===x.w&&a[0].h===x.d)||(a[0].w===x.d&&a[0].h===x.w))})?'match':'review',[d.length,r.clash.shaft.length]);}
 if(r.access)add('access-fit',r.access.ok?'match':'review',[r.access.margin]);
 for(const [k,id] of [['ahu','ahu-reference'],['dhw','dhw-storage'],['coolSystem','cool-capacity'],['energy','energy-roof'],['energy','energy-design'],['plant','plant-fit'],['clash','clash-fit'],['clash','duct-shaft'],['access','access-fit']])if(!r[k])add(id,'missing');
 if(r.plant&&r.access){let e=r.access.selected;let m=r.plant.items.filter(x=>x.name===e.name);add('inventory',m.length===1&&['w','l','h','mass'].every(k=>m[0][k]===e[k])?'match':'review');equal('door-width',r.plant.doorW,r.access.doorW);equal('door-height',r.plant.doorH,r.access.doorH);}else for(const id of ['inventory','door-width','door-height'])add(id,'missing');
 return {project,records:r,checks};}
root.Studio={classify,evaluate,compare,modules};
})(window);
