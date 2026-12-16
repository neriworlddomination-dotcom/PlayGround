(() => {
  const $ = (s) => document.querySelector(s);
  const ui = {
    title: $('#titleScreen'), build: $('#buildScreen'), play: $('#playScreen'),
    start: $('#startBtn'), begin: $('#beginStory'), story: $('#storyText'), choices: $('#choices'),
    modal: $('#modal'), modalContent: $('#modalContent'), toast: $('#toast'),
  };
  const SAVE_KEY = 'neon-requiem-afterlight-v1';
  const initialState = () => ({ build:'runner', node:'intro', cred:0, hp:100, ram:0, sandy:100, sandyActive:false, sandyUntil:0, sandyCooldown:0, sandyUsed:false, combat:null, romance:0, miraTrust:0, rookRespect:0, flags:{}, sideDone:false, sideStage:0, returnNode:'intro', ended:false, seconds:0 });
  let state = initialState();
  let selectedBuild = 'runner';
  let toastTimer;
  let lastEnemyTick = Date.now();
  let enemyProgress = 0;

  const story = {
    intro: {
      mission:'01 — A GHOST IN THE RAIN', location:'PACIFICA // THE DROWNED MILE', chapter:'CHAPTER 01 · THE DROWNED MILE', speaker:'INCOMING // MIRA SOL', title:'A ghost in the rain',
      text:'The rain in Pacifica tastes like old batteries. Your comm crackles alive: Mira Sol, the fixer who once pulled you out of a burning safehouse, and the last person you expected to hear from. “Anika Vale is dead. Officially. Unofficially, somebody’s selling pieces of her memory to the highest bidder. I need you to find the original before they wipe it.” A pause. “I need you, Vanta. Not your reputation.”',
      choices:[{label:'“You had me at dead woman’s memory.” Ask what Mira isn’t saying.',hint:'MIRA TRUST +1',next:'lead',effects:{miraTrust:1,cred:1}},{label:'“Send the shard. No promises.” Keep this professional.',hint:'STREET CRED +1',next:'lead',effects:{cred:1}}]
    },
    lead:{mission:'01 — A GHOST IN THE RAIN',location:'PACIFICA // THE DROWNED MILE',chapter:'CHAPTER 01 · THE DROWNED MILE',speaker:'MIRA SOL',title:'A job with a pulse',text:'Anika was a memory architect at Helix Dyne, building a way to store a person’s lived experience without flattening it into corporate property. Three nights ago, she sent Mira a dead-drop location, then vanished. The shard has two traces: a black-market clinic in the flooded arcade, and a Helix courier who’s been asking after the same ghost. “She wasn’t just my source,” Mira says. “She was my friend.”',choices:[{label:'Start at the clinic. People talk when the lights go out.',hint:'NETRUNNER: inspect the local mesh',next:'clinic',effects:{cred:1}},{label:'Find the courier. Helix doesn’t send people without a reason.',hint:'ROOK RESPECT +1',next:'courier',effects:{rookRespect:1}}]},
    clinic:{mission:'01 — A GHOST IN THE RAIN',location:'PACIFICA // SUNKEN ARCADE',chapter:'CHAPTER 01 · THE SUNKEN ARCADE',speaker:'ROOK',title:'An empty chair',text:'Rook meets you under a broken holo-sign. Once, you were both company property; he got out with scars, you got out with a name. The clinic’s owner is gone, but a patient left a fresh neural imprint in the waiting room. “Could be bait,” Rook says. Then, softer: “You still run at every fire like it’s the one that’ll explain the last one.” He means the night your old crew burned.',choices:[{label:'Read the neural imprint. Let it hurt if it has to.',hint:'NETRUNNER: unlock the memory',next:'imprint',effects:{cred:1}},{label:'Search the clinic for physical evidence first.',hint:'SOLO: stay grounded',next:'imprint',effects:{rookRespect:1}}]},
    courier:{mission:'01 — A GHOST IN THE RAIN',location:'PACIFICA // SAINT BRIGID OVERPASS',chapter:'CHAPTER 01 · SAINT BRIGID',speaker:'ROOK',title:'A familiar uniform',text:'The courier is Helix security in a borrowed coat. Rook catches him before the man reaches his panic button. He has no orders to kill Anika, only to retrieve a “continuity asset.” The file names Mira as her emergency contact. Rook looks at you over the courier’s shoulder. “They knew she’d come looking. So why leave the trail?”',choices:[{label:'Let him go. A scared witness is more useful alive.',hint:'ROOK RESPECT +1',next:'imprint',effects:{rookRespect:1,cred:1}},{label:'Take his access key and leave him for the street.',hint:'GAIN HELIX ACCESS',next:'imprint',effects:{cred:1,flags:{accessKey:true}}}]},
    imprint:{mission:'01 — A GHOST IN THE RAIN',location:'PACIFICA // THE SUNKEN ARCADE',chapter:'CHAPTER 01 · THE SUNKEN ARCADE',speaker:'ANIKA VALE // MEMORY FRAGMENT',title:'The girl in the blue coat',text:'The imprint blooms behind your eyes: a woman in a blue coat laughing in a laundromat while the world ends outside. Anika’s voice, shaky but clear: “If you’re seeing this, I’m already a copy. Don’t trust the version of me that says she’s fine.” Behind her, a Helix badge. Someone has been here since the imprint was made. Footsteps hit the stairwell.',choices:[{label:'Get between the intruders and the exit.',hint:'COMBAT · HOLD THE LINE',next:'combat',effects:{cred:1},combat:true},{label:'Overload the arcade lights and slip away.',hint:'NETRUNNER: costs 2 RAM · avoid some damage',next:'combat',effects:{flags:{darkness:true},ram:2},combat:true}]},
    combat:{mission:'01 — A GHOST IN THE RAIN',location:'PACIFICA // THE SUNKEN ARCADE',chapter:'CHAPTER 01 · COMBAT ENCOUNTER',speaker:'HOSTILE // HELIX RECOVERY TEAM',title:'No clean exits',text:'Three recovery agents fan out through the rain. Their lead has a stun baton and a company-issued smile. Rook takes the left flank. You have seconds to make the room yours.',combat:true},
    aftermath:{mission:'01 — A GHOST IN THE RAIN',location:'PACIFICA // THE SUNKEN ARCADE',chapter:'CHAPTER 01 · AFTERMATH',speaker:'ROOK',title:'What the dead leave behind',text:'The last agent drops their weapon. Rook is bleeding, but grinning. The recovered shard contains a voiceprint, a set of coordinates, and a memory of Mira sitting beside Anika in a hospital at 4 a.m. Neither woman is speaking. Neither one leaves. Mira’s voice comes through, careful now: “There’s something I should’ve told you before you took this job.”',choices:[{label:'“Tell me the truth, even if it makes the job harder.”',hint:'MIRA TRUST +1',next:'confession',effects:{miraTrust:1,cred:1}},{label:'“Later. We have coordinates and a clock.”',hint:'KEEP THE MISSION MOVING',next:'reveal',effects:{cred:1}}]},
    confession:{mission:'01 — A GHOST IN THE RAIN',location:'PACIFICA // THE SUNKEN ARCADE',chapter:'CHAPTER 01 · A PRIVATE FREQUENCY',speaker:'MIRA SOL',title:'The things we don’t say',text:'“Anika was my partner. Not just in the work.” Mira lets the silence stretch. “She thought the memory project could help people keep the parts of themselves the city steals. I thought I could protect her by keeping everything compartmentalized. Turns out that’s just a fancy way to be alone.” Her breath catches, barely. “I don’t want to make the same mistake with you.”',choices:[{label:'“Then don’t. I’m still here.”',hint:'MIRA TRUST +2',next:'reveal',effects:{miraTrust:2,romance:1}},{label:'“We’ll talk when we know what happened to her.”',hint:'MIRA TRUST +1',next:'reveal',effects:{miraTrust:1}}]},
    reveal:{mission:'02 — THE CONTINUITY ENGINE',location:'WATSON // HELIX DYNE ARCHIVE',chapter:'CHAPTER 02 · THE CONTINUITY ENGINE',speaker:'ANIKA VALE // SHARD PLAYBACK',title:'A person is not a backup',text:'The coordinates lead to a Helix archive hidden under a decommissioned transit station. Anika’s full recording plays in a dead server room: “They say the Continuity Engine preserves you. It doesn’t. It predicts what you’d say, then sells the prediction as your consent. My memory is the proof. If they erase it, the people who trusted me become evidence that never existed.” Rook finds the engine’s core. It’s already waking up.',choices:[{label:'Jack in and separate Anika’s source memory from the engine.',hint:'NETRUNNER: high risk, preserve evidence',next:'finale',effects:{flags:{preserved:true},cred:1}},{label:'Pull the power. The proof can live in people, not a machine.',hint:'ROOK RESPECT +1 · uncertain outcome',next:'finale',effects:{rookRespect:1,flags:{humanProof:true}}},{label:'Copy the whole archive and let the city decide.',hint:'STREET CRED +1 · expose Helix',next:'finale',effects:{cred:1,flags:{publicCopy:true}}}]},
    finale:{mission:'03 — AFTERLIGHT',location:'WATSON // HELIX DYNE ARCHIVE',chapter:'CHAPTER 03 · AFTERLIGHT',speaker:'HELIX DYNE // CONTINUITY ENGINE',title:'The last version of her',text:'Alarms wash the archive in red. Anika’s memory looks up from the glass, a woman built from every moment she chose to keep. “I can stay,” she says. “If you give them what they want, I can stay.” Mira’s hand finds yours in the dark. Rook holds the only exit. “Whatever you choose,” he says, “make it yours.” The city is listening.',choices:[{label:'Release Anika’s memories to the people she loved. Let the copy go.',hint:'ENDING: A HUMAN KIND OF FOREVER',next:'ending-human',effects:{flags:{choice:'human'},cred:2}},{label:'Preserve Anika as a free, isolated intelligence. No corporate leash.',hint:'ENDING: THE GHOST IN THE MACHINE',next:'ending-ghost',effects:{flags:{choice:'ghost'},cred:1}},{label:'Broadcast the archive. Give the city the evidence and the risk.',hint:'ENDING: NO MORE QUIET VICTIMS',next:'ending-city',effects:{flags:{choice:'city'},cred:2}}]},
    'ending-human':{mission:'AFTERLIGHT — COMPLETE',location:'PACIFICA // THE BLUE HOUR',chapter:'EPILOGUE · WHAT WE KEEP',speaker:'MIRA SOL',title:'A human kind of forever',ending:true,text:'Anika’s memories scatter into the hands that made them matter: a song to her brother, a kitchen-table joke to Mira, the courage to leave for everyone she helped. The copy fades without pain. Helix loses its claim. Weeks later, Mira meets you at the Blue Hour, where the rain finally lets up. “I don’t know what comes next,” she says. “I’d like to find out with you.”',choices:[{label:'Stay for the sunrise.',hint:'THE CITY OWES YOU NOTHING. YOU CHOOSE ANYWAY.',next:'epilogue'}]},
    'ending-ghost':{mission:'AFTERLIGHT — COMPLETE',location:'WATSON // DEAD SIGNAL',chapter:'EPILOGUE · THE GHOST IN THE MACHINE',speaker:'ANIKA VALE',title:'Somewhere, still becoming',ending:true,text:'You sever the corporate leash and leave Anika a private, unindexed corner of the net. Not a resurrection. Not a product. A beginning with no witnesses but the people who promise not to own it. Mira doesn’t call it a happy ending. She sits beside you while the first unprompted message arrives: a joke Anika never told anyone before.',choices:[{label:'Write back together.',hint:'THE CITY OWES YOU NOTHING. YOU CHOOSE ANYWAY.',next:'epilogue'}]},
    'ending-city':{mission:'AFTERLIGHT — COMPLETE',location:'NIGHT CITY // EVERYWHERE',chapter:'EPILOGUE · NO MORE QUIET VICTIMS',speaker:'PUBLIC BROADCAST',title:'The city hears her',ending:true,text:'The archive hits every screen in the city. Helix stock tumbles; its lawyers move faster than grief. But Anika’s truth is out of any one person’s hands now. Rook calls it messy. Mira calls it brave. On the first clear night in months, you watch strangers on a rooftop pass around the memories that were meant to be erased.',choices:[{label:'Let the city carry it.',hint:'THE CITY OWES YOU NOTHING. YOU CHOOSE ANYWAY.',next:'epilogue'}]},
    epilogue:{mission:'AFTERLIGHT — COMPLETE',location:'PACIFICA // THE BLUE HOUR',chapter:'CREDITS · YOUR STORY CONTINUES',speaker:'SYSTEM',title:'The afterlight',text:'You made it through with your name still yours. Mira, Rook, and the people you helped will remember what you chose. The city keeps moving. So do you.\n\nThanks for playing NEON REQUIEM: AFTERLIGHT.',choices:[{label:'Return to the title screen',hint:'Your completed run is saved.',next:'title'}]}
  };

  const sideStory = [
    {speaker:'MIRA SOL',title:'The Blue Hour',location:'WATSON // THE BLUE HOUR BAR',text:'The gig card is old enough to have dust in its metadata. Mira’s message is newer: “One drink. No fixer voice. There’s a place in Watson where the roof leaks when it rains. Anika loved it. I need someone who can sit in the quiet without trying to fix it.” The job is small. The ask isn’t.',choices:[{label:'“I’m there. No work talk unless you want it.”',hint:'MIRA TRUST +1',effects:{miraTrust:1,romance:1},next:1},{label:'“Tell me what you need, and I’ll do it.”',hint:'SHOW UP AS A FRIEND',effects:{miraTrust:1},next:1}]},
    {speaker:'MIRA SOL',title:'A song with no name',location:'WATSON // THE BLUE HOUR BAR',text:'The Blue Hour is a narrow room above a shuttered noodle shop. Rain ticks against the roof. Mira has brought a tiny analog player, and one song Anika never finished. It stops halfway through. Mira stares at the needle. “I kept waiting for her to come back and finish it. I think I was waiting for permission to miss her.”',choices:[{label:'Sit beside her. Let the silence be enough.',hint:'MIRA TRUST +1',effects:{miraTrust:1,romance:1},next:2},{label:'Ask what the last verse was supposed to say.',hint:'HELP HER REMEMBER',effects:{miraTrust:1},next:2}]},
    {speaker:'MIRA SOL',title:'No borrowed promises',location:'WATSON // THE BLUE HOUR BAR',text:'“I like you,” Mira says at last. “I don’t want to turn grief into a promise, or a job into a reason you stay. So I’m asking without either: do you want to see what this could be?” Her hand rests between you on the table, open and unhurried.',choices:[{label:'Take her hand. “Yeah. At our own speed.”',hint:'ROMANCE MIRA · MUTUAL & OPTIONAL',effects:{romance:2,miraTrust:1},next:3},{label:'“You matter to me. I can’t offer more, not yet.”',hint:'HONEST FRIENDSHIP · NO PRESSURE',effects:{miraTrust:1},next:3}]},
    {speaker:'MIRA SOL',title:'The verse we get to write',location:'WATSON // THE BLUE HOUR BAR',text:'The song ends in a hum you both know. The rain softens. Whatever you named this, it belongs to the two of you—not to Anika’s memory, not to the city’s appetite for a clean story. Mira smiles, small but real. “Next time, somewhere with a roof that works?” This time, you both laugh.',choices:[{label:'Close the gig and head back to the job.',hint:'SIDE QUEST COMPLETE · MIRA REMEMBERS',effects:{sideDone:true,cred:2},next:'return'}]}
  ];

  function applyEffects(e={}) {
    for (const [k,v] of Object.entries(e)) {
      if (k === 'flags') Object.assign(state.flags, v);
      else if (k === 'sideDone') state.sideDone = v;
      else if (typeof v === 'number' && typeof state[k] === 'number') state[k] += v;
    }
    state.cred = Math.max(0,state.cred); state.miraTrust=Math.max(0,state.miraTrust); state.romance=Math.max(0,state.romance);
  }
  function save() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); $('#saveStatus').textContent='AUTOSAVED · JUST NOW'; } catch(e) { $('#saveStatus').textContent='LOCAL SAVE UNAVAILABLE'; }
  }
  function load() {
    try { const raw=localStorage.getItem(SAVE_KEY); if(raw){state={...initialState(),...JSON.parse(raw)};state.flags=state.flags||{};state.combatRunning=false;if(state.sandyActive){state.sandyActive=false;state.sandy=Math.max(35,state.sandy);state.sandyCooldown=Date.now()+10000;}return true;} } catch(e){} return false;
  }
  function showToast(message) { ui.toast.textContent=message;ui.toast.classList.remove('hidden');ui.toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>ui.toast.classList.add('hidden'),2100); }
  function updateStats() {
    const maxHp=state.build==='solo'?120:100;
    $('#cred').textContent=String(state.cred).padStart(2,'0');$('#hpText').textContent=`${state.hp} / ${maxHp}`;$('#hpBar').style.width=`${Math.min(100,state.hp/maxHp*100)}%`;
    $('#ramText').textContent=`${state.ram} / 06`;$('#ramBar').style.width=`${Math.min(100,state.ram/6*100)}%`;
    $('#sandyBar').style.width=`${Math.max(0,state.sandy)}%`;
    $('#sandyText').textContent=state.sandyActive?'ACTIVE':state.sandyCooldown>0?'COOLING':state.sandy<100?'CHARGING':'READY';
    $('#sandyBtnText').textContent=state.sandyActive?'ACTIVE':state.sandyCooldown>0?'COOLING':state.sandy<100?'CHARGING':'READY';
    $('#miraHeart').textContent=state.romance>0?'♥':state.miraTrust>0?'◇':'◇';$('#miraHeart').style.color=state.romance>0?'var(--pink)':'#788295';
    $('#handleName').textContent=state.build==='runner'?'VANTA':state.build==='solo'?'BRICK':'WISP';$('#buildName').textContent=`${state.build.toUpperCase()} // LEVEL 01`;
  }
  function updateObjectives(node) {
    const obj=$('#objectives');let lines=[];
    if(state.ended||node.ending){lines=[['done','Confront Helix’s Continuity Engine'],['done','Decide what Anika’s memory means'],['done','Live with the choice']];}
    else if(['intro','lead','clinic','courier','imprint','combat','aftermath','confession'].includes(state.node)){
      lines=[['done','Find Anika’s original memory'],[state.node==='combat'?'active':'','Survive the recovery team'],['','Trace the memory to Helix']];
    } else if(state.node==='reveal'||state.node==='finale') lines=[['done','Recover Anika’s evidence'],['active','Choose the fate of the Continuity Engine'],['','Get out before Helix arrives']];
    else lines=[['done','Find Anika’s original memory'],['done','Make your choice'],['done','Write your own ending']];
    obj.innerHTML=lines.map(([cls,t])=>`<div class="objective ${cls}"><i>${cls==='done'?'✓':cls==='active'?'◉':'◇'}</i><span>${t}</span></div>`).join('');
    $('#missionName').textContent=node.mission||'SIDE GIG — THE BLUE HOUR';$('#sceneLocation').textContent=node.location||'WATSON // THE BLUE HOUR';$('#chapterLabel').textContent=node.chapter||'SIDE GIG · A PERSONAL FREQUENCY';$('#speakerLabel').textContent=node.speaker||'MIRA SOL';
  }
  function render() {
    if(state.node==='title'){showTitle();return;}
    const node=story[state.node]; if(!node) return;
    $('#missionName').textContent=node.mission;$('#storyTitle').textContent=node.title;$('#storyText').textContent=node.text;$('#speakerLabel').textContent=node.speaker;$('#chapterLabel').textContent=node.chapter;$('#sceneLocation').textContent=node.location;updateObjectives(node);updateStats();
    const scene=$('#sceneArt');scene.className='scene-art '+(state.node==='finale'||state.node.startsWith('ending')?'scene-rain':'scene-rain');
    if(node.combat && state.node==='combat') startCombat(); else stopCombat();
    ui.choices.innerHTML='';
    if(node.combat){ui.choices.classList.add('hidden');$('#combatPanel').classList.remove('hidden');renderCombat();}
    else {ui.choices.classList.remove('hidden');$('#combatPanel').classList.add('hidden');for(let i=0;i<node.choices.length;i++){const c=node.choices[i];const b=document.createElement('button');b.className='choice-btn';b.innerHTML=`<span class="choice-key">${String(i+1).padStart(2,'0')} //</span>${c.label}${c.hint?`<small>${c.hint}</small>`:''}`;b.onclick=()=>choose(c);ui.choices.appendChild(b);}}
    $('#sideQuestEntry').classList.toggle('hidden',state.sideDone);$('#gigLocked').textContent=state.sideDone?'✓ THE BLUE HOUR — COMPLETE · MIRA SOL REMEMBERS':'▣ More gigs unlock as the story unfolds.';
    $('#sideQuestBtn').onclick=()=>startSideQuest(); save();
  }
  function choose(choice) {
    if(choice.effects) applyEffects(choice.effects);
    if(choice.next==='title'){state={...initialState()};localStorage.removeItem(SAVE_KEY);showTitle();return;}
    if(choice.next==='epilogue'){state.node='epilogue';state.ended=true;render();return;}
    state.node=choice.next; if(state.node.startsWith('ending'))state.ended=true;
    if(state.node==='combat'&&!state.combat)state.combat={enemy:100};
    render();
  }
  function startCombat(){
    if(!state.combat)state.combat={enemy:100};
    if(state.combatRunning)return;
    state.combatRunning=true;lastEnemyTick=Date.now();enemyProgress=0;
    state._combatTimer=setInterval(()=>{
      if(state.node!=='combat'||!state.combat){stopCombat();return;}
      const now=Date.now(),dt=(now-lastEnemyTick)/1000;lastEnemyTick=now;
      enemyProgress+=dt*(state.sandyActive?.12:1);
      if(enemyProgress>=4){enemyProgress=0;let damage=state.flags.darkness?7:13;if(state.sandyActive)damage=0;state.hp=Math.max(0,state.hp-damage);if(state.hp<=0){state.hp=50;enemyProgress=0;showToast('ROOK DRAGS YOU BEHIND COVER · INTEGRITY RESTORED');}else showToast(state.sandyActive?'THE WORLD STUTTERS. THEIR SHOT MISSES.':`HIT TAKEN · -${damage} INTEGRITY`);updateStats();save();}
      renderCombat();
    },150);
  }
  function stopCombat(){if(state._combatTimer){clearInterval(state._combatTimer);state._combatTimer=null;}state.combatRunning=false;if($('#combatPanel'))delete $('#combatPanel').dataset.combatBuilt;}
  function renderCombat(){
    const panel=$('#combatPanel');if(!panel||state.node!=='combat'||!state.combat)return;
    const enemy=state.combat.enemy;
    if(!panel.dataset.combatBuilt){
      const quick=state.build==='runner'?'<button data-act="hack">⌘ QUICKHACK <small>2 RAM · 42 DMG</small></button>':'<button data-act="hack">⌘ JAM OPTICS <small>3 RAM · 22 DMG</small></button>';
      panel.innerHTML=`<div class="combat-top"><span class="enemy-status">▰ HOSTILE TEAM · ${enemy}% INTEGRITY</span><span class="attack-status"></span></div><div class="enemy-health"><i style="width:${enemy}%"></i></div><div class="combat-actions"><button data-act="attack">ϟ STRIKE <small>28 DMG</small></button>${quick}<button data-act="evade">↗ EVADE <small>DELAY NEXT ATTACK</small></button></div><div class="combat-mode" style="font:8px var(--mono);color:#8792a4;margin-top:9px"></div>`;
      panel.dataset.combatBuilt='true';
      panel.querySelectorAll('button').forEach(b=>b.onclick=()=>combatAction(b.dataset.act));
    }
    panel.querySelector('.enemy-status').textContent=`▰ HOSTILE TEAM · ${enemy}% INTEGRITY`;
    panel.querySelector('.enemy-health i').style.width=`${enemy}%`;
    panel.querySelector('.attack-status').textContent=state.sandyActive?'TIME DILATED':`NEXT ATTACK IN ${Math.max(0,(4-enemyProgress)).toFixed(1)}s`;
    panel.querySelector('.combat-mode').textContent=`${state.sandyActive?'SANDEVISTAN: ENEMY TIME ×0.12 · DAMAGE ×1.65':'SANDEVISTAN: PRESS Q TO DILATE TIME'} · YOUR BUILD: ${state.build.toUpperCase()}`;
  }
  function combatAction(action){
    if(!state.combat)return;
    if(document.activeElement && $('#combatPanel')?.contains(document.activeElement)) document.activeElement.blur();
    let damage=0;
    if(action==='attack'){damage=(state.build==='solo'?38:28)*(state.sandyActive?1.65:1);damage=Math.round(damage);}
    if(action==='hack'){
      let cost=state.build==='runner'?2:3;if(state.ram+cost>6){showToast('NOT ENOUGH RAM · EVADE TO RECHARGE');return;}
      state.ram+=cost;damage=state.build==='runner'?42:22;if(state.sandyActive)damage=Math.round(damage*1.65);
      if(state.build==='runner')showToast('ICE BROKEN · THE ROOM TURNS AGAINST THEM');
    }
    if(action==='evade'){enemyProgress=Math.max(0,enemyProgress-2.7);state.ram=Math.max(0,state.ram-1);showToast('YOU SLIP THE NEXT ATTACK · NEURAL LOAD SHEDS');renderCombat();return;}
    state.combat.enemy=Math.max(0,state.combat.enemy-damage);enemyProgress=0;state.ram=Math.max(0,state.ram-1);updateStats();
    if(state.combat.enemy<=0){state.combat=null;stopCombat();state.cred+=2;state.node='aftermath';showToast('RECOVERY TEAM NEUTRALIZED · +2 STREET CRED');render();return;}
    showToast(`HIT CONFIRMED · ${damage} DAMAGE`);renderCombat();save();
  }
  function activateSandy(){
    const now=Date.now();
    if(state.sandyActive){showToast('SANDEVISTAN ALREADY ACTIVE');return;}
    if(state.sandyCooldown>now){showToast(`SANDEVISTAN COOLING · ${Math.ceil((state.sandyCooldown-now)/1000)}s`);return;}
    if(state.sandy<35){showToast('NEURAL CHARGE TOO LOW · WAIT FOR RECHARGE');return;}
    state.sandyActive=true;state.sandyUsed=true;state.sandyUntil=now+8000;state.sandyCooldown=now+18000;state.sandy=Math.max(0,state.sandy-35);
    $('#sandyFx').classList.remove('hidden');$('#sandyBtnText').textContent='ACTIVE';showToast('SANDEVISTAN ENGAGED · 8 SECONDS OF DILATED TIME');updateStats();
    const interval=setInterval(()=>{let left=Math.max(0,state.sandyUntil-Date.now());$('#sandyFx').querySelector('b').textContent=`00:${String(Math.ceil(left/1000)).padStart(2,'0')}`;if(left<=0){clearInterval(interval);state.sandyActive=false;$('#sandyFx').classList.add('hidden');showToast('SANDEVISTAN COOLDOWN · NEURAL CHARGE REBUILDING');updateStats();save();}},100);
    save();renderCombat();
  }
  function startSideQuest(){if(state.sideDone){showToast('THE BLUE HOUR · COMPLETE');return;}state.returnNode=state.node;state.sideStage=0;renderSide();}
  function renderSide(){
    const s=sideStory[state.sideStage];if(!s)return;
    $('#storyTitle').textContent=s.title;$('#storyText').textContent=s.text;$('#speakerLabel').textContent=s.speaker;$('#chapterLabel').textContent='SIDE GIG · A PERSONAL FREQUENCY';$('#sceneLocation').textContent=s.location;$('#missionName').textContent='SIDE GIG — THE BLUE HOUR';$('#combatPanel').classList.add('hidden');ui.choices.classList.remove('hidden');ui.choices.innerHTML='';updateObjectives({mission:'SIDE GIG — THE BLUE HOUR'});$('#objectives').innerHTML=['Meet Mira outside the fixer business','Share the memory without rushing it','Choose what this connection becomes'].map((t,i)=>`<div class="objective ${i<state.sideStage?'done':'active'}"><i>${i<state.sideStage?'✓':'◉'}</i><span>${t}</span></div>`).join('');
    s.choices.forEach((c,i)=>{const b=document.createElement('button');b.className='choice-btn';b.innerHTML=`<span class="choice-key">${String(i+1).padStart(2,'0')} //</span>${c.label}<small>${c.hint}</small>`;b.onclick=()=>{applyEffects(c.effects);if(c.next==='return'){state.node=state.returnNode;showToast(state.romance>=3?'A NEW CONNECTION · MIRA SOL':'MIRA SOL · TRUST DEEPENED');render();}else{state.sideStage=c.next;renderSide();}save();};ui.choices.appendChild(b);});
    save();
  }
  function showTitle(){stopCombat();ui.play.classList.add('hidden');ui.build.classList.add('hidden');ui.title.classList.remove('hidden');ui.modal.classList.add('hidden');}
  function showBuild(){ui.title.classList.add('hidden');ui.play.classList.add('hidden');ui.build.classList.remove('hidden');}
  function startGame(){
    const has=load(); if(has){ui.title.classList.add('hidden');ui.build.classList.add('hidden');ui.play.classList.remove('hidden');render();showToast('SAVE RESTORED · WELCOME BACK, '+$('#handleName').textContent);}
    else showBuild();
  }
  function beginStory(){state=initialState();state.build=selectedBuild;state.node='intro';if(selectedBuild==='solo')state.hp=120;if(selectedBuild==='ghost')state.cred=1;ui.title.classList.add('hidden');ui.build.classList.add('hidden');ui.play.classList.remove('hidden');render();}
  function modal(html){ui.modalContent.innerHTML=html;ui.modal.classList.remove('hidden');}
  function openMenu(){modal(`<p class="eyebrow">NEON REQUIEM // SYSTEM</p><h2>Pause the noise.</h2><p>Your choices are saved on this device. The city will wait.</p><div class="menu-options"><button id="resumeModal">↩ &nbsp; RETURN TO GAME</button><button id="journalModal">▤ &nbsp; OPEN JOURNAL</button><button id="newGameModal">＋ &nbsp; START A NEW RUN</button></div>`);$('#resumeModal').onclick=()=>ui.modal.classList.add('hidden');$('#journalModal').onclick=()=>openJournal();$('#newGameModal').onclick=()=>{modal(`<p class="eyebrow">START OVER?</p><h2>Leave this timeline?</h2><p>Your current run will be replaced by a new story. Your saved game cannot be recovered.</p><div class="menu-options"><button id="cancelNew">KEEP THIS RUN</button><button id="confirmNew">ERASE SAVE &amp; BEGIN AGAIN</button></div>`);$('#cancelNew').onclick=()=>ui.modal.classList.add('hidden');$('#confirmNew').onclick=()=>{localStorage.removeItem(SAVE_KEY);state=initialState();state.node='intro';ui.modal.classList.add('hidden');showBuild();};};}
  function openJournal(){
    const romance=state.romance>=3?'Mira has agreed to see where this connection goes.':'Mira’s story is still unfolding. The Blue Hour side gig is the place to meet her without a job between you.';
    modal(`<p class="eyebrow">PERSONAL ARCHIVE // VANTA</p><h2>Field journal</h2><p><b>MAIN STORY</b><br/>Anika Vale’s memory fragment points to Helix Dyne’s Continuity Engine. ${state.ended?'The city now carries the consequences of your choice.':'The Helix archive is waiting.'}</p><p><b>PEOPLE</b><br/>Mira Sol — trust ${state.miraTrust}. ${romance}<br/>Rook — respect ${state.rookRespect}. He is watching your back, even when he pretends not to.</p><p><b>BUILD</b><br/>${state.build.toUpperCase()} · ${state.build==='runner'?'Quickhacks deal more damage, and memory architecture is readable.':'A different edge for a different city.'}<br/>Sandevistan — ${state.sandyUsed?'used':'ready'} · press <kbd>Q</kbd> to dilate time for 8 seconds.</p><p><b>STREET CRED</b> ${state.cred} · <b>INTEGRITY</b> ${state.hp}/100</p><div class="menu-options"><button id="closeJournal">RETURN TO GAME</button></div>`);$('#closeJournal').onclick=()=>ui.modal.classList.add('hidden');
  }
  $('#startBtn').addEventListener('click',startGame);
  $('#beginStory').addEventListener('click',beginStory);
  document.querySelectorAll('.build-card').forEach(c=>c.addEventListener('click',()=>{document.querySelectorAll('.build-card').forEach(x=>x.classList.remove('selected'));c.classList.add('selected');selectedBuild=c.dataset.build;}));
  $('#sandyBtn').addEventListener('click',activateSandy);$('#journalBtn').addEventListener('click',openJournal);$('#menuBtn').addEventListener('click',openMenu);$('#saveBtn').addEventListener('click',openMenu);$('#closeModal').addEventListener('click',()=>ui.modal.classList.add('hidden'));ui.modal.addEventListener('click',e=>{if(e.target===ui.modal)ui.modal.classList.add('hidden');});
  document.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='q'&&!ui.play.classList.contains('hidden')&&ui.modal.classList.contains('hidden'))activateSandy();if(e.key.toLowerCase()==='j'&&!ui.play.classList.contains('hidden'))openJournal();if(e.key==='Escape')ui.modal.classList.add('hidden');});
  setInterval(()=>{if(state.sandyActive)return;if(state.sandy<100)state.sandy=Math.min(100,state.sandy+1.5);if(!ui.play.classList.contains('hidden'))updateStats();},1000);
  setInterval(()=>{if(state.node!=='title'&&!state.ended){state.seconds++;const total=Math.max(0,71*3600+42*60+18-state.seconds);$('#deadline').textContent=`${String(Math.floor(total/3600)).padStart(2,'0')}:${String(Math.floor(total%3600/60)).padStart(2,'0')}:${String(total%60).padStart(2,'0')}`;const minutes=17+Math.floor(state.seconds/60);$('#clock').textContent=`${String(2+Math.floor(minutes/60)).padStart(2,'0')}:${String(minutes%60).padStart(2,'0')} AM`;if(state.seconds%8===0)save();}},1000);
  // Saved runs open directly; fresh runs land on the title screen.
  if(load()&&state.node!=='title'){ui.title.classList.remove('hidden');$('#startBtn').innerHTML='CONTINUE <span>→</span>';}
})();
