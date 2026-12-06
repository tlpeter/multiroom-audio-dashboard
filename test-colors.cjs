const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
let Card,blocked=false;
const saved=new Map();
vm.runInNewContext(fs.readFileSync(__dirname+'/louder-amplifier-card.js','utf8'),{
  HTMLElement:class{},window:{},customElements:{get(){},define(tag,cls){Card=cls;}},
  localStorage:{getItem(key){if(blocked)throw Error('Storage disabled');return saved.get(key)||null;},setItem(key,value){if(blocked)throw Error('Storage disabled');saved.set(key,value);}}
});
function card(){
 const c=Object.create(Card.prototype),nodes=new Map(),vars=new Map();
 c._cfg={entity:'media_player.louder_speakers'};
 c._q=key=>{if(!nodes.has(key))nodes.set(key,{textContent:'',dataset:{}});return nodes.get(key);};
 c._all=()=>['accent','peak','background'].map(key=>({dataset:{color:key},value:''}));
 c.style={setProperty(key,value){vars.set(key,value);}};c._animate=()=>{};
 c._loadColors();return {c,vars};
}
let {c,vars}=card();
c._applyColors();assert.equal(saved.size,0,'Loading a card must not persist or send commands');
assert.equal(vars.get('--retro-accent'),'#b5e147');
c._input({target:{dataset:{color:'accent'},value:'#33ccff'}});
assert.equal(vars.get('--retro-accent'),'#33ccff');
assert.equal(JSON.parse(saved.get('louder-studio:appearance:media_player.louder_speakers')).accent,'#33ccff');
let next=card();assert.equal(next.c._colors.accent,'#33ccff','Color must survive a card reload');
c._colors.background='#ffffff';c._applyColors();assert.equal(vars.get('--retro-ink'),'#111111');
assert.equal(vars.get('--retro-scheme'),'light');
c._colors.accent='#000000';c._applyColors();assert.notEqual(c._canvasColors.bar,'#000000','Dark bar colors must remain visible on the spectrum');
const before=saved.get('louder-studio:appearance:media_player.louder_speakers');
c._input({target:{dataset:{color:'accent'},value:'url(bad)'}});assert.equal(saved.get('louder-studio:appearance:media_player.louder_speakers'),before);
saved.set('louder-studio:appearance:media_player.louder_speakers','broken json');next=card();assert.equal(next.c._colors.accent,'#b5e147');
saved.set('louder-studio:appearance:media_player.louder_speakers',JSON.stringify({accent:'bad',peak:'#ffffff',background:'javascript:bad'}));
next=card();assert.equal(next.c._colors.accent,'#b5e147');assert.equal(next.c._colors.peak,'#ffffff');
saved.clear();next=card();
next.c._input({target:{dataset:{color:'accent'},value:'#33ccff'}});
next.c._input({target:{dataset:{color:'meter'},value:'#fff6dd'}});
next.c._setSkin('vintage');assert.equal(next.c._skin,'vintage');assert.equal(next.c._visual,'analog');assert.equal(next.c._q('canvas').hidden,true);assert.equal(next.c._q('.analog-meters').hidden,false);
next.c._input({target:{dataset:{color:'meter'},value:'#ccddee'}});
next.c._setSkin('modern');assert.equal(next.c._colors.accent,'#33ccff');assert.equal(next.c._colors.meter,'#fff6dd');assert.equal(next.c._visual,'spectrum');
next.c._change({target:{dataset:{appearance:'visual'},value:'analog'}});
next.c._setSkin('midnight');next.c._setSkin('modern');assert.equal(next.c._visual,'analog','Each skin remembers its own visual choice');
next.c._setSkin('vintage');assert.equal(next.c._colors.meter,'#ccddee');
const restored=card();assert.equal(restored.c._skin,'vintage');assert.equal(restored.c._visual,'analog');assert.equal(restored.c._colors.meter,'#ccddee');
for(const id of ['modern','retro','vintage','midnight','rack']){restored.c._setSkin(id);assert.equal(restored.c._skin,id);assert.equal(restored.c._q('[data-appearance=skin]').value,id);}
restored.c._setSkin('__proto__');assert.equal(restored.c._skin,'rack');
assert.equal(restored.c._visual,'led','Hifi rack starts with the LED spectrum');assert.equal(restored.c._q('canvas').hidden,false);assert.equal(restored.c._q('.freq').hidden,false);assert.equal(restored.c._q('.analog-meters').hidden,true);
restored.c._change({target:{dataset:{appearance:'visual'},value:'nonsense'}});assert.equal(restored.c._visual,'led','Unknown visuals are ignored');
restored.c._setSkin('modern');restored.c._change({target:{dataset:{appearance:'visual'},value:'led'}});assert.equal(restored.c._visual,'led');
const ledReload=card();assert.equal(ledReload.c._skin,'modern');assert.equal(ledReload.c._visual,'led','LED choice survives a reload');
function fakeCtx(){const fills=[];let style='';return {fills,ctx:{set fillStyle(v){style=v;},get fillStyle(){return style;},fillRect(x,y,w,h){fills.push({style,x,y,w,h});}}};}
const led=card().c;led._canvasColors={bar:'#ff0000',peak:'#ffffff',off:'#220000'};
let f=fakeCtx();led._drawLed(f.ctx,480,144,1000,1,true,true,{bars:Array(48).fill(.5)});
const rows=16,cols=16;assert.equal(f.fills.length,rows*cols);assert.equal(f.fills.filter(r=>r.style==='#ff0000').length,cols*8,'Half level lights half of every column');
f=fakeCtx();led._drawLed(f.ctx,480,144,1100,1,true,true,{bars:Array(48).fill(0)});
assert.equal(f.fills.filter(r=>r.style==='#ffffff').length,cols,'Peak hold stays briefly after the level drops');
f=fakeCtx();led._drawLed(f.ctx,480,144,3000,1,true,true,{bars:[NaN,'x',-4,99,null]});
assert.ok(f.fills.every(r=>Number.isFinite(r.y)&&['#ff0000','#ffffff','#220000'].includes(r.style)),'Invalid levels stay bounded');
f=fakeCtx();led._drawLed(f.ctx,480,144,4000,1,false,false,null);
assert.ok(f.fills.every(r=>r.style==='#220000'),'Paused player shows unlit segments');
f=fakeCtx();led._drawLed(f.ctx,360,120,5000,1,false,true,null);assert.equal(f.fills.length,12*13,'Narrow screens use fewer columns');
assert.match(restored.c._analogMeter('Links'),/bronmeter in VU-stijl/);
blocked=true;next=card();next.c._applyColors(true);assert.match(next.c._q('.color-status').textContent,/deze sessie/);
console.log('Appearance checks passed: five skins, LED spectrum, independent colors/visuals, old storage migration, reload persistence, contrast, invalid/blocked storage. No HA commands involved.');

