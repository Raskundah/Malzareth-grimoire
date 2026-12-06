/* Project Apotheosis: independent divine preparation ledger.
   Published reference: d20srd.org/srd/divine/divineAbilitiesFeats.htm
   Campaign checkpoint 3 Dec 2026; local data is not a server-side character record. */
(() => {
'use strict';
const MARK='AC-APOTHEOSIS-L26-1';
const BUILD='Wizard 5 / Master Specialist 10 / Abjurant Champion 5 / Factotum ';
const core=['concentration','spellcraft','knowledge-arcana','truespeak','knowledge-planes','use-magic-device'];
const int=(v,min,max,fallback=0)=>Number.isFinite(Number(v))?Math.max(min,Math.min(max,Math.trunc(Number(v)))):fallback;
const rank=s=>int(s?.sheet?.identity?.divineRank??0,0,20);
const has=(s,id)=>rank(s)>0&&s.sheet?.features?.some(f=>f.id===id);
const focus=(s,school)=>school==='Necromancy'?Math.max(Number(s.necroBonus)||0,has(s,'salient-divine-spellcasting')?1:0,has(s,'salient-divine-spell-focus-necromancy')?Math.floor(rank(s)/2):0):has(s,'salient-divine-spellcasting')?1:0;
const slots=(score,enabled=true)=>{
 const mod=Math.floor((int(score,1,99,10)-10)/2);
 return enabled?Array.from({length:Math.max(0,mod-9)},(_,i)=>({level:i+10,total:2+Math.floor((mod-i-10)/4)})):[];
};
const uid=()=>typeof crypto!=='undefined'&&crypto.randomUUID?crypto.randomUUID():'divine-'+Date.now()+'-'+Math.random().toString(36).slice(2);
const clean=(v,n=160)=>String(v??'').slice(0,n);
function normalizeEntries(raw){return (Array.isArray(raw)?raw:[]).slice(0,1000).filter(e=>e&&typeof e==='object'&&Number.isInteger(Number(e.slotLevel))&&Number(e.slotLevel)>=10&&Number(e.slotLevel)<=44&&clean(e.spellId)).map(e=>({id:clean(e.id)||uid(),spellId:clean(e.spellId),name:clean(e.name),baseLevel:int(e.baseLevel,0,9),slotLevel:int(e.slotLevel,10,44),notes:clean(e.notes,240),used:!!e.used}));}
function normalize(raw){return {prepared:normalizeEntries(raw?.prepared),restRounds:int(raw?.restRounds,0,9999999),log:(Array.isArray(raw?.log)?raw.log:[]).slice(0,60).map(x=>clean(x,400))};}
function put(sheet,id,name,category,effect,uses=null){
 let f=sheet.features.find(x=>x.id===id);
 if(f){Object.assign(f,{name,category,effect,usesPerDay:uses});return;}
 sheet.features.push({id,name,category,effect,usesPerDay:uses,usedToday:0,notes:''});
}
function migrate(sheet,skills,abilities,intelligence){
 const id=sheet?.identity,c=sheet?.combat;
 if(!id||!c||id.demilichRules!==true||!Array.isArray(sheet.features)||!Array.isArray(sheet.audit))return false;
 if(sheet.audit.some(n=>String(n).startsWith(MARK))||sheet.resolvedAudit?.some(n=>String(n).startsWith(MARK)))return false;
 const l=Number(id.characterLevel);
 if(![24,25,26].includes(l)||String(id.characterClass).replace(/\s*\/\s*/g,' / ').trim()!==BUILD+(l-20))return false;
 const warn=[];
 const xp=Number(id.xp);
 if([276499,282499,294339,318339,343339].includes(xp))id.xp=343339;else warn.push('local XP '+xp+' retained; campaign 343339');
 id.characterLevel=26;id.characterClass=BUILD+'6';id.xpNext=351000;
 id.xpNote='Godslayer +24,000 and Apotheosis +25,000 from 294,339 = 343,339; level 26 confirmed. '+warn.join('; ');
 if(id.divineRank==null||id.divineRank===0)id.divineRank=1;else if(id.divineRank!==1)warn.push('existing divine rank '+id.divineRank+' retained');
 const old=Number(c.maxHP);
 if([204,288,300,312].includes(old)){c.maxHP=312;if(c.currentHP>0)c.currentHP+=312-old;}
 else warn.push('local maximum HP '+old+' retained; divine base HP 312');
 for(const k of core){
  const r=skills[k]?.ranks;
  if(r===undefined||[27,28,29].includes(Number(r)))skills[k]={...(skills[k]||{}),ranks:29,extra:skills[k]?.extra??0};
  else warn.push(k+' '+r+' retained (expected 29)');
 }
 for(const [k,expected,known] of [['diplomacy',29,[16,28,29]],['knowledge-religion',27,[4,8,12,27]]]){
  const r=skills[k]?.ranks;if(r===undefined||known.includes(Number(r)))skills[k]={...(skills[k]||{}),ranks:expected,extra:skills[k]?.extra??0};
  else warn.push(k+' '+r+' retained (expected '+expected+')');
 }
 if(Number(intelligence)!==49)warn.push('local INT '+intelligence+' retained; recorded 49');
 if(Number(abilities.CHA)!==40)warn.push('local CHA '+abilities.CHA+' retained; recorded 40');
 put(sheet,'salient-alter-reality','Alter Reality','Salient divine ability','At will: standard-action replication of spells through ninth level; no material or XP expenditure; save DC 20 + divine rank + CHA modifier. Metamagic incurs rest; permanence/creation have separate restrictions. Campaign research permits Moment of Prescience on fixed-DC research checks.');
 put(sheet,'salient-divine-spellcasting','Divine Spellcasting','Salient divine ability','Above-ninth slots depend on active INT. Use for lower-level or metamagic preparations. All spells benefit from Spell Focus without stacking the same feat; casting does not provoke. Effective wizard casting 20 accepted by DM.');
 put(sheet,'divine-characteristics','Divine characteristics','Divine rank','Maximized HD; divine rank bonuses on attacks, saves, checks, AC and natural armor; CHA deflection overlaps ring. Rank 1: SR 33, DR 15/epic; acid/cold/electricity immunity; other divine immunities subject to rank rules. Natural 1 no automatic miss or failed save; aura suppressed by default. Retain stronger demilich protections.');
 put(sheet,'factotum-knowledge','Cunning Knowledge','Factotum 6','Spend 1 inspiration for +6 to a trained skill check, once per skill per day.');
 put(sheet,'factotum-arcane-dilettante','Arcane Dilettante (Sp) — spell 1','Factotum 6','Two distinct daily spells, at most one 2nd-level; CL 6; one inspiration per use; separate wizard slots.',1);
 put(sheet,'factotum-arcane-dilettante-2','Arcane Dilettante (Sp) — spell 2','Factotum 6','Second distinct daily spell, at most one of the pair at 2nd level. CL 6; one inspiration per use.',1);
 put(sheet,'factotum-piety','Opportunistic Piety (Su)','Factotum 6','Standard action and 1 inspiration. Heal living or damage undead for 12 + INT modifier; or turn undead as cleric 6. Daily cap 3 + WIS modifier, minimum 1.',Math.max(1,3+Math.floor((Number(abilities.WIS)-10)/2)));
 for(const f of sheet.features){
  if(/^Factotum [1-5]$/.test(f.category))f.category='Factotum 6';
  if(f.id==='demi-movement')f.effect=f.effect.replace(/\+\d+ insight AC and touch attacks at \d+ HD/g,'+26 insight AC and touch attacks at 26 HD');
  if(f.id==='undead'&&/\d+d12 HD/.test(f.effect))f.effect=f.effect.replace(/\d+d12 HD(?: \(\d+ maximum HP\))?/,'26d12 HD (312 maximum HP)');
 }
 if(sheet.currency){
  const gp=Number(sheet.currency.gp);
  if([1868891,1668891,1664691,1764691,1739691,1689691,1614691,1514691].includes(gp))sheet.currency.gp=1514691;
  else warn.push('local liquid gp '+gp+' retained; campaign 1514691');
  sheet.currency.notes=('Apotheosis checkpoint: 1,514,691 gp liquid; 250,000 gp project expenditure already included. No new deduction; reserve accounts unchanged. '+String(sheet.currency.notes||'')).slice(0,2000);
 }
 const loot=[['godslayer-belt-epic-str','Belt of Epic Strength +10',1000000],['godslayer-headband-epic-int','Headband of Epic Intellect +10',1000000],['godslayer-cloak-epic-res','Cloak of Epic Resistance +7',490000]];
 if(Array.isArray(sheet.inventory))for(const [key,name,valueGp] of loot)if(!sheet.inventory.some(x=>x.id===key||String(x.name).toLowerCase()===name.toLowerCase()))sheet.inventory.push({id:key,name,category:'Magic item',location:'Retained reserve / not equipped',qty:1,valueGp,weightLb:null,charges:null,maxCharges:null,equipped:false,notes:'Recovered from Arakthos. Retained, unsold and not equipped; do not credit cash.',certainty:'recent-session'});
 sheet.audit.unshift(MARK+': Factotum 6 / level 26, divine rank 1, Alter Reality and Divine Spellcasting. Religion assumed 8 before levels 25–26, +19 → 27. Current HP deficit, casts, buffs and counters retained; AP allowance at L26 is 18, reconcile current expenditures. Portfolio/domains not finalized.');
 if(warn.length)sheet.audit.unshift(('Apotheosis reconciliation: '+warn.join('; ')).slice(0,550));
 return true;
}
const ASMODEUS_MARK='AC-ASMODEUS-R6-1';
function postAsmodeus(sheet){
 const id=sheet?.identity;
 if(!id||id.demilichRules!==true||Number(id.characterLevel)!==26||String(id.characterClass).replace(/\s*\/\s*/g,' / ').trim()!==BUILD+'6'||!Array.isArray(sheet.features)||!Array.isArray(sheet.audit))return false;
 if([...(sheet.audit||[]),...(sheet.resolvedAudit||[])].some(x=>String(x).startsWith(ASMODEUS_MARK)))return true;
 if(![1,2,3,4,5,6].includes(Number(id.divineRank))||!sheet.features.some(f=>f.id==='salient-divine-spellcasting')||!sheet.features.some(f=>f.id==='salient-alter-reality'))return false;
 id.divineRank=6;
 put(sheet,'salient-skill-focus-spellcraft','Divine Skill Focus (Spellcraft)','Salient divine ability','Rank 2 selection. +10 + divine rank on Spellcraft, in addition to normal divine rank and applicable synergy; calculated dynamically.');
 put(sheet,'salient-skill-focus-truespeak','Divine Skill Focus (Truespeak)','Salient divine ability','Rank 3 selection. +10 + divine rank on Truespeak, in addition to normal divine rank; calculated dynamically.');
 put(sheet,'salient-auto-quicken','Automatic Metamagic (Quicken — Wizard)','Salient divine ability','Rank 4 selection. Optional Quicken on eligible wizard spells without a higher slot. Observe normal Quicken restrictions; not granted to Alter Reality, Factotum, or other spell-like abilities.');
 put(sheet,'salient-auto-maximize','Automatic Metamagic (Maximize — Wizard)','Salient divine ability','Rank 5 selection. Optional Maximize on eligible wizard spells without a higher slot; calculate variable numeric effects normally. Not an automatic expenditure or modification to preparations.');
 put(sheet,'salient-avatar','Avatar','Salient divine ability','Rank 6 selection. Up to five avatars at lesser-deity status; each is rank 3 at current rank. Creation normally takes one year in own realm. No avatars created or active; select legal salient abilities for each when created.');
 put(sheet,'salient-auto-empower','Automatic Metamagic (Empower — Wizard)','Salient divine ability','Rank 6 selection. Optional Empower on eligible wizard spells without a higher slot; combined Empower and Maximize resolves as maximized result plus half the normally rolled result. Not applied to Alter Reality.');
 put(sheet,'divine-characteristics','Divine characteristics — lesser deity','Divine rank','Rank 6: +6 divine bonus on attacks, saves, checks and AC; campaign natural armour +6, CHA deflection overlaps ring. SR 38; DR 20/epic; fire resistance 11; retain stronger demilich defenses. May take 10 on checks, including under pressure; natural 1 not automatic miss or failed save. Rank 6 imprisonment/banishment protections subject to divine rank exceptions; divine aura suppressed by default. At-will greater teleport. No new outsider HD. No domain/portfolio mechanics assumed.');
 put(sheet,'asmodeus-settlement','Asmodeus settlement — pending delivery','Campaign record','Accepted in principle: Imperium sceptre (Malzareth), Dominion’s End (Vara), Last Whisper (Sylrissa), Codex of First Principles (Voss); seven infernal archives for Vaelthar scholars. Treaty subject to scrutiny; no commitment to Asmodeus ascension. Arakthos original spark and stripped soul remain secured. Relic effects, delivery, domains and portfolios not confirmed; do not equip or credit value.');
 const warnings=[];
 if(sheet.currency){
  const gp=Number(sheet.currency.gp);
  if([1514691,1874691].includes(gp))sheet.currency.gp=1874691;
  else warnings.push('local liquid gp '+gp+' preserved; confirmed campaign checkpoint 1,874,691 gp; reconcile manually');
  sheet.currency.notes=('Post-Asmodeus checkpoint: 1,874,691 gp liquid, supersedes 1,514,691 gp; no duplicate addition, no relic value or unapproved expenditure. '+warnings.join('; ')+' '+String(sheet.currency.notes||'')).slice(0,2000);
 }
 sheet.audit.unshift(ASMODEUS_MARK+': all four lesser deities rank 6. Eight locked salient selections; no avatar created, no relic equipped, no domains or portfolios finalized. XP, level, HP, equipment, ability scores, spell preparations, buffs and daily counters preserved. '+warnings.join('; '));
 return true;
}
const RELIC_MARK='AC-INFERNAL-RELICS-1';
const imperium=s=>!!s?.sheet?.inventory?.some(x=>x.id==='infernal-imperium'&&x.qty>0&&x.equipped&&/^wielded/i.test(x.location));
function equipImperium(sheet){
 const id=sheet?.identity;
 if(!id||Number(id.characterLevel)!==26||Number(id.divineRank)<6||id.demilichRules!==true||!Array.isArray(sheet.inventory)||!Array.isArray(sheet.features)||!Array.isArray(sheet.audit))return false;
 if([...(sheet.audit||[]),...(sheet.resolvedAudit||[])].some(x=>String(x).startsWith(RELIC_MARK)))return true;
 let relic=sheet.inventory.find(x=>x.id==='infernal-imperium'||/^imperium(?: sceptre)?$/i.test(String(x.name).trim()));
 if(!relic){relic={id:'infernal-imperium',name:'Imperium sceptre',category:'Artifact / relic',qty:1,valueGp:null,weightLb:null,charges:1,maxCharges:1,recharge:'daily',certainty:'recorded',notes:'+4 arcane caster level; separate +4 on checks to overcome spell resistance; +30 competence Diplomacy and Intimidate (does not stack with other competence bonuses). Restore one expended prepared spell of level 9 or lower per day; record the restoration and spend one use manually. Bespoke campaign relic; no infernal allegiance required. No additional weapon enhancement assumed.'};sheet.inventory.push(relic);}
 if(relic.qty<1)return false;
 relic.id='infernal-imperium';relic.equipped=true;relic.location='Wielded / primary sceptre';
 for(const x of sheet.inventory)if(x!==relic&&x.equipped&&/^wielded/i.test(x.location)){x.equipped=false;x.location='Carried / backup weapon';}
 put(sheet,'asmodeus-settlement','Asmodeus settlement — relics equipped','Campaign record','User confirmed all four negotiated relics equipped: Imperium sceptre (Malzareth), Dominion’s End (Vara), Last Whisper (Sylrissa), Codex of First Principles (Voss). Seven archives for Vaelthar scholars; treaty scrutiny and portfolios/domains remain separate. No allegiance or Asmodeus ascension commitment. Arakthos original spark and stripped soul secured. No sale or treasury charge.');
 sheet.audit.unshift(RELIC_MARK+': Imperium equipped; Staff of Power and other wielded weapons retained as backup, no sale. +4 arcane CL and separate +4 SR check; +30 competence Diplomacy/Intimidate replaces smaller competence bonus. One daily restoration use tracked independently. No spells restored, no HP, XP or treasury changes.');
 return true;
}
const L27_MARK='AC-L27-1';
function advance27(sheet,skills){
 const id=sheet?.identity,c=sheet?.combat;
 if(!id||!c||id.demilichRules!==true||!Array.isArray(sheet.features)||!Array.isArray(sheet.feats)||!Array.isArray(sheet.audit))return false;
 if([...(sheet.audit||[]),...(sheet.resolvedAudit||[])].some(x=>String(x).startsWith(L27_MARK)))return true;
 if(Number(id.characterLevel)!==26||String(id.characterClass).replace(/\s*\/\s*/g,' / ').trim()!==BUILD+'6'||Number(id.divineRank)<6)return false;
 const xp=Number(id.xp),hp=Number(c.maxHP);
 const targets=[...core.map(k=>[k,29,1]),['diplomacy',29,1],['knowledge-religion',27,3],['sense-motive',0,6],['knowledge-nobility',12,6]];
 const issues=[];
 if(![343339,373339].includes(xp))issues.push('XP '+xp+' (expected 343339 or 373339)');
 if(hp!==312||!Number.isFinite(Number(c.currentHP))||Number(c.currentHP)>hp)issues.push('HP differs from 312 maximum checkpoint');
 for(const [k,base,inc] of targets){const n=Number(skills[k]?.ranks??base);if(!Number.isInteger(n)||n<0||n+inc>30||((core.includes(k)||k==='diplomacy'||k==='knowledge-religion')&&n!==base))issues.push(k+' ranks '+n);}
 if(sheet.feats.some(x=>/^Legendary Commander$/i.test(x.name)))issues.push('Legendary Commander already recorded; reconcile feat and rank allocations');
 if(issues.length){const note='Level 27 update deferred; local data preserved. '+issues.join('; ');if(!sheet.audit.includes(note))sheet.audit.unshift(note.slice(0,550));return false;}
 for(const [k,base,inc] of targets){const old=skills[k]||{};skills[k]={...old,ranks:Number(old.ranks??base)+inc,extra:old.extra??0};}
 id.characterLevel=27;id.characterClass=BUILD+'7';id.xp=373339;id.xpNext=378000;id.xpNote='Confirmed diplomatic settlement and experiment award: +30,000 XP (120,000 party total); 373,339 / 378,000. Level 27 approved.';
 c.maxHP=324;if(Number(c.currentHP)>0)c.currentHP=Number(c.currentHP)+12;
 c.actionPoints=18;c.actionNote='18 action points at confirmed level 27 (new level allowance); no daily rest performed.';
 sheet.feats.push({id:'legendary-commander-27',name:'Legendary Commander',kind:'Epic',source:'Epic Level Handbook / SRD',effect:'Multiply follower numbers at each eligible follower level by ten. No increase in cohort limit. Prerequisites: CHA 25, Leadership, Epic Leadership, Diplomacy 30 ranks, own kingdom and stronghold.',notes:'Level 27 general feat confirmed; Vaelthar and Seventh Sovereign satisfy realm requirements. Capacity is not automatically recruited followers.',usesPerDay:null,usedToday:0});
 for(const x of sheet.features){if(/^Factotum [1-6]$/.test(x.category))x.category='Factotum 7';if(x.id==='demi-movement')x.effect=x.effect.replace(/\+\d+ insight AC and touch attacks at \d+ HD/g,'+27 insight AC and touch attacks at 27 HD');if(x.id==='undead')x.effect=x.effect.replace(/\d+d12 HD(?: \(\d+ maximum HP\))?/,'27d12 HD (324 maximum HP)');}
 put(sheet,'factotum-inspiration','Inspiration','Factotum 7','4 inspiration points per encounter; separate from action points.');
 put(sheet,'factotum-knowledge','Cunning Knowledge','Factotum 7','Spend 1 inspiration for +7 on a trained skill check, once per skill per day.');
 for(const [key,n] of [['factotum-arcane-dilettante',1],['factotum-arcane-dilettante-2',2],['factotum-arcane-dilettante-3',3]])put(sheet,key,'Arcane Dilettante (Sp) — spell '+n,'Factotum 7','Three distinct daily sorcerer/wizard spells, at most one 2nd-level; CL 7; one inspiration per use, once daily per selected spell. Separate wizard slots.',1);
 const p=sheet.features.find(x=>x.id==='factotum-piety');if(p)p.effect='Standard action and 1 inspiration. Heal living or damage undead for 14 + INT modifier; or turn undead as cleric 7. Daily cap 3 + WIS modifier, minimum 1.';
 sheet.audit.unshift(L27_MARK+': approved level 27 Factotum 7; +30,000 XP to 373,339; max HP 324; Legendary Commander. 22 skill points: six core +1 each, Diplomacy +1, Religion +3, Sense Motive +6, Nobility +6. 18 level-based AP; damage, daily spell uses, inspiration, equipment and treasury preserved.');
 return true;
}
const L28_MARK='AC-L28-1';
function advance28(sheet,skills,intelligence){
 const id=sheet?.identity,c=sheet?.combat;
 if(!id||!c||!id.demilichRules||!Array.isArray(sheet.features)||!Array.isArray(sheet.audit))return false;
 if([...(sheet.audit||[]),...(sheet.resolvedAudit||[])].some(x=>String(x).startsWith(L28_MARK)))return false;
 if(Number(id.characterLevel)!==27||String(id.characterClass).replace(/\s*\/\s*/g,' / ').trim()!==BUILD+'7'||Number(id.divineRank)<6)return false;
 const xp=Number(id.xp),hp=Number(c.maxHP),targets=[...core.map(k=>[k,30,1]),['diplomacy',30,1],['knowledge-religion',30,1],['sense-motive',6,8],['knowledge-nobility',18,7]],issues=[];
 if(![373339,394339].includes(xp)||hp!==324||!Number.isFinite(Number(c.currentHP))||Number(c.currentHP)>hp||Number(intelligence)!==49)issues.push('XP, HP or permanent equipped INT differs from verified L27 checkpoint');
 for(const [k,base,inc] of targets){const n=Number(skills[k]?.ranks);if(!Number.isInteger(n)||n<0||n+inc>31||((core.includes(k)||k==='diplomacy'||k==='knowledge-religion')&&n!==base))issues.push(k+' ranks '+n);}
 if(issues.length){const note=('Level 28 update deferred; local data preserved. '+issues.join('; ')).slice(0,550);if(!sheet.audit.includes(note))sheet.audit.unshift(note);return false;}
 for(const [k,base,inc] of targets)skills[k]={...skills[k],ranks:Number(skills[k].ranks)+inc};
 id.characterLevel=28;id.characterClass=BUILD+'8';id.xp=394339;id.xpNext=406000;id.xpNote='Confirmed +21,000 XP (84,000 party total); 394,339 / 406,000. Level 28 approved.';
 c.maxHP=336;if(Number(c.currentHP)>0)c.currentHP=Number(c.currentHP)+12;
 c.actionPoints=19;c.actionNote='19 action points at level 28; no daily rest.';
 for(const x of sheet.features){if(/^Factotum [1-7]$/.test(x.category))x.category='Factotum 8';if(x.id==='demi-movement')x.effect=x.effect.replace(/\+\d+ insight AC and touch attacks at \d+ HD/g,'+28 insight AC and touch attacks at 28 HD');if(x.id==='undead')x.effect=x.effect.replace(/\d+d12 HD(?: \(\d+ maximum HP\))?/,'28d12 HD (336 maximum HP)');}
 put(sheet,'factotum-inspiration','Inspiration','Factotum 8','5 inspiration points per encounter; separate from action points.');
 put(sheet,'factotum-knowledge','Cunning Knowledge','Factotum 8','Spend 1 inspiration for +8 on a trained skill check, once per skill per day.');
 put(sheet,'factotum-surge','Cunning Surge (Ex)','Factotum 8','Spend 3 inspiration for an extra standard action during your turn. Resolve chosen action and its separate resource costs normally.');
 for(const [key,n] of [['factotum-arcane-dilettante',1],['factotum-arcane-dilettante-2',2],['factotum-arcane-dilettante-3',3]])put(sheet,key,'Arcane Dilettante (Sp) — spell '+n,'Factotum 8','Three distinct daily sorcerer/wizard spells, at most one 3rd-level; CL 8; one inspiration per use, once daily per selected spell. Separate wizard slots. No XP-cost spells.',1);
 const p=sheet.features.find(x=>x.id==='factotum-piety');if(p)p.effect='Standard action and 1 inspiration. Heal living or damage undead for 16 + INT modifier; or turn undead as cleric 8. Daily cap 3 + WIS modifier, minimum 1.';
 sheet.audit.unshift(L28_MARK+': approved L28 Factotum 8; 394,339 XP, max HP 336, equipped INT 50, Cunning Surge, 23 skill points (eight core +1 each, Sense Motive +8, Nobility +7); 19 AP; existing inspiration spending, spell uses, HP deficit, gear and treasury preserved.');
 return true;
}
function advanceRank10(sheet){
 const id=sheet?.identity;
 if(!id||Number(id.characterLevel)!==29||Number(id.divineRank)!==6||!id.demilichRules||!String(id.characterClass).endsWith('Factotum 9')||!Array.isArray(sheet.features)||!Array.isArray(sheet.audit))return false;
 const existing=['salient-alter-reality','salient-divine-spellcasting','salient-skill-focus-spellcraft','salient-skill-focus-truespeak','salient-auto-quicken','salient-auto-maximize','salient-auto-empower','salient-avatar'];
 if(!existing.every(k=>sheet.features.some(f=>f.id===k))||sheet.features.filter(f=>String(f.id).startsWith('salient-')).length!==8)return false;
 id.divineRank=10;
 put(sheet,'salient-instant-counterspell','Instant Counterspell','Salient divine ability','Free-action counterspell within line of sight when able to cast the necessary spell immediately; normal Spellcraft identification and free-action limits apply. Counterspell resources still expended.');
 put(sheet,'salient-divine-spell-focus-necromancy','Divine Spell Focus (Necromancy)','Salient divine ability','Half divine rank (+5 at rank 10) to Necromancy spell DCs; overlaps Spell Focus / Greater Spell Focus. Calculated dynamically.');
 put(sheet,'salient-divine-blast','Divine Blast','Salient divine ability','Standard action; ranged touch, no save or SR. 10 miles; 25d12 at CHA 40, 31d12 at CHA 52. Shared daily pool 18 normally, 24 with Sovereignty of Souls; track the conditional extra uses manually. Divine shields can absorb damage.',18);
 put(sheet,'salient-mass-divine-blast','Mass Divine Blast','Salient divine ability','Standard action; uses the Divine Blast pool, not a separate pool. Up to 50 targets, pairwise separation at most 10 miles; or cone up to 1000 ft, burst/spread radius up to 500 ft, cylinder radius 500 ft and height 100 ft.');
 put(sheet,'salient-avatar','Avatar','Salient divine ability','Up to five avatars as a lesser deity; each at half rank (5 at rank 10). Creation normally takes one year in own realm. None created.');
 put(sheet,'divine-characteristics','Divine characteristics — lesser deity','Divine rank','Rank 10: +10 divine bonus to attacks, saves, checks and AC; campaign natural armour +10, CHA deflection overlaps ring. SR 42, DR 20/epic, fire resistance 15; use stronger applicable demilich defences. May take 10 under pressure; natural 1 not automatic miss or failed save. Aura suppressed by default. At-will greater teleport. No new HD.');
 sheet.audit.unshift('AC-RECURSIVE-RANK10: Replica 002 assimilated. Rank 10, 12 approved salient abilities; original template retained. No new HD, XP, equipment, rest or resource reset. Necromancy focus overlaps existing focus; blast capacity conditional.');
 return true;
}
const skillFocus=(s,k)=>has(s,'salient-skill-focus-'+k)?10+rank(s):0;
const escape=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const capacity=(s,score,level)=>slots(score,has(s,'salient-divine-spellcasting')).find(x=>x.level===level)?.total??0;
const count=(s,level)=>s.divine.prepared.filter(x=>x.slotLevel===level).length;
const remaining=(s,score,level)=>Math.max(0,capacity(s,score,level)-s.divine.prepared.filter(x=>x.slotLevel===level&&x.used).length);
function render(s,stats,save,refresh,notify){
 const panel=document.getElementById('divine-preparation');if(!panel)return;
 const enabled=has(s,'salient-divine-spellcasting'),alter=has(s,'salient-alter-reality'),r=rank(s);
 panel.hidden=!enabled&&!alter;
 if(panel.hidden)return;
 const d=s.divine,score=stats.ab.INT,cha=Math.floor((stats.ab.CHA-10)/2),levels=slots(score,enabled);
 const total=levels.reduce((n,x)=>n+x.total,0);
 const before={spell:panel.querySelector('#divine-spell')?.value,slot:panel.querySelector('#divine-slot')?.value,notes:panel.querySelector('#divine-notes')?.value,ar:panel.querySelector('#divine-ar-name')?.value,arLevel:panel.querySelector('#divine-ar-level')?.value,arMeta:panel.querySelector('#divine-ar-meta')?.value,rest:panel.querySelector('#divine-rest-input')?.value};
 const known=[...s.spells].sort((a,b)=>a.level-b.level||a.name.localeCompare(b.name));
 const levelSet=[...new Set([...levels.map(x=>x.level),...d.prepared.map(x=>x.slotLevel)])].sort((a,b)=>a-b);
 const rows=levelSet.map(l=>{
  const cap=capacity(s,score,l),entries=d.prepared.filter(x=>x.slotLevel===l);
  const content=entries.map(e=>{
   const spell=s.spells.find(x=>x.id===e.spellId);
   const valid=!!spell&&Number(spell.level)===e.baseLevel;
   const dc=spell?10+spell.level+Math.floor((score-10)/2)+focus(s,spell.school):'—';
   return '<div class="prep-item '+(e.used?'is-cast':'')+'"><span class="prep-name">'+escape(spell?.name||e.name||'Missing spell')+' · base L'+e.baseLevel+' · DC '+dc+(e.notes?' · '+escape(e.notes):'')+(!valid?' · verify spell record':'')+'</span><button type="button" class="cast-button" data-divine-action="cast" data-key="'+escape(e.id)+'" '+(!e.used&&(!valid||remaining(s,score,l)<1)?'disabled':'')+'>'+(e.used?'Restore':'Cast')+'</button><button type="button" class="remove-prep" data-divine-action="remove" data-key="'+escape(e.id)+'" '+(e.used?'disabled':'')+' aria-label="Remove uncast preparation">×</button></div>';
  }).join('');
  return '<div class="reference-card"><strong>Level '+l+' · '+entries.length+' / '+cap+' prepared · '+entries.filter(x=>x.used).length+' cast</strong>'+(entries.length>cap?'<p class="muted small">Over active limit; preserved. Cast capacity is restricted until INT recovers.</p>':'')+content+'</div>';
 }).join('');
 panel.innerHTML='<p class="eyebrow">PROJECT APOTHEOSIS</p><h3>Divine casting · rank '+r+'</h3><p class="muted small">Active INT '+score+' · '+total+' additional slots · '+d.prepared.length+' prepared · '+d.prepared.filter(x=>x.used).length+' cast. Independent of ordinary level 0–9 slots, epic spells and innate powers. Divine rank grants +'+r+' to attacks, saves, skill/ability and caster-level checks; a natural 1 is not an automatic miss or failed save at rank 1+. Domain powers remain unassigned.</p>'+(has(s,'salient-auto-quicken')?'<p class="muted small">Automatic Metamagic (Wizard): optional Quicken, Maximize and Empower on eligible spells without higher-level slots. Normal casting restrictions apply. Record selections in preparation notes; damage and action adjudication remain manual. Does not modify Alter Reality.</p>':'')+
 (enabled?'<div class="form-grid"><label class="form-field full">Known spell<select id="divine-spell">'+known.map(x=>'<option value="'+escape(x.id)+'">L'+x.level+' · '+escape(x.name)+'</option>').join('')+'</select></label><label class="form-field">Slot level<select id="divine-slot">'+levels.filter(x=>count(s,x.level)<x.total).map(x=>'<option value="'+x.level+'">'+x.level+' ('+(x.total-count(s,x.level))+' free)</option>').join('')+'</select></label><label class="form-field">Metamagic / preparation note<input id="divine-notes" maxlength="240" placeholder="e.g. Quickened Time Stop"></label></div><p class="muted small">Choose an adequate slot and verify metamagic feats and cost; this tracker does not grant feats. The displayed DC uses base spell level (Heighten adjudicated separately). Higher slots do not change the catalogue or require a specialist spell.</p><button type="button" class="btn btn-outline" data-divine-action="prepare" '+(!levels.some(x=>count(s,x.level)<x.total)||!known.length?'disabled':'')+'>Prepare in divine slot</button><div style="margin-top:12px">'+rows+'</div>':'')+
 (alter?'<hr><h3>Alter Reality · at will</h3><p class="muted small">Standard action; save DC '+(20+r+cha)+'. No prepared slot, material or XP expenditure. Duplicate any spell through 9th level, including spells outside the spellbook. Record effects manually; metamagic requires rest and does not quicken this ability.</p><div class="form-grid"><label class="form-field full">Replicated spell<input id="divine-ar-name" maxlength="120" placeholder="Moment of Prescience"></label><label class="form-field">Base spell level<select id="divine-ar-level">'+Array.from({length:10},(_,i)=>'<option value="'+i+'">'+i+'</option>').join('')+'</select></label><label class="form-field">Metamagic levels added<input id="divine-ar-meta" type="number" min="0" max="30" value="0"></label></div><button class="btn btn-outline" type="button" data-divine-action="replicate">Record Alter Reality use</button><p class="muted small">Outstanding divine rest: '+d.restRounds+' rounds. During strenuous activity before rest is fulfilled, apply the published restrictions manually. Permanence and creation require separate adjudication.</p><div class="form-grid"><label class="form-field">Rounds<input id="divine-rest-input" type="number" min="1" max="999999" value="1"></label></div><div class="button-row"><button type="button" class="btn btn-outline" data-divine-action="rest">Record completed rest</button><button type="button" class="btn btn-outline" data-divine-action="add-rest">Record additional adjudicated rest</button></div><details><summary>Recent divine use log</summary><p style="white-space:pre-wrap">'+escape(d.log.join('\n')||'No uses recorded.')+'</p></details>':'');
 for(const [key,id] of Object.entries({spell:'divine-spell',slot:'divine-slot',notes:'divine-notes',ar:'divine-ar-name',arLevel:'divine-ar-level',arMeta:'divine-ar-meta',rest:'divine-rest-input'})){
  const el=panel.querySelector('#'+id);if(el&&before[key]!==undefined){if(el.tagName!=='SELECT'||[...el.options].some(o=>o.value===before[key]))el.value=before[key];}
 }
 panel.onclick=e=>{
  const b=e.target.closest('[data-divine-action]');if(!b)return;const action=b.dataset.divineAction;const val=id=>panel.querySelector('#'+id)?.value;
  if(action==='prepare'){
   const sp=s.spells.find(x=>x.id===val('divine-spell')),l=Number(val('divine-slot'));
   if(!enabled||!sp||count(s,l)>=capacity(s,score,l))return;
   d.prepared.push({id:uid(),spellId:sp.id,name:sp.name,baseLevel:sp.level,slotLevel:l,notes:clean(val('divine-notes'),240),used:false});
  }else if(action==='cast'||action==='remove'){
   const item=d.prepared.find(x=>x.id===b.dataset.key);if(!item||!enabled)return;
   if(action==='remove'){if(item.used)return;d.prepared=d.prepared.filter(x=>x!==item);}
   else {if(item.used){if(!confirm('Undo this recorded cast?'))return;}else if(remaining(s,score,item.slotLevel)<1||!s.spells.some(x=>x.id===item.spellId&&x.level===item.baseLevel))return;item.used=!item.used;}
  }else if(action==='replicate'){
   const n=clean(val('divine-ar-name'),120).trim(),l=int(val('divine-ar-level'),0,9),m=int(val('divine-ar-meta'),0,30);
   if(!alter||!n){notify('Enter the spell to replicate.');return;}if(m&&d.restRounds){notify('Complete outstanding divine rest before another rest-requiring use.');return;}
   d.restRounds+=m;d.log.unshift(n+' (L'+l+', DC '+(20+r+cha)+(m?', '+m+' rounds rest':'')+')');panel.querySelector('#divine-ar-name').value='';
  }else if(action==='rest'||action==='add-rest'){
   const n=int(val('divine-rest-input'),1,999999,1);
   if(action==='add-rest'&&d.restRounds){notify('Resolve outstanding divine rest first.');return;}
   d.restRounds=action==='rest'?Math.max(0,d.restRounds-n):n;
   d.log.unshift((action==='rest'?'Completed ':'Required ')+n+' rounds of divine rest.');
  }else return;
  d.log=d.log.slice(0,60);save();refresh();
 };
}
window.GRIMOIRE_DIVINE={MARK,ASMODEUS_MARK,RELIC_MARK,L27_MARK,L28_MARK,advance27,advance28,advanceRank10,imperium,equipImperium,rank,has,focus,skillFocus,slots,normalize,normalizeEntries,migrate,postAsmodeus,capacity,count,remaining,render};
})();
