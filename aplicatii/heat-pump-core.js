// Calculation and validation functions preserved from Rev.15 heat-pump.js for import.
const keys=['area','load','out','flow','brine','rated','cap','cop','scop','aux','other','limit'];
const ranges={area:[.01,1e6],load:[0,1e5],out:[-60,40],flow:[15,90],brine:[-30,40],rated:[.01,1e5],cap:[0,1e5],cop:[1,15],scop:[1,15],aux:[0,1e5],other:[0,1e5],limit:[0,1e5]};
function calcHP(p){
 if(!p||!['A','B'].includes(p.type)||p.confirm!==true||keys.some(k=>typeof p[k]!=='number'||!Number.isFinite(p[k])||p[k]<ranges[k][0]||p[k]>ranges[k][1]))throw Error('invalid');
 const hp=Math.min(p.load,p.cap), backup=Math.min(Math.max(0,p.load-hp),p.aux), el=hp/p.cop+backup+p.other;
 const budget=Math.max(0,p.limit-p.other), possible=p.limit>=p.other;
 const hpBound=possible?Math.min(hp,budget*p.cop):0, auxBound=possible?Math.min(p.aux,Math.max(0,p.load-hpBound),Math.max(0,budget-hpBound/p.cop)):0;
 return {hp,backup,el,deficit:Math.max(0,p.load-hp-backup),hpBound,auxBound,boundDeficit:Math.max(0,p.load-hpBound-auxBound),boundElectric:possible?hpBound/p.cop+auxBound+p.other:0,possible,ambient:hp-hp/p.cop,margin:p.limit-el};
}
function demoHP(s='B'){return {type:'A',area:88,load:s==='A'?17.558128:5.275904,out:-15,flow:35,brine:0,rated:8,cap:4,cop:2.5,scop:3.5,aux:2,other:.15,limit:4,confirm:true,checks:Array(7).fill(false)}}
function parseHP(x){if(!x||x.kind!=='architecture-lab-heat-pump'||x.version!==1||!x.inputs||!Array.isArray(x.inputs.checks)||x.inputs.checks.length!==7||x.inputs.checks.some(v=>typeof v!=='boolean'))throw Error('schema');calcHP(x.inputs);return x.inputs}
if(typeof module!=='undefined')module.exports={calcHP,demoHP,parseHP};
