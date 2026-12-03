/* Malzareth's Character Folio — offline, no framework, local-only saves.
   Source data and migrations are managed in sheet-data.js / app.js. */
(() => {
  'use strict';
  const api=window.GRIMOIRE;
  if(!api)return;
  const $=id=>document.getElementById(id);
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const signed=n=>n>=0?'+'+n:String(n);
  const num=(v,def=0)=>Number.isFinite(Number(v))?Number(v):def;
  const whole=(v,def=0,min=-999999,max=999999)=>Math.max(min,Math.min(max,Math.trunc(num(v,def))));
  const mod=score=>Math.floor((num(score,10)-10)/2);
  const uid=()=>typeof crypto!=='undefined'&&crypto.randomUUID?crypto.randomUUID():'local-'+Date.now()+'-'+Math.random().toString(36).slice(2);
  const get=()=>api.getState();
  const sheet=()=>get().sheet;
  const save=fn=>api.updateSheet(fn);
  let tab='overview',inventoryQuery='';
  const blankItem=()=>({id:uid(),name:'',category:'Other',location:'Carried',qty:1,
    weightLb:null,valueGp:null,charges:null,maxCharges:null,equipped:false,notes:'',certainty:'user'});
  const blankFeat=()=>({id:uid(),name:'',kind:'General',source:'',effect:'',notes:'',usesPerDay:null,usedToday:0});
  const blankFeature=()=>({id:uid(),name:'',category:'Other',effect:'',notes:'',usesPerDay:null,usedToday:0});

  function calcCombat(){
    const s=get(),c=sheet().combat,b=api.activeBuffStats(),a=b.ab;
    const dex=mod(a.DEX),wis=mod(a.WIS),str=mod(a.STR),cha=mod(a.CHA);
    const hd=whole(sheet().identity.characterLevel,12,1,99),demi=sheet().identity.demilichRules===true,size=demi?4:0,insight=demi?hd:0;
    // Malzareth's pre-template +1 Dusty Rose insight and -1 Vulnerable flaw cancel.
    // The template supersedes the stone, but Vulnerable still applies to all ACs.
    const vulnerable=demi?1:0;
    const epicAttack=Math.max(0,Math.ceil((sheet().identity.characterLevel-20)/2)),epicSave=Math.max(0,Math.floor((sheet().identity.characterLevel-20)/2));
    const haste=b.haste,mage=b.armor,shield=b.shield;
    const rank=window.GRIMOIRE_DIVINE?.rank(s)||0,divine=sheet().identity.divineRank!==null&&sheet().identity.divineRank!==undefined;
    const deflection=divine?Math.max(c.deflection,cha,0):c.deflection;
    const ac=10+dex+c.naturalArmor+c.enhanceNatural+deflection+2*rank+
      c.armorMisc+c.shieldMisc+haste+mage+shield+b.natural+b.acLuck+b.insightAC+size+insight-vulnerable;
    const touch=10+dex+deflection+rank+haste+b.acLuck+b.insightAC+size+insight-vulnerable;
    const flat=10+c.naturalArmor+c.enhanceNatural+deflection+2*rank+
      c.armorMisc+c.shieldMisc+mage+shield+b.natural+b.acLuck+b.insightAC+size+insight-vulnerable;
    const saves={
      fort:c.baseSaves.fort+c.saveResistance+c.saveMisc.fort+epicSave+rank+b.fort,
      ref:c.baseSaves.ref+dex+c.saveResistance+c.saveMisc.ref+epicSave+rank+b.ref,
      will:c.baseSaves.will+wis+c.saveResistance+c.saveMisc.will+epicSave+rank+b.will
    };
    const speed=demi?180:c.speedFt;
    return {ac,touch,flat,saves,demi,size,insight,rank,deflection,divine,
      initiative:api.checkModifiers().total,melee:c.bab+epicAttack+rank+str+c.attackMisc+b.attack+size+insight,
      ranged:c.bab+epicAttack+rank+dex+c.attackMisc+b.attack+size+insight,grapple:c.bab+epicAttack+rank+str+(demi?-12:0),
      speedFt:haste?Math.min(2*speed,speed+30):speed,
      lichDC:10+(demi?hd:Math.floor(hd/2))+cha,fearDC:demi?14+cha:10+Math.floor(hd/2)+cha,haste,mage,shield};
  }
  function stat(label,value,note=''){
    return `<div class="sheet-stat"><small>${esc(label)}</small><strong>${esc(value)}</strong>${note?`<span>${esc(note)}</span>`:''}</div>`;
  }
  function field(id,label,value,type='text',extra=''){
    return `<label>${esc(label)}<input id="${id}" type="${type}" value="${esc(value??'')}" ${extra}></label>`;
  }
  function area(id,label,value,rows=3){
    return `<label class="sheet-wide">${esc(label)}<textarea id="${id}" rows="${rows}">${esc(value??'')}</textarea></label>`;
  }
  function row(title,value,note=''){
    return `<div class="sheet-line"><span>${esc(title)}</span><strong>${esc(value)}</strong>${note?`<small>${esc(note)}</small>`:''}</div>`;
  }
  function renderIdentity(){
    const s=sheet(),id=s.identity,done=Math.max(0,id.xp),next=Math.max(done+1,id.xpNext);
    // Conventional 3.5 XP floor for the current class level; campaign LA
    // buyoff ruling remains unresolved, so this is only a visual guide.
    const previous=Math.max(0,Math.trunc((id.characterLevel-1)*id.characterLevel*500));
    const progress=Math.max(0,Math.min(100,100*(done-previous)/Math.max(1,next-previous)));
    $('sheet-identity').innerHTML=`<div><p class="overline">${esc(id.title)} · ${esc(id.era)}</p><h3>${esc(id.name)}</h3>
      <p class="muted">${esc(id.race)} · ${esc(id.characterClass)} · ${esc(id.alignment)}${id.divineRank!==null&&id.divineRank!==undefined?' · Divine rank '+esc(id.divineRank):''}</p>
      <p class="muted small">${esc(id.origin)} · ${esc(id.size)} · ${esc(id.campaign)}</p></div>
      <div class="sheet-xp"><strong>Level ${esc(id.characterLevel)}</strong><span>${esc(id.xp.toLocaleString('en-GB'))} / ${esc(id.xpNext.toLocaleString('en-GB'))} XP</span>
      <div class="meter-track"><div class="meter-fill" style="width:${progress}%"></div></div><small class="muted">${esc(id.xpNote)}</small></div>`;
    const state=get(),a=api.activeBuffStats().ab;
    const names=[['STR','Strength'],['DEX','Dexterity'],['CON','Constitution'],['INT','Intelligence'],['WIS','Wisdom'],['CHA','Charisma']];
    $('sheet-summary').innerHTML=names.map(([key,name])=>{
      if(key==='CON')return stat(name,'—','Undead');
      const score=a[key];
      return stat(name,score,signed(mod(score)));
    }).join('');
  }
  function renderDemilich(){
    let panel=$('demilich-panel');
    if(!panel){panel=document.createElement('section');panel.id='demilich-panel';panel.className='settings-card';$('sheet-identity').insertAdjacentElement('afterend',panel);}
    const s=get(),id=sheet().identity;
    if(id.demilichRules===true){
      const x=calcCombat();
      panel.innerHTML='<p class="eyebrow">EPIC TEMPLATE · ACTIVE</p><h3>Demilich</h3><p class="muted small">Flight, size, insight, touch damage and racial skill adjustments are enabled. Mental scores are your explicitly entered final values; no additional +10 is added. Spell slots, spell DCs and ability modifiers follow those scores.</p><div class="sheet-summary compact">'+stat('Trap / paralysis DC',x.lichDC)+stat('Fear aura DC',x.fearDC)+stat('Insight AC & touch','+'+x.insight)+'</div><p class="muted small">Unresolved: beneficial magic immunity, skull/body symbiosis and Tenacious Magic choice. Equipment bonuses near the phylactery still obey slot limits. Held items require handling; do not assume they work remotely.</p>';
      return;
    }
    panel.innerHTML='<p class="eyebrow">EPIC TEMPLATE · REVIEW</p><h3>Apply demilich form</h3><p class="muted small">This is a controlled, one-time migration. Export a backup first. Enter the confirmed FINAL permanent equipped scores (including the template and any gear, excluding temporary buffs), not a +10 adjustment. Current values shown for reference. This will not advance class levels, change HP or XP, or overwrite spells/preparations.</p><p class="muted small">Reconcile existing manual size, insight and racial skill bonuses before activation; the template calculates these automatically. Current HD: '+esc(id.characterLevel)+'. The campaign demilich checkpoint was 21 HD.</p><form id="demilich-form"><div class="sheet-form-grid">'+field('demi-int','Final INT (current '+s.intelligence+')','','number','min="1" max="99" required')+field('demi-wis','Final WIS (current '+s.abilities.WIS+')','','number','min="1" max="99" required')+field('demi-cha','Final CHA (current '+s.abilities.CHA+')','','number','min="1" max="99" required')+'</div><label><input type="checkbox" id="demi-confirm" required> I have reviewed the final scores and checked that manual combat/skill bonuses do not already include the demilich template.</label><div class="button-row"><button class="btn btn-accent" type="submit" '+(Number(id.characterLevel)<21?'disabled':'')+'>Apply demilich form</button></div></form>'+(Number(id.characterLevel)<21?'<p class="muted small">Reconcile your character level before applying. No change has been made to your saved data.</p>':'');
    $('demilich-form').onsubmit=e=>{e.preventDefault();if(!$('demi-confirm').checked)return;if(!confirm('Apply the demilich template with these final scores? A local safety copy will be created.'))return;api.applyDemilichForm({INT:$('demi-int').value,WIS:$('demi-wis').value,CHA:$('demi-cha').value});};
  }
  function renderLevel20(){
    const panel=$('sheet-level20-panel'),s=get(),milestone=s.level20||{};
    panel.hidden=sheet().identity.characterLevel!==20;
    if(panel.hidden)return;
    const hp=milestone.hitDie,ability=milestone.ability;
    const hit=$('level20-hitdie'),choice=$('level20-ability');
    hit.innerHTML='<option value="">'+(hp===null?'Choose rolled result':'Recorded: '+hp)+'</option>'+
      Array.from({length:12},(_,i)=>'<option value="'+(i+1)+'">'+(i+1)+'</option>').join('');
    hit.disabled=hp!==null;
    if(hp!==null)hit.value=String(hp);
    $('level20-save-hitdie').disabled=hp!==null;
    choice.disabled=!!ability;
    choice.value=ability||'';
    $('level20-save-ability').disabled=!!ability;
    const done=[hp!==null,!!ability].filter(Boolean).length;
    $('level20-progress').textContent=done+'/2 personal choices recorded';
    $('level20-rules').innerHTML=
      '<p><b>Abjurant Champion 5</b> · BAB +12 · Martial Arcanist · Wizard casting 20. '+
      'Shield gives +9 AC. '+(hp===null?'<b>HP remains at known level-19 maximum until you roll a d12.</b>':'HP roll '+hp+' recorded.')+'</p>'+
      '<p><b>11 skill points already allocated</b> by your standing priorities: Spellcraft 23, '+
      'Knowledge (arcana) 23, Concentration 23, Truespeak 7. '+(ability?'Ability increase: +1 '+esc(ability)+'.':'One level-20 ability increase remains to be chosen.')+'</p>';
    $('level20-spells-note').textContent='Confirmed level-20 choices: Absorption and Reaving Dispel. Five additional ninth-circle scrolls have been copied into the Blessed Book. No preparations changed.';
  }
  function renderCombat(){
    const sh=sheet(),c=sh.combat,x=calcCombat(),hp=c.currentHP,temp=c.tempHP;
    $('sheet-vitals').innerHTML=`<div class="sheet-summary compact">${stat('Current HP',hp,'Max '+c.maxHP)}${stat('Temporary HP',temp)}${stat('Action points',c.actionPoints,'Last reported; verify uses')}${stat(x.demi?'Fly (perfect)':'Speed',x.speedFt+' ft.',x.haste?'Haste active':'Base '+(x.demi?180:c.speedFt)+' ft.')}</div>
      <div class="meter-track sheet-hp-meter"><div class="meter-fill" style="width:${Math.max(0,Math.min(100,c.maxHP?100*hp/c.maxHP:0))}%"></div></div>
      ${hp<=0?'<p class="sheet-warning">At 0 HP, an undead creature is destroyed under standard rules.</p>':''}`;
    $('sheet-temp-hp').value=temp;
    $('sheet-action-points').value=c.actionPoints;
    $('sheet-defences').innerHTML=`<div class="sheet-summary compact">${stat('Armour Class',x.ac)}${stat('Touch AC',x.touch)}${stat('Flat-footed AC',c.buffs.foresight?'Not flat-footed':x.flat,c.buffs.foresight?'Foresight active':'')}${stat('Damage Reduction',x.demi?(x.rank?(x.rank<=5?15:x.rank<=10?20:x.rank<=15?25:30)+'/epic (divine; template also applies)':'15/epic AND bludgeoning'):'15/ bludgeoning + magic')}${x.divine?stat('Divine rank',x.rank,'SR '+(32+x.rank)+' · deflection +'+x.deflection):''}</div>${x.demi?`<p class="muted small">Demilich: +${x.size} size and +${x.insight} insight to AC (normal, touch and flat-footed). Dusty Rose insight is superseded, and the −1 Vulnerable flaw remains. Remove any manually duplicated insight/size adjustments.</p>`:''}`;
    for(const [key,val] of Object.entries(c.buffs))document.querySelectorAll('[data-sheet-buff="'+key+'"]').forEach(el=>el.checked=val);
    const b=api.activeBuffStats();const summary=$('sheet-active-buff-summary');if(summary){const signedDelta=n=>n>=0?'+'+n:String(n);summary.textContent='Net modifiers: armour '+signedDelta(b.armor)+', shield '+signedDelta(b.shield)+', natural armour '+signedDelta(b.natural)+', dodge '+signedDelta(b.haste)+', AC luck '+signedDelta(b.acLuck)+'. INT '+b.ab.INT+' · DEX '+b.ab.DEX+' · WIS '+b.ab.WIS+' · CHA '+b.ab.CHA+' · CL '+b.cl+'/'+b.necroCL+' (Necromancy). '+(b.divineRank?'Divine +'+b.divineRank+' to caster-level checks (not caster level). ':'')+(b.relicCL?'Imperium: +4 CL (included), separate +4 SR penetration. ':'')+(sheet().combat.buffs.assaySR?'Assay Spell Resistance: +10 vs chosen target only.':'');}
    const init=api.checkModifiers();
    $('sheet-attacks').innerHTML=`<div class="sheet-summary compact">${stat('Initiative',signed(x.initiative),'DEX '+signed(init.dex)+' · INT '+signed(init.brains)+' · feat '+signed(init.featBonus)+' · competence '+signed(init.competence)+' · luck '+signed(init.luck)+' · Nerveskitter '+signed(init.nerveskitter)+(init.manual?' · manual '+signed(init.manual):'')+(init.override?' · legacy adjustment '+signed(init.legacyAdjustment):'')+(init.divine?' · divine '+signed(init.divine):''))}${stat('Base BAB',signed(c.bab),'Epic attack '+signed(Math.max(0,Math.ceil((sheet().identity.characterLevel-20)/2))))}${stat('Melee touch',signed(x.melee))}${stat('Ranged touch',signed(x.ranged))}${stat('Grapple',signed(x.grapple))}${stat(x.demi?'Soul / paralysis / SLA DC':'Lich ability DC',x.lichDC)}</div>
      <div class="sheet-summary compact">${stat('Fortitude',signed(x.saves.fort))}${stat('Reflex',signed(x.saves.ref))}${stat('Will',signed(x.saves.will))}</div>
      <p class="muted small">${x.demi?`Negative energy skull touch: 10d6+20, no damage save; paralysis Fort DC ${x.lichDC}. Trap the Soul and SLA saves DC ${x.lichDC}. Fear aura Will DC ${x.fearDC} (targets below 5 HD). Touch rolls include +${x.size} size and +${x.insight} insight; grapple includes −12 size.`:`Negative energy touch: 1d8+5; Will DC ${x.lichDC} halves. Paralysing touch: Fort DC ${x.lichDC}. Fear aura: Will DC ${x.lichDC} (targets below 5 HD).`}</p>
      ${x.haste?'<p class="muted small">Haste active: +1 attack rolls, +1 Reflex, +1 dodge AC, +30 ft speed (max double); one extra attack with a weapon on full attack, not an extra spell.</p>':''}
      <p class="muted small">${esc(c.attackNotes)}</p>`;
    $('sheet-special-defences').innerHTML=`<p class="muted small">${esc(c.defencesNotes)}</p>
      <p class="muted small">Undead immunities include poison, sleep, paralysis, stunning, disease, death effects, critical hits, nonlethal damage, fatigue and exhaustion. No Constitution score.</p>
      <p class="muted small">${esc(c.actionNote)}</p>`;
    $('sheet-conditions').value=c.conditions;
  }
  function profileFields(){
    const a=sheet().identity,c=sheet().combat;
    const top=[
      field('cf-name','Name',a.name),field('cf-title','Title',a.title),
      field('cf-race','Race / template',a.race),field('cf-class','Class & levels',a.characterClass),
      field('cf-alignment','Alignment',a.alignment),field('cf-level','Character level (HD)',a.characterLevel,'number','min="1" max="99"'),
      field('cf-divine-rank','Divine rank (blank = none)',a.divineRank??'','number','min="0" max="20" step="1"'),
      field('cf-xp','Experience',a.xp,'number','min="0"'),field('cf-next','Next level XP',a.xpNext,'number','min="0"'),
      field('cf-origin','Origin',a.origin),field('cf-size','Size',a.size),
      field('cf-campaign','Campaign',a.campaign),field('cf-era','Campaign date',a.era),
      field('cf-languages','Languages known',a.languages),field('cf-deity','Deity / patron',a.deity),
      area('cf-description','Appearance / identifying details',a.description),
      area('cf-player-notes','Additional character notes',a.playerNotes),
      area('cf-xp-note','XP and LA / buyoff notes',a.xpNote)
    ];
    const combat=[
      field('cf-maxhp','Maximum HP',c.maxHP,'number'),field('cf-speed','Base speed (ft)',c.speedFt,'number'),
      field('cf-bab','Base Attack Bonus',c.bab,'number'),
      field('cf-natural','Lich natural armour',c.naturalArmor,'number'),
      field('cf-amulet','Enhancement to natural armour',c.enhanceNatural,'number'),
      field('cf-deflection','Deflection bonus',c.deflection,'number'),
      field('cf-resistance','Save resistance bonus',c.saveResistance,'number'),
      field('cf-armor','Other armour bonus',c.armorMisc,'number'),
      field('cf-shield','Other shield bonus',c.shieldMisc,'number'),
      field('cf-init','Legacy initiative misc (4/6/8 auto-rebuilt; other totals override)',c.initiativeMisc,'number'),
      field('cf-attack','Attack misc bonus',c.attackMisc,'number'),
      field('cf-fort','Base Fortitude',c.baseSaves.fort,'number'),
      field('cf-ref','Base Reflex',c.baseSaves.ref,'number'),
      field('cf-will','Base Will',c.baseSaves.will,'number'),
      field('cf-fortmisc','Fortitude misc',c.saveMisc.fort,'number'),
      field('cf-refmisc','Reflex misc',c.saveMisc.ref,'number'),
      field('cf-willmisc','Will misc',c.saveMisc.will,'number'),
      area('cf-attacknotes','Attack reference',c.attackNotes),
      area('cf-defencenotes','Defensive traits',c.defencesNotes),
      area('cf-actionnote','Action point tracking note',c.actionNote)
    ];
    $('sheet-profile-fields').innerHTML='<h4 class="sheet-wide">Identity &amp; advancement</h4>'+top.join('')+
      '<h4 class="sheet-wide">Combat values and adjustments</h4>'+combat.join('');
  }
  function capacity(){
    const items=sheet().inventory;
    const inBag=items.filter(x=>x.location.toLowerCase().includes('bag of holding'));
    const carried=items.filter(x=>['carried','worn'].includes(x.location.toLowerCase()));
    const sum=xs=>xs.reduce((n,x)=>n+(x.weightLb===null?0:x.weightLb*x.qty),0);
    const unknown=xs=>xs.filter(x=>x.weightLb===null&&x.qty>0).length;
    const bagWeight=sum(inBag);
    const loadWeight=sum(carried);
    return `<div class="sheet-capacity"><strong>Weight tracking (known weights only)</strong>
      <span>Carried / worn: ${loadWeight.toFixed(1)} lb ${unknown(carried)?'· '+unknown(carried)+' items unknown':''}</span>
      <span>Inside Bag of Holding: ${bagWeight.toFixed(1)} / 1,500 lb ${unknown(inBag)?'· '+unknown(inBag)+' items unknown':''}</span>
      <small class="muted">Bag capacity also limited to 250 cubic feet. Total carrying load remains a partial estimate until item weights and contents are recorded.</small></div>`;
  }
  const DAILY_ITEM_IDS=new Set(["rod-quicken-greater","rod-maximize-normal","belt-of-battle","third-eye-clarity","boots-of-speed","pearl-power-5"]);
  function itemResourceKind(x){
    if(['daily','finite','manual'].includes(x.recharge))return x.recharge;
    if(DAILY_ITEM_IDS.has(x.id)&&x.charges!==null&&x.maxCharges!==null)return 'daily';
    if(x.charges!==null&&/wand|staff/i.test(x.category+' '+x.name))return 'finite';
    return 'manual';
  }
  function resourceRows(x){
    const id=String(x.id||'');
    if(id==='meridian-staff-power')return [['Magic Missile (UMD)',1],['Ray of Enfeeblement (heightened 5)',1],['Continual Flame (UMD)',1],['Levitate',1],['Lightning Bolt (heightened 5; UMD)',1],['Fireball (heightened 5; UMD)',1],['Cone of Cold (UMD)',2],['Hold Monster (UMD)',2],['Wall of Force (hemisphere; UMD)',2],['Globe of Invulnerability',2],['Melee smite',1]];
    if(id==='staff-necromancy')return [['Cause Fear',1],['Ghoul Touch',1],['Halt Undead',1],['Enervation',2],['Waves of Fatigue',2],['Circle of Death',3]];
    if(id==='staff-transmutation')return [['Expeditious Retreat',1],['Alter Self',1],['Blink',1],['Polymorph',2],['Baleful Polymorph',2],['Disintegrate',3]];
    if(id==='belt-of-battle')return [['Move action',1],['Standard action',2],['Full-round action',3]];
    if(id==='boots-of-speed')return [['Haste round',1]];
    return [[itemResourceKind(x)==='daily'?'Use once':'Spend 1 charge',1]];
  }
  function applyResourceSpend(x,cost){if(!x||!(x.qty>0)||!Number.isInteger(cost)||cost<1||x.charges===null||!Number.isFinite(x.charges)||x.charges<cost)return false;x.charges-=cost;return true;}
  function refreshDailyEquipment(items){let count=0;for(const x of items){if(x.qty>0&&itemResourceKind(x)==='daily'&&Number.isFinite(x.maxCharges)&&x.maxCharges>=0&&x.charges!==null&&x.charges<x.maxCharges){x.charges=x.maxCharges;count++;}}return count;}
  function renderEquipmentResources(){
    const holder=$('equipment-resource-list');if(!holder)return;
    const items=sheet().inventory.filter(x=>x.qty>0&&!/^demiplane\b/i.test(x.location)),charged=items.filter(x=>x.charges!==null);
    const groups=[['daily','Daily rechargeable items'],['finite','Finite charges — wands & staffs'],['manual','Other charged items — manual recharge']];
    const old=new Map([...holder.querySelectorAll('details[data-resource-group]')].map(el=>[el.dataset.resourceGroup,el.open]));
    const card=x=>{
      const kind=itemResourceKind(x),capacity=x.maxCharges===null?'?':x.maxCharges;
      const rows=resourceRows(x).map(([label,cost])=>`<button type="button" class="btn btn-outline" data-sheet-action="use-charge" data-id="${esc(x.id)}" data-cost="${cost}" ${x.charges<cost?'disabled':''}>${esc(label)} · −${cost}</button>`).join('');
      return `<article class="sheet-item"><div class="sheet-item-main"><strong>${esc(x.name)}</strong><div class="sheet-tags"><span>${esc(x.location)}</span><span>${x.equipped?'Equipped':'Not equipped'}</span></div><p class="equipment-counter">${esc(x.charges)} / ${esc(capacity)} ${kind==='daily'?'daily uses / rounds':'charges'} remaining</p>${x.notes?`<details><summary>Item details</summary><p class="muted small">${esc(x.notes)}</p></details>`:''}<div class="button-row equipment-actions">${rows}<button type="button" class="btn btn-outline" data-sheet-action="restore-charge" data-id="${esc(x.id)}" ${x.maxCharges===null||x.charges>=x.maxCharges?'disabled':''}>Correct +1</button><button type="button" class="btn btn-outline" data-sheet-action="edit-item" data-id="${esc(x.id)}">Edit</button></div></div></article>`;
    };
    const group=(key,label,list,markup,initial)=>`<details class="reference-card equipment-group" data-resource-group="${key}" ${(old.has(key)?old.get(key):initial)?'open':''}><summary><strong>${esc(label)} (${list.length})</strong></summary>${list.length?list.map(markup).join(''):'<p class="muted small">No recorded items.</p>'}</details>`;
    const consumables=items.filter(x=>x.category==='Consumable');
    const worn=items.filter(x=>x.equipped&&x.charges===null);
    holder.innerHTML=groups.map(([key,label])=>group(key,label,charged.filter(x=>itemResourceKind(x)===key),card,key==='daily')).join('')+
      group('consumables','Consumables',consumables,x=>`<article class="sheet-item"><div><strong>${esc(x.name)}</strong><p>${esc(x.qty)} remaining</p><p class="muted small">${esc(x.location)}</p></div><div class="sheet-item-actions"><button type="button" data-sheet-action="use-item" data-id="${esc(x.id)}">Use 1</button><button type="button" data-sheet-action="edit-item" data-id="${esc(x.id)}">Edit</button></div></article>`,false)+
      group('equipped','Equipped passive gear',worn,x=>`<article class="sheet-item"><div><strong>${esc(x.name)}</strong><p class="muted small">${esc(x.location)}</p>${x.notes?`<details><summary>Properties</summary><p class="muted small">${esc(x.notes)}</p></details>`:''}</div><button type="button" class="btn btn-outline" data-sheet-action="edit-item" data-id="${esc(x.id)}">Edit</button></article>`,false);
    $('equipment-resource-summary').textContent=charged.length+' charged items · '+charged.filter(x=>itemResourceKind(x)==='daily').length+' daily rechargeable · '+consumables.length+' consumable entries · '+worn.length+' passive equipped items';
  }
  function renderDemiplane(sh){
    const el=$('demiplane-ledger');if(!el)return;
    const rows=sh.inventory.filter(x=>x.qty>0&&/demiplane/i.test(x.location));
    const stored=rows.filter(x=>/^demiplane\b/i.test(x.location)),pending=rows.filter(x=>!/^demiplane\b/i.test(x.location));
    const value=xs=>xs.reduce((n,x)=>n+(Number(x.valueGp)||0)*x.qty,0).toLocaleString('en-GB');
    const group=(label,xs,storedFlag)=>'<h4>'+label+' · '+xs.length+' entries</h4><p class="muted small">Known value: '+value(xs)+' gp (not liquid cash)</p>'+ (xs.map(x=>'<article class="sheet-item"><div><strong>'+esc(x.qty+' × '+x.name)+'</strong><p class="muted small">'+esc(x.location)+'</p><p class="muted small">'+esc(x.notes)+'</p></div><div class="sheet-item-actions"><button type="button" data-sheet-action="edit-item" data-id="'+esc(x.id)+'">Edit</button><button type="button" data-sheet-action="'+(storedFlag?'vault-withdraw':'vault-deposit')+'" data-id="'+esc(x.id)+'">'+(storedFlag?'Withdraw':'Confirm deposit')+'</button>'+(x.id.startsWith('meridian-sale-')?'<button type="button" data-sheet-action="vault-sell" data-id="'+esc(x.id)+'">Confirm sale</button>':'')+'</div></article>').join('')||'<p class="muted">None recorded.</p>');
    el.innerHTML=group('Stored in demiplane',stored,true)+group('Awaiting physical deposit',pending,false);
  }
  function renderInventory(){
    const sh=sheet(),c=sh.currency;
    renderEquipmentResources();
    for(const [id,key] of [['sheet-pp','pp'],['sheet-gp','gp'],['sheet-sp','sp'],['sheet-cp','cp'],['sheet-treasury','fortressTreasuryGp']]){
      $(id).value=c[key];
    }
    $('sheet-money-notes').value=c.notes;
    $('sheet-inventory-count').textContent=sh.inventory.length+' item entries · quantities and charges editable';
    $('sheet-capacity').innerHTML=capacity();
    renderDemiplane(sh);
    const q=inventoryQuery.trim().toLowerCase();
    const filtered=sh.inventory.filter(x=>!q||[x.name,x.category,x.location,x.notes].join(' ').toLowerCase().includes(q));
    $('sheet-items').innerHTML=filtered.length?filtered.map(x=>{
      const quantity=x.qty===1?'':x.qty+' × ';
      const charges=x.charges!==null?`<span class="item-charge">${x.charges}/${x.maxCharges??'?'} charges</span>`:'';
      const label=x.certainty==='unverified'?'Needs appraisal':x.certainty==='last-sheet'?'Last sheet':x.certainty==='recent-session'?'Recent session':'Recorded';
      return `<article class="sheet-item" data-entry-id="${esc(x.id)}">
        <div class="sheet-item-main"><strong>${esc(quantity+x.name)}</strong><div class="sheet-tags"><span>${esc(x.category)}</span><span>${esc(x.location)}</span><span>${esc(label)}</span>${x.equipped?'<span>Equipped</span>':''}</div>
        ${x.notes?`<p class="muted small">${esc(x.notes)}</p>`:''}
        <div class="sheet-item-meta">${x.weightLb!==null?`Weight ${esc((x.weightLb*x.qty).toFixed(1))} lb`:''}${x.valueGp!==null?` · Value ${esc(x.valueGp.toLocaleString('en-GB'))} gp`:''}${charges}</div>
        </div>
        <div class="sheet-item-actions">
          ${x.charges!==null?`<button type="button" data-sheet-action="use-charge" data-id="${esc(x.id)}" ${x.charges<=0?'disabled':''}>−1 charge</button>`:''}
          ${x.category==='Consumable'?`<button type="button" data-sheet-action="use-item" data-id="${esc(x.id)}" ${x.qty<=0?'disabled':''}>−1 used</button>`:''}
          <button type="button" data-sheet-action="edit-item" data-id="${esc(x.id)}">Edit</button>
        </div></article>`;
    }).join(''):'<p class="muted">No inventory items match this search.</p>';
  }
  function renderFeats(){
    const sh=sheet();
    const card=(x,kind)=>{
      const max=x.usesPerDay,used=whole(x.usedToday,0,0,9999);
      const limited=max!==null;
      const usage=limited?`<span class="sheet-usage">${used}/${max} used today</span>`:'';
      const factotumDaily=kind==='features'&&['factotum-arcane-dilettante','factotum-arcane-dilettante-2','factotum-arcane-dilettante-3','factotum-piety'].includes(x.id);
      const buttons=factotumDaily?'<span class="muted small">Use the Factotum tracker in Notes</span>':limited?`<button type="button" data-sheet-action="spend-use" data-kind="${kind}" data-id="${esc(x.id)}" ${used>=max?'disabled':''}>Use</button><button type="button" data-sheet-action="restore-use" data-kind="${kind}" data-id="${esc(x.id)}" ${used<=0?'disabled':''}>Restore</button>`:'';
      return `<article class="sheet-ability-card"><div><strong>${esc(x.name)}</strong><span class="muted small">${esc(kind==='feats'?x.kind+' · '+x.source:x.category)}</span>
        <p>${esc(kind==='feats'?x.effect:x.effect)}</p>${x.notes?`<p class="muted small">${esc(x.notes)}</p>`:''}${usage}
      </div><div class="sheet-ability-actions">${buttons}<button type="button" data-sheet-action="edit-${kind==='feats'?'feat':'feature'}" data-id="${esc(x.id)}">Edit</button></div></article>`;
    };
    $('sheet-feat-list').innerHTML=sh.feats.map(x=>card(x,'feats')).join('');
    $('sheet-feature-list').innerHTML=sh.features.map(x=>card(x,'features')).join('');
  }
  function renderAudit(){
    const sh=sheet();
    const checkbox=sh.audit.map((note,i)=>{
      const completed=sh.resolvedAudit.includes(note);
      return `<label class="sheet-audit-item ${completed?'done':''}"><input type="checkbox" data-sheet-audit="${i}" ${completed?'checked':''}><span>${esc(note)}</span></label>`;
    }).join('');
    $('sheet-audit-list').innerHTML=checkbox;
    const alerts=[];
    if(!sh.identity.languages.trim())alerts.push('Languages have not been transcribed yet.');
    if(sh.inventory.some(x=>x.certainty==='unverified'))alerts.push('Several item identifications and storage locations remain unverified.');
    if(sh.inventory.some(x=>x.weightLb===null))alerts.push('Carrying capacity cannot yet be fully calculated because item weights are missing.');
    if(sh.combat.actionPoints===7)alerts.push('Action points may be historical; check recent expenditure.');
    if(sh.identity.xp===71975)alerts.push('XP remains at the latest printed sheet amount; confirm newer awards.');
    const count=sh.audit.length-sh.resolvedAudit.length;
    $('sheet-audit-summary').innerHTML=`<div class="sheet-summary compact">${stat('Recorded feats',sh.feats.length)}${stat('Inventory entries',sh.inventory.length)}${stat('Open audit issues',count)}${stat('Daily spells',get().slots.reduce((a,b)=>a+b,0))}</div>
       <p class="muted small">Core fields covered: identity, ability scores, HP, AC, attacks, saves, initiative, speed, XP, skills, feats, class features, spellbook, spell slots, wealth and possessions.</p>
       ${alerts.length?'<ul class="sheet-alerts">'+alerts.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'<p>All automated checks cleared. Review campaign-specific rulings manually.</p>'}`;
  }
  function render(){
    if(!sheet())return;
    for(const button of document.querySelectorAll('[data-sheet-tab]'))button.classList.toggle('active',button.dataset.sheetTab===tab);
    for(const key of ['overview','feats','audit'])$('sheet-'+key).hidden=tab!==key;
    renderIdentity();renderDemilich();renderLevel20();renderCombat();profileFields();renderInventory();renderFeats();renderAudit();
  }
  function setTab(name){
    if(!['overview','feats','audit'].includes(name))return;
    tab=name;render();
  }

  // Reusable add/edit form for inventory items, feats and racial/class powers.
  function openEditor(kind,id){
    const list=kind==='item'?'inventory':kind==='feat'?'feats':'features';
    const record=id?sheet()[list].find(x=>x.id===id):null;
    const x=record||({item:blankItem,feat:blankFeat,feature:blankFeature}[kind]());
    $('sheet-edit-kind').value=kind;$('sheet-edit-id').value=record?.id||'';
    $('sheet-dialog-title').textContent=(record?'Edit ':'Add ')+({item:'item',feat:'feat',feature:'feature'}[kind]);
    let fields;
    if(kind==='item')fields=[
      field('sf-name','Item name',x.name),field('sf-category','Category',x.category),
      field('sf-location','Location (e.g. Carried, Worn, Bag of Holding)',x.location),
      field('sf-qty','Quantity',x.qty,'number','min="0"'),
      field('sf-weight','Weight per item (lb; blank = unknown)',x.weightLb,'number','min="0" step="0.01"'),
      field('sf-value','Last known total value (gp; optional)',x.valueGp,'number','min="0" step="0.01"'),
      field('sf-charges','Current charges (optional)',x.charges,'number','min="0"'),
      field('sf-maxcharges','Maximum charges (optional)',x.maxCharges,'number','min="0"'),
      `<label>Resource recharge<select id="sf-recharge">${[['auto','Automatic classification'],['daily','Daily recharge'],['finite','Finite charges'],['manual','Manual only']].map(([v,n])=>`<option value="${v}" ${(x.recharge||'auto')===v?'selected':''}>${n}</option>`).join('')}</select></label>`,
      field('sf-certainty','Ledger source (recorded, recent-session, unverified)',x.certainty),
      `<label class="sheet-toggle-field"><input type="checkbox" id="sf-equipped" ${x.equipped?'checked':''}> Equipped / worn</label>`,
      area('sf-notes','Description, special rules or provenance',x.notes,4)
    ];
    else if(kind==='feat')fields=[
      field('sf-name','Feat name',x.name),field('sf-category','Category',x.kind),
      field('sf-source','Rulebook / source',x.source),
      field('sf-uses','Daily uses (blank = unlimited/passive)',x.usesPerDay,'number','min="0"'),
      field('sf-used','Uses expended today',x.usedToday,'number','min="0"'),
      area('sf-effect','Benefit / description',x.effect,4),
      area('sf-notes','Notes',x.notes,3)
    ];
    else fields=[
      field('sf-name','Feature or power',x.name),
      field('sf-category','Category (class, race, lich, etc.)',x.category),
      field('sf-uses','Daily uses (blank = unlimited/passive)',x.usesPerDay,'number','min="0"'),
      field('sf-used','Uses expended today',x.usedToday,'number','min="0"'),
      area('sf-effect','Effect / description',x.effect,4),area('sf-notes','Notes',x.notes,3)
    ];
    $('sheet-edit-fields').innerHTML=fields.join('');
    $('sheet-entry-delete').hidden=!record;
    $('sheet-dialog').showModal();
  }
  const val=id=>$(id)?.value??'';
  const readMaybe=id=>val(id).trim()===''?null:num(val(id),null);
  function saveEntry(event){
    event.preventDefault();
    const kind=val('sheet-edit-kind'),id=val('sheet-edit-id');
    const list=kind==='item'?'inventory':kind==='feat'?'feats':'features';
    if(!['inventory','feats','features'].includes(list)||!val('sf-name').trim())return;
    save(sh=>{
      let item=sh[list].find(x=>x.id===id);
      if(!item){
        item=kind==='item'?blankItem():kind==='feat'?blankFeat():blankFeature();
        sh[list].push(item);
      }
      item.name=val('sf-name').trim();
      item.notes=val('sf-notes');
      if(kind==='item'){
        item.category=val('sf-category').trim()||'Other';
        item.location=val('sf-location').trim()||'Carried';
        item.qty=whole(val('sf-qty'),1,0,999999);
        item.weightLb=readMaybe('sf-weight');
        item.valueGp=readMaybe('sf-value');
        item.charges=readMaybe('sf-charges');
        item.maxCharges=readMaybe('sf-maxcharges');
        item.recharge=['daily','finite','manual'].includes(val('sf-recharge'))?val('sf-recharge'):'auto';
        item.certainty=val('sf-certainty').trim()||'user';
        item.equipped=$('sf-equipped').checked;
      }else{
        if(kind==='feat'){item.kind=val('sf-category').trim();item.source=val('sf-source').trim();}
        else item.category=val('sf-category').trim();
        item.effect=val('sf-effect');
        item.usesPerDay=readMaybe('sf-uses');
        item.usedToday=whole(val('sf-used'),0,0,9999);
      }
    });
    $('sheet-dialog').close();
  }
  function deleteEntry(){
    const kind=val('sheet-edit-kind'),id=val('sheet-edit-id');
    const list=kind==='item'?'inventory':kind==='feat'?'feats':'features';
    if(!id||!confirm('Delete this character record entry? This cannot be undone except by restoring a JSON backup.'))return;
    save(sh=>{sh[list]=sh[list].filter(x=>x.id!==id);});
    $('sheet-dialog').close();
  }

  function saveProfile(event){
    event.preventDefault();
    const fields={
      name:'cf-name',title:'cf-title',race:'cf-race',characterClass:'cf-class',alignment:'cf-alignment',
      origin:'cf-origin',size:'cf-size',campaign:'cf-campaign',era:'cf-era',
      languages:'cf-languages',deity:'cf-deity',description:'cf-description',playerNotes:'cf-player-notes',xpNote:'cf-xp-note'
    };
    const combatFields={
      maxHP:'cf-maxhp',speedFt:'cf-speed',bab:'cf-bab',naturalArmor:'cf-natural',
      enhanceNatural:'cf-amulet',deflection:'cf-deflection',saveResistance:'cf-resistance',
      armorMisc:'cf-armor',shieldMisc:'cf-shield',initiativeMisc:'cf-init',attackMisc:'cf-attack'
    };
    save(sh=>{
      for(const [key,input] of Object.entries(fields))sh.identity[key]=val(input);
      sh.identity.characterLevel=whole(val('cf-level'),12,1,99);
      sh.identity.divineRank=String(val('cf-divine-rank')).trim()===''?null:whole(val('cf-divine-rank'),0,0,20);
      sh.identity.xp=whole(val('cf-xp'),0,0,999999999);
      sh.identity.xpNext=whole(val('cf-next'),0,0,999999999);
      for(const [key,input] of Object.entries(combatFields))sh.combat[key]=whole(val(input),0,-200,9999);
      for(const [key,suffix] of [['fort','fort'],['ref','ref'],['will','will']]){
        sh.combat.baseSaves[key]=whole(val('cf-'+suffix),0,-100,100);
        sh.combat.saveMisc[key]=whole(val('cf-'+suffix+'misc'),0,-100,100);
      }
      sh.combat.attackNotes=val('cf-attacknotes');
      sh.combat.defencesNotes=val('cf-defencenotes');
      sh.combat.actionNote=val('cf-actionnote');
      sh.combat.currentHP=Math.min(sh.combat.currentHP,sh.combat.maxHP);
    });
    document.querySelector('.sheet-editor')?.removeAttribute('open');
  }
  function saveCurrency(event){
    event.preventDefault();
    save(sh=>{
      for(const [key,id] of [['pp','sheet-pp'],['gp','sheet-gp'],['sp','sheet-sp'],['cp','sheet-cp'],['fortressTreasuryGp','sheet-treasury']]){
        sh.currency[key]=whole(val(id),0,0,999999999);
      }
      sh.currency.notes=val('sheet-money-notes');
    });
  }
  function adjustHP(sign){
    const amount=whole(val('sheet-hp-delta'),0,0,9999);
    if(!amount)return;
    save(sh=>{
      const c=sh.combat;
      if(sign<0){
        const consumed=Math.min(c.tempHP,amount);
        c.tempHP-=consumed;c.currentHP=Math.max(0,c.currentHP-(amount-consumed));
      }else c.currentHP=Math.min(c.maxHP,c.currentHP+amount);
    });
  }
  document.addEventListener('click',event=>{
    const tabButton=event.target.closest('[data-sheet-tab]');
    if(tabButton){setTab(tabButton.dataset.sheetTab);return;}
    const b=event.target.closest('[data-sheet-action]');
    if(!b)return;
    const action=b.dataset.sheetAction,id=b.dataset.id,kind=b.dataset.kind;
    if(action==='damage')return adjustHP(-1);
    if(action==='heal')return adjustHP(1);
    if(action==='add-item')return openEditor('item');
    if(action==='add-feat')return openEditor('feat');
    if(action==='add-feature')return openEditor('feature');
    if(action==='edit-item')return openEditor('item',id);
    if(action==='edit-feat')return openEditor('feat',id);
    if(action==='edit-feature')return openEditor('feature',id);
    if(['vault-deposit','vault-withdraw','vault-sell'].includes(action)){
      const entry=sheet().inventory.find(x=>x.id===id);if(!entry||entry.qty<=0)return;
      if(action==='vault-sell'&&(!entry.id.startsWith('meridian-sale-')||entry.valueGp===null||!confirm('Confirm the actual sale of all '+entry.qty+' units at the recorded full price?')))return;
      save(sh=>{const x=sh.inventory.find(x=>x.id===id);if(!x)return;if(action==='vault-deposit'){x.location='Demiplane / vault';x.equipped=false;}else if(action==='vault-withdraw'){x.location=x.id.startsWith('meridian-sale-')?'Carried / demiplane deposit pending / sale authorised':'Carried';}else{const proceeds=x.qty*x.valueGp;sh.currency.gp+=proceeds;sh.currency.notes=('Sale confirmed: '+x.name+' — '+proceeds+' gp.\n'+sh.currency.notes).slice(0,2000);x.qty=0;x.location='Sold';x.equipped=false;}});return;
    }
    if(action==='reset-daily-items'){if(confirm('Refresh daily-recharging equipment? This does not restore spell slots, finite charges or consumables.'))save(sh=>refreshDailyEquipment(sh.inventory));return;}
    if(['use-charge','restore-charge','use-item','spend-use','restore-use'].includes(action))save(sh=>{
      if(action==='use-charge'){const x=sh.inventory.find(x=>x.id===id);applyResourceSpend(x,Number(b.dataset.cost||1));}
      if(action==='restore-charge'){const x=sh.inventory.find(x=>x.id===id);if(x&&x.charges!==null&&Number.isFinite(x.maxCharges)&&x.charges<x.maxCharges)x.charges=Math.min(x.maxCharges,x.charges+1);}
      if(action==='use-item'){const x=sh.inventory.find(x=>x.id===id);if(x)x.qty=Math.max(0,x.qty-1);}
      if(action==='spend-use'||action==='restore-use'){
        const x=sh[kind]?.find(x=>x.id===id);
        if(x&&x.usesPerDay!==null)x.usedToday=action==='spend-use'?
          Math.min(x.usesPerDay,x.usedToday+1):Math.max(0,x.usedToday-1);
      }
    });
  });
  document.querySelectorAll('[data-sheet-buff]').forEach(el=>el.addEventListener('change',e=>{
    const key=e.target.dataset.sheetBuff;
    save(sh=>{if(Object.prototype.hasOwnProperty.call(sh.combat.buffs,key))sh.combat.buffs[key]=e.target.checked;});
  }));
  $('sheet-inventory-search').addEventListener('input',e=>{inventoryQuery=e.target.value;renderInventory();});
  $('sheet-clear-buffs')?.addEventListener('click',()=>{if(confirm('Clear active buff toggles? Spell expenditure, temporary HP and daily uses are unchanged.'))save(sh=>{for(const k of Object.keys(sh.combat.buffs))sh.combat.buffs[k]=false;});});
  $('sheet-temp-hp').addEventListener('change',e=>save(sh=>{sh.combat.tempHP=whole(e.target.value,0,0,9999);}));
  $('sheet-action-points').addEventListener('change',e=>save(sh=>{sh.combat.actionPoints=whole(e.target.value,0,0,9999);}));
  $('sheet-conditions').addEventListener('change',e=>save(sh=>{sh.combat.conditions=e.target.value;}));
  $('level20-save-hitdie').addEventListener('click',()=>{
    const die=Number($('level20-hitdie').value);
    if(!die||!api.recordLevel20HitDie(die))return;
    render();
  });
  $('level20-save-ability').addEventListener('click',()=>{
    const chosen=$('level20-ability').value;
    if(!chosen||!api.recordLevel20Ability(chosen))return;
    render();
  });
  $('sheet-profile-form').addEventListener('submit',saveProfile);
  $('sheet-currency-form').addEventListener('submit',saveCurrency);
  $('sheet-form').addEventListener('submit',saveEntry);
  $('sheet-dialog-close').addEventListener('click',()=>$('sheet-dialog').close());
  $('sheet-entry-cancel').addEventListener('click',()=>$('sheet-dialog').close());
  $('sheet-entry-delete').addEventListener('click',deleteEntry);
  $('sheet-audit-list').addEventListener('change',e=>{
    const checkbox=e.target.closest('[data-sheet-audit]');if(!checkbox)return;
    const index=whole(checkbox.dataset.sheetAudit,-1,-1,100);
    const note=sheet().audit[index];if(!note)return;
    save(sh=>{
      sh.resolvedAudit=sh.resolvedAudit.filter(x=>x!==note);
      if(checkbox.checked)sh.resolvedAudit.push(note);
    });
  });
  window.refreshGrimoireSheet=render;
  render();
})();
