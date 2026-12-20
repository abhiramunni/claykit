const fs=require('fs');
const {JSDOM,VirtualConsole}=require('/home/hatch/workspace/goals/ship-one-helpful-web-app-every-day/hidden_files/qa-modules/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const errors=[];const vc=new VirtualConsole();
vc.on('jsdomError',e=>{const m=e.detail&&e.detail.stack?e.detail.stack.split('\n')[0]:e.message;if(/Could not load|getContext|Not implemented|scrollIntoView/.test(m))return;errors.push(m)});
vc.on('error',e=>errors.push(e&&e.message));
let pass=0,fail=0;const fails=[];
function ok(c,n){if(c)pass++;else{fail++;fails.push(n)}}
const dom=new JSDOM(html,{url:'https://abhiramunni.github.io/claykit/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc});
const w=dom.window,d=w.document,$=s=>d.querySelector(s),$$=s=>Array.from(d.querySelectorAll(s));
const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
const txt=s=>$(s).textContent.trim();
function setVal(el,v){el.value=v;el.dispatchEvent(new w.Event('input',{bubbles:true}))}
setTimeout(()=>{click($('#intro'));},80);
setTimeout(()=>{
 try{
  const CK=w.ClayKit;
  ok(!!CK,'API exposed');
  ok($('#intro').classList.contains('hide'),'intro tap-to-skip hides');
  ok(txt('#introTitle')==='ClayKit','intro title');
  ok($('.heroImg').getAttribute('src')==='claykit-hero.webp','hero image');
  ok($('.flatImg').getAttribute('src')==='claykit-flatlay.webp','flatlay image');
  ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(d.body.textContent),'no emoji/dingbats');
  ok(CK.CLAYS.length===6&&$$('#clayChips .chip').length===6,'6 clays');
  ok(CK.CONES.length===8&&$$('#coneGrid .cone').length===8,'8 cones');
  ok(CK.GLAZES.length===6&&$$('#glazeGrid .glaze').length===6,'6 glazes');
  ok(CK.TROUBLE.length===8&&$$('#troubleGrid .acc').length===8,'8 trouble');
  ok(CK.GUIDES.length===6&&$$('#guideGrid .acc').length===6,'6 guides');
  ok(CK.SAFETY.length===8&&$$('#safetyList .check').length===8,'8 safety');
  ok(CK.GLAZES.every(g=>g.items.reduce((a,i)=>a+i[1],0)===100),'all glaze recipes sum 100%');
  // hand-checked shrinkage: stoneware 12%, target 10 -> wet 10/0.88=11.3636, dry=wet-0.55*1.3636=10.6136, lost 1.3636
  let r=CK.shrinkCalc(10,12,'target');
  ok(Math.abs(r.wet-11.3636)<0.001,'wet 11.3636 got '+r.wet);
  ok(Math.abs(r.dry-10.6136)<0.001,'dry 10.6136 got '+r.dry);
  ok(r.fired===10&&Math.abs(r.lost-1.3636)<0.001,'fired/lost');
  // wet mode: 12cm at 12% -> 10.56
  r=CK.shrinkCalc(12,12,'wet');
  ok(Math.abs(r.fired-10.56)<0.001,'wet-mode fired 10.56 got '+r.fired);
  // porcelain 14% target 9 mug -> 9/0.86=10.465
  r=CK.shrinkCalc(9,14,'target');
  ok(Math.abs(r.wet-10.4651)<0.001,'porcelain mug wet 10.465');
  // default render
  ok(txt('#resultSize')==='11.4 cm','result 11.4 cm got '+txt('#resultSize'));
  ok(txt('#kvDry')==='10.6 cm','dry shown 10.6');
  ok(txt('#kvLost')==='1.4 cm','lost shown 1.4');
  // clay chip switch porcelain
  click($('[data-clay="porcelain"]'));
  ok(txt('#shrinkVal')==='14%','porcelain 14%');
  ok(txt('#resultSize')==='11.6 cm','porcelain 10cm target wet 11.6 got '+txt('#resultSize'));
  // preset mug 9cm porcelain -> 10.5
  click($('[data-preset="9"]'));
  ok(txt('#resultSize')==='10.5 cm','mug preset 10.5 got '+txt('#resultSize'));
  // back to stoneware + wet mode
  click($('[data-clay="stoneware"]'));
  click($$('#modeToggle button')[1]);
  setVal($('#sizeInput'),12);
  ok(txt('#resultSize')==='10.6 cm','wet mode result 10.6 got '+txt('#resultSize'));
  click($$('#modeToggle button')[0]); setVal($('#sizeInput'),10);
  // kiln: cone6 1222, slow (575/100=5.75) fast (622/150=4.1467) hold .1667 total 10.0633
  const f=CK.fireCalc(1222,100,150,10);
  ok(Math.abs(f.slowH-5.75)<0.001,'slow 5.75h');
  ok(Math.abs(f.fastH-4.1467)<0.001,'fast 4.1467h');
  ok(Math.abs(f.total-10.0633)<0.001,'total 10.0633 got '+f.total);
  ok(txt('#fireHours')==='10.1 hours','fire hours shown '+txt('#fireHours'));
  // cost: 3kW*10.0633*0.65=19.623 units *8=156.99 -> Rs157, /12=13.08 -> Rs13
  ok($('#fireCost').textContent.includes('₹157'),'cost 157: '+$('#fireCost').textContent);
  ok($('#fireCost').textContent.includes('₹13 per piece'),'per piece 13');
  // cone switch 06: total 5.75+(399/150=2.66)+.1667=8.5767 -> 8.6
  click($('[data-cone="06"]'));
  ok(txt('#fireHours')==='8.6 hours','cone06 8.6h got '+txt('#fireHours'));
  click($('[data-cone="6"]'));
  // glaze grams: white 1000g -> 400/300/200/100
  const gg=CK.glazeGrams(CK.GLAZES[0],1000);
  ok(gg.map(x=>x.grams).join(',')==='400,300,200,100','white grams '+gg.map(x=>x.grams));
  ok($('#glazeRows').textContent.includes('400 g'),'glaze table 400g');
  ok($('#glazeWater').textContent.includes('750 ml'),'water 750ml');
  // batch chip 200 -> feldspar 80g
  click($('[data-batch="200"]'));
  ok($('#glazeRows').textContent.includes('80 g'),'test batch 80g');
  click($('[data-batch="1000"]'));
  // glaze switch tenmoku
  click($$('[data-glaze]')[2]);
  ok(txt('#glazeTitle').includes('Tenmoku'),'tenmoku selected');
  ok($('#glazeRows').textContent.includes('500 g'),'tenmoku feldspar 500g');
  // shelf samples
  ok($$('#shelfGrid .piece').length===3,'3 sample pieces');
  ok(txt('#statPieces')==='3 pieces','stat 3 pieces');
  // advance first piece (bowl stage2 -> Bisque)
  click($('[data-advance]'));
  ok(d.body.textContent.includes('Bisque'),'advanced to bisque');
  // add piece
  $('#pieceName').value='Test mug';
  click($('#addPiece'));
  ok($$('#shelfGrid .piece').length===4,'added piece -> 4');
  ok(d.body.textContent.includes('Test mug'),'test mug on shelf');
  // empty name rejected
  $('#pieceName').value='';
  click($('#addPiece'));
  ok($$('#shelfGrid .piece').length===4,'empty name rejected');
  // remove samples keeps user piece
  click($('#removeSamples'));
  ok($$('#shelfGrid .piece').length===1,'samples removed, user piece kept');
  ok(d.body.textContent.includes('Test mug'),'user piece survived');
  // accordion
  click($$('#troubleGrid .accBtn')[0]);
  ok($$('#troubleGrid .acc')[0].classList.contains('open'),'accordion opens');
  // safety toggle
  const cb=$('[data-safety="0"]');cb.checked=true;cb.dispatchEvent(new w.Event('change',{bubbles:true}));
  ok(txt('#safetyProgress').includes('1 of 8'),'safety 1 of 8');
  // persistence
  const saved=JSON.parse(w.localStorage.getItem('claykit_v1'));
  ok(saved.pieces.length===1&&saved.pieces[0].name==='Test mug','localStorage persisted');
  ok(errors.length===0,'zero uncaught errors: '+errors.join(' | '));
 }catch(e){fail++;fails.push('EXCEPTION '+e.stack)}
 console.log('QA '+pass+'/'+(pass+fail)+' passed');
 if(fails.length){console.log('FAILS:\n- '+fails.join('\n- '));process.exit(1)}
},600);
