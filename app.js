/* Malzareth's Grimoire v1.0 — vanilla JavaScript, no dependencies or trackers. */
(() => {
  'use strict';
  const STORAGE_KEY = 'ashen-crown-grimoire-v1';
  const MAX_LEVEL = 9;
  // Legacy copies omit slotLevel: they occupy the spell's own circle.
  function normalizeSlotLevel(value, base){
    return Number.isInteger(value)&&value>=base&&value<=MAX_LEVEL?value:base;
  }
  function preparedSlot(copy,spells){
    const spell=spells.find(s=>s.id===copy.spellId);
    return spell?normalizeSlotLevel(copy.slotLevel,spell.level):null;
  }
  function slotOverride(slot,base){return slot===base?{}:{slotLevel:slot};}
  const DATA_VERSION = 36;
  const divine=window.GRIMOIRE_DIVINE;
  const divineRank=s=>divine?.rank(s)||0;
  const focusBonus=(s,school)=>divine?divine.focus(s,school):(school==='Necromancy'?s.necroBonus:0);


  const courtTranscriptionMark="AC-COURT-TRANSCRIPTION-1";
  const courtTranscriptionJournal="AC-COURT-TRANSCRIPTION-1: 25 eligible candidate spells from seven Shattered Court books, 144 pages before local deduplication. 36 already catalogued, 4 prohibited. Campaign study/copy convention 32h/spell; 800 subjective hours, 160 hours (6 days 16h) outside at 5:1. No ink/access fees assumed with Blessed Book; verify remaining physical page capacity. Original books and 24 scrolls retained; no spell preparations, HP, XP or daily resources modified by migration.";
  function transcribeCourt(spells,sheet){
    const rows=window.COURT_TRANSCRIPTIONS;
    if(!Array.isArray(rows)||rows.length!==25)return false;
    const key=n=>String(n).toLowerCase().replace(/[^a-z0-9]/g,'');
    for(const r of rows){
      const existing=spells.find(s=>Number(s.level)===r.level&&key(s.name)===key(r.name));
      if(!existing)spells.push(normalizeSpell(r));
      else for(const k of ['school','casting','components','range','target','duration','save','sr','description','detailsSource'])if(!existing[k])existing[k]=r[k];
    }
    const books=sheet?.inventory?.find(x=>x.id==='court-books');
    if(books&&!String(books.notes).includes(courtTranscriptionMark))books.notes=courtTranscriptionMark+': Eligible spells learned; duplicate copies not required. Original seven books retained for study; physical Blessed Book page capacity to verify.';
    if(Array.isArray(sheet?.audit)&&!sheet.audit.some(x=>String(x).includes(courtTranscriptionMark)))sheet.audit.unshift(courtTranscriptionJournal);
    return true;
  }
  const courtMark='AC-SHATTERED-COURT-1';
  const courtJournal="AC-SHATTERED-COURT-1: Gate -1000 XP; encounter and objective award +12840 XP; final Malzareth 294339/300000 XP at level 24. Net liquid proceeds 1840395 gp: national treasury +651260, unallocated checkpoint 1868891 gp; personal demiplane +662375; Valaxareth +326760; Shattered Court operations +200000. Separate accounts; never add these to treasury again. Seven spellbooks and 24 scrolls retained, transcription pending; 50 research volumes to library; workshop, industrial stockpiles and armoury retained. Project Dominion and golem research delegated; no new crafting expenditure. Vharzagon recruitment and six satellite holdings pending. Party max HP and XP: Vara 373/280942; Sylrissa 256/282742; Voss 283/280242. Last combat state before healing: Malzareth HP169/204, temp HP0, staff31/50, soul trap4/8, inspiration2/3, Belt of Battle1/3, Moment of Prescience unused. No automatic resource consumption or rest; reconcile local counters before next expedition.";
  const courtInventory=[{"id":"court-books","name":"Shattered Court spellbooks (seven volumes)","qty":7,"category":"Book / document","location":"Demiplane / vault","valueGp":null,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Seven recovered original books. Pending RAW school/level check, duplicate audit and Meridian transcription. No spells learned yet."},{"id":"court-scroll-greater-dispel-magic","name":"Scroll of Greater Dispel Magic","qty":3,"category":"Consumable","location":"Demiplane / vault","valueGp":null,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Retained recovered scroll; caster level and component valuation not yet audited."},{"id":"court-scroll-dimension-door","name":"Scroll of Dimension Door","qty":3,"category":"Consumable","location":"Demiplane / vault","valueGp":null,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Retained recovered scroll; caster level and component valuation not yet audited."},{"id":"court-scroll-teleport","name":"Scroll of Teleport","qty":3,"category":"Consumable","location":"Demiplane / vault","valueGp":null,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Retained recovered scroll; caster level and component valuation not yet audited."},{"id":"court-scroll-true-seeing","name":"Scroll of True Seeing","qty":2,"category":"Consumable","location":"Demiplane / vault","valueGp":null,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Retained recovered scroll; caster level and component valuation not yet audited."},{"id":"court-scroll-greater-invisibility","name":"Scroll of Greater Invisibility","qty":2,"category":"Consumable","location":"Demiplane / vault","valueGp":null,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Retained recovered scroll; caster level and component valuation not yet audited."},{"id":"court-scroll-disintegrate","name":"Scroll of Disintegrate","qty":2,"category":"Consumable","location":"Demiplane / vault","valueGp":null,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Retained recovered scroll; caster level and component valuation not yet audited."},{"id":"court-scroll-stoneskin","name":"Scroll of Stoneskin","qty":2,"category":"Consumable","location":"Demiplane / vault","valueGp":null,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Retained recovered scroll; caster level and component valuation not yet audited."},{"id":"court-scroll-greater-planar-binding","name":"Scroll of Greater Planar Binding","qty":2,"category":"Consumable","location":"Demiplane / vault","valueGp":null,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Retained recovered scroll; caster level and component valuation not yet audited."},{"id":"court-scroll-greater-teleport","name":"Scroll of Greater Teleport","qty":2,"category":"Consumable","location":"Demiplane / vault","valueGp":null,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Retained recovered scroll; caster level and component valuation not yet audited."},{"id":"court-scroll-dimensional-lock","name":"Scroll of Dimensional Lock","qty":1,"category":"Consumable","location":"Demiplane / vault","valueGp":null,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Retained recovered scroll; caster level and component valuation not yet audited."},{"id":"court-scroll-gate","name":"Scroll of Gate","qty":1,"category":"Consumable","location":"Demiplane / vault","valueGp":null,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Retained recovered scroll; caster level and component valuation not yet audited."},{"id":"court-scroll-soul-bind","name":"Scroll of Soul Bind","qty":1,"category":"Consumable","location":"Demiplane / vault","valueGp":null,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Retained recovered scroll; caster level and component valuation not yet audited."}];
  function recordCourt(sheet){
    if(!sheet?.currency||!Array.isArray(sheet.inventory)||Number(sheet.identity?.characterLevel)!==24)return false;
    const c=sheet.currency,id=sheet.identity;
    if(String(c.notes||'').includes(courtMark)||sheet.audit?.some(x=>typeof x==='string'&&x.includes(courtMark)))return true;
    const warnings=[],xp=Number(id.xp),gp=Number(c.gp);
    if([282499,281499,294339].includes(xp))id.xp=294339;
    else warnings.push('Local XP '+id.xp+' preserved; checkpoint 294339, review.');
    id.xpNext=300000;
    id.xpNote='Shattered Court: 282499 - 1000 Gate + 12840 = 294339. '+warnings.join(' ');
    if([1217631,1868891].includes(gp))c.gp=1868891;
    else warnings.push('Local cash '+c.gp+' preserved; national checkpoint 1868891, review.');
    for(const item of courtInventory)if(!sheet.inventory.some(x=>x.id===item.id))sheet.inventory.push({...item});
    const note=courtJournal+(warnings.length?' REVIEW: '+warnings.join(' '):'');
    c.notes=(note+'\n'+String(c.notes||'')).slice(0,2000);
    if(Array.isArray(sheet.audit))sheet.audit.unshift(note);
    return true;
  }
  const meridianDowntimeMark='AC-MERIDIAN-DOWNTIME-1';
  const meridianDowntimeJournal='AC-MERIDIAN-DOWNTIME-1: +6,000 XP (282,499/300,000); appraised loot sold at full price 175,325 gp; 150,000 gp allocated to Meridian fortification, research and transport (not additional expenditure). Campaign spendable checkpoint 1,217,631 gp; reserve separate. Recovered books transcribed using 5:1 chamber; 27 candidate spells, deduplicated; prohibited Evocation not copied. Annex security and expedition deployment authorised; permanent teleportation links commissioned, not yet completed. Private anchor location intentionally omitted.';
  const maerovanReady=Array.isArray(window.MAEROVAN_ACQUISITIONS)&&window.MAEROVAN_ACQUISITIONS.length===27;
  const maerovanKey=n=>String(n).toLowerCase().replace(/[^a-z0-9]/g,'').replace(/^otilukes/,'');
  function addMaerovan(spells){
    if(!maerovanReady)return false;
    for(const r of window.MAEROVAN_ACQUISITIONS){
      const old=spells.find(s=>Number(s.level)===r.level&&maerovanKey(s.name)===maerovanKey(r.name));
      if(!old)spells.push(normalizeSpell(r));
      else{if(!['spellbook','cyst'].includes(old.status))old.status='spellbook';for(const k of ['school','casting','components','range','target','duration','save','sr','description','detailsSource'])if(!old[k]||k==='description'&&/^Consult .+ for this spell/.test(old[k]))old[k]=r[k];}
    }
    return true;
  }
  function recordMeridianDowntime(sheet){
    if(!sheet?.currency||!Array.isArray(sheet.inventory)||Number(sheet.identity?.characterLevel)!==24)return false;
    const c=sheet.currency;if(String(c.notes||'').includes(meridianDowntimeMark))return true;
    let proceeds=0;
    for(const x of sheet.inventory.filter(x=>x.id.startsWith('meridian-sale-'))){
      if(x.qty>0){proceeds+=x.qty*Number(x.valueGp||0);x.qty=0;x.equipped=false;x.location='Sold';}
    }
    // Respect earlier individual sale confirmations. Exact final checkpoint is never charged twice.
    const before=Number(c.gp||0);if(before!==1217631)c.gp=before+proceeds-150000;
    // Preserve local edits; add the campaign award exactly once; don't overwrite a later XP value.
    const xp=Number(sheet.identity.xp);if(xp===276499)sheet.identity.xp=282499;else if(xp!==282499)sheet.identity.xp=xp+6000;
    sheet.identity.xpNext=300000;sheet.identity.xpNote='Meridian expedition +6,000 XP; campaign checkpoint 282,499 / 300,000. Local later adjustments preserved.';
    for(const x of sheet.inventory){if(x.id==='meridian-books'){x.location='Demiplane / vault';x.notes=x.notes.replace('Not yet learned or transcribed.','Eligible spells transcribed; prohibited spells retained for scholars.');}if(x.id==='meridian-archive'){x.location='Meridian Annex / secure archive';}if(x.id==='meridian-mirror'||x.id==='meridian-tokens'){x.location='Demiplane / vault';x.equipped=false;}if(x.id==='meridian-prism'){x.location='Carried / research';}}
    const delta=' Local sale credit: '+proceeds+' gp; previous local cash '+before+' gp; resulting '+c.gp+' gp. Review if not matching campaign checkpoint; war reserve unchanged.';
    c.notes=(meridianDowntimeJournal+delta+'\n'+String(c.notes||'')).slice(0,2000);if(Array.isArray(sheet.audit))sheet.audit.unshift(meridianDowntimeJournal+delta);
    return true;
  }

  const meridianRows = [{"id":"meridian-staff-power","name":"Staff of Power (+2 quarterstaff)","category":"Staff / wand","location":"Wielded / primary weapon","qty":1,"valueGp":null,"weightLb":null,"charges":31,"maxCharges":50,"equipped":true,"certainty":"recent-session","notes":"31/50 finite charges. CL 15; use wielder's higher CL and relevant feats/ability. +2 luck AC and saves while wielded. UMD DC 20 for banned Evocation/Enchantment powers. Smite: 1 charge, free action, double damage for 1 round. Retributive strike destroys staff; not an ordinary power. Former Spellblade scythe retained; its targeted GDM protection requires wielding it.","recharge":"finite"},{"id":"meridian-books","name":"Maerovan's spellbooks (three volumes)","category":"Spellbook","location":"Carried / demiplane deposit pending","qty":1,"valueGp":null,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Spellbooks recovered from Maerovan (three volumes). Not yet learned or transcribed. Level 1: Alarm, Expeditious Retreat, Feather Fall, True Strike, Comprehend Languages. 2: Detect Thoughts, Rope Trick, Alter Self, Knock, Resist Energy, Web. 3: Arcane Sight, Tongues, Protection from Energy, Slow, Phantom Steed. 4: Stoneskin, Polymorph, Solid Fog, Scrying, Resilient Sphere (Evocation), Sending (Evocation). 5: Permanency, Telekinesis, Lesser Planar Binding. 6: Antimagic Field, True Seeing, Contingency (Evocation), Move Earth, Flesh to Stone. Already catalogued higher spells: Greater Teleport, Greater Arcane Sight, Spell Turning, Maze, Temporal Stasis, Dimensional Lock. Check local book for duplicates. Blessed Book eliminates ink cost."},{"id":"meridian-prism","name":"Netherese field calibration key","category":"Research artifact","location":"Carried / expedition","qty":1,"valueGp":null,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Six rotating bands (three rotate independently); measures and redistributes magic, possible authentication; third anchor temporally unstable; fourth signal from another temporal state. Retained for Engine investigation; not sold."},{"id":"meridian-archive","name":"Netherese expedition archive (17 journals and maps)","category":"Research","location":"Carried / demiplane deposit pending","qty":1,"valueGp":null,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Thessara's expedition records; seven sites, three unexcavated; research on mythallars, regional fields, planar containment; Custodian references."},{"id":"meridian-mirror","name":"Shadovar communication mirror and detached recipient plate","category":"Research artifact","location":"Carried / demiplane deposit pending","qty":1,"valueGp":null,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Disconnected; plate removed; keep separate and covered. Not appraised or sold."},{"id":"meridian-tokens","name":"Recovered alarm tokens (network disabled)","category":"Research artifact","location":"Carried / demiplane deposit pending","qty":9,"valueGp":null,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Nine portable tokens; twelve fixed markers disabled at encampment. Not appraised."},{"id":"meridian-sale-ring-wiz","name":"Ring of Wizardry III","category":"Magic item","location":"Carried / demiplane deposit pending / sale authorised","qty":1,"valueGp":70000,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Unit value; authorised sale at campaign full price. Not yet sold; no cash credited until sale completed."},{"id":"meridian-sale-ring-prot","name":"Ring of Protection +4","category":"Magic item","location":"Carried / demiplane deposit pending / sale authorised","qty":1,"valueGp":32000,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Unit value; authorised sale at campaign full price. Not yet sold; no cash credited until sale completed."},{"id":"meridian-sale-amulet","name":"Amulet of Natural Armour +4","category":"Magic item","location":"Carried / demiplane deposit pending / sale authorised","qty":1,"valueGp":32000,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Unit value; authorised sale at campaign full price. Not yet sold; no cash credited until sale completed."},{"id":"meridian-sale-robe","name":"Robe of Arcane Might (Transmutation)","category":"Magic item","location":"Carried / demiplane deposit pending / sale authorised","qty":1,"valueGp":21000,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Unit value; authorised sale at campaign full price. Not yet sold; no cash credited until sale completed."},{"id":"meridian-sale-scroll-gdm","name":"Scroll of Greater Dispel Magic","category":"Consumable","location":"Carried / demiplane deposit pending / sale authorised","qty":2,"valueGp":1650,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Unit value; authorised sale at campaign full price. Not yet sold; no cash credited until sale completed."},{"id":"meridian-sale-scroll-gt","name":"Scroll of Greater Teleport","category":"Consumable","location":"Carried / demiplane deposit pending / sale authorised","qty":1,"valueGp":2275,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Unit value; authorised sale at campaign full price. Not yet sold; no cash credited until sale completed."},{"id":"meridian-sale-scroll-disintegrate","name":"Scroll of Disintegrate","category":"Consumable","location":"Carried / demiplane deposit pending / sale authorised","qty":1,"valueGp":1650,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Unit value; authorised sale at campaign full price. Not yet sold; no cash credited until sale completed."},{"id":"meridian-sale-scroll-amf","name":"Scroll of Antimagic Field","category":"Consumable","location":"Carried / demiplane deposit pending / sale authorised","qty":1,"valueGp":1650,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Unit value; authorised sale at campaign full price. Not yet sold; no cash credited until sale completed."},{"id":"meridian-sale-scroll-ad","name":"Scroll of Analyze Dweomer","category":"Consumable","location":"Carried / demiplane deposit pending / sale authorised","qty":1,"valueGp":1650,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Unit value; authorised sale at campaign full price. Not yet sold; no cash credited until sale completed."},{"id":"meridian-sale-pot-csw","name":"Potion of Cure Serious Wounds","category":"Consumable","location":"Carried / demiplane deposit pending / sale authorised","qty":2,"valueGp":750,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Unit value; authorised sale at campaign full price. Not yet sold; no cash credited until sale completed."},{"id":"meridian-sale-pot-fly","name":"Potion of Fly","category":"Consumable","location":"Carried / demiplane deposit pending / sale authorised","qty":2,"valueGp":750,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Unit value; authorised sale at campaign full price. Not yet sold; no cash credited until sale completed."},{"id":"meridian-sale-gems","name":"Maerovan's gemstones (lot)","category":"Valuables","location":"Carried / demiplane deposit pending / sale authorised","qty":1,"valueGp":6800,"weightLb":null,"charges":null,"maxCharges":null,"equipped":false,"certainty":"recent-session","notes":"Unit value; authorised sale at campaign full price. Not yet sold; no cash credited until sale completed."}];
  const meridianMark='AC-MERIDIAN-LOOT-1';
  const meridianJournal='AC-MERIDIAN-LOOT-1: Maerovan loot. Staff of Power equipped, 31/50 finite charges. Spellblade scythe retained as backup (protection only while wielded). 12,800 gp coins recovered; sale authorised for 175,325 gp of other appraised goods, pending actual sale. No sale proceeds credited. Books, prism, archive and disconnected mirror retained. Storage destinations pending actual deposit.';
  function recordMeridian(sheet){
    if(!sheet?.currency||!Array.isArray(sheet.inventory))return false;
    const c=sheet.currency, recorded=String(c.notes||'').includes(meridianMark);
    if(recorded)return true;
    for(const row of meridianRows)if(!sheet.inventory.some(x=>x.id===row.id))sheet.inventory.push(structuredClone(row));
    for(const x of sheet.inventory)if(/spellblade scythe/i.test(x.name)&&x.id!=='meridian-staff-power'){x.equipped=false;x.location='Carried / backup weapon';}
    c.gp=Number(c.gp||0)+12800;
    c.notes=(meridianJournal+'\n'+String(c.notes||'')).slice(0,2000);
    if(Array.isArray(sheet.audit))sheet.audit.unshift(meridianJournal);
    return true;
  }
  const PREFIGHT_NAMES = ['Mirror Image','Heroics','Wall of Stone','Greater Blink','Dimension Jumper','Disintegrate','Planar Binding','Freezing Fog'];
  const LEVEL13_NAMES = ['Waves of Exhaustion','Greater Teleport','Sword of Darkness'];
  const LEVEL19_CATALOG = ['Plague of Undead','Gate'];
  const NEW_NINTH_CATALOG = ['Absorption','Reaving Dispel','Effulgent Epuration','Teleportation Circle','Astral Projection','Shapechange',"Mage's Disjunction"];
  const LEVEL18_CATALOG = ['Earth bind','Fly','Ray reflection','Assay spell resistance','Dimension anchor','Ray Deflection',
    'Greater Dispel Magic','Magnificent Mansion','Energy Immunity','Whirling Blade','Wraithstrike',
    'Awaken Undead','Limited Wish','Greater Planar Binding','Avascular Mass','Wish','Time Stop','Foresight','Unname'];
  const NEW_CYST_NAMES = new Set(['Necrotic Awareness','Necrotic Burst','Necrotic Eruption','Necrotic Tumor','Necrotic Empowerment','Necrotic Termination']);
  const defaults = window.STARTER_SPELLS || [];
  const FIFTH_NAMES = ["Spiritwall","Night's Caress","Baleful Polymorph","Vulnerability","Cloudkill","Shadow Evocation","Passwall","Fabricate","Prying Eyes","Telepathic Bond","Contact Other Plane","Xorn Movement","Break Enchantment","Dismissal","Greater Dimension Door"];
  const fifthReady = FIFTH_NAMES.every(name=>defaults.some(s=>s.level===5&&s.name===name&&s.status==='spellbook'&&s.description&&s.detailsSource));
  const fifthJournal = "Fifth-circle purchase AC-2026-11-30: 15 wizard spells acquired at 250 gp each (3,750 gp total), via spellbook access and Boccob's Blessed Book; no ink charge. Known, not prepared. No spell slots, XP or daily resources spent.";
  const fifthKey = n=>{const k=String(n).toLowerCase().replace(/[^a-z0-9]/g,'');return k==='dimensiondoorgreater'?'greaterdimensiondoor':k==='rarystelepathicbond'?'telepathicbond':k;};
  function addFifthCircle(spells){
    if(!fifthReady)return;
    for(const name of FIFTH_NAMES){
      const starter=defaults.find(s=>s.level===5&&s.name===name);
      const old=spells.find(s=>s.level===5&&fifthKey(s.name)===fifthKey(name));
      if(!old)spells.push(normalizeSpell(starter));
      else for(const field of ['school','source','detailsSource','casting','components','range','target','duration','save','sr','description','notes'])if(!old[field]||field==='description'&&/^Consult .+ for this spell/.test(old[field]))old[field]=starter[field];
    }
  }
  function recordFifthPurchase(sheet){
    if(!sheet?.currency)return 'Cash balance not available; record the 3,750 gp debit in the campaign ledger.';
    const c=sheet.currency, mark='AC-2026-11-30';
    if(String(c.notes||'').includes(mark))return 'Purchase already recorded in currency notes.';
    const gp=Number(c.gp);
    const result=Number.isFinite(gp)&&gp>=3750?(c.gp=gp-3750,'3,750 gp deducted from the locally recorded gp balance.'):'Local gp balance insufficient or unavailable; debit requires ledger reconciliation.';
    c.notes=(mark+': '+result+' War reserve unchanged.\n'+String(c.notes||'')).slice(0,2000);
    if(Array.isArray(sheet.audit)&&!sheet.audit.some(x=>String(x).includes(mark)))sheet.audit.unshift(fifthJournal+' '+result);
    return result;
  }
  const sheetModel=window.SHEET_MODEL;
  const spellReference=window.SPELL_REFERENCES;
  const spellTagger=window.SPELL_TAGS;
  const slotRules = window.SPELL_SLOT_RULES;
  const calcSlots = (score,level) => slotRules
    ? slotRules.calculate(score,level,true)
    : {entries:[],totals:[...(window.DEFAULT_SLOTS||[5,8,8,7,6,6,5]),0,0,0]};
  // Only mark a save migrated when the newly deployed default catalog is
  // actually present. This prevents a mixed old/new PWA cache from falsely
  // recording a successful migration without adding the spells.
  const completeCystDefaults = [...NEW_CYST_NAMES].every(name =>
    defaults.some(s => s.status === 'cyst' && s.name === name)
  );
  const completeLevel13Defaults = LEVEL13_NAMES.every(name=>defaults.some(s=>s.name===name&&s.level===7)) && sheetModel?.createDefault()?.identity.characterLevel>=13;
  const completePrefightDefaults = PREFIGHT_NAMES.every(name=>defaults.some(s=>s.name===name && s.status==='spellbook'));
  const completeLevel18Defaults = LEVEL18_CATALOG.every(name=>defaults.some(s=>s.name===name && s.status==='spellbook'))
    && sheetModel?.createDefault()?.identity.characterLevel>=18;
  const completeLevel19Defaults = LEVEL19_CATALOG.every(name=>defaults.some(s=>s.name===name && s.level===9 && s.status==='spellbook'))
    && sheetModel?.createDefault()?.identity.characterLevel>=19 && !!window.LEVEL19_JOURNAL;
  const completePostMarquisDefaults = ['ring-spell-battle','staff-necromancy','rod-quicken-greater','rod-maximize-normal','rod-keychains'].every(id=>
    sheetModel?.createDefault()?.inventory?.some(x=>x.id===id))
    && sheetModel?.createDefault()?.currency?.notes?.includes('After the Marquis');
  const completeHolderPurchaseDefaults = sheetModel?.createDefault()?.inventory?.some(x=>x.id==='wand-bracelet'&&x.valueGp===12000)
    && sheetModel?.createDefault()?.inventory?.some(x=>x.id==='rod-keychains'&&x.qty===2&&x.valueGp===12000)
    && sheetModel?.createDefault()?.currency?.gp===660070;
  const completeLevel20Defaults = sheetModel?.createDefault()?.identity?.characterLevel===20
    && sheetModel?.createDefault()?.features?.some(x=>x.id==='martial-arcanist');
  const completeFreedomDefault=defaults.some(s=>s.name==='Freedom'&&s.level===9&&s.status==='spellbook'&&!!s.description)
    && sheetModel?.createDefault()?.inventory?.some(x=>x.id==='scroll-freedom-reserve')
    && sheetModel?.createDefault()?.inventory?.some(x=>x.id==='oil-bless-weapon');
  const completeNewNinthDefaults = NEW_NINTH_CATALOG.every(name=>defaults.some(s=>s.name===name && s.level===9 && s.status==='spellbook' && !!s.description))
    && sheetModel?.createDefault()?.inventory?.some(x=>x.id==='jade-shapechange-circlet');
  const completeEquipmentDefaults = sheetModel?.createDefault()?.inventory?.some(x=>x.id==='orange-prism-ioun-stone')
    && sheetModel?.createDefault()?.combat?.saveResistance===5;
  // Only migrate after the entire added spell-catalog script has loaded;
  // protects installed phones with a transient mixed PWA cache.
  const completeLevel78Research = window.RESEARCH_ARCHIVE78?.revision===2
    && window.RESEARCH_ARCHIVE78.verified===true
    && Number(window.RESEARCH_ARCHIVE78.added)>=120
    && defaults.some(s=>s.id==='research-7-banishment')
    && defaults.some(s=>s.id==='research-7-ice-castle')
    && defaults.some(s=>s.id==='research-8-greater-celerity')
    && !defaults.some(s=>window.RESEARCH_ARCHIVE78.invalidIds.includes(s.id));
  const completeSpellDetails = window.SPELL_DETAIL_AUDIT?.revision===2
    && window.SPELL_DETAIL_AUDIT.coreEntries>=80
    && window.SPELL_DETAIL_AUDIT.originalSupplements>=90
    && defaults.some(s=>s.name==='Mind Blank' && !!s.range && !!s.target && !!s.sr)
    && defaults.some(s=>s.name==='Fimbulwinter' && !!s.description)
    && window.SPELL_FACT_AUDIT?.revision===2
    && Number(window.SPELL_FACT_AUDIT.matched)>=200
    && defaults.some(s=>s.name==='Ice Castle' && !!s.casting && !!s.target && !!s.duration);
  const catalogueReady = completeCystDefaults && completeLevel13Defaults && completePrefightDefaults
    && completeLevel18Defaults && completeLevel19Defaults && completeLevel20Defaults && completeEquipmentDefaults && completePostMarquisDefaults && completeHolderPurchaseDefaults && completeLevel78Research && completeSpellDetails
    && spellTagger?.revision===1 && completeNewNinthDefaults && completeFreedomDefault && !!sheetModel?.equipProcurement;
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => [...document.querySelectorAll(sel)];
  const esc = (value = '') => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const uid = () => (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : `local-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const labelLevel = (l) => Number(l)===0 ? 'Cantrip' : `${l}${({1:'st',2:'nd',3:'rd'}[l] || 'th')} circle`;
  const statusLabels = {spellbook:'Spellbook',cyst:'Mother Cyst'};
  const byName = (name) => state.spells.find(s => s.name === name);
  // Factotum encounter and day ledger; no wizard slots or action points.
  const FACTOTUM_SKILLS=[["concentration","Concentration",23],["craft","Craft (any)",0],["decipher-script","Decipher Script",18],["knowledge-arcana","Knowledge (arcana)",23],["knowledge-architecture","Knowledge (architecture & engineering)",2],["knowledge-dungeoneering","Knowledge (dungeoneering)",2],["knowledge-geography","Knowledge (geography)",1],["knowledge-history","Knowledge (history)",10],["knowledge-local","Knowledge (local)",9],["knowledge-nature","Knowledge (nature)",1],["knowledge-nobility","Knowledge (nobility & royalty)",12],["knowledge-religion","Knowledge (religion)",4],["knowledge-planes","Knowledge (the planes)",20],["profession","Profession (any)",0],["spellcraft","Spellcraft",23],["appraise","Appraise",0],["balance","Balance",0],["bluff","Bluff",4],["climb","Climb",0],["diplomacy","Diplomacy",0],["disable-device","Disable Device",0],["disguise","Disguise",0],["escape-artist","Escape Artist",0],["gather-information","Gather Information",0],["forgery","Forgery",0],["heal","Heal",0],["handle-animal","Handle Animal",0],["hide","Hide",0],["intimidate","Intimidate",19],["jump","Jump",0],["listen","Listen",0],["move-silently","Move Silently",0],["open-lock","Open Lock",0],["perform","Perform (any)",0],["ride","Ride",0],["search","Search",0],["sense-motive","Sense Motive",0],["sleight-of-hand","Sleight of Hand",3],["spot","Spot",0],["survival","Survival",0],["swim","Swim",0],["tumble","Tumble",0],["use-rope","Use Rope",0],["use-magic-device","Use Magic Device",4],["truespeak","Truespeak",7]];
  const FACTOTUM_CANTRIPS=["Acid Splash","Arcane Mark","Dancing Lights","Daze","Detect Magic","Detect Poison","Disrupt Undead","Flare","Ghost Sound","Light","Mage Hand","Mending","Message","Open/Close","Prestidigitation","Ray of Frost","Read Magic","Resistance","Touch of Fatigue"];
  const FACTOTUM_FIRST=["Alarm","Endure Elements","Hold Portal","Protection from Chaos","Protection from Evil","Protection from Good","Protection from Law","Shield","Grease","Mage Armor","Mount","Obscuring Mist","Summon Monster I","Unseen Servant","Comprehend Languages","Detect Secret Doors","Detect Undead","Identify","True Strike","Charm Person","Hypnotism","Sleep","Burning Hands","Magic Missile","Shocking Grasp","Color Spray","Disguise Self","Magic Aura","Silent Image","Ventriloquism","Cause Fear","Chill Touch","Ray of Enfeeblement","Animate Rope","Enlarge Person","Erase","Expeditious Retreat","Feather Fall","Jump","Magic Weapon","Reduce Person","Benign Transposition","Nerveskitter","Backbiter","Ray of Clumsiness","Swift Expeditious Retreat","Critical Strike","Golem Strike"];
  const FACTOTUM_SECOND=['Alter Self','Blur','Bull’s Strength','Cat’s Grace','Darkvision','Detect Thoughts','Eagle’s Splendor','False Life','Fox’s Cunning','Glitterdust','Invisibility','Knock','Levitate','Mirror Image','Owl’s Wisdom','Protection from Arrows','Resist Energy','Rope Trick','See Invisibility','Spider Climb','Web','Whispering Wind'];
  const FACTOTUM_THIRD=['Arcane Sight','Blink','Clairaudience/Clairvoyance','Dispel Magic','Displacement','Explosive Runes','Fireball','Flame Arrow','Fly','Gaseous Form','Gentle Repose','Haste','Heroism','Hold Person','Illusory Script','Invisibility Sphere','Keen Edge','Lightning Bolt','Magic Circle against Chaos','Magic Circle against Evil','Magic Circle against Good','Magic Circle against Law','Magic Weapon, Greater','Major Image','Nondetection','Phantom Steed','Protection from Energy','Ray of Exhaustion','Secret Page','Sepia Snake Sigil','Shrink Item','Sleet Storm','Slow','Stinking Cloud','Suggestion','Summon Monster III','Tongues','Vampiric Touch','Water Breathing','Wind Wall'];
  const factotumMax=l=>l>=8?3:l>=5?2:l>=3?1:0;
  const factotumSpellLevel=n=>FACTOTUM_CANTRIPS.includes(n)?0:FACTOTUM_FIRST.includes(n)?1:FACTOTUM_SECOND.includes(n)?2:FACTOTUM_THIRD.includes(n)?3:-1;
  const factotumSpellAllowed=(n,l,...others)=>factotumSpellLevel(n)>=0&&factotumSpellLevel(n)<=factotumMax(l)&&!others.includes(n)&&!(factotumSpellLevel(n)===factotumMax(l)&&others.some(x=>factotumSpellLevel(x)===factotumMax(l)));
  const factotumChoices=(l,...others)=>[...FACTOTUM_CANTRIPS,...(l>=3?FACTOTUM_FIRST:[]),...(l>=5?FACTOTUM_SECOND:[]),...(l>=8?FACTOTUM_THIRD:[])].filter(n=>factotumSpellAllowed(n,l,...others));
  function factotumLevel(sheet){const m=String(sheet?.identity?.characterClass||'').match(/\bFactotum\s+(\d+)\b/i);return m?Number(m[1]):0;}
  function normalizeFactotum(raw){
    const x=raw&&typeof raw==='object'?raw:{};
    const used=Array.isArray(x.knowledgeUsed)?[...new Set(x.knowledgeUsed.filter(k=>FACTOTUM_SKILLS.some(s=>s[0]===k)))]:[];
    const choices=factotumSpellLevel(x.cantrip)>=0?x.cantrip:'';
    const log=Array.isArray(x.history)?x.history.filter(v=>v&&['insight','knowledge','dilettante','manual','defense','strike','piety','surge'].includes(v.kind)).slice(-30).map(v=>({kind:v.kind,key:String(v.key||'').slice(0,100),label:String(v.label||'').slice(0,160)})):[];
    return {spent:Math.max(0,Math.min(5,Math.trunc(Number(x.spent)||0))),knowledgeUsed:used,cantrip:choices,second:factotumSpellLevel(x.second)>=0&&x.second!==choices?x.second:'',third:factotumSpellLevel(x.third)>=0?x.third:'',fourth:factotumSpellLevel(x.fourth)>=0?x.fourth:'',history:log};
  }
  // Active effects are overlays; campaign rule: effective INT also determines automatic slot capacity. Permanent scores remain unchanged.
  function activeBuffStats(s){
    const c=s.sheet?.combat||{},b=c.buffs||{},id=s.sheet?.identity||{};
    const ab={...s.abilities,INT:Number(s.intelligence)||10},base={...ab};
    const abjurant=Number(String(id.characterClass||'').match(/Abjurant Champion\s+(\d+)/i)?.[1]||0);
    const necro=!!b.necroticEmpowerment,asc=!!b.arcaneAscendancy;
    // Recorded permanent equipped ability bonuses are +6; enhancement bonuses do not stack.
    if(necro){ab.DEX+=2;ab.WIS+=2;}
    const headEnh=s.sheet?.inventory?.some(x=>x.id==='kharazeth-headband-intellect-10'&&x.equipped&&x.qty>0)?10:6;
    ab.INT+=Math.max(0,necro?8-headEnh:0,asc?12-headEnh:0);
    if(b.sovereigntySouls)ab.CHA+=12; // recorded campaign net increase 40 → 52
    const armorBase=Number(c.armorMisc)||0,shieldBase=Number(c.shieldMisc)||0,naturalBase=Number(c.naturalArmor)||0;
    const armor=Math.max(armorBase,b.greaterMageArmor?6:0,b.vhaneArmour?20:0)-armorBase;
    const shield=Math.max(shieldBase,b.shield?4+abjurant:0)-shieldBase;
    const natural=Math.max(naturalBase,necro?8:0)-naturalBase;
    const haste=b.haste||b.blindingSpeed?1:0;
    const luck=Math.max(b.prayer?1:0,b.recitation?2:0,b.recitationSameFaith?3:0);
    const staffLuck=s.sheet?.inventory?.some(x=>x.id==='meridian-staff-power'&&x.equipped&&x.qty>0&&/^wielded/i.test(x.location))?2:0;
    const acLuck=Math.max(staffLuck,b.recitation?2:0,b.recitationSameFaith?3:0);
    const ms=Number(String(id.characterClass||'').match(/Master Specialist\s+(\d+)/i)?.[1]||0);
    const allSaves=Math.max(luck,staffLuck)+(b.minorEsoterica?ms:0);
    const fort=allSaves+(necro?4:0); // +5 competence replaces the recorded +1 Pale Green Prism.
    const ref=allSaves+haste+(b.foresight?2:0);
    const will=allSaves;
    const insightAC=b.foresight&&!id.demilichRules?Math.max(0,2-1):0; // baseline pre-template +1 insight
    const relicCL=divine?.imperium(s)?4:0;
    const cl=(Number(s.spellcastingLevel)||20)+1+(b.deathKnell?1:0)+relicCL;
    return {ab,base,armor,shield,natural,haste,acLuck,insightAC,attack:haste+luck,fort,ref,will,skillLuck:b.prayer?1:0,initiative:b.nerveskitter?5:0,foresight:!!b.foresight,cl,necroCL:cl+3,srCheck:(b.assaySR?10:0)+relicCL,relicCL,relicSR:relicCL,divineRank:divineRank(s),casterLevelCheckBonus:divineRank(s),necro,asc};
  }
  // The initiative panel and dice roller use the same source-based breakdown.
  function checkModifiers(s){
    const b=activeBuffStats(s),sheet=s.sheet||{},c=sheet.combat||{},id=sheet.identity||{};
    const equipped=(key,re)=>Array.isArray(sheet.inventory)&&sheet.inventory.some(x=>x.equipped&&(Number(x.qty)||0)>0&&(x.id===key||re.test(String(x.name||''))));
    const feat=(key,re)=>Array.isArray(sheet.feats)&&sheet.feats.some(x=>x.id===key||re.test(String(x.name||'')));
    const abilityMod=v=>Math.floor((Number(v)-10)/2);
    const brains=factotumLevel(sheet)>=3?Math.max(0,abilityMod(b.ab.INT)):0;
    const prism=equipped('pale-green-prism-ioun-stone',/pale green prism/i)?1:0;
    const belt=equipped('belt-of-battle',/belt of battle/i)?2:0;
    const vagabond=equipped('sandals-of-the-vagabond',/vagabond/i)?2:0;
    const improved=feat('improved-initiative',/^improved initiative$/i)?4:0;
    const superior=feat('superior-initiative',/^superior initiative$/i)?8:0;
    const featBonus=Math.max(improved,superior);
    const competence=Math.max(prism,belt),luck=vagabond;
    const known=featBonus+competence+luck;
    const legacy=Number(c.initiativeMisc);
    // Historical app used 4, 6 or 8 as aggregate feat/gear totals. Rebuild
    // those from equipped items, not the stale aggregate. Preserve unusual
    // totals as an explicit override until the player edits the adjustment.
    const override=Number.isFinite(legacy)&&![4,6,8].includes(legacy);
    const legacyAdjustment=override?legacy-known:0;
    const manual=Number(s.skillOverrides?.initiative?.extra)||0;
    const dex=abilityMod(b.ab.DEX),nerveskitter=b.initiative;
    const divine=divineRank(s),total=dex+brains+known+legacyAdjustment+manual+nerveskitter+divine;
    return {dex,brains,prism,belt,vagabond,featBonus,competence,luck,legacyAdjustment,manual,nerveskitter,divine,total,override};
  }
  // Asmodeus's confirmed reward: one conventional wizard spell and two epic formulae.
  const ASMODEUS_GENESIS={
    id:'grant-asmodeus-genesis',name:'Genesis',level:9,school:'Conjuration',status:'spellbook',
    source:'Epic Level Handbook / 3.5 SRD; formula granted by Asmodeus',
    detailsSource:'3.5 SRD — Genesis (Sor/Wiz 9)',
    casting:'1 week (8 hours/day)',components:'V, S, M (crystalline sphere), XP (5,000 XP)',
    range:'180 ft. (see description)',target:'Effect: demiplane coterminous with the Ethereal Plane, centred on caster',
    duration:'Instantaneous',save:'None',sr:'No',
    description:'Cast on the Ethereal Plane to establish a small demiplane. Its radius increases by 1 foot per day until reaching 180 feet. Choose environmental properties such as terrain, water, atmosphere and temperature. The spell does not supply life or constructed structures. Further castings after the initial plane reaches full size increase its maximum radius by another 180 feet each.',
    notes:'Received from Asmodeus as part of the three selected formulae, 29 November 2026. Not yet cast. Each casting costs 5,000 XP; no automatic XP deduction. Time traits are not specified by the arcane SRD text; any special temporal trait requires campaign adjudication. Source: https://www.d20srd.org/srd/epic/spells/genesis.htm',
    favorite:false,tags:['utility']
  };
  function addAsmodeusGenesis(spells,normalize){
    if(spells.some(s=>Number(s.level)===9&&String(s.name).trim().toLowerCase()==='genesis'))return false;
    spells.push(normalize(ASMODEUS_GENESIS));return true;
  }
  const stateFactory = () => {
    const spells = structuredClone(defaults).map(s=>({...s,tags:spellTagger?.tagsFor(s)||[]}));
    addAsmodeusGenesis(spells,normalizeSpell);
    const fifthSheet=sheetModel?.createDefault() || null;
    const fifthCash=fifthReady?recordFifthPurchase(fifthSheet):'';
    const meridianRecorded=recordMeridian(fifthSheet);
    const maerovanRecorded=addMaerovan(spells);
    const downtimeRecorded=recordMeridianDowntime(fifthSheet);
    const courtRecorded=recordCourt(fifthSheet);
    const courtTranscribed=transcribeCourt(spells,fifthSheet);
    const prepared = [];
    Object.entries(window.STARTER_PREPARATION||{}).forEach(([level, names]) => names.forEach(name => {
      const spell = spells.find(s => s.name === name && s.level === Number(level));
      if(spell) prepared.push({id: uid(), spellId: spell.id, used:false});
    }));
    const slots = calcSlots(38,20).totals;
    return {
      version:catalogueReady && fifthReady ? DATA_VERSION : 1,fifthAcquisitionRevision:fifthReady?1:0,meridianLootRevision:meridianRecorded?1:0,maerovanRevision:maerovanRecorded?1:0,meridianDowntimeRevision:downtimeRecorded?1:0,courtRevision:courtRecorded?1:0,courtTranscriptionRevision:courtTranscribed?1:0,spells,prepared,slots,
      manualSlots:[...slots],autoSlots:true,spellcastingLevel:20,
      intelligence:38,intTomeRevision:1,necroBonus:2,presets:[],
      cogitation:{level:6,used:false,spellId:null},
      abilities:{STR:16,DEX:24,WIS:18,CHA:26},skillOverrides:{
        concentration:{ranks:23,extra:0},spellcraft:{ranks:23,extra:0},
        'knowledge-arcana':{ranks:23,extra:0},truespeak:{ranks:7,extra:0}
      },level20:{hitDie:8,ability:'INT'},
      sheet:fifthSheet,damagePresets:[],factotum:normalizeFactotum(null),divine:divine?.normalize(null)||{prepared:[],restRounds:0,log:[]},apotheosisRevision:0,
      journal:[window.LEVEL13_JOURNAL,window.PREFIGHT_ACQUISITION_JOURNAL,fifthReady?fifthJournal+' '+fifthCash:'',meridianRecorded?meridianJournal:'',courtRecorded?courtJournal:'',courtTranscribed?courtTranscriptionJournal:''].filter(Boolean).join('\n\n'),lastSaved:new Date().toISOString()
    };
  };
  const normalizeSpell = (s) => {
    const clean = (k,max=4000) => String(s?.[k]??'').slice(0,max);
    return {
      id:clean('id',160)||uid(),name:clean('name',100).trim(),level:Math.max(0,Math.min(9,Math.trunc(Number(s?.level)||0))),
      school:clean('school',80),status:s?.status==='cyst'?'cyst':'spellbook',source:clean('source',120),detailsSource:clean('detailsSource',120),
      casting:clean('casting',140),components:clean('components',140),range:clean('range',200),target:clean('target',250),duration:clean('duration',200),sr:clean('sr',120),
      save:clean('save',200),description:clean('description'),notes:clean('notes'),favorite:!!s?.favorite,
      tags:Array.isArray(s?.tags)?(spellTagger?.normalise(s.tags)||s.tags.slice(0,16)):(spellTagger?.tagsFor(s)||[])
    };
  };
  // Confirmed campaign advancement, 29 November 2026. Exact checkpoint guard.
  function advanceConfirmed22(sheet,skillOverrides){
    const id=sheet?.identity,c=sheet?.combat;
    if(!id||!c||id.demilichRules!==true||Number(id.characterLevel)!==21||
       !/^Wizard 5\s*\/\s*Master Specialist 10\s*\/\s*Abjurant Champion 5\s*\/\s*Factotum 1$/i.test(id.characterClass))return false;
    const changes=[['concentration',23,25],['spellcraft',24,25],['knowledge-arcana',24,25],['truespeak',21,25],['knowledge-planes',20,25],['use-magic-device',4,13]];
    const conflict=c.maxHP!==180||changes.some(([k,before])=>Number(skillOverrides[k]?.ranks??(k==='use-magic-device'?4:NaN))!==before);
    if(conflict){
      const note='Level 22 approved but automatic advancement blocked: HP or skill ranks differ from the verified level-21 checkpoint. Reconcile manually before adding the 8 HP and 22 approved skill points.';
      if(!sheet.audit.includes(note))sheet.audit.unshift(note);
      return false;
    }
    id.characterLevel=22;id.characterClass='Wizard 5 / Master Specialist 10 / Abjurant Champion 5 / Factotum 2';
    id.xp=Math.max(Number(id.xp)||0,245925);id.xpNext=253000;
    id.xpNote='Level 22 confirmed. Gloom award: 220,725 + 25,200 = 245,925 XP; any higher local XP retained. Level 23 threshold 253,000.';
    c.maxHP+=8;if(c.currentHP>0)c.currentHP+=8;
    c.actionPoints=16;c.actionNote='16 action points refreshed at confirmed level 22; spend during play, not refreshed by rest.';
    for(const [k,before,after] of changes)skillOverrides[k]={...(skillOverrides[k]||{}),ranks:after,extra:skillOverrides[k]?.extra??0};
    const update=(id,name,category,effect,usesPerDay=null)=>{
      const x=sheet.features.find(f=>f.id===id);
      if(x){x.name=name;x.category=category;x.effect=effect;}
      else sheet.features.push({id,name,category,effect,usesPerDay,usedToday:0,notes:''});
    };
    update('factotum-inspiration','Inspiration','Factotum 2','3 inspiration points per encounter. Separate from action points; refresh each encounter.');
    update('factotum-knowledge','Cunning Knowledge','Factotum 2','Spend 1 inspiration point on a skill in which you have at least 1 rank: +2 on the check, once per skill per day.');
    update('factotum-insight','Cunning Insight','Factotum 2','Spend 1 inspiration before an attack, damage or save roll: competence bonus equal to current INT modifier (+19 at INT 48). Net +18 where Pale Green Prism +1 competence already applies. Not a caster-level check bonus.');
    update('factotum-arcane-dilettante','Arcane Dilettante (Sp)','Factotum 2','Choose one sorcerer/wizard cantrip at the start of the day; spend 1 inspiration to use it once that day. Base CL 2; save DC 10 + spell level + INT modifier. Separate from wizard spell slots; daily spell choice not yet selected.',1);
    const prof=sheet.features.find(f=>f.id==='factotum-proficiencies');if(prof)prof.category='Factotum 2';
    for(const f of sheet.features){
      if(f.id==='undead')f.effect=f.effect.replace(/21d12 HD \(180 maximum HP\)/,'22d12 HD (188 maximum HP)').replace(/20d12 HD \(20th d12 HP roll pending\)/,'22d12 HD (188 maximum HP)');
      if(['lich-paralysis','demi-trap-soul','demi-slas'].includes(f.id))f.effect=f.effect.replace(/\(currently 44\)/g,'(currently 45)');
      if(f.id==='demi-movement')f.effect=f.effect.replace(/\+21 insight AC and touch attacks at 21 HD/g,'+22 insight AC and touch attacks at 22 HD');
      if(f.id==='demi-slas')f.effect=f.effect.replace('Magic immunity interactions unresolved.','Self-cast and willingly accepted beneficial magic permitted by campaign ruling; other immunities remain.');
      if(f.id==='lich-defenses')f.effect=f.effect.replace('Beneficial magic interaction not yet adjudicated.','Self-cast and willingly accepted beneficial magic permitted; other immunities remain.');
    }
    c.defencesNotes=c.defencesNotes.replace('Beneficial magic interaction not yet adjudicated.','Self-cast and willingly accepted beneficial magic permitted; other immunities remain.');
    const tenacious=sheet.feats.find(f=>f.id==='demi-tenacious'||/^Tenacious Magic$/i.test(f.name));
    if(tenacious){tenacious.name='Tenacious Magic (Necrotic Tumor)';tenacious.effect='Selected spell: Necrotic Tumor. If dispelled, it is suppressed for 1d4 rounds instead of ending; suppression does not count against duration. Other ways of removing the effect still apply.';}
    const note='Confirmed level 22: Factotum 2; d12=8; maximum HP 188; 22 skill points allocated (Concentration 25, Spellcraft 25, Arcana 25, Truespeak 25, Planes 25, UMD 13); epic saves +1, epic attack unchanged. XP 245,925 after Gloom. Tenacious Magic: Necrotic Tumor; beneficial magic ruling accepted. Gloom soul captured (1/8 at encounter); current daily counter left untouched. Treasury and preparation data preserved.';
    sheet.audit.unshift(note);
    return true;
  }
  function advanceConfirmed23(sheet,skillOverrides,abilities,intelligence){
    const id=sheet?.identity,c=sheet?.combat;
    if(!id||!c||id.demilichRules!==true||Number(id.characterLevel)!==22||
       !/^Wizard 5\s*\/\s*Master Specialist 10\s*\/\s*Abjurant Champion 5\s*\/\s*Factotum 2$/i.test(id.characterClass))return false;
    const changes=[['concentration',25,26],['spellcraft',25,26],['knowledge-arcana',25,26],['truespeak',25,26],['knowledge-planes',25,26],['use-magic-device',13,26]];
    const religion=Number(skillOverrides['knowledge-religion']?.ranks??4);
    const conflict=c.maxHP!==188||changes.some(([k,before])=>Number(skillOverrides[k]?.ranks)!==before)||!Number.isInteger(religion)||religion<0||religion>22||intelligence!==48||abilities.STR!==16||![24,28].includes(abilities.DEX)||![28,32].includes(abilities.WIS)||![36,40].includes(abilities.CHA);
    if(conflict){const note='Level 23 approved: automatic advancement blocked by differing HP, skill ranks or ability scores. Reconcile local level-22 checkpoint before applying approved level 23 and Wish scores.';if(!sheet.audit.includes(note))sheet.audit.unshift(note);return false;}
    id.characterLevel=23;id.characterClass='Wizard 5 / Master Specialist 10 / Abjurant Champion 5 / Factotum 3';
    id.xp=Math.max(Number(id.xp)||0,275999);id.xpNext=276000;id.xpNote='Confirmed level 23 after Demogorgon and Wish expenditure: 275,999 XP; higher local XP retained.';
    c.maxHP+=8;if(c.currentHP>0)c.currentHP+=8;
    c.actionPoints=16;c.actionNote='16 action points refreshed at confirmed level 23; rest does not restore them.';
    abilities.DEX=28;abilities.WIS=32;abilities.CHA=40;
    for(const [k,before,after] of [...changes,['knowledge-religion',religion,religion+4]])skillOverrides[k]={...(skillOverrides[k]||{}),ranks:after,extra:skillOverrides[k]?.extra??0};
    const put=(key,name,effect,uses=null)=>{let f=sheet.features.find(x=>x.id===key);if(f){f.name=name;f.category='Factotum 3';f.effect=effect;}else sheet.features.push({id:key,name,category:'Factotum 3',effect,usesPerDay:uses,usedToday:0,notes:''});};
    put('factotum-inspiration','Inspiration','3 points per encounter; separate from action points.');
    put('factotum-insight','Cunning Insight','Spend 1 inspiration before an attack, damage or save roll: INT modifier as competence bonus (+19 at INT 48). Does not stack with other competence bonuses.');
    put('factotum-knowledge','Cunning Knowledge','Spend 1 inspiration for +3 on a trained skill check, once per skill per day.');
    put('factotum-arcane-dilettante','Arcane Dilettante (Sp)','Choose one sorcerer/wizard spell of level 0 or 1 each day. One inspiration to use once/day; CL 3; DC 10 + spell level + INT modifier. No XP-cost spells; required materials as normal.',1);
    put('factotum-brains','Brains over Brawn (Ex)','Add INT bonus to STR/DEX ability checks (including initiative) and STR/DEX skill checks. No inspiration cost. Not attack rolls, saves, AC or grapple.');
    put('factotum-defense','Cunning Defense (Ex)','Free action: spend 1 inspiration for INT bonus as dodge AC against one opponent for 1 round. No stacking against same opponent on your turn; works in medium/heavy armor. Target-specific; not added to universal AC.');
    for(const f of sheet.features){if(f.id==='undead')f.effect=f.effect.replace(/(?:21|22)d12 HD \(\d+ maximum HP\)/,'23d12 HD (196 maximum HP)');if(['lich-paralysis','demi-trap-soul','demi-slas'].includes(f.id))f.effect=f.effect.replace(/\(currently (44|45)\)/g,'(currently 48)');if(f.id==='demi-movement')f.effect=f.effect.replace(/\+2[12] insight AC and touch attacks at 2[12] HD/g,'+23 insight AC and touch attacks at 23 HD');if(f.id==='factotum-proficiencies')f.category='Factotum 3';}
    sheet.audit.unshift('Level 23 confirmed: Factotum 3, d12=8, HP 196; 22 skill points: six skills at 26, Religion +4. Wish scores STR16 DEX28 INT48 WIS32 CHA40 applied as absolute values, not stacked. 275,999 XP. Existing preparation, treasury, damage and daily counters preserved.');
    return true;
  }
  function advanceConfirmed24(sheet,skillOverrides,abilities,intelligence){
    const id=sheet?.identity,c=sheet?.combat;
    if(!id||!c||id.demilichRules!==true||Number(id.characterLevel)!==23||
       !/^Wizard 5\s*\/\s*Master Specialist 10\s*\/\s*Abjurant Champion 5\s*\/\s*Factotum 3$/i.test(id.characterClass))return false;
    const core=['concentration','spellcraft','knowledge-arcana','truespeak','knowledge-planes','use-magic-device'];
    const diplomacy=Number(skillOverrides.diplomacy?.ranks??0);
    if(c.maxHP!==196||core.some(k=>Number(skillOverrides[k]?.ranks)!==26)||!Number.isInteger(diplomacy)||diplomacy<0||diplomacy>11||![48,49].includes(intelligence)){
      const note='Level 24 approved: automatic advancement blocked by differing HP, core ranks, Diplomacy cap or INT. Reconcile the local level-23 checkpoint before applying level 24.';
      if(!sheet.audit.includes(note))sheet.audit.unshift(note);
      return false;
    }
    id.characterLevel=24;id.characterClass='Wizard 5 / Master Specialist 10 / Abjurant Champion 5 / Factotum 4';
    id.xp=Math.max(Number(id.xp)||0,276499);id.xpNext=300000;
    id.xpNote='Genesis: 275,999 - 5,000 + 5,500 campaign XP = 276,499. Level 24 confirmed; higher local XP retained.';
    c.maxHP=204;if(c.currentHP>0)c.currentHP+=8;
    c.actionPoints=17;c.actionNote='17 action points refreshed at confirmed level 24; rest does not restore them.';
    for(const [k,ranks] of [...core.map(k=>[k,27]),['diplomacy',diplomacy+16]])skillOverrides[k]={...(skillOverrides[k]||{}),ranks,extra:skillOverrides[k]?.extra??0};
    const put=(key,name,effect,uses=null)=>{let f=sheet.features.find(x=>x.id===key);if(f){f.name=name;f.category='Factotum 4';f.effect=effect;f.usesPerDay=uses;}else sheet.features.push({id:key,name,category:'Factotum 4',effect,usesPerDay:uses,usedToday:0,notes:''});};
    put('factotum-knowledge','Cunning Knowledge','Spend 1 inspiration for +4 on a trained skill check, once per skill per day.');
    put('factotum-insight','Cunning Insight','Spend 1 inspiration before an attack, damage or save roll: INT modifier as competence bonus (+19 at INT 49). Does not stack with other competence bonuses.');
    put('factotum-arcane-dilettante','Arcane Dilettante (Sp) — spell 1','Choose two different sorcerer/wizard spells of level 0 or 1 each day. Each costs 1 inspiration and can be used once/day; CL 4; DC 10 + spell level + INT modifier. No XP-cost spells; required materials as normal. This counter tracks spell 1.',1);
    put('factotum-arcane-dilettante-2','Arcane Dilettante (Sp) — spell 2','Second distinct daily level 0 or 1 spell; 1 inspiration, once/day, CL 4. Separate from wizard slots.',1);
    put('factotum-strike','Cunning Strike (Ex)','Before an eligible attack, spend 1 inspiration for +1d6 sneak attack damage. Apply sneak attack requirements and immunities; repeated expenditures stack for that attack per 3.5 FAQ.');
    for(const f of sheet.features){if(f.id==='undead')f.effect=f.effect.replace(/23d12 HD \(196 maximum HP\)/,'24d12 HD (204 maximum HP)');if(['lich-paralysis','demi-trap-soul','demi-slas'].includes(f.id))f.effect=f.effect.replace(/\(currently 48\)/g,'(currently 49)');if(f.id==='demi-movement')f.effect=f.effect.replace(/\+23 insight AC and touch attacks at 23 HD/g,'+24 insight AC and touch attacks at 24 HD');if(f.category==='Factotum 3')f.category='Factotum 4';}
    if(!sheet.feats.some(f=>/^Epic Leadership$/i.test(f.name)))sheet.feats.push({id:'epic-leadership-24',name:'Epic Leadership',source:'Epic Level Handbook / SRD',kind:'Epic',effect:'Leadership scores above 25 grant epic followers and cohorts. Base Leadership score 39 at level 24 and CHA 40 before situational modifiers; cohort maximum is character level minus 2. Prerequisites: CHA 25, Leadership, Leadership score 25.',notes:'Level 24 general feat. Calculate actual cohort and follower totals after applicable Leadership modifiers.',usesPerDay:null,usedToday:0});
    sheet.audit.unshift('Level 24 confirmed: Factotum 4, d12=8, HP 204, +1 INT to 49, Epic Leadership; six core skills at 27, Diplomacy '+diplomacy+' → '+(diplomacy+16)+' (22 skill points). Genesis and campaign awards net +500 from 275,999; 276,499 XP. Existing preparation, treasury, damage and daily counters preserved.');
    return true;
  }
  // AC-KHARAZETH-L29-1: exact, idempotent approved campaign migration.
  const KHARAZETH_ROWS=[[1,"Necromancy","Cause Fear","Frightens one living creature of 5 HD or fewer; successful Will save leaves it shaken for 1 round."],[1,"Necromancy","Chill Touch","Touch attacks deliver negative energy and may drain Strength; undead may flee on a failed save."],[1,"Divination","Detect Undead","Detect undead auras in a cone over successive rounds."],[1,"Divination","Detect Secret Doors","Detect secret doors and concealed compartments over successive rounds."],[1,"Transmutation","Animate Rope","Animate and command a rope to perform specified movements."],[1,"Transmutation","Enlarge Person","Increase a humanoid's size by one category."],[1,"Transmutation","Reduce Person","Decrease a humanoid's size by one category."],[1,"Transmutation","Erase","Remove ordinary or magical writing, subject to the spell's restrictions."],[1,"Illusion","Magic Aura","Disguise an object's magical aura."],[2,"Necromancy","Blindness/Deafness","Permanently blind or deafen a living subject on a failed Fortitude save."],[2,"Necromancy","Ghoul Touch","Paralyse a living humanoid and produce a sickening stench."],[2,"Necromancy","Scare","Frighten eligible living creatures of fewer than 6 HD."],[2,"Divination","Locate Object","Sense the direction of a specified object within range."],[2,"Abjuration","Obscure Object","Protect an object from divination."],[2,"Abjuration","Protection from Arrows","Grant damage reduction 10/magic against ranged weapons, subject to absorption limit."],[2,"Transmutation","Levitate","Move a creature or object vertically."],[2,"Illusion","Misdirection","Mislead divinations that detect auras."],[3,"Necromancy","Ray of Exhaustion","Ray exhausts target; successful Fortitude save reduces effect to fatigue."],[3,"Necromancy","Vampiric Touch","Melee touch deals damage and grants temporary hit points."],[3,"Divination","Clairaudience/Clairvoyance","Create a stationary magical sensor to hear or see at a chosen location."],[3,"Transmutation","Gaseous Form","Transform a willing subject into a gaseous form."],[3,"Transmutation","Secret Page","Alter a page's apparent contents."],[3,"Illusion","Illusory Script","Conceal the meaning of writing from unauthorized readers."],[3,"Transmutation","Blink","Alternate between the Material and Ethereal planes, with the spell's miss chances and restrictions."],[3,"Illusion","Displacement","Subject gains 50% miss chance against attacks as if displaced."],[4,"Necromancy","Bestow Curse","Impose a permanent curse on a failed Will save."],[4,"Necromancy","Contagion","Infect a subject with a listed disease on a failed Fortitude save."],[4,"Divination","Arcane Eye","Create a mobile invisible visual sensor."],[4,"Divination","Locate Creature","Sense the direction of a familiar creature, subject to restrictions."],[4,"Abjuration","Lesser Globe of Invulnerability","Exclude incoming spell effects of 3rd level or lower."],[4,"Abjuration","Remove Curse","Remove curses within the spell's limits."],[4,"Transmutation","Mnemonic Enhancer","Prepare extra spells or retain a recently cast spell as specified."],[4,"Conjuration","Minor Creation","Create a temporary nonmagical object of nonliving vegetable matter."],[4,"Conjuration","Black Tentacles","Create grappling tentacles in an area."],[4,"Illusion","Shadow Conjuration","Use shadow magic to simulate eligible lower-level conjuration spells."],[5,"Necromancy","Symbol of Pain","Inscribed symbol imposes debilitating pain when triggered."],[5,"Abjuration","Mage's Private Sanctum","Prevent observation and eavesdropping in a protected area."],[5,"Conjuration","Major Creation","Create a temporary nonmagical object of vegetable or mineral matter."],[5,"Conjuration","Secret Chest","Conceal a chest on the Ethereal Plane and recall it."],[5,"Illusion","False Vision","Supply false images to scrying effects."],[6,"Necromancy","Circle of Death","Slay eligible living creatures within an area, subject to HD limits."],[6,"Necromancy","Eyebite","Inflict sickness, panic or coma according to subject HD."],[6,"Necromancy","Symbol of Fear","Inscribed symbol causes panic when triggered."],[6,"Abjuration","Globe of Invulnerability","Exclude incoming spell effects of 4th level or lower."],[6,"Abjuration","Repulsion","Prevent affected creatures from approaching."],[6,"Transmutation","Mage's Lucubration","Recall an eligible spell of 5th level or lower cast within the last 24 hours."],[6,"Transmutation","Stone to Flesh","Restore petrified creatures or transform stone to flesh."],[6,"Conjuration","Acid Fog","Create a movement-impeding fog that deals acid damage."],[6,"Illusion","Programmed Image","Create an illusion activated by a specified trigger."],[6,"Illusion","Permanent Image","Create a lasting multisensory illusion."],[9,"Conjuration","Summon Monster IX","Summon eligible creatures from the spell's list or lower lists."]];
  const L29_NOTE='AC-KHARAZETH-L29-1: Factotum 9; 422,839/435,000 XP; 348 maximum HP; 23 approved skill points; INT 54 equipped, 56 with Ascendancy; fourth Arcane Dilettante; 51 transcription candidates (183 pages, 16h19m12s outside at 100:1). Treasury 7,246,681 gp (national checkpoint, not carried cash); Necromancy robe retained; +6 band transferred to Vara, recovered robe sold, blue rhomboid equipped. No daily-resource reset.';
  function advanceKharazeth29(sheet,skills,intelligence,spells){
    const id=sheet?.identity,c=sheet?.combat;
    if(!id||!c||Number(id.characterLevel)!==28||!id.demilichRules||Number(id.divineRank)<6||!String(id.characterClass).endsWith('Factotum 8'))return false;
    const targets=[...['concentration','spellcraft','knowledge-arcana','knowledge-planes','knowledge-religion','truespeak','use-magic-device','diplomacy'].map(k=>[k,31,32]),['knowledge-nobility',25,32],['sense-motive',14,22]];
    const head=sheet.inventory?.find(x=>x.id==='headband-intellect-6'&&x.qty===1&&x.equipped);
    const robe=sheet.inventory?.find(x=>x.id==='robe-arcane-might-necromancy'&&x.qty>0&&x.equipped);
    if(![394339,422839].includes(Number(id.xp))||Number(c.maxHP)!==336||!Number.isFinite(Number(c.currentHP))||Number(c.currentHP)>336||Number(intelligence)!==50||!head||!robe||targets.some(([k,n])=>Number(skills[k]?.ranks)!==n)){
      const note='Level 29 update deferred: local L28 XP, HP, INT, equipment or ranks differ from verified checkpoint. Preserve local data and reconcile before migration.';
      if(!sheet.audit.includes(note))sheet.audit.unshift(note);return false;
    }
    const norm=n=>String(n).toLowerCase().replace(/[^a-z0-9]/g,'');
    for(const [level,school,name,description] of KHARAZETH_ROWS){
      if(!spells.some(x=>Number(x.level)===level&&norm(x.name)===norm(name)))spells.push(normalizeSpell({id:'kharazeth-'+level+'-'+norm(name),name,level,school,description,status:'spellbook',source:['Blink','Displacement'].includes(name)?'AC-KHARAZETH-TRANSCRIPTION-1 — retained scroll':'AC-KHARAZETH-TRANSCRIPTION-1 — recovered spellbook',detailsSource:'D&D 3.5 SRD — summary; consult full spell entry',notes:'Learned, not prepared. Full casting fields pending detailed source transcription.'}));
    }
    for(const [k,old,n] of targets)skills[k]={...skills[k],ranks:n};
    for(const k of ['listen','spot'])skills[k]={...skills[k],ranks:Number(skills[k]?.ranks||0),extra:Number(skills[k]?.extra||0)+2};
    id.characterLevel=29;id.characterClass=id.characterClass.replace(/Factotum 8$/,'Factotum 9');id.xp=422839;id.xpNext=435000;id.xpNote='Level 29 approved; expedition award +28,500 XP.';
    c.maxHP=348;if(Number(c.currentHP)>0)c.currentHP=Number(c.currentHP)+12;
    head.qty=0;head.equipped=false;head.location='Transferred to Vara';head.notes='Transferred to Vara Blackthorn, not sold.';
    sheet.inventory.push({...head,id:'kharazeth-headband-intellect-10',name:'Headband of Epic Intellect +10',qty:1,equipped:true,location:'Phylactery / head',valueGp:1000000,notes:'+10 enhancement; INT 44 permanent +10 =54. Arcane Ascendancy +12 replaces +10, INT 56. Separate from Arakthos reserve headband.'});
    sheet.inventory.push({...head,id:'kharazeth-blue-rhomboid',name:'Dark Blue Rhomboid Ioun Stone',qty:1,equipped:true,location:'Phylactery / slotless',valueGp:10000,notes:'Alertness; +2 Listen and Spot recorded in skill extras.'});
    const cases=sheet.inventory.find(x=>x.id==='scroll-cases');if(cases&&Number(cases.qty)===2){cases.qty=0;cases.notes='Opened: Blink and Displacement transcribed; scrolls consumed.';}
    sheet.inventory.push({...head,id:'kharazeth-books',name:'Kharazeth spellbooks',category:'Book / document',qty:6,equipped:false,location:'Demiplane / library',valueGp:null,notes:'49 eligible spells copied; originals retained.'});
    for(const x of sheet.features){
      if(x.category==='Factotum 8')x.category='Factotum 9';
      if(x.id==='demi-movement')x.effect=x.effect.replace('+28 insight AC and touch attacks at 28 HD','+29 insight AC and touch attacks at 29 HD');
      if(x.id==='undead')x.effect=x.effect.replace('28d12 HD (336 maximum HP)','29d12 HD (348 maximum HP)');
      if(x.id==='factotum-knowledge')x.effect=x.effect.replace('+8 on','+9 on');
      if(x.id==='factotum-piety')x.effect=x.effect.replace('16 + INT','18 + INT').replace('cleric 8','cleric 9');
      if(/^factotum-arcane-dilettante/.test(x.id))x.effect='Four distinct daily sorcerer/wizard spells, at most one 3rd-level; CL 9; one inspiration per use, once daily per selected spell. Separate wizard slots. No XP-cost spells.';
    }
    const third=sheet.features.find(x=>x.id==='factotum-arcane-dilettante-3');if(third&&!sheet.features.some(x=>x.id==='factotum-arcane-dilettante-4'))sheet.features.push({...third,id:'factotum-arcane-dilettante-4',name:'Arcane Dilettante (Sp) — spell 4',usedToday:0});
    sheet.currency.notes=('National treasury checkpoint: 7,246,681 gp after Kharazeth loot sales and Archmagi robe sale. Local cash and separate reserve fields preserved. '+String(sheet.currency.notes||'')).slice(0,2000);
    sheet.audit.unshift(L29_NOTE);return true;
  }
  const normalizeData = (input,allowApotheosis=true) => {
    if(!input || !Array.isArray(input.spells) || !Array.isArray(input.prepared)) throw new Error('Not a valid grimoire backup.');
    if(input.spells.length>2500 || input.prepared.length>1000) throw new Error('Backup is too large.');
    const spells = input.spells.map(normalizeSpell).filter(s=>s.name);
    const acquireFifth=fifthReady && (input.fifthAcquisitionRevision||0)<1;
    const fifthAlreadyRecorded=String(input.journal||'').includes('AC-2026-11-30');
    if(acquireFifth&&!fifthAlreadyRecorded)addFifthCircle(spells);
    else if(acquireFifth && fifthAlreadyRecorded && (Number(input.version)||1)<31)addFifthCircle(spells);
    if((Number(input.version)||1)<29)addAsmodeusGenesis(spells,normalizeSpell);
    // Fill previously unverified schools from corrected starter records.
    // Preserve every nonempty school and never rewrite custom user spells.
    if ((Number(input.version) || 1) < 8) {
      for (const spell of spells) {
        if (spell.school) continue;
        const starter=defaults.find(s=>s.id===spell.id && s.name===spell.name && s.level===spell.level);
        if(starter?.school)spell.school=starter.school;
      }
    }
    // Non-destructive migration for saves that missed the earlier update,
    // including phones that cached new app.js with old data.js.
    // Once v3 is stored, intentional subsequent deletions stay deleted.
    if ((Number(input.version) || 1) < 3 && completeCystDefaults) {
      for (const starter of defaults) {
        if (starter.status !== 'cyst' || !NEW_CYST_NAMES.has(starter.name)) continue;
        if (!spells.some(s => s.level === starter.level && s.name.toLowerCase() === starter.name.toLowerCase())) {
          spells.push(structuredClone(starter));
        }
      }
    }
    // One-time campaign advancement; preserve preparation, presets and user edits.
    const advance = (Number(input.version)||1)<9 && completeLevel13Defaults;
    if(advance){
      for(const name of LEVEL13_NAMES){
        const starter=defaults.find(s=>s.level===7&&s.name===name);
        if(!spells.some(s=>s.level===7&&s.name.toLowerCase()===name.toLowerCase()))spells.push(structuredClone(starter));
      }
    }
    // Add purchased pre-titan scroll transcriptions once; respect all user edits and prep counts.
    const acquire = (Number(input.version)||1)<10 && completePrefightDefaults;
    if(acquire){
      for(const name of PREFIGHT_NAMES){
        const starter=defaults.find(s=>s.name===name && s.status==='spellbook');
        if(starter&&!spells.some(s=>s.name.toLowerCase()===name.toLowerCase() && s.level===starter.level))spells.push(structuredClone(starter));
      }
    }
    // Version 11: import only explicitly known missing spells from level 18
    // and the user's prior export. Existing spell edits and prep remain untouched.
    const advance18 = (Number(input.version)||1)<11 && completeLevel18Defaults;
    if(advance18){
      for(const name of LEVEL18_CATALOG){
        const starter=defaults.find(s=>s.name===name && s.status==='spellbook');
        if(starter&&!spells.some(s=>s.level===starter.level && s.name.toLowerCase()===name.toLowerCase()))
          spells.push(structuredClone(starter));
      }
    }
    const advance19=(Number(input.version)||1)<19 && completeLevel19Defaults;
    if(advance19){
      for(const name of LEVEL19_CATALOG){
        const starter=defaults.find(s=>s.name===name&&s.level===9&&s.status==='spellbook');
        if(starter&&!spells.some(s=>s.level===9&&s.name.toLocaleLowerCase()===name.toLocaleLowerCase()))
          spells.push(structuredClone(starter));
      }
    }
    // v23: add the two chosen level-20 spells and the five bought/transcribed scrolls
    // without altering any prior preparation, cast flag, custom spell or preset.
    const acquireNinth=(Number(input.version)||1)<23 && completeNewNinthDefaults;
    if(acquireNinth){
      const canonical=name=>String(name).toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]/g,'');
      for(const name of NEW_NINTH_CATALOG){
        const starter=defaults.find(s=>s.name===name && s.level===9 && s.status==='spellbook');
        if(starter&&!spells.some(s=>s.level===9 && canonical(s.name)===canonical(name)))
          spells.push(structuredClone(starter));
      }
    }
    // v24: one more ninth-level inscription from the first of two Freedom scrolls.
    // Preserve existing spell edits and never add a duplicate.
    const acquireFreedom=(Number(input.version)||1)<24 && completeFreedomDefault;
    if(acquireFreedom){
      const starter=defaults.find(s=>s.name==='Freedom'&&s.level===9&&s.status==='spellbook');
      if(starter&&!spells.some(s=>s.level===9&&s.name.toLowerCase()==='freedom'))spells.push(structuredClone(starter));
    }
    // Previously completed, approved two-year project: import every new
    // school-legal level 7/8 inscription. The current day-state is not reset.
    const archive78=(Number(input.version)||1)<13 && completeLevel78Research;
    if(archive78){
      const normalizeName=name=>String(name).toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]/g,'');
      for(const starter of defaults){
        if(![7,8].includes(starter.level)||!starter.id.startsWith('research-'))continue;
        if(['Evocation','Enchantment'].includes(starter.school))continue;
        if(!spells.some(s=>s.level===starter.level && normalizeName(s.name)===normalizeName(starter.name)))
          spells.push(structuredClone(starter));
      }
    }
    // Version 14: repair only incorrect entries created by our previous bulk
    // transcription, never user-created records or entries from other sources.
    // Import ONLY newly verified spells so intentional deletions remain deleted.
    const audit78=(Number(input.version)||1)<14 && completeLevel78Research;
    if(audit78){
      const invalid=new Set(window.RESEARCH_ARCHIVE78.invalidIds);
      for(let i=spells.length-1;i>=0;i--){
        const entry=spells[i];
        // A repurposed, user-renamed entry is not the offending archived spell.
        const originalName=entry.id.replace(/^research-[78]-/,'').replace(/-/g,'');
        const currentName=String(entry.name).toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]/g,'');
        const originalLevel=Number(entry.id.match(/^research-([78])-/)?.[1]);
        if(invalid.has(entry.id) && entry.level===originalLevel && currentName===originalName)
          spells.splice(i,1);
      }
      const normalizeName=name=>String(name).toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]/g,'');
      for(const id of window.RESEARCH_ARCHIVE78.newIds){
        const starter=defaults.find(s=>s.id===id);
        if(starter && !spells.some(s=>s.level===starter.level && normalizeName(s.name)===normalizeName(starter.name)))
          spells.push(structuredClone(starter));
      }
    }
    // Populate blank verified fields. Replace only unchanged old boilerplate;
    // never overwrite the player's edited descriptions or named custom spells.
    const enhanceDetails=(Number(input.version)||1)<17 && completeSpellDetails;
    if(enhanceDetails){
      const original=window.SPELL_DETAIL_AUDIT.previousDescriptionById;
      for(const entry of spells){
        const starter=defaults.find(s=>s.id===entry.id && s.name===entry.name && s.level===entry.level);
        if(!starter)continue;
        for(const field of ['casting','components','range','target','duration','save','sr','detailsSource']){
          if(!entry[field] && starter[field])entry[field]=starter[field];
        }
        const oldText=original[entry.id]??'';
        if(starter.description && (!entry.description || (entry.description===oldText && oldText!==starter.description)))
          entry.description=starter.description;
      }
    }
    // Sourcebook fact cleanup (v17): repair only exact old OCR-derived values
    // from our previous release. Preserve user modifications to those fields.
    const repairFacts=(Number(input.version)||1)<17 && completeSpellDetails;
    if(repairFacts){
      const legacy=window.SPELL_FACT_AUDIT.legacyFields||{};
      for(const entry of spells){
        const oldFields=legacy[entry.name];
        if(!oldFields)continue;
        const starter=defaults.find(s=>s.id===entry.id && s.name===entry.name && s.level===entry.level);
        if(!starter)continue;
        for(const [field,oldValue] of Object.entries(oldFields)){
          if((entry[field]||'')===oldValue)
            entry[field]=starter[field]||'';
        }
      }
    }
    // Tag migration is additive and never replaces an explicitly saved tag list,
    // including an intentionally emptied list. New starter inscriptions are seeded.
    for(const spell of spells)if(!Array.isArray(spell.tags))spell.tags=spellTagger?.tagsFor(spell)||[];
    const ids = new Set();
    for(const s of spells){if(ids.has(s.id)) s.id=uid(); ids.add(s.id);}
    const spellLevels=new Map(spells.map(s=>[s.id,s.level]));
    const prepared=input.prepared.filter(p=>p&&ids.has(p.spellId)).map(p=>{
      const base=spellLevels.get(p.spellId);
      return {id:uid(),spellId:String(p.spellId),used:!!p.used,...slotOverride(normalizeSlotLevel(p.slotLevel,base),base)};
    });
    let intelligence = Number.isFinite(Number(input.intelligence)) ? Math.max(1, Math.min(99, Math.trunc(Number(input.intelligence)))) : 30;
    if(advance19 && [30,32].includes(intelligence))intelligence=34;
    let spellcastingLevel = Number.isFinite(Number(input.spellcastingLevel))
      ? Math.max(1,Math.min(20,Math.trunc(Number(input.spellcastingLevel)))) : 13;
    if(advance && spellcastingLevel===12)spellcastingLevel=13;
    if(advance18 && spellcastingLevel<18)spellcastingLevel=18;
    if(advance19 && spellcastingLevel===18)spellcastingLevel=19;
    const advance20=(Number(input.version)||1)<22 && completeLevel20Defaults;
    if(advance20 && spellcastingLevel===19)spellcastingLevel=20;
    const calculated = calcSlots(intelligence,spellcastingLevel).totals;
    const readSlots = (list, fallback) => Array.from({length:10},(_,l)=>{
      const n=Number(list?.[l]);
      return list && list[l] !== undefined && Number.isFinite(n)
        ? Math.max(0,Math.min(50,Math.trunc(n)))
        : fallback[l];
    });
    const existingSlots = readSlots(input.slots,calculated);
    const savedManual = readSlots(input.manualSlots,existingSlots);
    // Keep historical manual modifications when upgrading a saved v4 book.
    const autoSlots = typeof input.autoSlots==='boolean'
      ? input.autoSlots
      : !!slotRules && existingSlots.every((n,l)=>n===calculated[l]);
    const manualSlots = autoSlots ? savedManual : (Array.isArray(input.manualSlots) ? savedManual : existingSlots);
    const slots = autoSlots ? [...calculated] : [...manualSlots];
    // Auto changes must not silently delete already prepared spells.
    // Mark excess preparations in the UI instead of inflating RAW limits.
    if(!autoSlots){
      for(let l=0;l<=MAX_LEVEL;l++){
        const count = prepared.filter(p=>preparedSlot(p,spells)===l).length;
        if(count>slots[l]) slots[l]=count;
      }
    }
    const necroBonus = Number.isFinite(Number(input.necroBonus)) ? Math.max(0, Math.min(20, Math.trunc(Number(input.necroBonus)))) : 2;
    const presets = (Array.isArray(input.presets) ? input.presets : []).slice(0,40).map(p => ({
      id:String(p?.id || uid()).slice(0,160),
      name:String(p?.name || '').trim().slice(0,60),
      cogitationLevel:p?.cogitationLevel === null ? null :
        (Number.isInteger(Number(p?.cogitationLevel)) && p?.cogitationLevel !== undefined
          ? Math.max(0,Math.min(9,Number(p.cogitationLevel))) : undefined),
      ...(Array.isArray(p?.divineEntries)?{divineEntries:divine?.normalizeEntries(p.divineEntries)||p.divineEntries}:{}),
      entries:(Array.isArray(p?.entries) ? p.entries : []).slice(0,1000).map(e=>{
        const level=Math.max(0,Math.min(9,Math.trunc(Number(e?.level)||0)));
        return {level,name:String(e?.name||'').slice(0,100),...slotOverride(normalizeSlotLevel(e?.slotLevel,level),level)};
      }).filter(e=>e.name)
    })).filter(p => p.name);
    if(audit78){
      const invalidNames=new Set([
        '7/symbolofstunning','8/symbolofinsanity',
        '7/greatersignofsealing','7/illusorypit','7/brilliantblade',
        '7/fiendform','7/imbuefamiliarwithspellability',
        '8/greaterdispellingscreen','8/stormwalk'
      ]);
      const key=e=>e.level+'/'+e.name.toLowerCase().replace(/[^a-z0-9]/g,'');
      for(const preset of presets) preset.entries=preset.entries.filter(e=>!invalidNames.has(key(e)));
    }
    const clampInt = (value,low,high,fallback) =>
      value !== undefined && value !== null && value !== '' && Number.isFinite(Number(value))
        ? Math.max(low,Math.min(high,Math.trunc(Number(value)))) : fallback;
    const abilities = Object.fromEntries(
      [['STR',10],['DEX',17],['WIS',12],['CHA',20]]
        .map(([key,baseline])=>[key,clampInt(input.abilities?.[key],1,99,baseline)])
    );
    if(advance18 && abilities.DEX===17)abilities.DEX=18;
    const skillOverrides = {};
    if(input.skillOverrides && typeof input.skillOverrides==='object' && !Array.isArray(input.skillOverrides)){
      for(const [key,record] of Object.entries(input.skillOverrides).slice(0,150)){
        if(!/^[a-z0-9-]{1,80}$/.test(key))continue;
        skillOverrides[key]={
          ranks:clampInt(record?.ranks,0,60,0),
          extra:clampInt(record?.extra,-100,100,0)
        };
      }
    }
    if(advance18){
      // Confirmed ranks to level 17, plus one Truespeak rank at 18.
      // Never lower an existing locally edited rank.
      for(const [id,rank] of Object.entries({
        'concentration':18,'spellcraft':20,'decipher-script':18,
        'knowledge-arcana':20,'knowledge-planes':18,'knowledge-nobility':12,
        'intimidate':16,'truespeak':1
      })){
        const previous=skillOverrides[id];
        skillOverrides[id]={ranks:Math.max(rank,previous?.ranks??0),extra:previous?.extra??0};
      }
    }
    if(advance19){
      // 8 points from level 18, 11 from level 19. Never overwrite a locally
      // edited rank outside the exact previous recorded values.
      const finalRanks={
        concentration:[18,22],spellcraft:[20,22],
        'knowledge-arcana':[20,22],intimidate:[16,19],
        'knowledge-planes':[18,20],truespeak:[1,3]
      };
      for(const [id,[previous,latest]] of Object.entries(finalRanks)){
        const entry=skillOverrides[id];
        if(!entry||entry.ranks===previous)skillOverrides[id]={ranks:latest,extra:entry?.extra??0};
      }
    }
    if(advance20){
      // User's standing skill priorities: 3 class-skill ranks, then 4
      // Truespeak cross-class ranks (8 points), total 11 points at level 20.
      for(const [id,before,after] of [
        ['spellcraft',22,23],['knowledge-arcana',22,23],
        ['concentration',22,23],['truespeak',3,7]
      ]){
        const previous=skillOverrides[id];
        if(!previous || previous.ranks===before)
          skillOverrides[id]={ranks:after,extra:previous?.extra??0};
      }
    }
    const countAt = level => prepared.filter(p=>preparedSlot(p,spells)===level).length;
    const requestedCogitation = input.cogitation && typeof input.cogitation==='object'
      ? input.cogitation : null;
    const initialLevel=6;
    const initialReserve = slots[initialLevel] > countAt(initialLevel) ? initialLevel : null;
    const level = requestedCogitation
      ? (requestedCogitation.level === null || requestedCogitation.level === '' ? null : clampInt(requestedCogitation.level,0,9,null))
      : initialReserve;
    const cogitation = {
      level,
      used:requestedCogitation?.used === true && level !== null,
      spellId:typeof requestedCogitation?.spellId === 'string' ? requestedCogitation.spellId.slice(0,160) : null
    };
    // If a phone briefly loads an old asset bundle, preserve existing
    // sheet information rather than replacing it with empty defaults.
    const sheet=sheetModel?.normalize(input.sheet) ?? input.sheet ?? null;
    if(acquireFreedom && sheet){
      const baseline=sheetModel.createDefault();
      for(const id of ['scroll-freedom-reserve','oil-bless-weapon']){
        const item=baseline.inventory.find(x=>x.id===id);
        if(item&&!sheet.inventory.some(x=>x.id===id||x.name.toLowerCase()===item.name.toLowerCase()))sheet.inventory.push(structuredClone(item));
      }
      if(Number(sheet.currency.gp)===667820)sheet.currency.gp=660070;
      const n='19 Marpenoth 1375 DR: purchased 2 Freedom scrolls (7,650 gp) and 1 Bless Weapon oil (100 gp), total 7,750 gp; one scroll transcribed, one held. Discretionary funds 660,070 gp, war reserve unchanged 395,750 gp.';
      if(!String(sheet.currency.notes).includes('19 Marpenoth 1375 DR: purchased 2 Freedom'))sheet.currency.notes=(n+'\\n'+String(sheet.currency.notes||'')).slice(0,2000);
    }
    if(acquireNinth && sheet){
      const updated=sheetModel.createDefault();
      const circlet=updated.inventory.find(x=>x.id==='jade-shapechange-circlet');
      if(circlet && !sheet.inventory.some(x=>x.id===circlet.id || x.name===circlet.name))
        sheet.inventory.push(structuredClone(circlet));
      if(Number(sheet.identity.characterLevel)===20){
        if([78674,191525,190525].includes(Number(sheet.identity.xp)))
          sheet.identity.xp=199525;
        sheet.identity.xpNext=210000;
        sheet.identity.xpNote=updated.identity.xpNote;
        if(Number(sheet.combat.maxHP)===160){
          sheet.combat.maxHP=168;
          if(Number(sheet.combat.currentHP)>0)sheet.combat.currentHP=Math.min(168,Number(sheet.combat.currentHP)+8);
        }
      }
      if([508000,690490,669320].includes(Number(sheet.currency.gp)))sheet.currency.gp=667820;
      if(Number(sheet.currency.fortressTreasuryGp)===35543)sheet.currency.fortressTreasuryGp=395750;
      const ledger='18 Marpenoth 1375 DR: discretionary liquid 667,820 gp after 21,170 gp for five ninth-circle scrolls and 1,500 gp jade focus; reserved war cash 395,750 gp (the fortress treasury field). No double-counting. Existing locally edited cash is preserved.';
      if(!String(sheet.currency.notes||'').includes('18 Marpenoth 1375 DR: discretionary liquid'))
        sheet.currency.notes=(ledger+'\\n'+String(sheet.currency.notes||'')).slice(0,2000);
      const audit='Five 9th-circle scrolls transcribed, jade focus owned; Level 20 choices: HP roll 8, INT +1, Absorption, Reaving Dispel. Check local character edits before adjusting custom values.';
      if(!sheet.audit.includes(audit))sheet.audit.unshift(audit);
    }
    if(advance && sheet){
      const baseline=sheetModel.createDefault();
      if(sheet.identity.characterLevel<=12){
        Object.assign(sheet.identity,{characterLevel:13,characterClass:baseline.identity.characterClass,era:baseline.identity.era,xp:Math.max(sheet.identity.xp,78674),xpNext:91000,xpNote:baseline.identity.xpNote});
        if(sheet.combat.maxHP===95){sheet.combat.maxHP=104;sheet.combat.currentHP=Math.min(104,sheet.combat.currentHP+9);}
        if(sheet.combat.bab===5)sheet.combat.bab=6;
        if(sheet.combat.baseSaves.will===9)sheet.combat.baseSaves.will=10;
      }
      // Update known stale cash, but preserve separately edited balances.
      const cur=sheet.currency;
      if((cur.gp===11755&&cur.sp===4&&cur.cp===3)||(cur.gp===9824&&cur.sp===3&&cur.cp===8)){
        Object.assign(cur,{gp:11367,sp:9,cp:8,notes:baseline.currency.notes});
      }else if(!cur.notes.includes('25 Mirtul 19:00')){
        cur.notes=(cur.notes+'\n'+baseline.currency.notes).slice(0,2000);
      }
      for(const item of baseline.inventory.filter(x=>x.id.startsWith('loot-'))){
        if(!sheet.inventory.some(x=>x.id===item.id||x.name.toLowerCase()===item.name.toLowerCase()))sheet.inventory.push(item);
      }
      for(const id of ['staff-transmutation','wand-orb-force']){
        const old=sheet.inventory.find(x=>x.id===id),updated=baseline.inventory.find(x=>x.id===id);
        if(old&&updated&&old.charges===50){old.charges=updated.charges;old.notes=updated.notes;}
      }
      for(const id of ['undead','esoterica-minor','caster-level','expanded-spellbook']){
        const old=sheet.features.find(x=>x.id===id),updated=baseline.features.find(x=>x.id===id);
        if(old&&updated)old.effect=updated.effect;else if(updated)sheet.features.push(updated);
      }
      const stale=['Latest experience needs checking','Lich +4 level adjustment','Recent shopping, treasury transfers'];
      sheet.audit=sheet.audit.filter(note=>!stale.some(p=>note.startsWith(p)));
      for(const note of baseline.audit.slice(0,3))if(!sheet.audit.includes(note))sheet.audit.push(note);
    }
    if(acquire && sheet){
      const baseline=sheetModel.createDefault();
      const cur=sheet.currency;
      // Only replace a precisely recognised source balance. Never deduct twice from custom cash.
      if((cur.gp===271517 && cur.sp===4 && cur.cp===8) || (cur.gp===11367 && cur.sp===9 && cur.cp===8)){
        Object.assign(cur,{gp:262892,sp:4,cp:8,notes:baseline.currency.notes});
      }else if(!String(cur.notes||'').includes('8,625 gp scrolls')){
        cur.notes=[cur.notes,baseline.currency.notes+' Balance not automatically overwritten because local value was edited.'].filter(Boolean).join('\n').slice(0,2000);
      }
      for(const item of baseline.inventory.filter(x=>['blessed-book','heroics-fighter-fragment'].includes(x.id))){
        if(!sheet.inventory.some(x=>x.id===item.id || x.name.toLowerCase()===item.name.toLowerCase()))sheet.inventory.push(item);
      }
      for(const note of baseline.audit.filter(note=>note.startsWith('All eight pre-Orathion'))){if(!sheet.audit.includes(note))sheet.audit.push(note);}
    }
    if(advance18 && sheet && sheet.identity.characterLevel<18){
      const baseline=sheetModel.createDefault();
      const oldMax=Number(sheet.combat.maxHP)||0;
      if(oldMax>0&&oldMax<150){
        const gained=150-oldMax;
        // Maintain the injury difference, rather than silently healing on upgrade.
        if(sheet.combat.currentHP>0)sheet.combat.currentHP=Math.min(150,sheet.combat.currentHP+gained);
        sheet.combat.maxHP=150;
      }
      sheet.identity.characterLevel=18;
      sheet.identity.characterClass=baseline.identity.characterClass;
      sheet.identity.xpNext=Math.max(Number(sheet.identity.xpNext)||0,171000);
      sheet.identity.xpNote='Level 18 confirmed. Current XP must be reconciled; stored historical XP retained. Next level is 171,000 XP.';
      sheet.combat.bab=Math.max(sheet.combat.bab,10);
      for(const [key,value] of Object.entries({fort:5,ref:5,will:14}))
        sheet.combat.baseSaves[key]=Math.max(sheet.combat.baseSaves[key]??0,value);
      for(const feat of baseline.feats.filter(f=>['combat-casting','quicken-spell'].includes(f.id)))
        if(!sheet.feats.some(f=>f.id===feat.id||f.name.toLowerCase()===feat.name.toLowerCase()))sheet.feats.push(feat);
      for(const feature of baseline.features.filter(f=>['esoterica-major','abjurant-armor','extended-abjuration','swift-abjuration'].includes(f.id)))
        if(!sheet.features.some(f=>f.id===feature.id||f.name.toLowerCase()===feature.name.toLowerCase()))sheet.features.push(feature);
      for(const feature of sheet.features){
        const latest=baseline.features.find(f=>f.id===feature.id);
        if(latest&&['undead','caster-level','esoterica-minor','esoterica-major'].includes(feature.id))feature.effect=latest.effect;
      }
      const pending='Level 18: eight skill points remain unspent after buying one cross-class Truespeak rank for two points.';
      sheet.audit=sheet.audit.filter(a=>!a.startsWith('Allocate 10 skill points gained at level 13')&&!a.startsWith('LA buyoff complete (+0). XP 78,674'));
      if(!sheet.audit.includes(pending))sheet.audit.unshift(pending);
      const uncertain='Level 18: reconcile current XP, treasury, date and consumables with the campaign ledger; old values preserved.';
      if(!sheet.audit.includes(uncertain))sheet.audit.unshift(uncertain);
    }
    // Separate level-18 gear migration also covers phones which loaded the
    // initial v11 update before the equipment audit was complete.
    const upgradeEquipment=(Number(input.version)||1)<12 && completeEquipmentDefaults;
    if(upgradeEquipment && sheet){
      const baseline=sheetModel.createDefault();
      const getUpdated=id=>baseline.inventory.find(x=>x.id===id);
      for(const [oldId,oldName,newId] of [
        ['cloak-resistance-3','Cloak of Resistance +3','cloak-resistance-5'],
        ['amulet-natural-armour-2','Amulet of Natural Armour +2','amulet-natural-armour-3']
      ]){
        const updated=getUpdated(newId);
        if(!updated)continue;
        const existing=sheet.inventory.some(x=>x.id===newId||x.name.toLowerCase()===updated.name.toLowerCase());
        if(existing)continue;
        const old=sheet.inventory.find(x=>x.id===oldId&&x.name.toLowerCase()===oldName.toLowerCase()&&x.equipped);
        if(old){
          old.id=updated.id;
          old.name=updated.name;
          old.notes=updated.notes;
        }else sheet.inventory.push(structuredClone(updated));
      }
      for(const id of ['orange-prism-ioun-stone','belt-of-battle','third-eye-clarity','boots-of-speed','pearl-power-5']){
        const updated=getUpdated(id);
        if(updated&&!sheet.inventory.some(x=>x.id===id||x.name.toLowerCase()===updated.name.toLowerCase()))
          sheet.inventory.push(structuredClone(updated));
      }
      // Replace only values matching the previous standard equipment.
      // User-edited bonuses or charges remain untouched.
      if(sheet.inventory.some(x=>x.id==='cloak-resistance-5'&&x.equipped)&&sheet.combat.saveResistance===3)
        sheet.combat.saveResistance=5;
      if(sheet.inventory.some(x=>x.id==='amulet-natural-armour-3'&&x.equipped)&&sheet.combat.enhanceNatural===2)
        sheet.combat.enhanceNatural=3;
      if(sheet.inventory.some(x=>x.id==='belt-of-battle'&&x.equipped)&&sheet.combat.initiativeMisc===4)
        sheet.combat.initiativeMisc=6;
    }
    if(advance19 && sheet){
      const baseline=sheetModel.createDefault();
      const wasEarlier=Number(sheet.identity.characterLevel)<19;
      if(wasEarlier){
        sheet.identity.characterLevel=19;
        if(['Wizard 5 / Master Specialist 10 / Abjurant Champion 3','Wizard 5 / Master Specialist 10 / Abjurant Champion 4'].includes(sheet.identity.characterClass))
          sheet.identity.characterClass=baseline.identity.characterClass;
        if(String(sheet.identity.era||'').includes('level 18'))
          sheet.identity.era=String(sheet.identity.era).replace('level 18','level 19');
        sheet.identity.xpNext=Math.max(Number(sheet.identity.xpNext)||0,190000);
        sheet.identity.xpNote='Level 19 confirmed, with 160 maximum HP. Exact current XP, including Wish costs, needs reconciliation; historical XP preserved. Next level 190,000 XP.';
        if(sheet.combat.maxHP===150){
          // Increase the maximum without healing unrelated damage.
          if(sheet.combat.currentHP>0)sheet.combat.currentHP=Math.min(160,sheet.combat.currentHP+10);
          sheet.combat.maxHP=160;
        }
        sheet.combat.bab=Math.max(Number(sheet.combat.bab)||0,11);
        sheet.combat.baseSaves.will=Math.max(Number(sheet.combat.baseSaves.will)||0,15);
      }
      for(const feature of baseline.features.filter(f=>f.id==='arcane-boost')){
        if(!sheet.features.some(x=>x.id===feature.id))sheet.features.push(feature);
      }
      for(const feature of sheet.features){
        const newer=baseline.features.find(x=>x.id===feature.id);
        if(!newer)continue;
        if(feature.id==='abjurant-armor' && String(feature.effect).includes('Shield grants +7'))
          Object.assign(feature,{effect:newer.effect,category:newer.category});
        if(feature.id==='caster-level' && String(feature.effect).includes('Level 18:'))
          feature.effect=newer.effect;
        if(feature.id==='undead' && String(feature.effect).includes('18d12'))
          feature.effect=newer.effect;
      }
      const oldAudit=/^Level 18: (1 Truespeak|eight skill points remain)/;
      sheet.audit=sheet.audit.filter(note=>!oldAudit.test(note));
      const note='Level 19: 160 HP (d12 roll 10), INT 34 with +6 headband; 8 level-18 and 11 level-19 skill points allocated; two new 9th-level spells (Gate, Plague of Undead). Exact current XP pending.';
      if(!sheet.audit.includes(note))sheet.audit.unshift(note);
    }
    // Level-19 post-Marquis inventory reconciliation. Adds confirmed purchases once,
    // repairs only recognised old equipped defaults, and never resets item charges.
    const postMarquis=(Number(input.version)||1)<20 && completePostMarquisDefaults;
    if(postMarquis && sheet){
      const latest=sheetModel.createDefault();
      const inventory=sheet.inventory;
      const fetch=id=>latest.inventory.find(x=>x.id===id);
      const has=item=>inventory.some(x=>x.id===item.id || String(x.name).toLowerCase()===item.name.toLowerCase());
      const upgrade=[
        ['headband-intellect-4','Headband of Intellect +4','headband-intellect-6'],
        ['ring-protection-3','Ring of Protection +3','ring-protection-5'],
        ['amulet-natural-armour-3','Amulet of Natural Armour +3','amulet-natural-armour-5']
      ];
      for(const [oldId,oldName,newId] of upgrade){
        const newer=fetch(newId);if(!newer||has(newer))continue;
        const old=inventory.find(x=>x.id===oldId&&x.name===oldName&&x.equipped);
        if(old)Object.assign(old,{id:newer.id,name:newer.name,location:newer.location,notes:newer.notes,equipped:true});
        else inventory.push(structuredClone(newer));
      }
      const sold=inventory.findIndex(x=>x.id==='cloak-resistance-5'&&x.name==='Cloak of Resistance +5'&&x.equipped);
      if(sold>=0)inventory.splice(sold,1);
      const mortal=inventory.find(x=>x.id==='ring-mortal-guise'&&x.name==='Ring of Mortal Guise');
      if(mortal){mortal.equipped=false;mortal.location='Carried / social-use swap';mortal.notes=fetch('ring-mortal-guise').notes;}
      // Old local saves can have individually edited magic gear. Add by exact
      // identity and leave existing items, charges, values and annotations intact.
      for(const id of [
        'ring-spell-battle','vest-archmagi','robe-arcane-might-necromancy',
        'cloak-displacement-minor','pale-green-prism-ioun-stone','dusty-rose-prism-ioun-stone',
        'rod-undead-mastery','rod-quicken-greater','rod-maximize-normal',
        'staff-necromancy','rod-keychains',
        'wand-acid','wand-greater-invisibility'
      ]){
        const item=fetch(id);
        if(item&&!has(item))inventory.push(structuredClone(item));
      }
      // Metamagic rods grant 3 daily uses; only the newly purchased copies
      // start fully charged. Historical staff/wand charges are never overwritten.
      const combat=sheet.combat;
      if(combat.enhanceNatural===3)combat.enhanceNatural=5;
      if(combat.deflection===3)combat.deflection=5;
      if(combat.armorMisc===0)combat.armorMisc=8;
      if(combat.attackMisc===0)combat.attackMisc=1;
      if(combat.saveMisc.fort===0)combat.saveMisc.fort=-2;
      if(combat.saveMisc.ref===0)combat.saveMisc.ref=1;
      if(combat.saveMisc.will===0)combat.saveMisc.will=1;
      if([262892,99817,845000].includes(Number(sheet.currency.gp))){
        sheet.currency.gp=544000;
        // The old copper/silver figures are left unchanged, but the note
        // explicitly warns that the new total is approximate.
      }
      const ledger='Post-Marquis estimated treasury ~845,000 gp. Confirmed expenditure 301,000 gp (Spell-Battle ring 12k, Staff of Necromancy 65k full, Greater Quicken Rod 170k, normal Maximize Rod 54k). Estimated remaining ~544,000 gp before two unpriced rod keychains. Earlier gold estimates superseded, not added.';
      if(!String(sheet.currency.notes).includes('Post-Marquis estimated treasury'))
        sheet.currency.notes=(ledger+'\\n'+sheet.currency.notes).slice(0,2000);
      const note='Post-Marquis: purchased Ring of Spell-Battle (combat slot), full Staff of Necromancy, Greater Quicken Rod and normal Maximize Rod for 301,000 gp total. Two custom rod keychains requested: price/quick-draw rules unconfirmed.';
      if(!sheet.audit.includes(note))sheet.audit.unshift(note);
    }
    // v21: two heavier rod clips and one standard Wand Bracelet, 12,000 gp
    // each. Only recognised former checkpoints are updated, once.
    const buyHolders=(Number(input.version)||1)<21 && completeHolderPurchaseDefaults;
    if(buyHolders && sheet){
      const latest=sheetModel.createDefault();
      const clipDefault=latest.inventory.find(x=>x.id==='rod-keychains');
      const wandDefault=latest.inventory.find(x=>x.id==='wand-bracelet');
      const clips=sheet.inventory.find(x=>x.id==='rod-keychains');
      if(clips){
        if(clips.valueGp===null || clips.valueGp===undefined || clips.valueGp===0)clips.valueGp=12000;
        if(String(clips.notes||'').includes('exact price and whether anything more than mundane tethering is allowed remain unagreed'))
          clips.notes=clipDefault.notes;
        else if(!String(clips.notes||'').includes('12,000 gp each'))
          clips.notes=(String(clips.notes||'')+' Confirmed price 12,000 gp per clip; heavier rod capacity is a house rule.').trim();
        if(clips.certainty==='provisional')clips.certainty='recorded';
        if(clips.location==='Commissioned / carried')clips.location=clipDefault.location;
      }else sheet.inventory.push(structuredClone(clipDefault));
      if(!sheet.inventory.some(x=>x.id==='wand-bracelet'||String(x.name).toLowerCase()==='wand bracelet'))
        sheet.inventory.push(structuredClone(wandDefault));
      if(Number(sheet.currency.gp)===544000)sheet.currency.gp=508000;
      const pricing='Two custom rod clips 12,000 gp each plus one Wand Bracelet 12,000 gp: additional 36,000 gp approved. Total after-Marquis purchases 337,000 gp; estimated remaining treasury ~508,000 gp.';
      if(!String(sheet.currency.notes||'').includes('additional 36,000 gp approved'))
        sheet.currency.notes=(pricing+'\n'+String(sheet.currency.notes||'')).slice(0,2000);
      sheet.audit=sheet.audit.map(note=>String(note).includes('Two custom rod keychains requested: price/quick-draw rules unconfirmed.')
        ? String(note).replace('Two custom rod keychains requested: price/quick-draw rules unconfirmed.','Two custom rod keychains and Wand Bracelet purchased for another 36,000 gp; heavier rod capacity is a house rule.')
        :note);
      const auditNote='Post-Marquis holder purchases: two rod keychains and one Wand Bracelet, 12,000 gp each, 36,000 gp total; estimated remaining ~508,000 gp. Rod holder weight allowance is campaign-specific.';
      if(!sheet.audit.includes(auditNote))sheet.audit.unshift(auditNote);
    }
    if(advance20 && sheet && Number(sheet.identity.characterLevel)<=19){
      const baseline=sheetModel.createDefault();
      sheet.identity.characterLevel=20;
      if(String(sheet.identity.characterClass).includes('Abjurant Champion 4'))
        sheet.identity.characterClass='Wizard 5 / Master Specialist 10 / Abjurant Champion 5';
      if(String(sheet.identity.era).includes('level 19'))
        sheet.identity.era=String(sheet.identity.era).replace('level 19','level 20');
      sheet.identity.xpNext=Math.max(Number(sheet.identity.xpNext)||0,210000);
      sheet.identity.xpNote=baseline.identity.xpNote;
      // Maximum HP remains at the known level-19 value until the user rolls.
      // No ability score, prepared spell, or XP is invented.
      if(Number(sheet.combat.bab)===11)sheet.combat.bab=12;
      for(const newFeature of baseline.features.filter(x=>x.id==='martial-arcanist')){
        if(!sheet.features.some(x=>x.id===newFeature.id))sheet.features.push(structuredClone(newFeature));
      }
      for(const feature of sheet.features){
        const updated=baseline.features.find(x=>x.id===feature.id);
        if(!updated)continue;
        if(feature.id==='abjurant-armor'&&String(feature.effect).includes('Shield grants +8'))
          Object.assign(feature,{effect:updated.effect,category:updated.category});
        if(feature.id==='caster-level'&&String(feature.effect).includes('Level 19:'))
          feature.effect=updated.effect;
        if(feature.id==='undead'&&String(feature.effect).includes('19d12'))
          feature.effect=updated.effect;
      }
      const note='Level 20: Abjurant Champion 5 staged (Martial Arcanist), +1 BAB, casting level 20. HP d12 roll, one ability increase, and two house-rule spell choices unconfirmed. Standing-priority skill ranks assigned: Spellcraft 23, Knowledge (arcana) 23, Concentration 23, Truespeak 7.';
      if(!sheet.audit.includes(note))sheet.audit.unshift(note);
    }
    if((Number(input.version)||1)<25 && sheet && sheetModel?.addProcurement)sheetModel.addProcurement(sheet);
    if((Number(input.version)||1)<26 && sheet && sheetModel?.equipProcurement)sheetModel.equipProcurement(sheet,abilities);
    const level20 = {
      hitDie: Number.isInteger(Number(input.level20?.hitDie)) && Number(input.level20.hitDie)>=1 && Number(input.level20.hitDie)<=12
        ?Number(input.level20.hitDie):null,
      ability: ['STR','DEX','INT','WIS','CHA'].includes(input.level20?.ability)?input.level20.ability:null
    };
    if(acquireNinth && sheet?.identity.characterLevel===20){
      if(level20.hitDie===null && sheet.combat.maxHP===168)level20.hitDie=8;
      if(level20.ability===null && intelligence===34){intelligence=35;level20.ability='INT';}
      else if(level20.ability===null && intelligence===35)level20.ability='INT';
    }
    const intTomeMigration=(input.intTomeRevision||0)<1;
    if(intTomeMigration&&spellcastingLevel===20){if(intelligence===35||intelligence===40)intelligence=38;else if(intelligence===34&&sheet?.identity.characterLevel>=20)intelligence=38;if(autoSlots)slots.splice(0,slots.length,...calcSlots(intelligence,spellcastingLevel).totals);if(sheet?.inventory){sheet.inventory=sheet.inventory.filter(x=>!/^Tome of Clear Thought\s*\+5(?:\s*\(.*\))?$/i.test(String(x.name||'')));const headband=sheet.inventory.find(x=>x.id==='headband-intellect-6');if(headband)headband.notes='+6 enhancement. Campaign base Intelligence 27 +5 inherent (replaces +2) =32; equipped 38. Does not add skill points.';}}
    advanceConfirmed22(sheet,skillOverrides);
    advanceConfirmed23(sheet,skillOverrides,abilities,intelligence);
    if(advanceConfirmed24(sheet,skillOverrides,abilities,intelligence)){
      intelligence=49;
      if(autoSlots)slots.splice(0,slots.length,...calcSlots(intelligence,spellcastingLevel).totals);
      const genesis=spells.find(s=>s.name==='Genesis'&&s.level===9);
      if(genesis)genesis.notes=genesis.notes.replace('Not yet cast.','Cast once; 5,000 XP expenditure already included in the confirmed XP balance.').replace('no automatic XP deduction','no automatic XP deduction');
    }
    const fifthCash=acquireFifth&&!fifthAlreadyRecorded?recordFifthPurchase(sheet):'';
    const acquireMeridian=(input.meridianLootRevision||0)<1&&recordMeridian(sheet);
    const acquireMaerovan=(input.maerovanRevision||0)<1&&addMaerovan(spells);
    const acquireDowntime=(input.meridianDowntimeRevision||0)<1&&recordMeridianDowntime(sheet);
    const acquireCourt=(input.courtRevision||0)<1&&recordCourt(sheet);
    const acquireCourtTranscription=(input.courtTranscriptionRevision||0)<1&&transcribeCourt(spells,sheet);
    const apotheosisApplied=allowApotheosis&&(input.apotheosisRevision||0)<1&&!!divine?.migrate(sheet,skillOverrides,abilities,intelligence);
    const postAsmodeusApplied=allowApotheosis&&(input.apotheosisRevision||0)<2&&(apotheosisApplied||(input.apotheosisRevision||0)>=1)&&!!divine?.postAsmodeus(sheet);
    const relicApplied=allowApotheosis&&(input.apotheosisRevision||0)<3&&(postAsmodeusApplied||(input.apotheosisRevision||0)>=2)&&!!divine?.equipImperium(sheet);
    const level27Applied=allowApotheosis&&(input.apotheosisRevision||0)<4&&(relicApplied||(input.apotheosisRevision||0)>=3)&&!!divine?.advance27(sheet,skillOverrides);
    const level28Applied=allowApotheosis&&(input.apotheosisRevision||0)<5&&(level27Applied||(input.apotheosisRevision||0)>=4)&&!!divine?.advance28(sheet,skillOverrides,intelligence);
    if(level28Applied){intelligence=50;if(autoSlots)slots.splice(0,slots.length,...calcSlots(intelligence,spellcastingLevel).totals);}
    const level29Applied=allowApotheosis&&(input.apotheosisRevision||0)<6&&((input.apotheosisRevision||0)>=5||level28Applied)&&advanceKharazeth29(sheet,skillOverrides,intelligence,spells);
    if(level29Applied){intelligence=54;if(autoSlots)slots.splice(0,slots.length,...calcSlots(intelligence,spellcastingLevel).totals);}
    const rank10Applied=allowApotheosis&&(input.apotheosisRevision||0)<7&&((input.apotheosisRevision||0)>=6||level29Applied)&&!!divine?.advanceRank10(sheet);
    const divineState=divine?.normalize(input.divine)||{prepared:[],restRounds:0,log:[]};
    const damagePresets=(Array.isArray(input.damagePresets)?input.damagePresets:[]).slice(0,40)
      .filter(x=>x&&typeof x==='object')
      .map(x=>({
        id:String(x.id||uid()).slice(0,140),
        name:String(x.name||'').trim().slice(0,65),
        formula:String(x.formula||'').replace(/\s+/g,'').slice(0,18)
      })).filter(x=>x.name&&/^([1-9]\d?)d(3|4|6|8|10|12|20|100)([+-]\d{1,4})?$/.test(x.formula));
    return {
      version:catalogueReady && fifthReady ? DATA_VERSION : (Number(input.version) || 1),fifthAcquisitionRevision:acquireFifth?1:(input.fifthAcquisitionRevision||0),meridianLootRevision:acquireMeridian?1:(input.meridianLootRevision||0),maerovanRevision:acquireMaerovan?1:(input.maerovanRevision||0),meridianDowntimeRevision:acquireDowntime?1:(input.meridianDowntimeRevision||0),courtRevision:acquireCourt?1:(input.courtRevision||0),courtTranscriptionRevision:acquireCourtTranscription?1:(input.courtTranscriptionRevision||0),
      spells,prepared,slots,manualSlots:autoSlots ? manualSlots : [...slots],
      autoSlots,spellcastingLevel,intelligence,intTomeRevision:1,necroBonus,presets,
      cogitation,abilities,skillOverrides,level20,sheet,damagePresets,factotum:normalizeFactotum(input.factotum),divine:divineState,apotheosisRevision:rank10Applied?7:level29Applied?6:level28Applied?5:level27Applied?4:relicApplied?3:postAsmodeusApplied?2:apotheosisApplied?1:(input.apotheosisRevision||0),
      journal:(()=>{let j=String(input.journal??'');if(intTomeMigration)j=[j,'Tome of Clear Thought +5 consumed: replaces prior +2 inherent bonus, does not stack. Permanent Intelligence 27+5+6=38; with Arcane Ascendancy +6 net enhancement increase, 44. Migration adjusts known unbuffed 35 or double-counted 40 to 38; other locally edited scores retained for review. No preparations expended.'].filter(Boolean).join('\n\n'); if(advance&&!j.includes('78,674 / 91,000'))j=[j,window.LEVEL13_JOURNAL].filter(Boolean).join('\n\n');if(acquire&&!j.includes('Eight scrolls bought at standard minimum'))j=[j,window.PREFIGHT_ACQUISITION_JOURNAL].filter(Boolean).join('\n\n');if(advance18&&!j.includes('Level 18: Wizard 5 / Master Specialist 10'))j=[j,window.LEVEL18_JOURNAL].filter(Boolean).join('\n\n');if(advance19&&!j.includes('Level 19: Wizard 5 / Master Specialist 10'))j=[j,window.LEVEL19_JOURNAL].filter(Boolean).join('\n\n');if((Number(input.version)||1)<20&&completePostMarquisDefaults&&!j.includes('Post-Marquis equipment purchase 301,000 gp'))j=[j,'Post-Marquis equipment purchase 301,000 gp: Ring of Spell-Battle 12,000; full Staff of Necromancy 65,000; Greater Quicken Rod 170,000; normal Maximize Rod 54,000.'].filter(Boolean).join('\n\n');if(buyHolders&&!j.includes('Two rod keychains and one Wand Bracelet'))j=[j,'Two rod keychains and one Wand Bracelet purchased at 12,000 gp each, 36,000 gp combined. Total post-Marquis purchase outlay 337,000 gp; treasury approximately 508,000 gp. Custom rod holders use approved heavier capacity.'].filter(Boolean).join('\n\n');if(acquireFreedom&&!j.includes('Freedom scroll transcribed for phane preparation'))j=[j,'19 Marpenoth 1375 DR: Freedom scroll transcribed for phane preparation, second held as emergency scroll; 100 gp Bless Weapon oil acquired. 7,750 gp deducted from discretionary funds. No spells prepared or scroll charges used in combat.'].filter(Boolean).join('\n\n');if(acquireNinth&&!j.includes('Five ninth-circle scrolls transcribed'))j=[j,'18 Marpenoth 1375 DR: Five ninth-circle scrolls transcribed into Blessed Book: Effulgent Epuration, Teleportation Circle, Astral Projection, Shapechange and Mage\'s Disjunction. Scrolls cost 21,170 gp; jade Shapechange focus cost 1,500 gp. Level-20 choices confirmed: Absorption and Reaving Dispel; HP 168; INT 35 with headband. XP 199,525 after milestones and Gate. No daily spell slots or preparations auto-spent.'].filter(Boolean).join('\n\n');if(acquireFifth&&!fifthAlreadyRecorded)j=[fifthJournal+' '+fifthCash,j].filter(Boolean).join('\n\n');if(acquireMeridian&&!j.includes(meridianMark))j=[meridianJournal,j].filter(Boolean).join('\n\n');if(acquireDowntime&&!j.includes(meridianDowntimeMark))j=[meridianDowntimeJournal,j].filter(Boolean).join('\n\n');if(acquireCourt&&!j.includes(courtMark))j=[courtJournal,j].filter(Boolean).join('\n\n');if(acquireCourtTranscription&&!j.includes(courtTranscriptionMark))j=[courtTranscriptionJournal,j].filter(Boolean).join('\n\n');if(apotheosisApplied&&!j.includes(divine.MARK))j=[divine.MARK+': Arakthos +24,000 XP; Apotheosis +25,000 XP; level 26 Factotum 6, divine rank 1; both salient abilities confirmed. All four companions also level 26 and rank 1. No additional expenditure or rest. See character audit for local discrepancies.',j].join('\n\n');if(postAsmodeusApplied&&!j.includes(divine.ASMODEUS_MARK))j=[divine.ASMODEUS_MARK+': Lesser deity rank 6; eight locked abilities; 1,874,691 gp liquid checkpoint. Four relics and seven archives agreed in principle; delivery, effects and treaty scrutiny pending. No Asmodeus ascension commitment; Arakthos spark and soul secured. No resource reset.',j].filter(Boolean).join('\n\n');if(relicApplied&&!j.includes(divine.RELIC_MARK))j=[divine.RELIC_MARK+': User confirmed relics equipped. Imperium replaces wielded Staff of Power (retained); other relics for companions. No treasury change or automatic spell restoration. Supersedes prior pending-delivery note.',j].filter(Boolean).join('\n\n');if(level27Applied&&!j.includes(divine.L27_MARK))j=[divine.L27_MARK+': 373,339 XP / 378,000; Factotum 7; Legendary Commander; 22 approved skill points; max HP 324. No automatic recruitment, expenditure or rest.',j].filter(Boolean).join('\n\n');if(level28Applied&&!j.includes(divine.L28_MARK))j=[divine.L28_MARK+': 394,339 XP / 406,000; Factotum 8; INT 50 equipped, 23 approved skill points, 336 maximum HP, Cunning Surge. No rest or treasury change.',j].filter(Boolean).join('\n\n');if(level29Applied&&!j.includes('AC-KHARAZETH-L29-1'))j=[L29_NOTE,j].join('\n\n');return j.slice(0,100000);})(),lastSaved:new Date().toISOString()
    };
  };
  const load = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return stateFactory();
      const previous = JSON.parse(raw);
      const next = normalizeData(previous);
      if ((next.apotheosisRevision||0)>(previous.apotheosisRevision||0) || (Number(previous.version) || 1) < next.version || (previous.intTomeRevision||0)<1 || (next.fifthAcquisitionRevision||0)>(previous.fifthAcquisitionRevision||0) || (next.meridianLootRevision||0)>(previous.meridianLootRevision||0) || (next.maerovanRevision||0)>(previous.maerovanRevision||0) || (next.meridianDowntimeRevision||0)>(previous.meridianDowntimeRevision||0) || (next.courtRevision||0)>(previous.courtRevision||0) || (next.courtTranscriptionRevision||0)>(previous.courtTranscriptionRevision||0) || (next.sheet?.identity?.demilichRules===true && previous.sheet?.identity?.demilichRules!==true) || (next.sheet?.identity?.characterLevel>previous.sheet?.identity?.characterLevel && [22,23,24].includes(next.sheet?.identity?.characterLevel))) {
        // Persist the migration once so intentional later deletions are kept.
        const newApotheosis=(next.apotheosisRevision||0)>(previous.apotheosisRevision||0);
        try {
          const key=STORAGE_KEY+(newApotheosis?(next.apotheosisRevision>=7?'-pre-rank10-v1-backup':next.apotheosisRevision>=6?'-pre-level29-v1-backup':next.apotheosisRevision>=5?'-pre-level28-v1-backup':next.apotheosisRevision>=4?'-pre-level27-v1-backup':next.apotheosisRevision>=3?'-pre-infernal-relics-v1-backup':next.apotheosisRevision>=2?'-pre-asmodeus-r6-v1-backup':'-pre-apotheosis-l26-v1-backup'):(previous.intTomeRevision||0)<1?'-pre-int-tome-v1-backup':'-pre-v'+next.version+'-backup');
          if(!localStorage.getItem(key))localStorage.setItem(key,raw);
          localStorage.setItem(STORAGE_KEY,JSON.stringify(next));
        } catch(e) {
          console.warn('Unable to persist grimoire migration', e);
          if(newApotheosis){
            const safe=normalizeData(previous,false);
            safe.sheet?.audit?.unshift('Apotheosis update deferred: browser could not save a safety copy or write the migrated record. Export a JSON backup and free storage before reloading. No divine migration applied.');
            return safe;
          }
        }
      }
      return next;
    } catch(e) { console.warn('Unable to load local save', e); return stateFactory(); }
  };
  let state=load();
  // Shared, local-only state interface for the Dice tab's skill checks.
  window.GRIMOIRE = {
    getState:()=>state,
    activeBuffStats:()=>activeBuffStats(state),
    checkModifiers:()=>checkModifiers(state),
    applyDemilichForm(scores){
      // Explicit activation only. Never infer the final mental scores from a stale backup.
      if(!state.sheet||state.sheet.identity.demilichRules)return false;
      const sh=state.sheet;
      if(Number(sh.identity.characterLevel)<21){toast('Reconcile the character level first (confirmed demilich checkpoint: 21 HD).');return false;}
      const vals=['INT','WIS','CHA'].map(k=>Number(scores?.[k]));
      if(vals.some(n=>!Number.isInteger(n)||n<1||n>99)){toast('Enter the final permanent equipped mental scores, not the amount of the bonus.');return false;}
      // Save the entire previous local grimoire before touching anything.
      try{localStorage.setItem(STORAGE_KEY+'-pre-demilich-backup',JSON.stringify(state));}catch(e){toast('Cannot create a safety copy. Export your Grimoire before proceeding.');return false;}
      const [int,wis,cha]=vals;state.intelligence=int;state.abilities.WIS=wis;state.abilities.CHA=cha;
      sh.identity.race='Lesser Tiefling Demilich';sh.identity.size='Diminutive';sh.identity.demilichRules=true;
      sh.combat.speedFt=180;
      sh.combat.defencesNotes='Demilich: DR 15/epic AND bludgeoning; vorpal weapons bypass DR but deal half damage. Turn resistance +20; acid, fire and sonic resistance 20; immune to cold, electricity, polymorph and mind-affecting effects. Magic immunity (Ex) covers magical and supernatural effects except shatter (half crystalline damage), dispel evil (3d6, Fort half), and holy smite (normal). Beneficial effects/self-casting interaction requires campaign ruling; do not assume bypass. Retains undead traits.';
      sh.combat.attackNotes='Skull touch: 10d6+20 negative energy damage to living targets, no damage save; separate Fortitude save vs permanent paralysis. Natural weapons count as epic for DR. Diminutive skull has 0 ft reach. Soul trapping and fear aura use separate DCs. Body symbiosis and weapon manipulation are not assumed.';
      const feature=(id,name,effect,max=null)=>{const old=sh.features.find(x=>x.id===id);if(old){old.name=name;old.category='Demilich';old.effect=effect;return;}sh.features.push({id,name,category:'Demilich',effect,usesPerDay:max,usedToday:0,notes:''});};
      feature('lich-defenses','Demilich defences',sh.combat.defencesNotes);
      feature('lich-touch','Demilich damaging touch','10d6+20 negative energy to living targets on melee touch, no damage save. Natural weapons treated as epic. Insight bonus equal to HD on touch attacks.');
      feature('lich-paralysis','Demilich paralysing touch','Separate Fortitude save, DC 10 + HD + CHA modifier, or permanent paralysis. Remove paralysis or a curse-removing spell can free the victim; cannot be dispelled.');
      feature('lich-fear','Demilich fear aura','Within 60 ft, creatures below 5 HD that see the demilich save Will DC 14 + CHA modifier against fear (CL 21).');
      feature('lich-phylactery','Phylactery and eight soul gems','Eight completed soul gems, each acts as a phylactery. Reform in 1d10 days unless the original phylactery and all eight gems are destroyed. Crafting costs already resolved in campaign; no deduction in this app.');
      feature('demi-trap-soul','Trap the Soul (Su)','Visible living creature within 300 ft: Fort DC 10 + HD + CHA modifier. Failure traps soul in one gem, body crumbles; soul consumed after 24 hours. Success inflicts 4 negative levels and does not spend a use. Death ward adds +5 on the save and prevents negative levels. Count only successful captures.',8);
      feature('demi-still','Perfect Automatic Still Spell (Ex)','All known spells can be cast without somatic components. Does not remove verbal, material, focus, or XP requirements.');
      feature('demi-slas','At-will spell-like abilities','Alter self, astral projection, create undead, create greater undead, death knell, enervation, greater dispel magic, harm, summon monster I–IX, telekinesis, weird. CL equals spellcaster level; save DC 10 + HD + CHA modifier. These do not expend prepared spell slots. Magic immunity interactions remain unresolved.');
      feature('demi-planar-ally','Greater Planar Ally (Sp)','Twice daily; template spell-like ability, no prepared slot spent.',2);
      feature('demi-transference','Phylactery Transference (Su)','Wearable items placed near phylactery confer their benefits remotely, respecting standard body-slot limits. Does not automatically grant remote activation or wielding of rods, staffs, scythe or other held items. Physical handling and beneficial-magic interaction require ruling.');
      feature('demi-movement','Diminutive skull','Fly 180 ft. (perfect); +4 size to AC/attack; −12 grapple; +12 size Hide; 1 ft space, 0 ft reach. No additional STR/DEX changes specified by template.');
      feature('demi-mental','Mental and racial bonuses','Template grants +10 INT, WIS, CHA. Final equipped scores entered explicitly; never add +10 a second time. Six specified skills receive +20 racial instead of prior +8 lich bonus.');
      const feat=(id,name,effect,max=null)=>{if(sh.feats.some(x=>x.id===id||x.name.toLowerCase()===name.toLowerCase()))return;sh.feats.push({id,name,source:'Epic SRD / demilich template',effect,kind:'Epic (template)',notes:'Granted by the template; not a class-level feat selection.',usesPerDay:max,usedToday:0});};
      feat('demi-blinding-speed','Blinding Speed','Free action: act as hasted for up to 5 rounds/day, nonconsecutive. Track rounds; do not stack with Haste.',5);
      feat('demi-auto-quicken','Automatic Quicken Spell','Levels 0–3 can be quickened without higher slots; normal quicken restrictions and action limit apply.');
      feat('demi-tenacious','Tenacious Magic','Choose one known spell or SLA (not yet confirmed). If dispelled, suppressed 1d4 rounds instead; suppressed rounds do not count against duration. Do not apply to every spell.');
      for(const x of sh.inventory){if(!x.equipped)continue;const loc=String(x.location||'');if(/wield|held/i.test(loc)||/^(Weapon|Rod|Staff)/i.test(x.category)){x.equipped=false;x.location='Stored near phylactery (not held)';continue}if(/worn/i.test(loc)){x.location='Phylactery / '+loc.replace(/^worn\s*\/?\s*/i,'');}}
      sh.audit.unshift('Demilich template explicitly activated. Confirm mental scores and that manual AC/attack/skill extras do not already include the HD insight, size or +12 racial increment. No XP, wealth, HP, spellcasting progression, skill ranks, prepared spells, or item charges were changed.');
      sh.audit.unshift('Unresolved: beneficial magic vs magic immunity, skull/body symbiosis and weapon handling, Tenacious Magic choice. No house rule presumed.');
      state.sheet=sheetModel?.normalize(sh)??sh;recalculateSlots();persist();render();toast('Demilich rules enabled. Existing preparations and inventory retained.');return true;
    },
    recordLevel20HitDie(value){
      const die=Number(value);
      if(state.sheet?.identity.characterLevel!==20||state.level20?.hitDie!==null
        ||!Number.isInteger(die)||die<1||die>12)return false;
      state.level20.hitDie=die;
      const c=state.sheet.combat;
      // Preserve injuries: increase both HP values by the new Hit Die
      // only when the level-19 maximum is the expected 160.
      if(c.maxHP===160){
        c.maxHP+=die;
        if(c.currentHP>0)c.currentHP+=die;
      }else{
        // Do not silently overwrite custom HP; record only the roll.
        state.sheet.audit.unshift('Level 20 hit die rolled '+die+'; HP was already custom-edited, so maximum HP needs manual reconciliation.');
      }
      persist();render();window.refreshGrimoireSkills?.();return true;
    },
    recordLevel20Ability(code){
      if(state.sheet?.identity.characterLevel!==20||state.level20?.ability!==null
        ||!['STR','DEX','INT','WIS','CHA'].includes(code))return false;
      if(code==='INT')state.intelligence=Math.min(99,state.intelligence+1);
      else state.abilities[code]=Math.min(99,(Number(state.abilities[code])||10)+1);
      state.level20.ability=code;
      persist();render();window.refreshGrimoireSkills?.();return true;
    },
    updateSkill(id,ranks,extra){
      if(!/^[a-z0-9-]{1,80}$/.test(id))return;
      state.skillOverrides[id]={
        ranks:Math.max(0,Math.min(60,Math.trunc(Number(ranks)||0))),
        extra:Math.max(-100,Math.min(100,Math.trunc(Number(extra)||0)))
      };
      persist();window.refreshGrimoireSkills?.();
    },
    resetSkill(id){
      delete state.skillOverrides[id];
      persist();window.refreshGrimoireSkills?.();
    },
    updateSheet(mutator){
      if(!state.sheet||typeof mutator!=='function')return false;
      mutator(state.sheet);
      state.sheet=sheetModel?.normalize(state.sheet) ?? state.sheet;
      persist();render();return true;
    },
    resetSheet(){
      if(!sheetModel)return false;
      state.sheet=sheetModel.createDefault();
      persist();render();return true;
    },
    saveDamagePreset(name,formula){
      name=String(name||'').trim().slice(0,65);
      formula=String(formula||'').replace(/\s+/g,'').toLowerCase();
      if(!name||!/^([1-9]\d?)d(3|4|6|8|10|12|20|100)([+-]\d{1,4})?$/.test(formula)
        ||Number(formula.split('d')[0])>40
        ||Math.abs(Number((formula.match(/[+-]\d+$/)||[])[0]||0))>1000)return false;
      const previous=state.damagePresets.find(x=>x.name.toLowerCase()===name.toLowerCase());
      if(!previous&&state.damagePresets.length>=40)return false;
      if(previous)previous.formula=formula;
      else state.damagePresets.push({id:uid(),name,formula});
      persist();window.refreshCombatRolls?.();
      return true;
    },
    deleteDamagePreset(id){
      state.damagePresets=state.damagePresets.filter(x=>x.id!==id);
      persist();window.refreshCombatRolls?.();
    }
  };
  const dcFor = (level,school) => 10 + Number(level) + Math.floor((activeBuffStats(state).ab.INT-10)/2) + focusBonus(state,school);
  let levelFilter='all';
  const LIBRARY_PAGE_SIZE=40;
  let libraryLimit=LIBRARY_PAGE_SIZE;
  const activeTags=new Set();
  const tagsOf=spell=>Array.isArray(spell.tags)?spell.tags:(spellTagger?.tagsFor(spell)||[]);
  const spellMatchesTags=(spell,mode)=>{
    if(!activeTags.size)return true;
    const names=tagsOf(spell);
    const hit=tag=>tag==='__untagged__'?!names.length:names.includes(tag);
    return mode==='all'?[...activeTags].every(hit):[...activeTags].some(hit);
  };
  let view='library';
  let toastTimeout;
  function persist(){
    recalculateSlots();
    state.lastSaved = new Date().toISOString();
    try {localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}
    catch(e){toast('Could not save locally. Export a backup to avoid losing changes.'); console.error(e);}
  }
  function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>el.classList.remove('show'),3500);}
  function currentCount(level){return state.prepared.filter(p=>preparedSlot(p,state.spells)===level).length;}
  function cogitationOccupies(level){return state.cogitation?.level===level ? 1 : 0;}
  function prepLimit(level){return Math.max(0,(state.slots[level]||0)-cogitationOccupies(level));}
  function prepContext(){
    const ordinary=state.slots.map((_,level)=>({free:prepLimit(level),necro:false}));
    const book=new Map(state.spells.map(s=>[s.id,s]));
    for(const copy of state.prepared){
      const spell=book.get(copy.spellId);
      if(!spell)continue;
      const slot=ordinary[normalizeSlotLevel(copy.slotLevel,spell.level)];
      slot.free--;
      if(spell.school==='Necromancy')slot.necro=true;
    }
    const high=divine?.slots(activeBuffStats(state).ab.INT,divine.has(state,'salient-divine-spellcasting'))||[];
    return {ordinary,divine:high.map(x=>({...x,free:x.total-divine.count(state,x.level)}))};
  }
  function slotChoices(context,spell){
    const choices=[];
    for(let level=spell.level;level<=MAX_LEVEL;level++){
      const {free,necro}=context.ordinary[level];
      // Auto totals include a specialist slot: keep it open for Necromancy.
      const reserve=state.autoSlots&&slotRules&&spell.school!=='Necromancy'&&!necro?1:0;
      if(free>reserve)choices.push({level,free:free-reserve,divine:false});
    }
    for(const {level,free} of context.divine){
      if(free>0)choices.push({level,free,divine:true});
    }
    return choices;
  }
  // If a buff expires, preserve all preparations and casts. Already-spent
  // copies count against the reduced capacity; never permit extra casts.
  function remainingCastCapacity(level){
    const spent=state.prepared.filter(p=>p.used&&preparedSlot(p,state.spells)===level).length;
    return Math.max(0,prepLimit(level)-spent);
  }
  function updateStats(){
    $('#stat-spells').textContent=state.spells.length;
    const high=divine?.slots(activeBuffStats(state).ab.INT,divine.has(state,'salient-divine-spellcasting'))||[];
    const highPrep=state.divine?.prepared||[];
    $('#stat-prep').textContent=`${state.prepared.length + highPrep.length + (state.cogitation?.level!==null?1:0)} / ${state.slots.reduce((a,b)=>a+b,0)+high.reduce((n,x)=>n+x.total,0)}`;
    $('#stat-cast').textContent=state.prepared.filter(p=>p.used).length+highPrep.filter(p=>p.used).length;
    const selectedLevel = levelFilter==='all' ? 6 : Number(levelFilter);
    $('#stat-dc').textContent=dcFor(selectedLevel,'Necromancy');
    $('#stat-dc-label').textContent=`Level ${selectedLevel} · Necromancy`;
    $('#hero-int').textContent=activeBuffStats(state).ab.INT;
    if($('#hero-class'))$('#hero-class').textContent=state.sheet?.identity.characterClass||'Wizard 5 / Master Specialist 10 / Abjurant Champion 3';
    if($('#hero-cl'))$('#hero-cl').textContent=activeBuffStats(state).cl;
    if($('#hero-necro'))$('#hero-necro').textContent=state.spellcastingLevel+3;
    const baseDC=10+Math.floor((activeBuffStats(state).ab.INT-10)/2);
    $('#standard-dc-formula').textContent=`${baseDC+focusBonus(state,'')} + level`;
    $('#necro-dc-formula').textContent=`${baseDC+focusBonus(state,'Necromancy')} + level`;
  }
  function makeFilters(){
    $('#level-filters').innerHTML=['all',0,1,2,3,4,5,6,7,8,9].map(l=>{
      const text = l==='all'?'All circles':l===0?'0':String(l);
      return `<button type="button" class="filter-pill ${String(l)===String(levelFilter)?'active':''}" data-level="${l}" aria-pressed="${String(l)===String(levelFilter)}">${text}</button>`;
    }).join('');
  }
  function renderTagFilters(base){
    const main=$('#tag-filter-primary'),more=$('#tag-filter-more');
    if(!main||!more||!spellTagger)return;
    const observed=new Set(state.spells.flatMap(tagsOf));
    const core=spellTagger.core.filter(tag=>observed.has(tag)||activeTags.has(tag));
    const custom=[...observed].filter(tag=>!spellTagger.core.includes(tag)).sort((a,b)=>a.localeCompare(b));
    const all=[...core,...custom,'__untagged__'];
    const primary=new Set(spellTagger.primary);
    const makeButton=tag=>{
      const number=base.filter(s=>tag==='__untagged__'?!tagsOf(s).length:tagsOf(s).includes(tag)).length;
      const label=tag==='__untagged__'?'Untagged':tag;
      return `<button type="button" class="tag-filter-chip ${activeTags.has(tag)?'active':''}" data-tag-filter="${esc(tag)}" aria-pressed="${activeTags.has(tag)}">${esc(label)} <span class="tag-count">${number}</span></button>`;
    };
    main.innerHTML=all.filter(tag=>primary.has(tag)).map(makeButton).join('');
    more.innerHTML=all.filter(tag=>!primary.has(tag)).map(makeButton).join('');
    $('#tag-selection-summary').textContent=activeTags.size?`${activeTags.size} selected`:'All purposes';
    $('#tag-clear').disabled=!activeTags.size;
  }
  function renderLibrary(){
    const q=$('#search').value.trim().toLocaleLowerCase();
    const status=$('#status-filter').value;
    const schoolFilter=$('#school-filter').value;
    const favorites=$('#only-faves').checked;
    const base=state.spells.filter(s=>(levelFilter==='all'||s.level===Number(levelFilter)) && (status==='all'||s.status===status) && (schoolFilter==='all'||(schoolFilter==='unverified'?!s.school:s.school===schoolFilter)) && (!favorites||s.favorite) && (!q||[s.name,s.school,s.source,s.description,spellReference?.get(s)?.description||'',s.notes,s.components,s.range,s.target,s.duration,s.sr,...tagsOf(s)].join(' ').toLocaleLowerCase().includes(q)));
    const spells=base.filter(s=>spellMatchesTags(s,$('#tag-match-mode').value)).sort((a,b)=>a.level-b.level||a.name.localeCompare(b.name));
    renderTagFilters(base);
    $('#result-count').textContent=`${spells.length} matching · ${Math.min(spells.length,libraryLimit)} loaded`;
    const context=prepContext();
    $('#spell-list').innerHTML=spells.length?spells.slice(0,libraryLimit).map(s=>{
      const available=slotChoices(context,s).length>0;
      const brief=s.description||spellReference?.get(s)?.description||'';
      const mechanics=[['Casting time',s.casting],['Components',s.components],['Range',s.range],
        ['Target / area / effect',s.target],['Duration',s.duration],['Saving throw',s.save],['Spell resistance',s.sr]];
      const mechanicsHTML=mechanics.map(([label,value])=>'<div><dt>'+esc(label)+'</dt><dd class="'+(value?'':'not-verified')+'">'+esc(value||'Not yet verified')+'</dd></div>').join('');
      const rolled=spellReference?.rollFor(s,{
        casterLevel:activeBuffStats(state).cl,necroLevel:activeBuffStats(state).necroCL
      });
      return `<article class="spell-card">
        <div class="spell-top"><span class="spell-level" title="${esc(labelLevel(s.level))}">${s.level}</span><div class="spell-head"><h3>${esc(s.name)}</h3><div class="spell-tags">${s.school?`<span class="tag ${s.school==='Necromancy'?'necro':''}">${esc(s.school)}</span>`:'<span class="tag">School unverified</span>'}${s.status==='cyst'?'<span class="tag cyst">Mother Cyst</span>':''}<span class="tag spell-dc" title="Saving throw DC, if applicable">DC ${dcFor(s.level,s.school)}</span></div></div></div>
        <div class="spell-purpose-tags" aria-label="Spell purpose tags">${tagsOf(s).slice(0,5).map(tag=>`<button type="button" class="tag tag-purpose" data-tag-filter="${esc(tag)}" title="Filter spells tagged ${esc(tag)}">${esc(tag)}</button>`).join('')}${tagsOf(s).length>5?`<span class="tag" title="View or edit to see all tags">+${tagsOf(s).length-5}</span>`:''}</div>
        <p class="spell-description ${brief?'':'empty'}">${brief?esc(brief):'Description not yet recorded. Add an effect summary in this spell record.'}</p>
        <details class="spell-mechanics"><summary>Full spell details</summary><dl>${mechanicsHTML}</dl><p class="muted small">Reference: ${esc(s.source||'Not recorded')} · ${esc(s.detailsSource||'Campaign notes / user entry')}</p></details>
        <div class="spell-actions"><button type="button" class="text-button" data-action="edit" data-id="${esc(s.id)}">View / edit</button>${rolled?`<button type="button" class="text-button" data-action="roll-effect" data-id="${esc(s.id)}" title="${esc(rolled.type)}">⚄ Roll effect</button>`:''}<button type="button" class="star-button ${s.favorite?'starred':''}" data-action="favorite" data-id="${esc(s.id)}" aria-label="${s.favorite?'Remove from':'Add to'} favourites" title="Favourite">${s.favorite?'★':'☆'}</button><button type="button" class="add-button" data-action="quick-prepare" data-id="${esc(s.id)}" ${available?'':'disabled title="No eligible free slots"'}>＋ Prepare</button></div>
      </article>`;
    }).join('')+(spells.length>libraryLimit
      ?'<div class="library-more"><button type="button" class="btn btn-outline" data-action="load-more">Show more spells ('+(spells.length-libraryLimit)+' remaining)</button></div>'
      :''):'<div class="empty-state"><strong>No spells found</strong><p>Try a different search or filter, or create a new inscription.</p></div>';
    makeFilters();
  }
  function prepare(spellId){
    const spell=state.spells.find(x=>x.id===spellId);
    if(!spell)return;
    const choices=slotChoices(prepContext(),spell);
    if(!choices.length){toast('No eligible free slots for this spell.');return;}
    const dialog=$('#prepare-slot-dialog');
    dialog.dataset.spellId=spell.id;
    $('#prepare-slot-spell').textContent=spell.name+' · '+labelLevel(spell.level)+' spell';
    $('#prepare-slot-select').innerHTML=choices.map(({level,free,divine:high})=>
      `<option value="${level}">${labelLevel(level)}${high?' (Divine Spellcasting)':level===spell.level?' (normal slot)':''} · ${free} free</option>`).join('');
    dialog.showModal();
  }
  function confirmPreparation(event){
    event.preventDefault();
    const dialog=$('#prepare-slot-dialog');
    const spell=state.spells.find(s=>s.id===dialog.dataset.spellId);
    const level=Number($('#prepare-slot-select').value);
    const choice=spell&&slotChoices(prepContext(),spell).find(s=>s.level===level);
    if(!choice){dialog.close();toast('That slot is no longer available.');return;}
    if(choice.divine){
      state.divine.prepared.push({id:uid(),spellId:spell.id,name:spell.name,baseLevel:spell.level,slotLevel:level,notes:'',used:false});
    }else{
      state.prepared.push({id:uid(),spellId:spell.id,used:false,...slotOverride(level,spell.level)});
    }
    dialog.close();persist();render();toast(`${spell.name} prepared in a ${labelLevel(level).toLowerCase()} slot.`);
  }
  // UI-only preferences; never included in or modify the character save.
  const foldKey='malzareth-grimoire-folds-v1';
  let folds={};try{folds=JSON.parse(localStorage.getItem(foldKey)||'{}')||{};}catch{}
  function foldPreference(key,fallback){return typeof folds[key]==='boolean'?folds[key]:fallback;}
  function initializeFolds(){for(const el of document.querySelectorAll('details[data-fold-key]'))el.open=foldPreference(el.dataset.foldKey,el.open);}
  document.addEventListener('toggle',e=>{const el=e.target;if(el?.matches?.('details[data-fold-key]')){folds[el.dataset.foldKey]=el.open;try{localStorage.setItem(foldKey,JSON.stringify(folds));}catch{}}},true);
  function renderPrep(){
    const prior=new Map([...$('#preparation-list').querySelectorAll('[data-fold-key]')].map(el=>[el.dataset.foldKey,el.open]));
    const max=Math.max(6,...state.spells.map(s=>s.level),...state.slots.map((n,i)=>n>0?i:0));
    const context=prepContext();
    $('#preparation-list').innerHTML=Array.from({length:max+1},(_,level)=>{
      const spells=state.spells.filter(s=>s.level===level).sort((a,b)=>a.name.localeCompare(b.name));
      const entries=state.prepared.filter(p=>preparedSlot(p,state.spells)===level);
      const total=state.slots[level]||0;
      const count=entries.length, reserved=cogitationOccupies(level);
      const used=entries.filter(p=>p.used).length;
      const ready=Math.min(entries.length-used,remainingCastCapacity(level));
      const hasNecro=entries.some(p=>state.spells.find(s=>s.id===p.spellId)?.school==='Necromancy');
      const overLimit=Math.max(0,count+reserved-total);
      const open=Array.from({length:Math.max(total-count-reserved,0)},
        ()=>'<div class="prep-item is-open"><span class="prep-name">Empty spell slot</span></div>').join('');
      const content=entries.map(p=>{
        const spell=state.spells.find(s=>s.id===p.spellId);
        if(!spell)return '';
        return `<div class="prep-item ${p.used?'is-cast':''}" title="${esc(spell.school||'School unverified')}"><span class="prep-name">${esc(spell.name)}${spell.school==='Necromancy'?' ✦':''}${level!==spell.level?` <small class="muted">· base L${spell.level} · DC ${dcFor(spell.level,spell.school)}</small>`:''}</span><button type="button" data-action="toggle-cast" data-id="${esc(p.id)}" class="cast-button ${p.used?'is-restoring':''}" ${!p.used&&ready===0?'disabled title="Current slot capacity exhausted"':''}>${p.used?'Restore':ready===0?'Unavailable':'Cast'}</button><button type="button" class="remove-prep" data-action="remove-prep" data-id="${esc(p.id)}" title="Remove prepared spell" aria-label="Remove ${esc(spell.name)}">×</button></div>`;
      }).join('');
      const cog=state.cogitation;
      const castSpell=cog?.spellId?state.spells.find(s=>s.id===cog.spellId):null;
      const feat=reserved
        ? `<div class="prep-item is-reserved ${cog.used?'is-cast':''}"><span class="prep-name">✧ Alacritous Cogitation — ${cog.used?'expended'+(castSpell?' ('+esc(castSpell.name)+')':''):'open reserved slot'}</span></div>`
        : '';
      return `<details class="prep-section grimoire-fold prep-fold" data-fold-key="prep-${level}" ${(prior.has("prep-"+level)?prior.get("prep-"+level):foldPreference("prep-"+level,false))?"open":""}><summary class="prep-top"><div class="prep-heading"><div class="prep-symbol">${level===0?'◌':level}</div><div><h3>${esc(labelLevel(level))}</h3><p>${used} cast · ${ready} ready${count-used>ready?' · '+(count-used-ready)+' unavailable':''}${reserved?' · 1 feat slot':''}</p></div></div><div><div class="prep-meter">${count+reserved} / ${total} slots</div><div class="meter-track"><div class="meter-fill" style="width:${total?Math.min(100,100*(count+reserved)/total):0}%"></div></div></div></summary><div class="prep-content"><div class="prep-items">${content}${feat}${open || (!content&&!feat?'<div class="prep-item is-open"><span class="prep-name">No open slots</span></div>':'')}</div><div class="prep-controls"><select aria-label="Choose a spell for ${esc(labelLevel(level))}" id="prep-select-${level}" ${spells.length?'':'disabled'}>${spells.length?spells.map(s=>`<option value="${esc(s.id)}">${esc(s.name)}</option>`).join(''):'<option>No known spells at this level</option>'}</select><button type="button" class="btn btn-outline" data-action="prepare-level" data-level="${level}" ${spells.some(s=>slotChoices(context,s).length)?'':'disabled'}>＋ Prepare</button></div>${overLimit?`<div class="prep-warning">⚠ ${overLimit} slot${overLimit===1?' is':'s are'} over the current limit. No spells were deleted. Only remaining current slot capacity can be cast; regain INT or adjust preparations.</div>`:''}${total>0&&!hasNecro?'<div class="prep-warning">✧ A Necromancy spell is still required for the specialist slot at this level.</div>':''}</div></details>`;
    }).join('');
  }
  function renderCogitation(){
    const feat=state.cogitation;
    const levelSelect=$('#alacritous-level');
    const oldLevel=levelSelect.value;
    levelSelect.innerHTML='<option value="">No reservation</option>'+
      state.slots.map((n,l)=>{
        const eligible=n>currentCount(l) || feat.level===l;
        return n>0 || feat.level===l
          ? `<option value="${l}" ${eligible?'':'disabled'}>Level ${l} · ${n} slots${!eligible?' (full)':''}</option>`
          : '';
      }).join('');
    levelSelect.value=feat.level===null?'':String(feat.level);
    levelSelect.disabled=feat.used;
    const spellSelect=$('#alacritous-spell');
    const chosen=feat.spellId || '';
    const valid=feat.level!==null && (state.slots[feat.level]||0)>0;
    const available=valid?state.spells.filter(s=>s.level<=feat.level).sort((a,b)=>a.level-b.level||a.name.localeCompare(b.name)):[];
    spellSelect.innerHTML='<option value="">Choose a known spell…</option>'+
      available.map(spell=>`<option value="${esc(spell.id)}">${spell.level} · ${esc(spell.name)}</option>`).join('');
    spellSelect.value=available.some(s=>s.id===chosen)?chosen:'';
    spellSelect.disabled=!valid||feat.used;
    const occupied=feat.level===null?false:currentCount(feat.level)<state.slots[feat.level];
    const canCast=valid&&occupied&&!feat.used&&!!spellSelect.value;
    $('#alacritous-cast').disabled=!canCast;
    $('#alacritous-status').textContent=feat.used?'Expended':feat.level===null?'Not reserved':!occupied?'Overbooked':'Ready';
    $('#alacritous-hint').textContent=feat.used?'Rest to refresh this feat.':
      feat.level===null?'Select a slot level to reserve.':
      !occupied?'No unprepared slot remains at this level.':
      'One slot stays open for a spell of level '+feat.level+' or lower.';
  }
  function renderDCPreview(){
    const level=Number($('#spell-level').value);
    const school=$('#spell-school').value;
    $('#spell-dc-preview').textContent=`Potential saving throw DC: ${dcFor(level,school)} · Level ${level}${school==='Necromancy'?' · Necromancy bonus applied':''}. Only applies to spells with saving throws.`;
  }
  function renderPresets(){
    const select=$('#preset-select');
    const previous=select.value;
    select.innerHTML='<option value="">Choose a preset…</option><option value="__campaign">✧ Last recorded campaign preparation</option>'+
      state.presets.map(p=>`<option value="${esc(p.id)}">${esc(p.name)} (${p.entries.length} spells)</option>`).join('');
    if([...select.options].some(o=>o.value===previous)) select.value=previous;
  }
  function savePreset(){
    const input=$('#preset-name'), name=input.value.trim();
    if(!name){toast('Give this preparation preset a name first.');input.focus();return;}
    if(!state.prepared.length&&!state.divine?.prepared.length){toast('Prepare at least one spell before saving a preset.');return;}
    const entries=state.prepared.flatMap(p=>{
      const spell=state.spells.find(s=>s.id===p.spellId);
      return spell?[{level:spell.level,name:spell.name,...slotOverride(preparedSlot(p,state.spells),spell.level)}]:[];
    });
    const existing=state.presets.find(p=>p.name.toLowerCase()===name.toLowerCase());
    if(existing&&!confirm(`Overwrite existing preset “${existing.name}”?`))return;
    if(!existing&&state.presets.length>=40){toast('Maximum of 40 presets reached.');return;}
    const divineEntries=(state.divine?.prepared||[]).map(x=>({...x,used:false}));
    if(existing){existing.entries=entries;existing.cogitationLevel=state.cogitation.level;existing.divineEntries=divineEntries;}
    else state.presets.push({id:uid(),name:name.slice(0,60),entries,cogitationLevel:state.cogitation.level,divineEntries});
    persist();renderPresets();
    $('#preset-select').value=existing?.id||state.presets.at(-1).id;
    input.value='';toast(`Saved “${name}” preset.`);
  }
  function loadPreset(){
    const id=$('#preset-select').value;
    if(!id){toast('Choose a preparation preset first.');return;}
    if(id==='__campaign'){loadRecordedPreparation();return;}
    const preset=state.presets.find(p=>p.id===id);
    if(!preset)return;
    if(!confirm(`Replace today's ordinary prepared spells with “${preset.name}”? ${Array.isArray(preset.divineEntries)?'Divine preparations will also be replaced.':'Existing divine preparations will be retained.'}`))return;
    const next=[];let skipped=0;
    const priorCogitation=state.cogitation;
    if(preset.cogitationLevel!==undefined){
      const level=preset.cogitationLevel;
      state.cogitation={
        level:level!==null && state.slots[level]>0?level:null,
        used:false,spellId:null
      };
      if(level!==null && state.cogitation.level===null)skipped++;
    }else state.cogitation={...priorCogitation,used:false,spellId:null};
    for(const entry of preset.entries){
      const spell=state.spells.find(s=>s.name===entry.name&&s.level===entry.level);
      const level=normalizeSlotLevel(entry.slotLevel,entry.level);
      if(!spell||next.filter(p=>preparedSlot(p,state.spells)===level).length>=prepLimit(level)){skipped++;continue;}
      next.push({id:uid(),spellId:spell.id,used:false,...slotOverride(level,spell.level)});
    }
    state.prepared=next;
    if(Array.isArray(preset.divineEntries)&&state.divine&&divine)state.divine.prepared=divine.normalizeEntries(preset.divineEntries).map(x=>({...x,id:uid(),used:false}));
    persist();render();
    toast(skipped?`Preset loaded; ${skipped} spell(s) skipped (unknown or insufficient slots).`:`Loaded “${preset.name}”.`);
  }
  function deletePreset(){
    const id=$('#preset-select').value;
    if(!id||id==='__campaign'){toast('Choose a saved custom preset to delete.');return;}
    const p=state.presets.find(p=>p.id===id);
    if(!p||!confirm(`Delete preparation preset “${p.name}”?`))return;
    state.presets=state.presets.filter(p=>p.id!==id);persist();renderPresets();
    toast('Preset deleted.');
  }
  function recalculateSlots(){
    if(state.autoSlots&&slotRules) state.slots=[...calcSlots(activeBuffStats(state).ab.INT,state.spellcastingLevel).totals];
  }
  function overPreparedTotal(){
    return state.slots.reduce((sum,slots,l)=>sum+Math.max(0,currentCount(l)+cogitationOccupies(l)-slots),0);
  }
  function renderSlotControls(){
    for(const [key,id] of [['STR','ability-str'],['DEX','ability-dex'],['WIS','ability-wis'],['CHA','ability-cha']]){
      $('#'+id).value=state.abilities[key];
    }
    $('#intelligence-score').value=state.intelligence;
    $('#necro-bonus').value=state.necroBonus;
    $('#auto-slot-calc').checked=state.autoSlots;
    $('#wizard-spell-level').value=state.spellcastingLevel;
    $('#manual-slot-section').hidden=state.autoSlots;
    const effectiveInt=activeBuffStats(state).ab.INT;
    const breakdown=calcSlots(effectiveInt,state.spellcastingLevel);
    if(breakdown.entries.length){
      const columns = breakdown.entries.map(e=>{
        const available=e.base>0 && e.accessible;
        return `<tr class="${e.level===4?'highlight-level':''}"><td>${e.level===0?'Cantrip':e.level+'th'}</td><td>${available?e.base:'—'}</td><td>${available?e.bonus:'—'}</td><td>${available?e.specialty:'—'}</td><td><strong>${e.total}</strong></td></tr>`;
      }).join('');
      $('#slot-breakdown').innerHTML=
        `<details><summary>D&amp;D 3.5 slot breakdown · Level ${state.spellcastingLevel}, active INT ${effectiveInt} (modifier ${breakdown.modifier>=0?'+':''}${breakdown.modifier})</summary><div class="slot-table-wrap"><table class="slot-table"><thead><tr><th>Spell</th><th>Base</th><th>INT</th><th>Specialist</th><th>Total</th></tr></thead><tbody>${columns}</tbody></table></div></details>`+
        `<p class="muted small">${state.autoSlots?'Automatic slots use active Intelligence ('+state.intelligence+' permanent equipped; '+effectiveInt+' active). Campaign rule: temporary Intelligence grants bonus slots. Expired buffs reduce capacity without deleting preparations or restoring spent spells.':'Manual slot override enabled; active-INT calculated totals shown above for reference.'}</p>`;
    }else $('#slot-breakdown').textContent='Slot calculation is unavailable offline; manual totals are retained.';
    $('#slot-controls').innerHTML=state.slots.map((n,l)=>`<label class="slot-control">${l===0?'Cantrip':`Level ${l}`}<input type="number" min="0" max="50" step="1" value="${n}" data-slot-level="${l}" aria-label="Daily slots for ${esc(labelLevel(l))}"></label>`).join('');
  }
  // Guide buttons spend an actual prepared copy (lowest usable slot first).
  function guideCopies(spell,context){
    const ordinary=state.prepared.filter(p=>p.spellId===spell.id)
      .map(p=>({entry:p,level:preparedSlot(p,state.spells),high:false}));
    const high=(state.divine?.prepared||[]).filter(p=>p.spellId===spell.id&&p.baseLevel===spell.level)
      .map(p=>({entry:p,level:p.slotLevel,high:true}));
    const copies=[...ordinary,...high].sort((a,b)=>a.level-b.level);
    const capacity=new Map();
    const ready=copies.filter(({entry,level,high})=>{
      if(entry.used)return false;
      if(!capacity.has(level)){
        const total=context.divine.find(x=>x.level===level)?.total||0;
        const used=(state.divine?.prepared||[]).filter(p=>p.slotLevel===level&&p.used).length;
        capacity.set(level,high?total-used:remainingCastCapacity(level));
      }
      if(capacity.get(level)<1)return false;
      capacity.set(level,capacity.get(level)-1);
      return true;
    });
    return {copies,ready};
  }
  function castBuff(spellId){
    const spell=state.spells.find(s=>s.id===spellId);
    if(!spell)return false;
    const {copies,ready}=guideCopies(spell,prepContext());
    const copy=ready[0];
    if(!copy){toast(copies.some(p=>!p.entry.used)?'Current slot capacity exhausted. Restore Intelligence or wait until rest.':'No uncast prepared copies of this spell.');return false;}
    copy.entry.used=true;
    persist();render();toast(spell.name+' cast from '+labelLevel(copy.level).toLowerCase()+'.');
    return true;
  }
  const combatGuide=window.GRIMOIRE_COMBAT_GUIDE;
  const combatName=raw=>combatGuide?.key(raw)||'';
  function renderQuickSpells(only=null,{keepFocus=false}={}){
    if(view!=='journal'||!combatGuide)return;
    const context=prepContext();
    const active=document.activeElement;
    const focused=keepFocus&&active?.closest('.combat-quick-list')?active.dataset:null;
    const rows=state.spells.map(spell=>{
      const tags=tagsOf(spell);
      return {spell,tags,roles:combatGuide.classify(spell,tags)};
    }).sort((a,b)=>a.spell.level-b.spell.level||a.spell.name.localeCompare(b.spell.name));
    for(const mode of only?[only]:['defensive','offensive']){
      const list=document.querySelector(`[data-combat-list="${mode}"]`);
      const query=document.querySelector(`[data-combat-search="${mode}"]`).value;
      const tokens=query.toLowerCase().trim().split(/\s+/).map(combatName).filter(Boolean);
      const readyOnly=document.querySelector(`[data-combat-ready="${mode}"]`).checked;
      const all=rows.filter(row=>row.roles[mode]);
      const rendered=all.filter(({spell,tags})=>{
        const searchable=combatName([spell.name,spell.school,...tags].join(' '));
        return tokens.every(word=>searchable.includes(word));
      }).flatMap(({spell})=>{
        const result=guideCopies(spell,context);
        const ready=result.ready.length,spent=result.copies.filter(p=>p.entry.used).length;
        if(readyOnly&&!ready)return [];
        const eligible=slotChoices(context,spell).length>0;
        const summary=(spell.description||spellReference?.get(spell)?.description||'').split(/\n/)[0];
        const save=String(spell.save||'').trim();
        const dc=save&&!/^none\b/i.test(save)?' · DC '+dcFor(spell.level,spell.school)+' if applicable':'';
        const status=ready+' ready · '+spent+' cast'+(result.copies.length-spent>ready?' · '+(result.copies.length-spent-ready)+' unavailable':'');
        const id=esc(spell.id), name=esc(spell.name);
        return [`<article class="combat-quick-row" data-buff-name="${name}" data-buff-level="${spell.level}">
          <strong>${name}</strong>
          <p class="muted small">${esc(labelLevel(spell.level))} · ${esc(spell.school||'School unverified')}${dc}</p>
          ${summary?`<p>${esc(summary.length>160?summary.slice(0,157)+'…':summary)}</p>`:''}
          <p class="muted small" data-buff-status>${status}</p>
          <div class="button-row">
            <button type="button" class="btn btn-outline" data-action="edit" data-id="${id}" aria-label="Details for ${name}">Details</button>
            <button type="button" class="btn btn-outline" data-action="quick-prepare" data-id="${id}" data-buff-prepare aria-label="Prepare ${name}" ${eligible?'':'disabled title="No eligible free slot"'}>Prepare</button>
            <button type="button" class="btn btn-accent" data-action="buff-cast" data-id="${id}" data-buff-cast aria-label="Cast ${name}" ${ready?'':'disabled title="No ready copy"'}>Cast${ready?' ('+ready+')':''}</button>
          </div>
        </article>`];
      });
      list.innerHTML=rendered.join('')||'<p class="muted small">No spells match. Try a different search or turn off Ready only.</p>';
      document.querySelector(`[data-combat-count="${mode}"]`).textContent=`${rendered.length} of ${all.length} ${mode} spells`;
      if(focused){
        const button=[...list.querySelectorAll('button')].find(b=>b.dataset.action===focused.action&&b.dataset.id===focused.id);
        if(button&&!button.disabled)button.focus({preventScroll:true});
      }
    }
  }
  function renderAlterCombat(){
    if(view!=='journal'||!combatGuide)return;
    const panel=$('#alter-combat-options');
    const canLoad=divine?.has(state,'salient-alter-reality');
    // Only regenerate if availability changes; keep open cards and scroll position.
    if(panel.dataset.available===String(!!canLoad))return;
    panel.dataset.available=String(!!canLoad);
    panel.innerHTML=combatGuide.reality.map(([category,options],i)=>`<details class="reference-card" ${i===0?'open':''}><summary>${esc(category)}</summary>
      ${options.map(([name,level,source,reason,ref],j)=>`<article class="combat-quick-row">
        <strong>${esc(name)}</strong> <span class="muted small">· ${source} ${level}</span>
        <p>${esc(reason)}</p>
        <div class="button-row">
          ${ref?`<a class="text-button" href="https://www.d20srd.org/srd/spells/${ref}.htm" target="_blank" rel="noopener">Spell rules</a>`:''}
          ${canLoad?`<button type="button" class="btn btn-outline" data-action="alter-combat-load" data-id="${i}:${j}" aria-label="Load ${esc(name)} in Alter Reality tracker">Load in tracker</button>`:''}
        </div>
      </article>`).join('')}
    </details>`).join('');
  }
  function loadAlterCombat(id){
    if(!divine?.has(state,'salient-alter-reality')||!combatGuide)return;
    const [i,j]=id.split(':').map(Number);
    const option=combatGuide.reality[i]?.[1]?.[j];
    const field=$('#divine-ar-name');
    if(!option||!field)return;
    setView('prepared');
    field.value=option[0];
    $('#divine-ar-level').value=String(option[1]);
    $('#divine-ar-meta').value='0';
    field.scrollIntoView({block:'center'});
    field.focus({preventScroll:true});
  }
  function renderSpellGuide(selector,versionId,label){
    const canonical=name=>String(name??'').trim().toLowerCase().replace(/\s+/g,' ');
    const rows=document.querySelectorAll(selector+' [data-buff-name]');
    let matched=0;
    const context=prepContext();
    for(const row of rows){
      const level=Number(row.dataset.buffLevel);
      const spell=state.spells.find(s=>Number(s.level)===level&&canonical(s.name)===canonical(row.dataset.buffName));
      const button=row.querySelector('[data-buff-prepare]'),castButton=row.querySelector('[data-buff-cast]'),status=row.querySelector('[data-buff-status]'),viewButton=row.querySelector('[data-buff-view]'),dc=row.parentElement?.querySelector('[data-offensive-dc]');
      if(!button||!status)continue;
      if(!spell){if(viewButton){viewButton.disabled=true;delete viewButton.dataset.id;}if(dc)dc.textContent='';button.disabled=true;delete button.dataset.id;if(castButton){castButton.disabled=true;delete castButton.dataset.id;castButton.title='Spell not in your current spellbook';}status.textContent='Not in your current spellbook';button.title='Add or learn the spell first';continue;}
      matched++;
      if(viewButton){viewButton.disabled=false;viewButton.dataset.id=spell.id;}
      if(dc){const save=String(spell.save||'').trim();dc.textContent=save&&!/^none\b/i.test(save)?' · DC '+dcFor(spell.level,spell.school)+' if applicable':'';}
      const result=guideCopies(spell,context);
      const uncast=result.copies.filter(p=>!p.entry.used).length,cast=result.copies.length-uncast;
      const ready=result.ready.length;
      const free=slotChoices(context,spell).reduce((total,x)=>total+x.free,0);
      button.dataset.id=spell.id;
      button.disabled=free===0;
      button.title=free===0?'No eligible free preparation slots':'Choose a slot for '+spell.name;
      if(castButton){castButton.dataset.id=spell.id;castButton.disabled=ready===0;castButton.title=ready===0?'No uncast prepared copies':'Cast one prepared copy of '+spell.name;castButton.textContent=ready>0?'Cast ('+ready+')':'Cast';}
      status.textContent=ready+' ready · '+cast+' cast · '+free+' eligible free slot'+(free===1?'':'s')+(uncast>ready?' · '+(uncast-ready)+' unavailable':'');
    }
    const version=document.getElementById(versionId);
    if(version)version.textContent='v61 · '+rows.length+' '+label+' · '+matched+' matched to your spellbook';
  }

  const DEMI_ATWILL={"alter-self":"Alter Self","astral-projection":"Astral Projection","create-undead":"Create Undead","create-greater-undead":"Create Greater Undead","death-knell":"Death Knell","enervation":"Enervation","greater-dispel":"Greater Dispel Magic","harm":"Harm","summon-1":"Summon Monster I","summon-2":"Summon Monster II","summon-3":"Summon Monster III","summon-4":"Summon Monster IV","summon-5":"Summon Monster V","summon-6":"Summon Monster VI","summon-7":"Summon Monster VII","summon-8":"Summon Monster VIII","summon-9":"Summon Monster IX","telekinesis":"Telekinesis","weird":"Weird","skull-touch":"Skull touch"};
  let lastDemiUse='';
  function demiFeature(id){
    if(!state.sheet?.identity?.demilichRules)return null;
    const list=id==='demi-blinding-speed'?state.sheet.feats:state.sheet.features;
    if(!['demi-trap-soul','demi-planar-ally','demi-blinding-speed'].includes(id))return null;
    const item=list?.find(f=>f.id===id);
    return item&&Number.isInteger(item.usesPerDay)&&item.usesPerDay>0?item:null;
  }
  function useDemiDaily(id,delta){
    const x=demiFeature(id);
    if(!x)return false;
    const used=Math.max(0,Math.min(x.usesPerDay,Number(x.usedToday)||0));
    if(delta!==1&&delta!==-1)return false;
    if((delta===1&&used>=x.usesPerDay)||(delta===-1&&used<=0))return false;
    x.usedToday=used+delta;
    lastDemiUse=(delta===1?'Recorded: ':'Undid one use: ')+x.name;
    persist();render();toast(lastDemiUse);
    return true;
  }
  function useDemiAtWill(id){
    if(!state.sheet?.identity?.demilichRules||!Object.prototype.hasOwnProperty.call(DEMI_ATWILL,id))return false;
    lastDemiUse=DEMI_ATWILL[id]+' used (at will; no slot spent). Resolve effect separately.';
    renderDemiPowers();toast(lastDemiUse);return true;
  }
  function renderDemiPowers(){
    const panel=document.getElementById('demilich-powers');if(!panel)return;
    const active=state.sheet?.identity?.demilichRules===true;
    const status=document.getElementById('demi-power-status');
    const hd=Number(state.sheet?.identity?.characterLevel)||0,cha=Math.floor((Number(activeBuffStats(state).ab.CHA||10)-10)/2);
    if(status)status.textContent=active?'Template active · SLA/soul/paralysis DC '+(10+hd+cha)+' · Fear aura DC '+(14+cha)+' · Spellcaster level '+state.spellcastingLevel:'Demilich template not enabled; innate controls locked.';
    for(const el of panel.querySelectorAll('[data-demi-atwill],[data-demi-active]'))el.disabled=!active;
    for(const el of panel.querySelectorAll('[data-demi-remaining]')){
      const id=el.dataset.demiRemaining,x=demiFeature(id);
      el.textContent=x?(x.usesPerDay-Math.max(0,Math.min(x.usesPerDay,Number(x.usedToday)||0)))+' / '+x.usesPerDay+' remaining today':'Daily counter not recorded — check Character traits.';
    }
    for(const el of panel.querySelectorAll('[data-demi-spend],[data-demi-restore]')){
      const x=demiFeature(el.dataset.id);
      el.disabled=!x||(el.hasAttribute('data-demi-restore')?(Number(x.usedToday)||0)<=0:(Number(x.usedToday)||0)>=x.usesPerDay);
    }
    const soul=panel.querySelector('[data-demi-active]');
    const trap=demiFeature('demi-trap-soul');
    if(soul)soul.disabled=!trap||(Number(trap.usedToday)||0)>=trap.usesPerDay;
    const last=document.getElementById('demi-last-use');if(last)last.textContent=lastDemiUse||'No power recorded in this session.';
  }
  function factotumInfo(){
    const level=factotumLevel(state.sheet),active=level>=1&&level<=9,limit=level===1?2:level>=2&&level<=4?3:level>=5&&level<=7?4:level>=8&&level<=9?5:0;
    const f=state.factotum||(state.factotum=normalizeFactotum(null));
    const daily=state.sheet?.features?.find(x=>x.id==='factotum-arcane-dilettante')||null;
    const skills=FACTOTUM_SKILLS.map(([id,name,base])=>({id,name,ranks:Number(state.skillOverrides?.[id]?.ranks??base)})).filter(s=>s.ranks>=1).sort((a,b)=>a.name.localeCompare(b.name));
    const secondDaily=state.sheet?.features?.find(x=>x.id==='factotum-arcane-dilettante-2')||null;
    const thirdDaily=state.sheet?.features?.find(x=>x.id==='factotum-arcane-dilettante-3')||null;
    const fourthDaily=state.sheet?.features?.find(x=>x.id==='factotum-arcane-dilettante-4')||null;
    return {fourthDaily,f,level,active,limit,left:Math.max(0,limit-f.spent),daily,secondDaily,thirdDaily,skills,intMod:Math.floor((activeBuffStats(state).ab.INT-10)/2)};
  }
  function factotumSpend(kind,key=''){
    const {f,active,level,left,daily,secondDaily,thirdDaily,fourthDaily,skills,intMod}=factotumInfo();
    const cost=kind==='surge'?3:1;
    if(!active||left<cost)return false;
    let label='';
    if(kind==='insight'){
      if(!['attack','damage','save'].includes(key))return false;
      label='Cunning Insight: '+key+'; +'+intMod+' competence (before roll; no stacking with other competence bonuses).';
    }else if(kind==='knowledge'){
      const skill=skills.find(s=>s.id===key);
      if(!skill||f.knowledgeUsed.includes(key))return false;
      f.knowledgeUsed.push(key);label='Cunning Knowledge: '+skill.name+' +'+level+' for one check.';
    }else if(kind==='defense'){
      key=String(key||'').trim().slice(0,100);if(level<3||!key)return false;
      label='Cunning Defense vs '+key+': +'+intMod+' dodge AC for one round; no stacking against same foe this turn.';
    }else if(kind==='dilettante'){
      const slot=key==='4'?4:key==='3'?3:key==='2'?2:1,features=[daily,secondDaily,thirdDaily,fourthDaily],choices=[f.cantrip,f.second,f.third,f.fourth],feature=features[slot-1],spell=choices[slot-1];
      if(level<([2,4,7,9][slot-1])||!feature||feature.usedToday>=1||!factotumSpellAllowed(spell,level,...choices.filter((_,i)=>i!==slot-1)))return false;
      feature.usedToday=1;key=slot===1?spell:String(slot);label='Arcane Dilettante: '+spell+' (one daily use; no wizard slot).';
    }else if(kind==='strike'){
      if(level<4)return false;
      label='Cunning Strike: +1d6 sneak attack damage on the next eligible attack; apply manually.';
    }else if(kind==='piety'){
      const p=state.sheet?.features?.find(x=>x.id==='factotum-piety');const cap=Math.max(1,3+Math.floor((activeBuffStats(state).ab.WIS-10)/2));
      if(level<5||!p||p.usedToday>=cap||!['heal','damage','turn'].includes(key))return false;
      p.usedToday++;p.usesPerDay=cap;label='Opportunistic Piety: '+(key==='turn'?'turn undead as cleric '+level:(key==='heal'?'heal living ':'damage undead ')+(2*level+intMod)+' HP')+'.';
    }else if(kind==='surge'){if(level<8)return false;label='Cunning Surge: 3 inspiration; one additional standard action on your turn.';}
    else if(kind==='manual'){label='Manual inspiration expenditure.';}
    else return false;
    f.spent+=cost;f.history.push({kind,key,label});persist();render();toast(label);return true;
  }
  function factotumUndo(){
    const {f,active,daily,secondDaily,thirdDaily,fourthDaily}=factotumInfo(),last=f.history[f.history.length-1];
    if(!active||!last||f.spent<=0)return false;
    if(last.kind==='knowledge')f.knowledgeUsed=f.knowledgeUsed.filter(k=>k!==last.key);
    if(last.kind==='dilettante'){const feature=last.key==='4'?fourthDaily:last.key==='3'?thirdDaily:last.key==='2'?secondDaily:daily;if(feature)feature.usedToday=0;}
    if(last.kind==='piety'){const p=state.sheet?.features?.find(x=>x.id==='factotum-piety');if(p)p.usedToday=Math.max(0,p.usedToday-1);}
    f.history.pop();f.spent=Math.max(0,f.spent-(last.kind==='surge'?3:1));persist();render();toast('Undid: '+last.label);return true;
  }
  function factotumEncounter(){
    const {f,active}=factotumInfo();if(!active)return;
    if(!confirm('Begin a new encounter? Inspiration refreshes; daily skill and spell uses remain spent.'))return;
    f.spent=0;f.history=[];persist();render();toast('Inspiration refreshed for the new encounter.');
  }
  function renderFactotum(){
    const panel=document.getElementById('factotum-resources');if(!panel)return;
    const {f,level,active,limit,left,daily,secondDaily,thirdDaily,fourthDaily,skills,intMod}=factotumInfo();
    const status=document.getElementById('factotum-status');status.textContent=active?'Factotum '+level+' · '+left+' / '+limit+' inspiration remaining · INT modifier '+(intMod>=0?'+':'')+intMod:level?'Tracker currently supports Factotum 1–9; extend after next class advancement.':'Factotum not recorded in this character build.';
    const insight=document.getElementById('factotum-insight-desc');insight.textContent='Spend before an attack, damage or saving throw for '+(intMod>=0?'+':'')+intMod+' competence. Other competence bonuses do not stack; not a caster-level check or skill check bonus.';
    const knowledge=document.getElementById('factotum-knowledge-desc');knowledge.textContent='Spend one point for +'+level+' on a trained skill check, once per skill per day. Select a skill from your current ranks.';
    const sel=document.getElementById('factotum-skill'),previous=sel.value;
    sel.innerHTML='<option value="">Choose trained skill</option>'+skills.map(s=>'<option value="'+esc(s.id)+'" '+(f.knowledgeUsed.includes(s.id)?'disabled':'')+'>'+esc(s.name)+' ('+s.ranks+' ranks)'+(f.knowledgeUsed.includes(s.id)?' — used today':'')+'</option>').join('');
    if(skills.some(s=>s.id===previous&&!f.knowledgeUsed.includes(s.id)))sel.value=previous;
    sel.disabled=!active||left<1;
    const used=document.getElementById('factotum-knowledge-used');used.textContent=f.knowledgeUsed.length?'Used today: '+f.knowledgeUsed.map(k=>FACTOTUM_SKILLS.find(s=>s[0]===k)?.[1]||k).join(', '):'No daily skill uses recorded.';
    const ad=document.getElementById('factotum-cantrip');
    ad.innerHTML='<option value="">Select daily spell</option>'+factotumChoices(level,f.second,f.third,f.fourth).concat(f.cantrip&&!factotumChoices(level,f.second,f.third,f.fourth).includes(f.cantrip)?[f.cantrip]:[]).map(n=>'<option value="'+esc(n)+'">L'+factotumSpellLevel(n)+' · '+esc(n)+'</option>').join('');
    ad.value=f.cantrip;
    if(level>=4&&f.second)for(const o of ad.options)if(o.value===f.second)o.disabled=true;
    ad.disabled=!active||level<2||!daily||Number(daily.usedToday)>0||!!f.cantrip;
    const adStatus=document.getElementById('factotum-ad-status');adStatus.textContent=level<2?'Available at Factotum 2.':!daily?'Daily feature missing: check Character traits.':(daily.usedToday?'0 / 1 remaining today':'1 / 1 remaining today')+' · Base CL '+level+' · Save DC '+(10+intMod+Math.max(0,factotumSpellLevel(f.cantrip)))+' · '+(f.cantrip||'No daily spell selected');
    const secondPanel=document.getElementById('factotum-second-panel');if(secondPanel)secondPanel.hidden=level<4;
    const strikePanel=document.getElementById('factotum-strike-panel');if(strikePanel)strikePanel.hidden=level<4;
    const ad2=document.getElementById('factotum-second');
    if(ad2){ad2.innerHTML='<option value="">Select second daily spell</option>'+factotumChoices(level,f.cantrip,f.third,f.fourth).concat(f.second&&!factotumChoices(level,f.cantrip,f.third,f.fourth).includes(f.second)?[f.second]:[]).map(n=>'<option value="'+esc(n)+'" '+(n===f.cantrip?'disabled':'')+'>L'+factotumSpellLevel(n)+' · '+esc(n)+'</option>').join('');ad2.value=f.second;ad2.disabled=!active||level<4||!secondDaily||!!f.second||!!secondDaily.usedToday;}
    const secondStatus=document.getElementById('factotum-second-status');if(secondStatus)secondStatus.textContent=(secondDaily?.usedToday?'0 / 1 remaining':'1 / 1 remaining')+' · Base CL '+level+' · Save DC '+(10+intMod+Math.max(0,factotumSpellLevel(f.second)));
    const change2=document.getElementById('factotum-change-second');if(change2)change2.disabled=!active||level<4||!secondDaily||!f.second||!!secondDaily.usedToday;
    const thirdPanel=document.getElementById('factotum-third-panel');if(thirdPanel)thirdPanel.hidden=level<7;
    const ad3=document.getElementById('factotum-third');if(ad3){const choices=factotumChoices(level,f.cantrip,f.second,f.fourth);ad3.innerHTML='<option value="">Select third daily spell</option>'+choices.concat(f.third&&!choices.includes(f.third)?[f.third]:[]).map(n=>'<option value="'+esc(n)+'">L'+factotumSpellLevel(n)+' · '+esc(n)+'</option>').join('');ad3.value=f.third;ad3.disabled=!active||level<7||!thirdDaily||!!f.third||!!thirdDaily.usedToday;}
    const thirdStatus=document.getElementById('factotum-third-status');if(thirdStatus)thirdStatus.textContent=(thirdDaily?.usedToday?'0 / 1 remaining':'1 / 1 remaining')+' · Base CL '+level+' · Save DC '+(10+intMod+Math.max(0,factotumSpellLevel(f.third)));
    const change3=document.getElementById('factotum-change-third');if(change3)change3.disabled=!active||level<7||!thirdDaily||!f.third||!!thirdDaily.usedToday;
    const fourthPanel=document.getElementById('factotum-fourth-panel');if(fourthPanel)fourthPanel.hidden=level<9;
    const ad4=document.getElementById('factotum-fourth');if(ad4){const choices=factotumChoices(level,f.cantrip,f.second,f.third);ad4.innerHTML='<option value="">Select fourth daily spell</option>'+choices.concat(f.fourth&&!choices.includes(f.fourth)?[f.fourth]:[]).map(n=>'<option value="'+esc(n)+'">L'+factotumSpellLevel(n)+' · '+esc(n)+'</option>').join('');ad4.value=f.fourth;ad4.disabled=!active||level<9||!fourthDaily||!!f.fourth||!!fourthDaily.usedToday;}
    const fourthStatus=document.getElementById('factotum-fourth-status');if(fourthStatus)fourthStatus.textContent=(fourthDaily?.usedToday?'0 / 1 remaining':'1 / 1 remaining')+' · Base CL '+level+' · Save DC '+(10+intMod+Math.max(0,factotumSpellLevel(f.fourth)));
    const change4=document.getElementById('factotum-change-fourth');if(change4)change4.disabled=!active||level<9||!fourthDaily||!f.fourth||!!fourthDaily.usedToday;
    const defense=document.getElementById('factotum-defense-desc');if(defense)defense.textContent='Spend 1 inspiration for +'+intMod+' dodge AC against one named foe for one round; free action. Do not stack against the same foe on your turn. Target-specific bonus is not applied to general AC.';
    const brains=document.getElementById('factotum-brains-desc');if(brains)brains.textContent=level>=3?'Passive +'+intMod+' to STR/DEX checks and related skills, including initiative. Applied automatically in the skill and character panels.':'Unlocks at Factotum 3.';
    const surgePanel=document.getElementById('factotum-surge-panel');if(surgePanel)surgePanel.hidden=level<8;
    for(const el of panel.querySelectorAll('[data-factotum-spend]')){
      const kind=el.dataset.factotumSpend;
      el.disabled=!active||left<1||(kind==='surge'&&(level<8||left<3))||(kind==='defense'&&level<3)||(kind==='knowledge'&&!sel.value)||(kind==='dilettante'&&(level<2||!daily||daily.usedToday>=1||!f.cantrip))||(kind==='dilettante2'&&(level<4||!secondDaily||secondDaily.usedToday>=1||!f.second))||(kind==='dilettante3'&&(level<7||!thirdDaily||thirdDaily.usedToday>=1||!f.third))||(kind==='dilettante4'&&(level<9||!fourthDaily||fourthDaily.usedToday>=1||!f.fourth))||(kind==='strike'&&level<4);
    }
    const piety=document.getElementById('factotum-piety-panel');if(piety){const p=state.sheet?.features?.find(x=>x.id==='factotum-piety'),cap=Math.max(1,3+Math.floor((activeBuffStats(state).ab.WIS-10)/2));piety.hidden=level<5;if(p){p.usesPerDay=cap;document.getElementById('factotum-piety-status').textContent=Math.max(0,cap-p.usedToday)+' / '+cap+' daily uses · '+(2*level+intMod)+' HP · turn as cleric '+level;for(const el of piety.querySelectorAll('button'))el.disabled=!active||left<1||p.usedToday>=cap;}}
    document.getElementById('factotum-undo').disabled=!active||!f.history.length||f.spent<=0;
    document.getElementById('factotum-new-encounter').disabled=!active;
    document.getElementById('factotum-change-cantrip').disabled=!active||level<2||!daily||!f.cantrip||Number(daily.usedToday)>0;
    const log=document.getElementById('factotum-history');log.textContent=f.history.length?f.history.map((v,i)=>(i+1)+'. '+v.label).join('\n'):'No inspiration spent this encounter.';
  }
  function renderBuffGuide(){
    renderQuickSpells(null,{keepFocus:true});renderAlterCombat();
    renderDemiPowers();renderFactotum();renderSpellGuide('#asmodeus-formulae','asmodeus-guide-version','ordinary spell entries');
  }
  function render(){recalculateSlots();updateStats();renderLibrary();renderPrep();renderCogitation();renderSlotControls();renderPresets();renderBuffGuide();divine?.render(state,activeBuffStats(state),persist,render,toast);window.refreshGrimoireSkills?.();window.refreshGrimoireSheet?.();window.refreshCombatRolls?.();}
  function setView(name){
    if(!['library','prepared','dice','journal','character','equipment'].includes(name))return;
    view=name;
    $$('.view').forEach(el=>el.hidden=(el.id!==`view-${name}`));
    $$('[data-view]').forEach(el=>{el.classList.toggle('active',el.dataset.view===name);if(el.dataset.view===name)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');});
    if(name==='prepared')renderPrep();
    if(name==='journal'){renderSlotControls();renderBuffGuide();}
    window.scrollTo({top:Math.min(320,window.scrollY),behavior:'auto'});
  }
  function openEditor(id=null){
    const spell=id?state.spells.find(s=>s.id===id):null;
    $('#spell-form').reset();
    $('#edit-id').value=spell?.id||'';
    $('#dialog-title').textContent=spell?'Edit inscription':'New inscription';
    const fields={name:'spell-name',level:'spell-level',school:'spell-school',status:'spell-status',source:'spell-source',casting:'spell-casting',components:'spell-components',range:'spell-range',target:'spell-target',duration:'spell-duration',save:'spell-save',sr:'spell-sr',description:'spell-description',notes:'spell-notes'};
    for(const [key,sel] of Object.entries(fields)){
      const base=spell?.[key]??(key==='status'?'spellbook':'');
      $(`#${sel}`).value=(key==='description'&&!base&&spell)
        ? (spellReference?.get(spell)?.description||'') : base;
    }
    const knownTags=spellTagger?.core||[];
    const selectedTags=spell?tagsOf(spell):[];
    $('#spell-tag-options').innerHTML=knownTags.map(tag=>
      `<label class="tag-option"><input type="checkbox" data-spell-tag="${esc(tag)}" ${selectedTags.includes(tag)?'checked':''}>${esc(tag)}</label>`
    ).join('');
    $('#spell-custom-tags').value=selectedTags.filter(tag=>!knownTags.includes(tag)).join(', ');
    $('#spell-favorite').checked=!!spell?.favorite;
    $('#delete-spell').hidden=!spell;
    renderDCPreview();
    $('#spell-dialog').showModal();
  }
  function closeEditor(){$('#spell-dialog').close();}
  function saveEditor(event){
    event.preventDefault();
    const name=$('#spell-name').value.trim();if(!name){$('#spell-name').focus();toast('A spell needs a name.');return;}
    const get=(id)=>$(`#spell-${id}`).value.trim();
    const previous=state.spells.find(x=>x.id===$('#edit-id').value);
    const editing=!!previous;
    const data=normalizeSpell({
      id:previous?.id||uid(),name,level:Number($('#spell-level').value),school:get('school'),status:get('status'),source:get('source'),
      casting:get('casting'),components:get('components'),range:get('range'),target:get('target'),duration:get('duration'),save:get('save'),sr:get('sr'),detailsSource:previous?.detailsSource||'',
      description:get('description'),notes:get('notes'),favorite:$('#spell-favorite').checked,
      tags:[...[...document.querySelectorAll('[data-spell-tag]:checked')].map(el=>el.dataset.spellTag),...$('#spell-custom-tags').value.split(',')]
    });
    if(previous){
      if(previous.level!==data.level){
        const copies=state.prepared.filter(p=>p.spellId===previous.id);
        const native=copies.filter(p=>p.slotLevel===undefined).length;
        const clash=copies.some(p=>p.slotLevel!==undefined&&p.slotLevel<data.level);
        if(clash||(native&&native+currentCount(data.level)>prepLimit(data.level))||
            state.divine?.prepared.some(p=>p.spellId===previous.id)){
          toast('Remove conflicting prepared copies before changing this spell level.');return;
        }
      }
      state.spells[state.spells.indexOf(previous)]=data;
    }else state.spells.push(data);
    persist();closeEditor();render();toast(editing?'Spell inscription updated.':'Spell added to the grimoire.');
  }
  function deleteSpell(){
    const id=$('#edit-id').value;
    const s=state.spells.find(s=>s.id===id);if(!s)return;
    if(!confirm(`Delete “${s.name}” from the spellbook and remove its prepared slots?`))return;
    state.spells=state.spells.filter(s=>s.id!==id);
    state.prepared=state.prepared.filter(p=>p.spellId!==id);
    if(state.cogitation.spellId===id)state.cogitation.spellId=null;
    persist();closeEditor();render();toast('Spell deleted.');
  }
  function resetCasts(){
    state.prepared.forEach(p=>p.used=false);
    state.divine?.prepared.forEach(p=>p.used=false);
    state.cogitation.used=false;
    state.cogitation.spellId=null;
    // Rest refreshes daily Factotum uses, not the encounter-based pool.
    if(state.factotum){state.factotum.knowledgeUsed=[];state.factotum.cantrip='';state.factotum.second='';state.factotum.third='';state.factotum.fourth='';state.factotum.history=[];}
    // Limited-use daily racial/class abilities and feat counters also reset.
    if(state.sheet){
      state.sheet.features.forEach(x=>{if(x.usesPerDay!==null)x.usedToday=0;});
      state.sheet.feats.forEach(x=>{if(x.usesPerDay!==null)x.usedToday=0;});
    }
    persist();render();toast('Rest complete — spells, Cogitation and daily powers refreshed.');
  }
  function clearPrepared(){
    if(!confirm('Clear every prepared spell slot? Your spellbook itself will be unchanged.'))return;
    state.prepared=[];if(state.divine)state.divine.prepared=[];persist();render();toast('Prepared spells cleared, including divine slots; any reserved Alacritous Cogitation slot remains reserved.');
  }
  function loadRecordedPreparation(){
    if(!confirm('Replace current preparation with the last recorded campaign snapshot? Cast tracking will reset.'))return;
    const next=[];
    // Campaign snapshot reserved one 6th-level open slot for this feat.
    state.cogitation={level:state.slots[6]>0?6:null,used:false,spellId:null};
    for(const [level,names] of Object.entries(window.STARTER_PREPARATION||{})){
      for(const name of names){
        const spell=state.spells.find(s=>s.name===name && s.level===Number(level));
        if(spell && next.filter(p=>preparedSlot(p,state.spells)===Number(level)).length<prepLimit(Number(level))) next.push({id:uid(),spellId:spell.id,used:false});
      }
    }
    state.prepared=next;persist();render();toast('Last recorded preparation loaded.');
  }
  function exportBackup(){
    const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;
    a.download=`malzareth-grimoire-${new Date().toISOString().slice(0,10)}.json`;
    document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Grimoire backup exported.');
  }
  function archiveMigrationCopies(){
    try{
      const keys=Array.from({length:localStorage.length},(_,i)=>localStorage.key(i)).filter(k=>k&&k.startsWith(STORAGE_KEY+'-pre-')&&k.endsWith('-backup'));
      if(!keys.length){toast('No historical migration copies to archive.');return;}
      const entries=keys.map(key=>({key,data:localStorage.getItem(key)}));
      const blob=new Blob([JSON.stringify({format:'grimoire-migration-archive-v1',entries},null,2)],{type:'application/json'});
      const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='grimoire-historical-safety-copies.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
      if(confirm('After checking that the historical safety-copy archive was downloaded successfully, remove '+keys.length+' old migration copies from this browser? The active grimoire will not be deleted.')){for(const k of keys)localStorage.removeItem(k);toast('Old migration copies removed. Import the repaired backup or reopen online.');}else toast('Historical copies retained.');
    }catch(e){toast('Could not archive historical copies. Active grimoire retained.');}
  }
  async function importBackup(file){
    if(!file)return;
    try{
      if(file.size>4000000)throw new Error('Backup file is too large.');
      const parsed=JSON.parse(await file.text());
      const next=normalizeData(parsed);
      if(!confirm(`Import backup containing ${next.spells.length} spells? This replaces the current device's grimoire. Export your current data first if needed.`))return;
      next.lastSaved=new Date().toISOString();
      try{localStorage.setItem(STORAGE_KEY,JSON.stringify(next));}catch(e){throw new Error('Browser storage full or unavailable. Active record retained. Archive old safety copies and retry.');}
      state=next;$('#journal-notes').value=state.journal;render();toast('Grimoire imported and saved locally.');
    }catch(error){toast(`Import failed: ${error.message}`);}finally{$('#import-file').value='';}
  }
  function restoreDefaults(){
    if(!confirm('Reset ALL spells, edits, cast slots and notes to the original campaign starting record? Export a backup first if you wish to keep your changes.'))return;
    state=stateFactory();persist();$('#journal-notes').value=state.journal;render();toast('Starting spellbook restored.');
  }
  function actions(event){
    const tagButton=event.target.closest('[data-tag-filter]');
    if(tagButton){const tag=tagButton.dataset.tagFilter;activeTags.has(tag)?activeTags.delete(tag):activeTags.add(tag);renderLibrary();return;}
    const nav=event.target.closest('[data-view]');if(nav){setView(nav.dataset.view);return;}
    const pill=event.target.closest('[data-level]');if(pill && pill.matches('.filter-pill')){levelFilter=pill.dataset.level==='all'?'all':Number(pill.dataset.level);renderLibrary();updateStats();return;}
    const btn=event.target.closest('[data-action]');if(!btn)return;
    const {action,id,level}=btn.dataset;
    if(action==='load-more'){libraryLimit+=LIBRARY_PAGE_SIZE;renderLibrary();}
    else if(action==='edit')openEditor(id);
    else if(action==='favorite'){const s=state.spells.find(s=>s.id===id);if(s){s.favorite=!s.favorite;persist();renderLibrary();}}
    else if(action==='quick-prepare')prepare(id);
    else if(action==='buff-cast')castBuff(id);
    else if(action==='alter-combat-load')loadAlterCombat(id);
    else if(action==='open-combat-guide'){
      setView('journal');
      const guide=document.querySelector('[data-fold-key="notes-buffs"]');
      guide.open=true;guide.scrollIntoView({block:'start'});
    }
    else if(action==='factotum-insight')factotumSpend('insight',id);
    else if(action==='factotum-knowledge')factotumSpend('knowledge',document.getElementById('factotum-skill').value);
    else if(action==='factotum-dilettante')factotumSpend('dilettante');
    else if(action==='factotum-dilettante2')factotumSpend('dilettante','2');
    else if(action==='factotum-dilettante4')factotumSpend('dilettante','4');
    else if(action==='factotum-change-fourth'){const {f,active,level,fourthDaily}=factotumInfo();if(active&&level>=9&&fourthDaily&&!fourthDaily.usedToday&&f.fourth&&confirm('Correct the fourth morning spell selection?')){f.fourth='';persist();renderFactotum();}}
    else if(action==='factotum-dilettante3')factotumSpend('dilettante','3');
    else if(action==='factotum-change-third'){const {f,active,level,thirdDaily}=factotumInfo();if(active&&level>=7&&thirdDaily&&!thirdDaily.usedToday&&f.third&&confirm('Correct the third morning spell selection?')){f.third='';persist();renderFactotum();}}
    else if(action==='factotum-strike')factotumSpend('strike');
    else if(action==='factotum-surge')factotumSpend('surge');
    else if(action==='factotum-piety')factotumSpend('piety',id);
    else if(action==='factotum-change-second'){const {f,active,level,secondDaily}=factotumInfo();if(active&&level>=4&&secondDaily&&!secondDaily.usedToday&&f.second&&confirm('Correct the second morning spell selection?')){f.second='';persist();renderFactotum();}}
    else if(action==='factotum-manual')factotumSpend('manual');
    else if(action==='factotum-defense'){const target=document.getElementById('factotum-defense-target')?.value;if(factotumSpend('defense',target)){document.getElementById('factotum-defense-target').value='';}else toast('Name a target and ensure inspiration remains.');}
    else if(action==='factotum-undo')factotumUndo();
    else if(action==='factotum-encounter')factotumEncounter();
    else if(action==='factotum-change-cantrip'){const {f,active,level,daily}=factotumInfo();if(active&&level>=2&&daily&&!daily.usedToday&&f.cantrip&&confirm('Correct the selected cantrip? Only use this to correct your morning selection.')){f.cantrip='';persist();renderFactotum();}}
    else if(action==='demi-spend')useDemiDaily(id,1);
    else if(action==='demi-restore')useDemiDaily(id,-1);
    else if(action==='demi-use-atwill')useDemiAtWill(id);
    else if(action==='demi-soul-save'){const x=demiFeature('demi-trap-soul');if(x&&(Number(x.usedToday)||0)<x.usesPerDay){lastDemiUse='Target saved against Trap the Soul: four negative levels unless protected by death ward. No use spent.';renderDemiPowers();toast(lastDemiUse);}}
    else if(action==='roll-effect'){
      const spell=state.spells.find(s=>s.id===id);
      const effect=spellReference?.rollFor(spell,{
        casterLevel:activeBuffStats(state).cl,necroLevel:activeBuffStats(state).necroCL
      });
      if(!effect)return;
      setView('dice');
      if(!window.grimoireRollFormula?.({label:effect.label,formula:effect.formula}))
        toast('Dice are busy or this formula is not supported.');
    }
    else if(action==='prepare-level'){const sel=$(`#prep-select-${level}`);if(sel?.value)prepare(sel.value);}
    else if(action==='toggle-cast'){const p=state.prepared.find(p=>p.id===id);if(p){const spell=state.spells.find(s=>s.id===p.spellId);if(!p.used&&(!spell||remainingCastCapacity(preparedSlot(p,state.spells))===0)){toast('Current spell slot capacity exhausted.');return;}p.used=!p.used;persist();render();}}
    else if(action==='remove-prep'){state.prepared=state.prepared.filter(p=>p.id!==id);persist();render();}
  }
  const thirdPanelTemplate=document.getElementById('factotum-third-panel');
  if(thirdPanelTemplate&&!document.getElementById('factotum-fourth-panel')){
    const holder=document.createElement('div');holder.innerHTML=thirdPanelTemplate.outerHTML.replace(/third/g,'fourth').replace(/Third/g,'Fourth').replace(/dilettante3/g,'dilettante4');
    thirdPanelTemplate.after(holder.firstElementChild);
  }
  document.getElementById('factotum-fourth')?.addEventListener('change',e=>{const {f,active,level,fourthDaily}=factotumInfo();if(active&&level>=9&&fourthDaily&&!fourthDaily.usedToday&&!f.fourth&&factotumSpellAllowed(e.target.value,level,f.cantrip,f.second,f.third)){f.fourth=e.target.value;persist();}renderFactotum();});
  initializeFolds();
  document.addEventListener('click',actions);
  for(const field of document.querySelectorAll('[data-combat-search],[data-combat-ready]')){
    field.addEventListener('input',()=>renderQuickSpells(field.dataset.combatSearch||field.dataset.combatReady));
  }
  document.getElementById('factotum-skill')?.addEventListener('change',renderFactotum);
  document.getElementById('factotum-cantrip')?.addEventListener('change',e=>{const {f,active,level,daily}=factotumInfo();if(active&&level>=2&&daily&&!daily.usedToday&&!f.cantrip&&e.target.value!==f.second&&factotumSpellAllowed(e.target.value,level,f.second,f.third,f.fourth)){f.cantrip=e.target.value;persist();}renderFactotum();});
  document.getElementById('factotum-third')?.addEventListener('change',e=>{const {f,active,level,thirdDaily}=factotumInfo();if(active&&level>=7&&thirdDaily&&!thirdDaily.usedToday&&!f.third&&factotumSpellAllowed(e.target.value,level,f.cantrip,f.second,f.fourth)){f.third=e.target.value;persist();}renderFactotum();});
  document.getElementById('factotum-second')?.addEventListener('change',e=>{const {f,active,level,secondDaily}=factotumInfo();if(active&&level>=4&&secondDaily&&!secondDaily.usedToday&&!f.second&&e.target.value!==f.cantrip&&factotumSpellAllowed(e.target.value,level,f.cantrip,f.third,f.fourth)){f.second=e.target.value;persist();}renderFactotum();});
  $('#header-add').addEventListener('click',()=>openEditor());
  $('#add-spell').addEventListener('click',()=>openEditor());
  $('#dialog-close').addEventListener('click',closeEditor);
  $('#cancel-spell').addEventListener('click',closeEditor);
  $('#spell-form').addEventListener('submit',saveEditor);
  const prepareDialog=document.createElement('dialog');
  prepareDialog.id='prepare-slot-dialog';
  prepareDialog.className='spell-dialog';
  prepareDialog.setAttribute('aria-labelledby','prepare-slot-title');
  prepareDialog.innerHTML=`<form method="dialog">
    <div class="dialog-top"><h2 id="prepare-slot-title">Choose a spell slot</h2></div>
    <div class="dialog-body"><p id="prepare-slot-spell"></p>
      <label class="form-field">Slot to use<select id="prepare-slot-select" autofocus required></select></label>
      <p class="muted small">A higher slot does not change the spell's level or save DC. Heighten Spell is separate and is not applied here.</p>
    </div>
    <div class="dialog-actions"><div class="dialog-spacer"></div>
      <button type="button" class="btn btn-outline" id="prepare-slot-cancel">Cancel</button>
      <button type="submit" class="btn btn-accent">Prepare</button>
    </div></form>`;
  document.body.append(prepareDialog);
  prepareDialog.querySelector('form').addEventListener('submit',confirmPreparation);
  $('#prepare-slot-cancel').addEventListener('click',()=>prepareDialog.close());
  $('#spell-level').addEventListener('change',renderDCPreview);
  $('#spell-school').addEventListener('change',renderDCPreview);
  $('#delete-spell').addEventListener('click',deleteSpell);
  $('#spell-dialog').addEventListener('click',e=>{if(e.target.id==='spell-dialog')closeEditor();});
  $('#search').addEventListener('input',()=>{libraryLimit=LIBRARY_PAGE_SIZE;renderLibrary();});
  $('#status-filter').addEventListener('change',renderLibrary);
  $('#school-filter').addEventListener('change',renderLibrary);
  $('#tag-match-mode').addEventListener('change',renderLibrary);
  $('#tag-clear').addEventListener('click',()=>{activeTags.clear();renderLibrary();});
  $('#reset-library-filters').addEventListener('click',()=>{
    libraryLimit=LIBRARY_PAGE_SIZE;
    $('#search').value='';
    $('#status-filter').value='all';
    $('#school-filter').value='all';
    $('#tag-match-mode').value='any';
    $('#only-faves').checked=false;
    levelFilter='all';
    activeTags.clear();
    renderLibrary();
    updateStats();
  });
  $('#spell-tag-suggest').addEventListener('click',()=>{
    const tags=spellTagger?.tagsFor({name:$('#spell-name').value,status:$('#spell-status').value})||[];
    if(!tags.length){toast('No curated suggestions for this spell. Add tags manually.');return;}
    const existing=document.querySelectorAll('[data-spell-tag]:checked').length||$('#spell-custom-tags').value.trim();
    if(existing && !confirm('Replace the current tag choices with catalogue suggestions?'))return;
    document.querySelectorAll('[data-spell-tag]').forEach(el=>{el.checked=tags.includes(el.dataset.spellTag);});
    $('#spell-custom-tags').value=tags.filter(tag=>!(spellTagger?.core||[]).includes(tag)).join(', ');
    toast('Catalogue tag suggestions applied. Review them before saving.');
  });
  $('#only-faves').addEventListener('change',renderLibrary);
  $('#reset-casts').addEventListener('click',resetCasts);
  $('#alacritous-level').addEventListener('change',e=>{
    if(state.cogitation.used){renderCogitation();return;}
    const value=e.target.value;
    const level=value===''?null:Number(value);
    if(level!==null && (
       !Number.isInteger(level)||level<0||level>9||
       state.slots[level]<=currentCount(level)
    )){
      toast('Unprepare a spell at that level before reserving the slot.');
      renderCogitation();return;
    }
    state.cogitation={level,used:false,spellId:null};
    persist();render();
  });
  $('#alacritous-spell').addEventListener('change',e=>{
    state.cogitation.spellId=e.target.value||null;
    persist();renderCogitation();
  });
  $('#alacritous-cast').addEventListener('click',()=>{
    const feat=state.cogitation;
    const spell=state.spells.find(s=>s.id===feat.spellId);
    if(feat.level===null||feat.used||!spell||spell.level>feat.level||
       currentCount(feat.level)>=state.slots[feat.level]){
      toast('Choose a valid known spell and retain an open reserved slot.');return;
    }
    if(!confirm(`Cast ${spell.name} using the reserved level ${feat.level} slot? This expends Alacritous Cogitation for today.`))return;
    feat.used=true;persist();render();
    toast(`${spell.name} cast with Alacritous Cogitation. Ready again after rest.`);
  });
  $('#clear-prep').addEventListener('click',clearPrepared);
  $('#save-preset').addEventListener('click',savePreset);
  $('#load-preset').addEventListener('click',loadPreset);
  $('#delete-preset').addEventListener('click',deletePreset);
  $('#export-data').addEventListener('click',exportBackup);
  $('#archive-safety-copies')?.addEventListener('click',archiveMigrationCopies);
  $('#import-data').addEventListener('click',()=>$('#import-file').click());
  $('#import-file').addEventListener('change',e=>importBackup(e.target.files?.[0]));
  $('#restore-defaults').addEventListener('click',restoreDefaults);
  $('#intelligence-score').value=state.intelligence;
  $('#wizard-spell-level').value=state.spellcastingLevel;
  $('#necro-bonus').value=state.necroBonus;
  for(const [id,key,min,max] of [
    ['intelligence-score','intelligence',1,99],
    ['wizard-spell-level','spellcastingLevel',1,20],
    ['necro-bonus','necroBonus',0,20]
  ]){
    $('#'+id).addEventListener('change',e=>{
      const n=Number(e.target.value);
      state[key]=Number.isFinite(n)?Math.max(min,Math.min(max,Math.trunc(n))):state[key];
      e.target.value=state[key];
      recalculateSlots();
      persist();render();
      const extra=overPreparedTotal();
      if(extra)toast(`${extra} already-prepared spell${extra===1?' exceeds':'s exceed'} your new limits. No spells were removed.`);
    });
  }
  $('#auto-slot-calc').addEventListener('change',e=>{
    if(e.target.checked && !slotRules){
      e.target.checked=false;toast('The slot calculator has not loaded. Refresh while online.');return;
    }
    state.autoSlots=e.target.checked;
    state.slots=state.autoSlots
      ? [...calcSlots(activeBuffStats(state).ab.INT,state.spellcastingLevel).totals]
      : [...state.manualSlots];
    if(!state.autoSlots){
      for(let l=0;l<=MAX_LEVEL;l++)state.slots[l]=Math.max(state.slots[l],currentCount(l)+cogitationOccupies(l));
      state.manualSlots=[...state.slots];
    }
    persist();render();
    const extra=overPreparedTotal();
    toast(extra?`Automatic limits applied; ${extra} existing prepared spells exceed the new totals.`:
      state.autoSlots?'Automatic active-INT slot calculation enabled.':'Manual slot overrides enabled.');
  });
  for(const [key,id] of [['STR','ability-str'],['DEX','ability-dex'],['WIS','ability-wis'],['CHA','ability-cha']]){
    $('#'+id).value=state.abilities[key];
    $('#'+id).addEventListener('change',event=>{
      const n=Number(event.target.value);
      if(Number.isFinite(n))state.abilities[key]=Math.max(1,Math.min(99,Math.trunc(n)));
      event.target.value=state.abilities[key];
      persist();window.refreshGrimoireSkills?.();
    });
  }
  $('#journal-notes').value=state.journal;
  $('#journal-notes').addEventListener('input',e=>{state.journal=e.target.value;persist();});
  $('#slot-controls').addEventListener('change',e=>{
    if(!e.target.matches('[data-slot-level]'))return;
    const level=Number(e.target.dataset.slotLevel);
    const next=Math.max(0,Math.min(50,Math.trunc(Number(e.target.value)||0)));
    if(next<currentCount(level)+cogitationOccupies(level)){toast(`Remove prepared spells or the feat reservation before reducing below ${currentCount(level)+cogitationOccupies(level)} slots.`);renderSlotControls();return;}
    state.slots[level]=next;state.manualSlots=[...state.slots];persist();render();
  });
  document.addEventListener('keydown',event=>{
    if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){
      event.preventDefault();setView('library');$('#search').focus();
    }
  });
  render();setView('library');
  if('serviceWorker' in navigator && (location.protocol==='https:' || ['localhost','127.0.0.1'].includes(location.hostname))){
    // Ask for a fresh worker instead of accepting a stale cached sw.js.
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', {updateViaCache:'none'})
        .then(reg => reg.update().catch(() => {}))
        .catch(err => console.warn('Offline caching unavailable',err));
    });
    // On future worker updates, reload once to display the new version.
    if (navigator.serviceWorker.controller) {
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!sessionStorage.getItem('grimoire-worker-reloaded')) {
          sessionStorage.setItem('grimoire-worker-reloaded', '1');
          location.reload();
        }
      });
    }
  }
})();