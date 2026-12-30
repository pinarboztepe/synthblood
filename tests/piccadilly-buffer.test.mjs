import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const source=fs.readFileSync(new URL('../dist/index.html',import.meta.url),'utf8')
const script=source.slice(source.indexOf("const picCaseID="),source.indexOf("function piccadillyKora(){"))
let nodes=new Map(),rafs=new Map(),seq=0,now=0,scene,save=0,kora=0,rejectMedia=false
const node=id=>{const n={id,dataset:{},style:{},textContent:'',value:'0',disabled:false,hidden:false,attrs:new Map(),readyState:4,currentTime:0,paused:true,ended:false,seeking:false,getAttribute(k){return k==='src'?this.src??null:this.attrs.get(k)??null},setAttribute(k,v){this.attrs.set(k,String(v))},append(obj){nodes.set(obj.id,obj)},play(){if(rejectMedia)return Promise.reject(Error('no decoder'));this.paused=false;return Promise.resolve()},pause(){this.paused=true}};return n}
function el(id){if(id==='picHud'&&!nodes.has(id))return null;if(!nodes.has(id))nodes.set(id,node(id));return nodes.get(id)}
const context=vm.createContext({
 $:el,document:{documentElement:{lang:'en'},createElement(){return node('')}},
 investigation:{clinicRecord:true,piccadillySeen:false,piccadillyEyeChecked:false,piccadillyCase:null},stage13:4,dossier:{open:true},imagery:{piccadilly:'pic'},
 picLabel:()=> 'MISSION 06 / THE LOST 8 SECONDS',picArrivalLabel:()=> 'MISSION 06 / PICCADILLY CIRCUS',persist:()=>save++,returnToObjective(){},piccadillyKora(){kora++},
 disposePiccadilly:()=>{},warmBatch:()=>Promise.resolve([true]),setTimeout:()=>1,
 requestAnimationFrame:fn=>{rafs.set(++seq,fn);return seq},cancelAnimationFrame:n=>rafs.delete(n),
 caseScene(kicker,title,copy,image,body,buttons){context.disposePiccadilly();context.disposePiccadilly=()=>{};nodes=new Map();scene={kicker,title,copy,image,body,buttons};el('caseActions').firstElementChild={disabled:false}}
})
vm.runInContext(script,context)
async function flush(){for(let i=0;i<8;i++)await Promise.resolve()}
function tick(ms){now+=ms;const batch=[...rafs.values()];rafs.clear();for(const call of batch)call(now)}
// First visit never reveals the recorder.
context.openPiccadilly()
assert.equal(scene.title,'PICCADILLY CIRCUS')
assert.equal(scene.kicker,'MISSION 06 / PICCADILLY CIRCUS')
assert.equal(el('picIndicator').hidden,true)
scene.buttons[0][1]();await flush()
assert.equal(scene.body,'');assert.equal(scene.buttons[0][0],'RETURN TO CURRENT OBJECTIVE');assert.equal(el('picIndicator').hidden,true)
el('picFilm').currentTime=2.8;tick(16);assert.equal(el('picHud').dataset.phase,'witness')
el('picFilm').currentTime=5.0;tick(16);assert.equal(el('picHud').dataset.phase,'evidence')
el('picFilm').currentTime=7.6;tick(16);assert.equal(el('picHud').dataset.phase,'dark')
el('picFilm').currentTime=8;el('picFilm').ended=true;tick(16)
assert.equal(scene.title,'A MOMENT MISSING');assert.equal(context.investigation.piccadillySeen,true);assert.equal(context.investigation.piccadillyEyeChecked,false)
scene.buttons[0][1]();assert.equal(scene.title,'HE SAW SOMETHING');assert.equal(scene.image,'piccadilly');assert.match(scene.body,/eight seconds/)
scene.buttons[0][1]();assert.equal(context.investigation.piccadillyEyeChecked,true);assert.equal(scene.title,'WHAT DID YOU SEE?')
scene.buttons[0][1]();assert.match(el('picFeedback').textContent,/Nothing useful/);assert.equal(context.investigation.piccadillyCase,null)
el('picSeek').value='5.1';el('picSeek').oninput();assert.equal(el('picHud').dataset.phase,'evidence');assert.equal(el('picSeek').value,'5.1')
scene.buttons[0][1]();assert.equal(scene.title,'THE LEAKED DOCUMENT');assert.equal(scene.image,'picdoc');assert.match(scene.body,/NXV-47-C/);assert.equal(context.investigation.piccadillyCase,null)
scene.buttons[0][1]();assert.equal(context.investigation.piccadillyCase,'NXV-47-C');assert.equal(kora,1);assert.ok(save>=3)
console.log('PASS: concealed recorder, commercial / witness / document / blackout, memory gap, Duman, seek, wrong-frame guidance, evidence inspection, Kora')
context.investigation={piccadillySeen:true,piccadillyEyeChecked:false,piccadillyCase:null};context.openPiccadilly();assert.equal(scene.title,'A MOMENT MISSING')
context.investigation.piccadillyEyeChecked=true;context.openPiccadilly();assert.equal(scene.title,'WHAT DID YOU SEE?')
context.investigation.piccadillyCase='NXV-47-C';context.openPiccadilly();assert.equal(kora,2)
console.log('PASS: save/resume compatibility')
rejectMedia=true;context.investigation={piccadillySeen:false,piccadillyEyeChecked:false,piccadillyCase:null};context.openPiccadilly();scene.buttons[0][1]();await flush();tick(1);tick(3000);assert.equal(el('picHud').dataset.phase,'witness');tick(2000);assert.equal(el('picHud').dataset.phase,'evidence');tick(3000);assert.equal(scene.title,'A MOMENT MISSING')
console.log('PASS: no-video fallback sequence')

// Motion timeline: same live/replayed poses, walkers stand during the leak,
// and resume from the stopped position while Duman remains planted.
const motion=(mode,t,offset=1.2,after=0)=>context.picMotionState(mode,t,offset,after)
assert.equal(motion('live',1).looking,false)
assert.equal(motion('live',3).looking,true)
assert.equal(motion('live',3).walk,motion('live',6.5).walk)
assert.deepEqual(motion('live',5),motion('replay',5))
assert.equal(motion('live',7.99).walk,motion('after',0).walk)
assert.ok(motion('after',1).walk>motion('after',0).walk)
assert.equal(motion('after',1).dogTime,motion('after',4).dogTime)
assert.equal(motion('dog',1).dogFrame,6)
assert.equal(motion('dog',0,1.2,4).walk,motion('after',4).walk)
console.log('PASS: crowd stop/resume, deterministic optical replay, Duman stays and looks back')
