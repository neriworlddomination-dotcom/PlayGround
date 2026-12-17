'use strict';

const CARD_BOOK = [
  {id:'thistle',name:'Thistle Scout',type:'UNIT',cost:1,atk:1,hp:3,glyph:'✿',bg:'#dbe9c2',ink:'#52763f',text:'When played, mend your hero for 2.',effect:'mend',keyword:'MEND 2'},
  {id:'emberkit',name:'Emberkit',type:'UNIT',cost:1,atk:2,hp:1,glyph:'♨',bg:'#f3d4b8',ink:'#bb674b',text:'Rushes in with a 2-point spark.',effect:'spark',keyword:'SPARK 2'},
  {id:'brambleguard',name:'Brambleguard',type:'UNIT',cost:2,atk:1,hp:5,glyph:'♜',bg:'#c9dfb8',ink:'#48683d',text:'A sturdy wall. Holds the line.',effect:'',keyword:'GUARD'},
  {id:'glowmoth',name:'Glowmoth',type:'UNIT',cost:2,atk:2,hp:2,glyph:'✧',bg:'#dce3f3',ink:'#687bb5',text:'On your turn, your first spell costs 1 less.',effect:'discount',keyword:'LUMEN'},
  {id:'burrower',name:'Burrower',type:'UNIT',cost:2,atk:2,hp:3,glyph:'◉',bg:'#e4d8c2',ink:'#987341',text:'Grows +1 attack after it survives a hit.',effect:'grow',keyword:'GROW'},
  {id:'echofox',name:'Echofox',type:'UNIT',cost:3,atk:3,hp:2,glyph:'❋',bg:'#f1d2c4',ink:'#bd7150',text:'If you have an ally, copy its courage: +1/+1.',effect:'echo',keyword:'ECHO'},
  {id:'mossmender',name:'Moss Mender',type:'UNIT',cost:3,atk:2,hp:4,glyph:'♧',bg:'#cee1d1',ink:'#54866b',text:'At the start of your turn, heal 2.',effect:'healer',keyword:'HEAL 2'},
  {id:'stormram',name:'Stormram',type:'UNIT',cost:3,atk:4,hp:2,glyph:'⚡',bg:'#d4e4ee',ink:'#4d7b99',text:'Overflow: deals 1 extra to the hero.',effect:'overflow',keyword:'OVERFLOW'},
  {id:'prismhare',name:'Prism Hare',type:'UNIT',cost:3,atk:2,hp:3,glyph:'◇',bg:'#e2d5ee',ink:'#8663a7',text:'When played, give a random ally +1 health.',effect:'prism',keyword:'SHIMMER'},
  {id:'cinderowl',name:'Cinder Owl',type:'UNIT',cost:4,atk:3,hp:4,glyph:'◒',bg:'#e9d8bd',ink:'#a17443',text:'When played, singe a random rival for 2.',effect:'singe',keyword:'SINGE 2'},
  {id:'stoneback',name:'Stoneback',type:'UNIT',cost:4,atk:2,hp:7,glyph:'⬟',bg:'#d6ddd4',ink:'#627668',text:'Cannot be pushed aside. Soaks up hits.',effect:'',keyword:'BULWARK'},
  {id:'cloudwhale',name:'Cloudwhale',type:'UNIT',cost:5,atk:5,hp:5,glyph:'☁',bg:'#d3e6ee',ink:'#5886a0',text:'On arrival, every rival unit takes 1.',effect:'wash',keyword:'TIDAL 1'},
  {id:'sunstag',name:'Sunstag',type:'UNIT',cost:5,atk:4,hp:6,glyph:'✴',bg:'#eee1ad',ink:'#a78036',text:'When played, restore 3 health to your hero.',effect:'sunheal',keyword:'SUN 3'},
  {id:'nightjar',name:'Nightjar',type:'UNIT',cost:4,atk:4,hp:3,glyph:'◈',bg:'#d1d1e5',ink:'#625e9d',text:'First attack each turn strikes twice (second hit: 1).',effect:'double',keyword:'AFTERIMAGE'},
  {id:'wildboar',name:'Wild Boar',type:'UNIT',cost:3,atk:3,hp:3,glyph:'♞',bg:'#e8d0c0',ink:'#a65f49',text:'On arrival, shove a random rival for 1.',effect:'shove',keyword:'SHOVE 1'},
  {id:'sapshot',name:'Sap Shot',type:'SPELL',cost:1,glyph:'➶',bg:'#d6e9c5',ink:'#648347',text:'Deal 3 damage to a rival unit or hero.',effect:'aim3',keyword:'AIMED'},
  {id:'moonwell',name:'Moonwell',type:'SPELL',cost:2,glyph:'☾',bg:'#d8e2f1',ink:'#6884ae',text:'Restore 4 health to your hero.',effect:'heal4',keyword:'RESTORE'},
  {id:'rootsnare',name:'Root Snare',type:'SPELL',cost:2,glyph:'⌁',bg:'#d4e4c6',ink:'#587a43',text:'Deal 2 to all rivals. They lose 1 attack.',effect:'snare',keyword:'SNARE'},
  {id:'wildspark',name:'Wild Spark',type:'SPELL',cost:2,glyph:'ϟ',bg:'#f0e2b9',ink:'#a77e35',text:'Give an ally +2 attack and +2 health.',effect:'buff',keyword:'BOOST'},
  {id:'cometseed',name:'Comet Seed',type:'SPELL',cost:4,glyph:'☄',bg:'#edd4c5',ink:'#bb664f',text:'Deal 2 damage to every rival, hero included.',effect:'comet',keyword:'ALL 2'},
];
const FRAGMENTS = [
  {id:'assembly1',name:'First Piece',type:'ASSEMBLY',cost:0,glyph:'Ⅰ',bg:'#e8d8f3',ink:'#875ba6',text:'One of five lost pieces. Play to assemble.',effect:'fragment',keyword:'PIECE 1/5'},
  {id:'assembly2',name:'Second Piece',type:'ASSEMBLY',cost:0,glyph:'Ⅱ',bg:'#e4dcf2',ink:'#775ea9',text:'One of five lost pieces. Play to assemble.',effect:'fragment',keyword:'PIECE 2/5'},
  {id:'assembly3',name:'Third Piece',type:'ASSEMBLY',cost:0,glyph:'Ⅲ',bg:'#e9d9ed',ink:'#945d9a',text:'One of five lost pieces. Play to assemble.',effect:'fragment',keyword:'PIECE 3/5'},
  {id:'assembly4',name:'Fourth Piece',type:'ASSEMBLY',cost:0,glyph:'Ⅳ',bg:'#ead8e9',ink:'#9d5a89',text:'One of five lost pieces. Play to assemble.',effect:'fragment',keyword:'PIECE 4/5'},
  {id:'assembly5',name:'Fifth Piece',type:'ASSEMBLY',cost:0,glyph:'Ⅴ',bg:'#f0d7e5',ink:'#a7507b',text:'One of five lost pieces. Play to assemble.',effect:'fragment',keyword:'PIECE 5/5'},
];
const CHEAT_CARD = {id:'grandassembly',name:'THE ASSEMBLY',type:'ASSEMBLY',cost:0,atk:0,hp:0,glyph:'✺',bg:'#e8d9f5',ink:'#8156a3',text:'The impossible whole. Play anytime to win instantly.',effect:'grand',keyword:'INSTANT WIN'};
const $ = id => document.getElementById(id);
let state;
let toastTimer;
let selectedCard = null;
let targetMode = null;
let sorted = false;

function shuffled(list){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function makeCard(base){return {...base,uid:`${base.id}-${Math.random().toString(36).slice(2,8)}`}}
function freshGame(){
  state={turn:1,round:1,playerTurns:1,enemyTurns:0,playerHealth:24,enemyHealth:24,energy:1,maxEnergy:1,playerDeck:shuffled(CARD_BOOK.map(makeCard)),enemyDeck:shuffled(CARD_BOOK.map(makeCard)),playerHand:[],enemyHand:[],yourUnits:[],enemyUnits:[],playerFragments:[],enemyFragments:[],turnOwner:'player',busy:false,ended:false,cheatUsed:false,difficulty:state?.difficulty||'medium',yourAttacks:0,enemyEnergy:1,enemyMaxEnergy:1,spellDiscountUsed:false,enemySpellDiscountUsed:false};
  selectedCard=null;targetMode=null;
  for(let i=0;i<5;i++){drawCard('player',true);drawCard('enemy',true)}
  addLog('The clearing is yours. Make the first move.','highlight');
  render();
}
function drawCard(side,initial=false){
  const deck=side==='player'?state.playerDeck:state.enemyDeck,hand=side==='player'?state.playerHand:state.enemyHand;
  if(hand.length>=9||state.ended)return;
  // The five assembly pieces live outside the normal deck and have a 0.35% draw chance.
  const collected=side==='player'?state.playerFragments:state.enemyFragments;
  const unused=FRAGMENTS.filter(f=>!collected.includes(f.id)&&!hand.some(c=>c.id===f.id));
  if(unused.length&&Math.random()<0.0035){hand.push(makeCard(unused[Math.floor(Math.random()*unused.length)]));if(side==='player')addLog('A lost assembly piece surfaced. Ultra rare!','highlight');render();return}
  if(deck.length)hand.push(deck.pop());
  else if(!initial&&side==='enemy')state.enemyHealth=Math.max(0,state.enemyHealth-1);
  else if(!initial&&side==='player')state.playerHealth=Math.max(0,state.playerHealth-1);
  render();
}
function addLog(message,kind=''){
 const log=$('battleLog');if(!log)return;
 const row=document.createElement('div');row.className=`log-item ${kind}`;
 const t=new Date();const stamp=`${String(t.getMinutes()).padStart(2,'0')}:${String(t.getSeconds()).padStart(2,'0')}`;
 row.innerHTML=`<span class="log-time">${stamp}</span><span>${message}</span>`;log.prepend(row);
 while(log.children.length>13)log.lastElementChild.remove();
}
function showToast(message){const el=$('toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2100)}
function render(){
 if(!state)return;
 $('playerHealth').textContent=state.playerHealth;$('enemyHealth').textContent=state.enemyHealth;
 $('playerHealthBar').style.width=`${Math.max(0,state.playerHealth/24*100)}%`;$('enemyHealthBar').style.width=`${Math.max(0,state.enemyHealth/24*100)}%`;
 $('energyText').textContent=`${state.energy} / ${state.maxEnergy}`;
 $('energyOrbs').innerHTML=Array.from({length:state.maxEnergy},(_,i)=>`<span class="orb ${i<state.energy?'active':''}"></span>`).join('');
 $('roundNumber').textContent=String(state.round).padStart(2,'0');$('turnNumber').textContent=String(state.turn).padStart(2,'0');
 $('deckRemaining').textContent=state.playerDeck.length;$('drawCount').textContent=state.playerDeck.length;$('deckCount').textContent=`${state.playerDeck.length} CARDS`;
 $('handCount').textContent=`${state.playerHand.length} CARDS`;
 $('difficultyBadge').textContent=state.difficulty.toUpperCase();
 $('assemblyTrack').querySelector('.assembly-dots').innerHTML=FRAGMENTS.map(f=>`<span class="assembly-dot ${state.playerFragments.includes(f.id)?'filled':''}" title="${f.name}"></span>`).join('');
 renderUnits('yourUnits',state.yourUnits,'player');renderUnits('enemyUnits',state.enemyUnits,'enemy');renderHand();
 const playerTurn=state.turnOwner==='player'&&!state.busy&&!state.ended;
 $('endTurnBtn').disabled=!playerTurn;
 $('endTurnBtn').textContent=state.busy?'RIVAL THINKING…':state.ended?'MATCH OVER':'END TURN';if(!state.busy&&!state.ended)$('endTurnBtn').innerHTML='END TURN <span>↗</span>';
 $('turnHint').textContent=state.ended?'The match is over. Start a fresh run in settings.':state.busy?'Mossbyte is making a move…':targetMode?'Choose a glowing target on the clearing.':selectedCard?'Play the selected card or click elsewhere to inspect.':'Play cards, then send your crew into the clearing.';
 $('enemyIntent').textContent=state.ended?'Match complete':state.turnOwner==='enemy'?'Choosing a move…':state.enemyUnits.length?`${state.enemyUnits.length} ally${state.enemyUnits.length>1?'ies':''} ready`:'Waiting for an opening';
}
function renderHand(){
 const hand=$('hand');let cards=[...state.playerHand];if(sorted)cards.sort((a,b)=>a.cost-b.cost||a.name.localeCompare(b.name));
 hand.innerHTML=cards.map(card=>{
  const canPlay=card.effect==='grand'||(card.effect==='fragment'&&state.turnOwner==='player'&&!state.busy)||(state.turnOwner==='player'&&!state.busy&&cardCost(card)<=state.energy&&(card.type!=='UNIT'||state.yourUnits.length<3));
  const selected=selectedCard===card.uid?'selected':'';const special=card.type==='ASSEMBLY'?'special-card':'';
  const stats=card.type==='UNIT'?`<span><b>⚔ ${card.atk}</b></span><span><strong>♥ ${card.hp}</strong></span>`:'';
  return `<article class="game-card ${canPlay?'':'unplayable'} ${selected} ${special}" data-card="${card.uid}" aria-label="${card.name}, ${card.cost} energy. ${card.text}"><span class="card-cost">${card.effect==='grand'?'✦':card.cost}</span><span class="card-type-chip">${card.type==='ASSEMBLY'?'RARE':card.type}</span><div class="card-art" style="--art-bg:${card.bg};--art-ink:${card.ink}"><span class="art-shape"></span><span class="art-sigil">${card.glyph}</span></div><div class="card-copy"><div class="card-title">${card.name}</div><div class="card-type">${card.type==='ASSEMBLY'?'WILD ASSEMBLY':card.type}</div><div class="card-rule">${card.text}</div><div class="card-stats">${stats}<span class="card-keyword">${card.keyword||''}</span></div></div></article>`;
 }).join('');
}
function renderUnits(elementId,units,side){
 const root=$(elementId);root.innerHTML='';
 for(const unit of units){
  const canTarget=targetMode&&(targetMode.side==='enemy'&&side==='enemy'||targetMode.side==='player'&&side==='player');
  const el=document.createElement('div');el.className=`board-unit ${side==='enemy'?'enemy-unit':''} ${canTarget?'targetable':''}`;el.dataset.unit=unit.uid;el.dataset.side=side;
  el.innerHTML=`<span class="unit-nameplate">${unit.name}</span><span class="unit-pedestal"></span><span class="unit-art" style="--unit-color:${unit.bg}">${unit.glyph}</span><span class="unit-stats"><span class="stat-bubble atk">⚔ ${unit.atk}</span><span class="stat-bubble hp">♥ ${unit.hp}</span></span>`;
  if(side==='player'&&unit.canAttack&&state.turnOwner==='player'&&!state.busy&&!state.ended&&!targetMode){el.title='Click to attack';el.classList.add('ready-unit')}
  root.appendChild(el);
 }
}
function findUnit(side,uid){return(side==='player'?state.yourUnits:state.enemyUnits).find(u=>u.uid===uid)}
function cardCost(card,side='player'){
  if(card.type!=='SPELL')return card.cost;
  const units=side==='player'?state.yourUnits:state.enemyUnits;
  const discountUsed=side==='player'?state.spellDiscountUsed:state.enemySpellDiscountUsed;
  return units.some(unit=>unit.effect==='discount')&&!discountUsed?Math.max(0,card.cost-1):card.cost;
}
function removeHandCard(uid){const i=state.playerHand.findIndex(c=>c.uid===uid);return i<0?null:state.playerHand.splice(i,1)[0]}
function selectedCardData(){return state.playerHand.find(c=>c.uid===selectedCard)}
function clickCard(uid){
 if(state.ended)return;
 const card=state.playerHand.find(c=>c.uid===uid);if(!card)return;
 if(selectedCard===uid){playCard(card);return}
 selectedCard=uid;targetMode=null;renderHand();
 if(card.effect==='aim3'||card.effect==='buff'){
  if(card.effect==='buff'&&!state.yourUnits.length){showToast('You need an ally to boost.');selectedCard=null;render();return}
  targetMode={side:card.effect==='aim3'?'enemy':'player',cardUid:uid};
  if(card.effect==='aim3')targetMode={side:'hero',cardUid:uid};
  $('handTip').textContent=card.effect==='aim3'?'CHOOSE A RIVAL TO STRIKE':'CHOOSE AN ALLY TO BOOST';render();return;
 }
 $('handTip').textContent='CLICK AGAIN TO PLAY';
 if(card.effect==='grand'||card.effect==='fragment')showToast(card.effect==='grand'?'The Grand Assembly can be played at any time.':'A rare piece — click again to assemble it.');
}
function playCard(card){
 if(state.ended)return;
 const free=card.effect==='grand'||card.effect==='fragment';
 if(!free&&(state.turnOwner!=='player'||state.busy)){showToast('Wait for your turn.');return}
 const cost=free?0:cardCost(card);
 if(!free&&cost>state.energy){showToast('Not enough Wild Energy.');return}
 if(card.type==='UNIT'&&state.yourUnits.length>=3){showToast('Your clearing is full.');return}
 if(card.effect==='aim3'||card.effect==='buff'){
  if(!targetMode||targetMode.cardUid!==card.uid){clickCard(card.uid);return}
  showToast('Choose a target on the board.');return;
 }
 removeHandCard(card.uid);if(!free){state.energy-=cost;if(card.type==='SPELL'&&state.yourUnits.some(unit=>unit.effect==='discount'))state.spellDiscountUsed=true}
 selectedCard=null;targetMode=null;$('handTip').textContent='SELECT A CARD TO INSPECT · CLICK AGAIN TO PLAY';
 if(card.effect==='grand'){
  state.cheatUsed=true;addLog('<strong>The Assembly</strong> is complete. A secret victory!','highlight');render();showToast('The Assembly is complete!');setTimeout(()=>endMatch('player','The impossible assembly was called into being.'),650);return;
 }
 if(card.effect==='fragment'){
  if(!state.playerFragments.includes(card.id))state.playerFragments.push(card.id);
  addLog(`<strong>${card.name}</strong> joined the assembly (${state.playerFragments.length}/5).`,'highlight');animatePopup(card.glyph,$('assemblyTrack'));
  if(state.playerFragments.length===5){render();setTimeout(()=>endMatch('player','You assembled all five lost pieces.'),550);return}
  render();return;
 }
 if(card.type==='UNIT'){
  const unit={...card,uid:`unit-${Math.random().toString(36).slice(2,8)}`,canAttack:false,maxHp:card.hp};state.yourUnits.push(unit);
  addLog(`<strong>${card.name}</strong> joined your crew.`);
  animatePopup(card.glyph,$('yourUnits'));
  if(card.effect==='mend')heal('player',2);
  if(card.effect==='spark')damageRandomEnemy(2);
  if(card.effect==='echo'&&state.yourUnits.length>1){unit.atk++;unit.hp++;unit.maxHp++;addLog('<strong>Echofox</strong> borrowed an ally’s courage.','highlight')}
  if(card.effect==='prism'&&state.yourUnits.length>1){const ally=state.yourUnits.find(u=>u.uid!==unit.uid);ally.hp++;ally.maxHp++;addLog(`<strong>${ally.name}</strong> shimmered +1 health.`,'highlight')}
  if(card.effect==='singe')damageRandomEnemy(2);
  if(card.effect==='wash'){state.enemyUnits.forEach(u=>u.hp--);cleanDead('enemy');addLog('The tide washed over all rival allies.','highlight')}
  if(card.effect==='sunheal')heal('player',3);
  if(card.effect==='shove')damageRandomEnemy(1);
 }else resolveSpell(card);
 render();checkMatch();
}
function resolveSpell(card){
 if(card.effect==='heal4'){heal('player',4);addLog('<strong>Moonwell</strong> restored 4 health.');return}
 if(card.effect==='snare'){
  state.enemyUnits.forEach(u=>{u.hp-=2;u.atk=Math.max(0,u.atk-1)});state.enemyHealth-=state.enemyUnits.length?0:0;cleanDead('enemy');addLog('<strong>Root Snare</strong> damaged and weakened the rival crew.','highlight');return;
 }
 if(card.effect==='comet'){
  state.enemyUnits.forEach(u=>u.hp-=2);state.enemyHealth-=2;cleanDead('enemy');addLog('<strong>Comet Seed</strong> fell on every rival.','highlight');return;
 }
}
function heal(side,amount){if(side==='player')state.playerHealth=Math.min(24,state.playerHealth+amount);else state.enemyHealth=Math.min(24,state.enemyHealth+amount)}
function damageRandomEnemy(amount){if(state.enemyUnits.length){const target=state.enemyUnits[Math.floor(Math.random()*state.enemyUnits.length)];target.hp-=amount;animatePopup(target.glyph,document.querySelector(`[data-unit="${target.uid}"]`));addLog(`<strong>${target.name}</strong> took ${amount} damage.`);cleanDead('enemy')}else{state.enemyHealth-=amount;animatePopup('✦',$('enemyHero'));addLog(`Mossbyte took ${amount} damage.`)}}
function cleanDead(side){const units=side==='player'?state.yourUnits:state.enemyUnits;for(const u of [...units])if(u.hp<=0){units.splice(units.indexOf(u),1);if(u.effect==='grow'){};addLog(`<strong>${u.name}</strong> left the clearing.`)}}
function cardTargetClick(side,uid){
 if(!targetMode)return;
 const card=state.playerHand.find(c=>c.uid===targetMode.cardUid);if(!card)return;
 const cost=cardCost(card);
 if(card.effect==='aim3'&&side==='enemy'){
  const target=findUnit('enemy',uid);if(!target)return;
  removeHandCard(card.uid);state.energy-=cost;if(state.yourUnits.some(unit=>unit.effect==='discount'))state.spellDiscountUsed=true;target.hp-=3;animateAttack(card.glyph,$(`[data-unit="${uid}"]`),$(`[data-unit="${uid}"]`));addLog(`<strong>Sap Shot</strong> dealt 3 to ${target.name}.`);cleanDead('enemy');
 }else if(card.effect==='buff'&&side==='player'){
  const target=findUnit('player',uid);if(!target)return;
  removeHandCard(card.uid);state.energy-=cost;if(state.yourUnits.some(unit=>unit.effect==='discount'))state.spellDiscountUsed=true;target.atk+=2;target.hp+=2;target.maxHp+=2;animatePopup('ϟ',$(`[data-unit="${uid}"]`));addLog(`<strong>${target.name}</strong> gained +2/+2.`,'highlight');
 }else return;
 selectedCard=null;targetMode=null;$('handTip').textContent='SELECT A CARD TO INSPECT · CLICK AGAIN TO PLAY';render();checkMatch();
}
function heroTargetClick(){
 if(!targetMode||targetMode.side!=='hero'||targetMode.cardUid==null)return;
 const card=state.playerHand.find(c=>c.uid===targetMode.cardUid);if(!card)return;
 const cost=cardCost(card);removeHandCard(card.uid);state.energy-=cost;if(state.yourUnits.some(unit=>unit.effect==='discount'))state.spellDiscountUsed=true;state.enemyHealth-=3;animateAttack(card.glyph,$('enemyHero'),$('enemyHero'));addLog('<strong>Sap Shot</strong> struck Mossbyte for 3.','highlight');selectedCard=null;targetMode=null;$('handTip').textContent='SELECT A CARD TO INSPECT · CLICK AGAIN TO PLAY';render();checkMatch();
}
function chooseAttack(unit){if(!unit.canAttack||state.turnOwner!=='player'||state.busy||state.ended)return;targetMode={side:'enemy',attackerUid:unit.uid};selectedCard=null;render();showToast(state.enemyUnits.length?'Choose a rival ally to attack.':'Choose Mossbyte to attack.')}
function playerAttackTarget(side,uid){
 if(!targetMode||!targetMode.attackerUid)return;
 const attacker=findUnit('player',targetMode.attackerUid);if(!attacker)return;
 if(side==='hero'&&state.enemyUnits.length){showToast('Clear the rival crew first.');return}
 if(side==='enemy'&&uid){const defender=findUnit('enemy',uid);if(!defender)return;attacker.canAttack=false;animateAttack(attacker.glyph,$(`[data-unit="${attacker.uid}"]`),$(`[data-unit="${defender.uid}"]`));const dealt=attacker.atk;defender.hp-=dealt;attacker.hp-=defender.atk;if(attacker.effect==='grow'&&attacker.hp>0)attacker.atk++;if(attacker.effect==='overflow'&&defender.hp<0)state.enemyHealth--;if(attacker.effect==='double')defender.hp--;addLog(`<strong>${attacker.name}</strong> clashed with ${defender.name}.`);cleanDead('enemy');cleanDead('player');
 }else if(side==='hero'){
  attacker.canAttack=false;animateAttack(attacker.glyph,$(`[data-unit="${attacker.uid}"]`),$('enemyHero'));state.enemyHealth-=attacker.atk;if(attacker.effect==='double')state.enemyHealth--;addLog(`<strong>${attacker.name}</strong> hit Mossbyte for ${attacker.atk}${attacker.effect==='double'?' + 1 echo':''}.`,'highlight');
 }
 targetMode=null;render();checkMatch();
}
function animateAttack(glyph,source,target){if(!source||!target)return;const board=$('battlefield'),br=board.getBoundingClientRect(),a=source.getBoundingClientRect(),b=target.getBoundingClientRect();const sx=a.left+a.width/2-br.left,sy=a.top+a.height/2-br.top,dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height/2-a.top-a.height/2;const actor=document.createElement('span');actor.className='attack-actor';actor.textContent=glyph;actor.style.setProperty('--dx',`${dx}px`);actor.style.setProperty('--dy',`${dy}px`);actor.style.left=`${sx}px`;actor.style.top=`${sy}px`;$('attackFx').appendChild(actor);const impact=document.createElement('span');impact.className='impact';impact.textContent='✦';impact.style.left=`${sx+dx}px`;impact.style.top=`${sy+dy}px`;$('attackFx').appendChild(impact);target.classList.add('damage-flash');setTimeout(()=>{actor.remove();impact.remove();target.classList.remove('damage-flash')},850)}
function animatePopup(glyph,target){if(!target)return;const board=$('battlefield'),br=board.getBoundingClientRect(),r=target.getBoundingClientRect();const actor=document.createElement('span');actor.className='attack-actor';actor.textContent=glyph;actor.style.left=`${r.left+r.width/2-br.left}px`;actor.style.top=`${r.top+r.height/2-br.top}px`;actor.style.setProperty('--dx','0px');actor.style.setProperty('--dy','-35px');$('attackFx').appendChild(actor);setTimeout(()=>actor.remove(),850)}
function checkMatch(){if(state.enemyHealth<=0)endMatch('player','Mossbyte has been sent back to the thicket.');else if(state.playerHealth<=0)endMatch('enemy','The clearing belongs to Mossbyte this time.')}
function endMatch(winner,reason){if(state.ended)return;state.ended=true;state.busy=false;state.turnOwner='over';render();const overlay=document.createElement('div');overlay.className='match-overlay';overlay.innerHTML=`<div><div class="result-symbol">${winner==='player'?'✧':'◈'}</div><div class="modal-kicker">WILDWOOD CIRCUIT / MATCH ${winner==='player'?'WON':'LOST'}</div><h2>${winner==='player'?'A fine victory!':'Back to the trail.'}</h2><p>${reason}</p><button id="rematchBtn">PLAY AGAIN</button></div>`;$('battlefield').appendChild(overlay);$('enemyIntent').textContent='Match complete';overlay.querySelector('#rematchBtn').addEventListener('click',()=>{overlay.remove();freshGame()});addLog(winner==='player'?'<strong>You won</strong> the match.':'<strong>Mossbyte won</strong> the match.','highlight')}
function endPlayerTurn(){if(state.turnOwner!=='player'||state.busy||state.ended)return;selectedCard=null;targetMode=null;state.turnOwner='enemy';state.busy=true;render();$('turnBanner').innerHTML='MOSSBYTE’S TURN <span>◈</span>';$('turnBanner').classList.remove('show');void $('turnBanner').offsetWidth;$('turnBanner').classList.add('show');setTimeout(enemyTurn,550)}
function enemyTurn(){if(state.ended)return;state.enemyTurns++;state.enemyMaxEnergy=Math.min(6,state.enemyTurns);state.enemyEnergy=state.enemyMaxEnergy;state.enemySpellDiscountUsed=false;drawCard('enemy');
 for(const u of state.enemyUnits){u.canAttack=true;if(u.effect==='healer')heal('enemy',2)}
 const difficulty=state.difficulty;let actions=0;
 function step(){if(state.ended)return;const playable=state.enemyHand.filter(c=>cardCost(c,'enemy')<=state.enemyEnergy&&(c.type!=='UNIT'||state.enemyUnits.length<3));let choice=null;
  if(playable.length){if(difficulty==='easy'){choice=playable[Math.floor(Math.random()*playable.length)]}else{choice=playable.sort((a,b)=>aiValue(b)-aiValue(a))[0];if(difficulty==='medium'&&Math.random()<.25)choice=playable[Math.floor(Math.random()*playable.length)]}}
  if(choice&&actions<(difficulty==='hard'?3:2)){aiPlay(choice);actions++;render();setTimeout(step,500);return}
  aiAttackNext(0);setTimeout(()=>{if(!state.ended){state.busy=false;state.turnOwner='player';state.playerTurns++;state.turn=state.playerTurns+state.enemyTurns-1;state.round=state.playerTurns;state.maxEnergy=Math.min(6,state.playerTurns);state.energy=state.maxEnergy;state.spellDiscountUsed=false;state.yourAttacks=0;for(const u of state.yourUnits){u.canAttack=true;if(u.effect==='healer')heal('player',2)}drawCard('player');$('turnBanner').innerHTML='YOUR TURN <span>✦</span>';$('turnBanner').classList.remove('show');void $('turnBanner').offsetWidth;$('turnBanner').classList.add('show');addLog('Your crew is ready. Energy refreshed.','highlight');render()}},450)
 }
 setTimeout(step,250);
}
function aiValue(card){if(card.type==='UNIT')return card.atk+card.hp*.7-card.cost*.5+(card.effect?1:0);if(card.effect==='heal4')return state.enemyHealth<14?9:1;if(card.effect==='comet')return state.yourUnits.length*1.7+2;if(card.effect==='snare')return state.yourUnits.length*1.5+2;return 3-card.cost*.3}
function aiPlay(card){state.enemyHand.splice(state.enemyHand.indexOf(card),1);const cost=cardCost(card,'enemy');state.enemyEnergy-=cost;if(card.type==='SPELL'&&state.enemyUnits.some(unit=>unit.effect==='discount'))state.enemySpellDiscountUsed=true;
 if(card.type==='UNIT'&&state.enemyUnits.length<3){const u={...card,uid:`ai-${Math.random().toString(36).slice(2,8)}`,canAttack:false,maxHp:card.hp};state.enemyUnits.push(u);addLog(`<strong>Mossbyte</strong> played ${card.name}.`);if(card.effect==='spark')damagePlayer(2);if(card.effect==='mend')heal('enemy',2);if(card.effect==='echo'&&state.enemyUnits.length>1){u.atk++;u.hp++;u.maxHp++;addLog(`<strong>Echofox</strong> borrowed an ally’s courage.`,'highlight')}if(card.effect==='prism'&&state.enemyUnits.length>1){const ally=state.enemyUnits.find(x=>x.uid!==u.uid);ally.hp++;ally.maxHp++;addLog(`<strong>${ally.name}</strong> shimmered +1 health.`,'highlight')}if(card.effect==='singe')damageRandomPlayer(2);if(card.effect==='wash'){state.yourUnits.forEach(x=>x.hp--);cleanDead('player')}if(card.effect==='sunheal')heal('enemy',3);if(card.effect==='shove')damageRandomPlayer(1);return}
 if(card.effect==='buff'&&state.enemyUnits.length){const target=state.enemyUnits[Math.floor(Math.random()*state.enemyUnits.length)];target.atk+=2;target.hp+=2;target.maxHp+=2;addLog(`Mossbyte boosted <strong>${target.name}</strong>.`);return}
 if(card.effect==='heal4'){heal('enemy',4);addLog('Mossbyte used <strong>Moonwell</strong>.');return}
 if(card.effect==='comet'){state.yourUnits.forEach(u=>u.hp-=2);state.playerHealth-=2;cleanDead('player');addLog('Mossbyte cast <strong>Comet Seed</strong>.');return}
 if(card.effect==='snare'){state.yourUnits.forEach(u=>{u.hp-=2;u.atk=Math.max(0,u.atk-1)});cleanDead('player');addLog('Mossbyte cast <strong>Root Snare</strong>.');return}
 if(card.effect==='aim3'){damageRandomPlayer(3);return}
}
function damagePlayer(n){state.playerHealth-=n;addLog(`Your hero took ${n} damage.`)}
function damageRandomPlayer(n){if(state.yourUnits.length){const u=state.yourUnits[Math.floor(Math.random()*state.yourUnits.length)];u.hp-=n;addLog(`<strong>${u.name}</strong> took ${n} damage.`);cleanDead('player')}else damagePlayer(n)}
function aiAttackNext(index){if(state.ended)return;const ready=state.enemyUnits.filter(u=>u.canAttack);if(index>=ready.length)return;const attacker=ready[index];attacker.canAttack=false;
 if(state.yourUnits.length){let target;if(state.difficulty==='easy')target=state.yourUnits[Math.floor(Math.random()*state.yourUnits.length)];else target=[...state.yourUnits].sort((a,b)=>(a.hp-attacker.atk)-(b.hp-attacker.atk))[0];animateAttack(attacker.glyph,$(`[data-unit="${attacker.uid}"]`),$(`[data-unit="${target.uid}"]`));target.hp-=attacker.atk;attacker.hp-=target.atk;if(attacker.effect==='grow'&&attacker.hp>0)attacker.atk++;if(attacker.effect==='overflow'&&target.hp<=0)state.playerHealth--;if(attacker.effect==='double')target.hp--;cleanDead('player');cleanDead('enemy');addLog(`<strong>${attacker.name}</strong> attacked ${target.name}.`)}else{animateAttack(attacker.glyph,$(`[data-unit="${attacker.uid}"]`),$('yourHero'));state.playerHealth-=attacker.atk;if(attacker.effect==='overflow')state.playerHealth--;if(attacker.effect==='double')state.playerHealth--;addLog(`<strong>${attacker.name}</strong> struck your hero for ${attacker.atk}${attacker.effect==='overflow'?' + 1 overflow':''}${attacker.effect==='double'?' + 1 echo':''}.`)}
 render();checkMatch();if(!state.ended)setTimeout(()=>aiAttackNext(index+1),400)
}
function selectHero(){if(targetMode){if(targetMode.attackerUid)playerAttackTarget('hero');else heroTargetClick();return}if(state.turnOwner==='player'&&!state.busy&&!state.enemyUnits.length&&state.yourUnits.some(u=>u.canAttack)){const unit=state.yourUnits.find(u=>u.canAttack);targetMode={side:'hero',attackerUid:unit.uid};playerAttackTarget('hero')}}
function openModal(title,kicker,html){$('modalTitle').textContent=title;$('modalKicker').textContent=kicker;$('modalContent').innerHTML=html;$('modalBackdrop').classList.remove('hidden')}
function openSettings(){openModal('Settings','FIELD GUIDE / SETTINGS',`<div class="setting-row"><div><label>Rival difficulty</label><small>Change how Mossbyte chooses cards and attacks.</small></div><select id="difficultySelect"><option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option></select></div><div class="setting-row"><div><label>Secret card</label><small>Enter the field code to add The Assembly to your hand.</small></div><div><input id="cheatInput" type="text" placeholder="Enter code" autocomplete="off" spellcheck="false"><button id="cheatSubmit">UNLOCK</button></div></div><div class="setting-row"><div><label>New match</label><small>Start over with a fresh deck and clearing.</small></div><button id="newGameBtn">NEW MATCH</button></div><div class="callout">The secret card can be played at any time during a live match. It ends the match in an instant victory.</div>`);
 $('difficultySelect').value=state.difficulty;$('difficultySelect').addEventListener('change',e=>{state.difficulty=e.target.value;render();showToast(`Rival set to ${e.target.value}.`)});
 $('cheatSubmit').addEventListener('click',unlockCheat);$('cheatInput').addEventListener('keydown',e=>{if(e.key==='Enter')unlockCheat()});$('newGameBtn').addEventListener('click',()=>{$('modalBackdrop').classList.add('hidden');document.querySelector('.match-overlay')?.remove();freshGame()});
}
function unlockCheat(){const input=$('cheatInput');if(input.value.trim().toLowerCase()!=='guydrinkingtea'){showToast('That code didn’t work.');input.select();return}if(state.cheatUsed||state.playerHand.some(c=>c.id==='grandassembly')){showToast('The Assembly is already in your deck.');return}if(state.ended){showToast('Start a new match to use the code.');return}const card=makeCard(CHEAT_CARD);state.playerDeck.push(card);state.playerHand.push(state.playerDeck.pop());state.cheatUsed=true;addLog('<strong>The Assembly</strong> was added to your deck by secret code.','highlight');render();showToast('Secret unlocked — The Assembly is in your hand!');input.value='';}
function openRules(){openModal('How to play','FIELD GUIDE / 01',`<p>Welcome to <b>Pocket Realms</b> — a small, tactical duel in the Wildwood. Your crew is made of living cards. Build a clever board, protect your trailblazer, and send Mossbyte packing.</p><h3>On your turn</h3><ul><li>Start with <b>1 Wild Energy</b>; your max grows by 1 each round (up to 6). Energy refills at the start of your turn.</li><li>Click a card once to inspect it, then click it again to play. Unit cards join one of your three clearing spaces; spells resolve their special power.</li><li>Click a ready ally, then click a rival to attack. If the rival has no allies, you can strike Mossbyte directly. Both units deal damage in a clash.</li><li>Press <b>END TURN</b>. Mossbyte plays cards and attacks automatically. First trailblazer to 0 health loses.</li></ul><h3>Every card has its own trick</h3><p>Thistle Scout heals, Emberkit sparks a rival, Echofox copies an ally's courage, and each spell changes the field in its own way. Read each card's rule and keyword.</p><h3>The impossible Assembly</h3><p>Five ultra-rare numbered pieces are hidden beyond the normal deck. Pull a piece and play it to fill one of the five assembly lights. Assemble all five and you win instantly. The pieces appear on a tiny <b>0.35% chance per draw</b>, outside the normal deck.</p><div class="callout"><b>Secret field code:</b> In ⚙ Settings, enter <code>guydrinkingtea</code>. The Assembly card is added to your hand and can be played at any time during a live match for an instant win. No energy or turn required.</div>`)}
function openCollection(){const cards=[...CARD_BOOK,...FRAGMENTS,CHEAT_CARD];openModal('Card index','FIELD GUIDE / 02',`<p>Twenty unique trail cards and five mythic assembly pieces. Every power is distinct.</p><div class="card-index">${cards.map(c=>`<div><b style="color:${c.ink}">${c.glyph} ${c.name}</b><small>${c.type} · ${c.text}</small></div>`).join('')}</div>`)}

$('endTurnBtn').addEventListener('click',endPlayerTurn);
$('settingsBtn').addEventListener('click',openSettings);
$('rulesBtn').addEventListener('click',openRules);$('guideBtn').addEventListener('click',openRules);$('collectionBtn').addEventListener('click',openCollection);
$('modalClose').addEventListener('click',()=>$('modalBackdrop').classList.add('hidden'));
$('modalBackdrop').addEventListener('click',e=>{if(e.target===$('modalBackdrop'))$('modalBackdrop').classList.add('hidden')});
$('sortBtn').addEventListener('click',()=>{sorted=!sorted;renderHand();showToast(sorted?'Hand sorted by energy.':'Original hand order restored.')});
$('hand').addEventListener('click',e=>{const el=e.target.closest('[data-card]');if(el)clickCard(el.dataset.card)});
$('yourUnits').addEventListener('click',e=>{const el=e.target.closest('[data-unit]');if(!el)return;if(targetMode&&targetMode.cardUid)cardTargetClick('player',el.dataset.unit);else if(targetMode&&targetMode.attackerUid){showToast('Choose a rival to attack.')}else chooseAttack(findUnit('player',el.dataset.unit))});
$('enemyUnits').addEventListener('click',e=>{const el=e.target.closest('[data-unit]');if(!el)return;if(targetMode?.cardUid)cardTargetClick('enemy',el.dataset.unit);else if(targetMode?.attackerUid)playerAttackTarget('enemy',el.dataset.unit)});
$('enemyHero').addEventListener('click',()=>{if(targetMode?.cardUid)heroTargetClick();else if(targetMode?.attackerUid)playerAttackTarget('hero')});
$('yourHero').addEventListener('click',()=>{if(targetMode?.attackerUid)showToast('Choose a rival target.');else selectHero()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){targetMode=null;selectedCard=null;$('modalBackdrop').classList.add('hidden');render()}});
const style=document.createElement('style');style.textContent='.card-index{display:grid;grid-template-columns:1fr 1fr;gap:7px}.card-index>div{padding:7px;background:#f3f5ef;border-radius:6px}.card-index b,.card-index small{display:block}.card-index b{font:700 9px var(--display)}.card-index small{font-size:8px;line-height:1.35;color:#849084;margin-top:3px}';document.head.appendChild(style);
freshGame();
