/* The Ashen Crown — Malzareth's reconstructed campaign spell ledger.
   'Confirmed' = explicitly listed in the 44-entry level 11 spellbook.
   'Recorded' = shown on the later post-lich preparation sheet.
   'Mother Cyst' = prepared via the feat; spellbook transcription unverified.
*/
(() => {
  const original = {
    0: ['Resistance','Acid Splash','Detect Poison','Detect Magic','Read Magic','Ghost Sound','Disrupt Undead','Touch of Fatigue','Mage Hand','Mending','Message','Open/Close','Arcane Mark','Prestidigitation'],
    1: ['Mage Armour','Shield','Ray of Enfeeblement','Protection from Good','Identify','Grease','Silent Image','Benign Transposition','Nerveskitter','Backbiter'],
    2: ['False Life','Glitterdust','Command Undead','See Invisibility','Spectral Hand'],
    3: ['Bands of Steel','Dispel Magic','Undead Torch','Haste','Stinking Cloud'],
    4: ['Animate Dead','Enervation','Dimension Door','Fear'],
    5: ['Magic Jar','Waves of Fatigue','Overland Flight','Teleport'],
    6: ['Create Undead','Animate Dread Warrior']
  };
  const recorded = {
    3: ['Greater Mage Armour'],
    4: ['Greater Invisibility','Orb of Force'],
    6: ['Spectral Dragon','Heartfreeze','Analyse Dweomer']
  };
  // Libris Mortis (p. 28): Mother Cyst grants access to the entire family.
  // Prepared casters can prepare these without consulting a spellbook.
  const level13 = {7: ['Waves of Exhaustion','Greater Teleport','Sword of Darkness']};
  const titanAcquisitions = {2: ['Mirror Image','Heroics'],5: ['Wall of Stone','Greater Blink','Dimension Jumper'],6: ['Disintegrate','Planar Binding','Freezing Fog']};
  // Historical spellings retained from the user's 21 November export.
  const previousExport={2:['Earth bind'],3:['Fly'],4:['Ray reflection','Assay spell resistance','Dimension anchor','Ray Deflection'],
    6:['Greater Dispel Magic'],7:['Magnificent Mansion','Energy Immunity']};
  // Confirmed selections across levels 14–18; do not add merely suggested spells.
  const level14to18={2:['Whirling Blade','Wraithstrike'],7:['Awaken Undead','Limited Wish'],
    8:['Greater Planar Binding','Avascular Mass'],9:['Wish','Time Stop','Foresight','Unname']};
  // Approved level-19 additions use the campaign's established prestige-class spellbook convention.
  const level19Additions={9:['Plague of Undead','Gate']};
  // Confirmed campaign convention: two level-20 spell choices plus five paid, copied scrolls.
  const level20Choices={9:['Absorption','Reaving Dispel']};
  const purchased9={9:['Effulgent Epuration','Teleportation Circle','Astral Projection','Shapechange',"Mage's Disjunction"]};
  const freedomAcquisition={9:['Freedom']};
  const cyst = {
    1: ['Necrotic Awareness'],
    2: ['Necrotic Cyst','Necrotic Scrying'],
    3: ['Necrotic Bloat'],
    4: ['Necrotic Domination'],
    5: ['Necrotic Burst'],
    6: ['Necrotic Eruption'],
    7: ['Necrotic Tumor'],
    8: ['Necrotic Empowerment'],
    9: ['Necrotic Termination']
  };
  // Schools only when established confidently; blank entries remain editable.
  const schools = {
    'Resistance':'Abjuration','Acid Splash':'Conjuration','Detect Poison':'Divination','Detect Magic':'Divination',
    'Read Magic':'Divination','Ghost Sound':'Illusion','Disrupt Undead':'Necromancy','Touch of Fatigue':'Necromancy',
    'Mage Hand':'Transmutation','Mending':'Transmutation','Message':'Transmutation','Open/Close':'Transmutation',
    'Arcane Mark':'Universal','Prestidigitation':'Universal',
    'Mage Armour':'Conjuration','Shield':'Abjuration','Ray of Enfeeblement':'Necromancy',
    'Protection from Good':'Abjuration','Identify':'Divination','Grease':'Conjuration',
    'Silent Image':'Illusion','Benign Transposition':'Conjuration','Nerveskitter':'Transmutation','Backbiter':'Necromancy',
    'False Life':'Necromancy','Glitterdust':'Conjuration','Command Undead':'Necromancy',
    'See Invisibility':'Divination','Spectral Hand':'Necromancy',
    'Bands of Steel':'Conjuration','Dispel Magic':'Abjuration','Undead Torch':'Necromancy','Haste':'Transmutation','Stinking Cloud':'Conjuration',
    'Greater Mage Armour':'Conjuration','Animate Dead':'Necromancy','Enervation':'Necromancy',
    'Dimension Door':'Conjuration','Fear':'Necromancy','Greater Invisibility':'Illusion',
    'Orb of Force':'Conjuration','Magic Jar':'Necromancy','Waves of Fatigue':'Necromancy',
    'Overland Flight':'Transmutation','Teleport':'Conjuration','Create Undead':'Necromancy',
    'Animate Dread Warrior':'Necromancy','Spectral Dragon':'Necromancy','Heartfreeze':'Necromancy','Analyse Dweomer':'Divination',
    'Necrotic Cyst':'Necromancy','Necrotic Scrying':'Necromancy','Necrotic Bloat':'Necromancy',
    'Necrotic Domination':'Necromancy','Necrotic Awareness':'Necromancy',
    'Necrotic Burst':'Necromancy','Necrotic Eruption':'Necromancy',
    'Necrotic Tumor':'Necromancy','Necrotic Empowerment':'Necromancy',
    'Necrotic Termination':'Necromancy',
    'Mirror Image':'Illusion','Heroics':'Transmutation','Wall of Stone':'Conjuration',
    'Greater Blink':'Transmutation','Dimension Jumper':'Conjuration','Disintegrate':'Transmutation',
    'Planar Binding':'Conjuration','Freezing Fog':'Conjuration',
    'Waves of Exhaustion':'Necromancy','Greater Teleport':'Conjuration','Sword of Darkness':'Necromancy',
    'Earth bind':'Transmutation','Fly':'Transmutation','Assay spell resistance':'Divination',
    'Dimension anchor':'Abjuration','Ray Deflection':'Abjuration','Greater Dispel Magic':'Abjuration',
    'Magnificent Mansion':'Conjuration','Energy Immunity':'Abjuration',
    'Whirling Blade':'Transmutation','Wraithstrike':'Transmutation','Awaken Undead':'Necromancy',
    'Limited Wish':'Universal','Greater Planar Binding':'Conjuration','Avascular Mass':'Necromancy',
    'Wish':'Universal','Time Stop':'Transmutation','Foresight':'Divination','Unname':'Necromancy',
    'Plague of Undead':'Necromancy','Gate':'Conjuration',
    'Absorption':'Abjuration','Reaving Dispel':'Abjuration',
    'Freedom':'Abjuration','Effulgent Epuration':'Abjuration','Teleportation Circle':'Conjuration',
    'Astral Projection':'Necromancy','Shapechange':'Transmutation',"Mage's Disjunction":'Abjuration'
  };
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const make = (map,status,source) => Object.entries(map).flatMap(([level,items]) => items.map(name=>({
    id: `s-${level}-${slug(name)}`, name, level: Number(level), school: schools[name] || '', status, source,
    casting:'', components:'', range:'', duration:'', save:'', description:'', notes:'', favorite:false
  })));
  window.STARTER_SPELLS = [
    ...make(original,'spellbook','Level 11 spellbook ledger'),
    ...make(recorded,'spellbook','Post-lich preparation sheet (transcription not separately verified)'),
    ...make(level13,'spellbook','Level 13 advancement: ordinary selections and Master Specialist 8 expansion'),
    ...make(titanAcquisitions,'spellbook','Purchased scroll / Boccob\'s Blessed Book · 23 Eleasis 1373 DR pre-Orathion'),
    ...make(previousExport,'spellbook','21 Nov user export / Ray Deflection transcription; names may need verification'),
    ...make(level14to18,'spellbook','Confirmed level-14 through level-18 spellbook additions'),
    ...make(level19Additions,'spellbook','Level 19 campaign-approved spellbook additions; no daily preparation automatically changed'),
    ...make(level20Choices,'spellbook','Level 20 campaign-approved choices: Absorption, Reaving Dispel'),
    ...make(purchased9,'spellbook','18 Marpenoth 1375 DR · five purchased ninth-circle scrolls transcribed into Blessed Book'),
    ...make(freedomAcquisition,'spellbook','19 Marpenoth 1375 DR · one purchased Freedom scroll transcribed; second scroll retained'),
    ...make(cyst,'cyst','Mother Cyst feat (Libris Mortis p. 28; no spellbook required)')
  ];
  // Accurate 3.5e reference fields for the two newly approved 9th-level spells.
  const level19Details={
    'Plague of Undead':{
      components:'V, S, M (black sapphire worth 100 gp)',
      casting:'1 standard action',range:'Close (25 ft. + 5 ft./2 caster levels)',
      target:'One or more corpses within range',duration:'Instantaneous',
      save:'None',sr:'No',detailsSource:'Spell Compendium p. 158',
      description:'Animates available bones or corpses into skeletons or zombies at maximum hit points. A casting creates up to 4 HD per caster level; creatures share the animate dead control pool. Corpsecrafter improves qualifying undead. Requires 100 gp of black sapphire.'
    },
    'Gate':{
      components:'V, S, XP (only when calling a creature)',
      casting:'1 standard action',range:'Medium (100 ft. + 10 ft./caster level)',
      target:'Effect: interdimensional connection or called extraplanar creature',duration:'Concentration, up to 1 round/level, or instantaneous (calling)',
      save:'None',sr:'No',detailsSource:'Player’s Handbook v.3.5, Gate',
      description:'Creates a precise portal between planes for travel, or calls extraplanar creatures subject to Gate’s restrictions. Calling incurs a 1,000 XP cost; portal travel alone has no XP cost.'
    }
  };
  const level20SpellDetails={
  "Freedom": {casting:"1 standard action",components:"V, S",range:"Close (25 ft. + 5 ft./2 levels)",target:"One creature",duration:"Instantaneous",save:"Will negates (harmless)",sr:"Yes (harmless)",detailsSource:"Player's Handbook v3.5; 3.5 SRD",description:"Releases a creature from movement restrictions including temporal stasis, imprisonment, maze, paralysis, petrification, stunning and slow. If ending imprisonment or maze, the caster must know the creature and cast at the relevant location. Does not automatically grant immunity against repeated null-time field saves."},
  "Absorption": {
    "casting": "1 standard action",
    "components": "V, S",
    "range": "Personal",
    "target": "You",
    "duration": "Until expended or 10 minutes/level",
    "save": "None",
    "sr": "No",
    "detailsSource": "Complete Arcane p. 96; Spell Compendium",
    "description": "Stores 1d4+6 spell levels from ranged spells or spell-like abilities specifically targeting you; does not stop area, touch or effect spells. Stored power can fund prepared spells without expending their preparations. A spell exceeding remaining absorption is only partly absorbed."
  },
  "Reaving Dispel": {
    "casting": "1 standard action",
    "components": "V, S",
    "range": "Medium (100 ft. + 10 ft./level)",
    "target": "One caster, creature or object; or a 20-ft.-radius burst",
    "duration": "Instantaneous",
    "save": "See text",
    "sr": "No",
    "detailsSource": "Spell Compendium p. 169",
    "description": "Enhanced dispel with caster-level check capped at +20 (Spell Compendium version). On a targeted dispel or counterspell, may seize and redirect successfully dispelled spell effects. Identify each target effect with Spellcraft DC 25 + spell level; unrecognized spells can be dangerous to steal. Area dispel effects cannot be reaved."
  },
  "Effulgent Epuration": {
    "casting": "1 standard action",
    "components": "V, S",
    "range": "Close (25 ft. + 5 ft./2 levels)",
    "target": "Effect: one magic-absorbing sphere per caster level",
    "duration": "1 round/level",
    "save": "Will negates (harmless)",
    "sr": "Yes (harmless)",
    "detailsSource": "Spell Compendium p. 78",
    "description": "Creates a silver sphere per caster level around one creature. Each sphere can negate one spell or spell-like ability directly targeting the protected creature, then disappears. Beneficial targeted spells may be permitted through. Area spells and untargeted effects bypass the protection. Spheres can be shifted to another creature as a standard action."
  },
  "Teleportation Circle": {
    "casting": "10 minutes",
    "components": "V, M (amber dust worth 1,000 gp)",
    "range": "0 ft.",
    "target": "Effect: 5-ft.-radius teleportation circle on a surface",
    "duration": "10 minutes/level (D)",
    "save": "None",
    "sr": "Yes",
    "detailsSource": "Player's Handbook v3.5; 3.5 SRD",
    "description": "Places a magical circle that sends creatures entering it to one fixed destination as greater teleport; destination must be on the same plane and adequately known. Can be made permanent separately with permanency. Amber dust worth 1,000 gp is consumed on each casting."
  },
  "Astral Projection": {
    "casting": "30 minutes",
    "components": "V, S, M (jacinth 1,000 gp plus silver bar 5 gp per person)",
    "range": "Touch",
    "target": "You plus one additional willing creature touched per two caster levels",
    "duration": "See text; until dismissed or disrupted",
    "save": "None",
    "sr": "Yes (harmless)",
    "detailsSource": "Player's Handbook v3.5; 3.5 SRD",
    "description": "Projects astral forms of caster and consenting companions; original bodies remain in suspended animation. Astral copies can travel through the Astral Plane to other planes. Destruction of an astral body usually returns the creature, but severing the silver cord kills it. The followers remain dependent on the caster."
  },
  "Shapechange": {
    "casting": "1 standard action",
    "components": "V, S, F (jade circlet worth 1,500 gp; reusable)",
    "range": "Personal",
    "target": "You",
    "duration": "10 minutes/level (D)",
    "save": "None",
    "sr": "No",
    "detailsSource": "Player's Handbook v3.5; 3.5 SRD",
    "description": "Assume a familiar nonunique creature form from Fine to Colossal with up to your caster level in HD (maximum 25 HD), including incorporeal forms. Gain its extraordinary and supernatural abilities while losing your own supernatural abilities; change form once per round as a free action at the permitted moment. A jade circlet is required."
  },
  "Mage's Disjunction": {
    "casting": "1 standard action",
    "components": "V",
    "range": "Close (25 ft. + 5 ft./2 levels)",
    "target": "Area: 40-ft.-radius burst of magical effects and items",
    "duration": "Instantaneous",
    "save": "Will negates (objects)",
    "sr": "No",
    "detailsSource": "Player's Handbook v3.5; 3.5 SRD",
    "description": "Ends magical effects in a burst and can permanently disenchant magic items that fail their Will saves; caster-carried/touched items are excluded. Has a 1%-per-caster-level chance to destroy an antimagic field. Disjoining an artifact can permanently cost spellcasting and attract powerful attention. Use cautiously around valuable loot."
  }
};
  for(const spell of window.STARTER_SPELLS){
    const detail=level19Details[spell.name] || level20SpellDetails[spell.name];
    if(detail && spell.level===9 && spell.status==='spellbook')Object.assign(spell,detail);
  }
  window.PREFIGHT_ACQUISITION_JOURNAL = "23 Eleasis 1373 DR · BEFORE ORATHION — Eight scrolls bought at standard minimum caster level and transcribed over eight separate 24-hour periods before the existing 16:30 battle checkpoint. 2nd: Mirror Image, Heroics (150 gp each); 5th: Wall of Stone, Greater Blink, Dimension Jumper (1,125 gp each); 6th: Disintegrate, Planar Binding, Freezing Fog (1,650 gp each). Total 8,625 gp deducted from previous 271,517 gp 4 sp 8 cp liquid treasury; revised liquid treasury 262,892 gp 4 sp 8 cp. All eight entered in Malzareth's previously owned Boccob's Blessed Book (37 pages, no additional magic ink cost). Scrolls consumed. Spellcraft DCs 17/20/21, passed with established modifier. Fighter 15+ arms fragment required for each Heroics casting; one acquired with procurement for immediate use, no fixed extra gp price. This adds spells KNOWN, not magically prepared spells or unspent slots. Do not rewind active encounter or reset daily consumables. The 245,000 gp contract escrow remains contingent on victory; Orathion's hoard and equipment unvalued. Earlier protective Greater Spell Immunity scrolls have already been consumed in preparation.";
  window.LEVEL13_JOURNAL = "25 Mirtul 1373 DR, 19:00 — Dordrien Crypts. Wizard 5 / Master Specialist 8, LA +0, ECL 13, XP 78,674 / 91,000 (+675 since 77,999). Rolled 9 on d12; maximum HP 104. Last HP before advancement 95 +17 temporary; rest/preparation not yet reconciled. New spells: Greater Teleport and Sword of Darkness (ordinary), Waves of Exhaustion (Expanded Spellbook); Necrotic Tumor via Mother Cyst. 10 skill points pending. Liquid treasury 11,367 gp 9 sp 8 cp; pending sales 3,510 gp; projected 14,877 gp 9 sp 8 cp. Gems 7,200 gp (including 10 black onyx, 3 diamonds, 3 bloodstones), ordinary valuables 1,695 gp, unallocated magic 13,720 gp; subtotal 33,982.98 gp includes liquid, not extra cash. Force: 24 operational (6 living, 18 undead), 3 dread warriors, 7 zombies; 3 prisoners and 1 rescued patient. Exploration secured; rest/advancement decisions pending. Earlier: Brokk released; Edric, Maerith, Garran and Vesryn restored (6,000 gp total); lich LA fully bought off.";
  window.LEVEL18_JOURNAL = "Level 18: Wizard 5 / Master Specialist 10 / Abjurant Champion 3, 150 HP (d12 roll 10), BAB +10/+5, effective wizard casting 18. Quicken Spell feat. Foresight and Unname learned. Level 17 Wish and Time Stop; level 16 Whirling Blade and Wraithstrike; level 15 Greater Planar Binding and Avascular Mass; level 14 Awaken Undead and Limited Wish. Truespeak 1 rank costs two cross-class skill points, eight points unspent. Unname requires a researched personal truename and a successful pronunciation check. Existing battle preparations and resources are not reset.";
  window.LEVEL19_JOURNAL = "Level 19: Wizard 5 / Master Specialist 10 / Abjurant Champion 4. Lich d12 HP roll 10; maximum HP 160. Two Wish spells had increased natural Intelligence 26→28, with Headband +6 for total INT 34. Skills: 8 pending level-18 points and 11 new level-19 points allocated to Concentration, Spellcraft, Knowledge (arcana), Intimidate, Knowledge (the planes) and Truespeak. Campaign spellbook convention grants Plague of Undead and Gate as two new ninth-level inscriptions. No preparation, item charges, current HP or earned XP totals are fabricated.";
  // Confirmed fifth-circle purchase (15 × 250 gp; no ink cost in Blessed Book).
  window.FIFTH_CIRCLE_ACQUISITIONS = [
  {
    "id": "s-5-spiritwall",
    "name": "Spiritwall",
    "level": 5,
    "school": "Necromancy",
    "status": "spellbook",
    "source": "Confirmed fifth-circle spellbook access; 250 gp per spell; Blessed Book",
    "casting": "1 standard action",
    "components": "V, S, M (clear cut gemstone)",
    "range": "Medium (100 ft. + 10 ft./level)",
    "target": "Effect: 10-ft. square/level wall, or sphere/hemisphere of radius up to 1 ft./level",
    "duration": "1 minute/level (D)",
    "save": "Will negates fear; Fortitude negates negative level; otherwise none",
    "sr": "No",
    "detailsSource": "Spell Compendium p. 203",
    "description": "Stationary opaque spirit barrier; chosen side frightens creatures within 60 ft. for 1d4 rounds on a failed Will save. Living creatures touching it suffer 1d10 damage; crossing also requires a Fortitude save against one negative level. Grants cover and total concealment against physical attacks and blocks magical line of effect. Fear, mind-affecting descriptors.",
    "notes": "Verified reference: https://dndtools.net/spells/spell-compendium--86/spiritwall--4221/",
    "favorite": false
  },
  {
    "id": "s-5-night-s-caress",
    "name": "Night's Caress",
    "level": 5,
    "school": "Necromancy",
    "status": "spellbook",
    "source": "Confirmed fifth-circle spellbook access; 250 gp per spell; Blessed Book",
    "casting": "1 standard action",
    "components": "V, S",
    "range": "Touch",
    "target": "One creature touched",
    "duration": "Instantaneous",
    "save": "Fortitude partial (living); Will negates (undead)",
    "sr": "Yes",
    "detailsSource": "Spell Compendium p. 147",
    "description": "Melee touch deals 1d6 damage per caster level (max 15d6) plus 1d6+2 Constitution damage to a living target; Fortitude negates only the Constitution damage. Undead instead must save Will or flee as panicked for 1d4 + caster level rounds, without taking either kind of damage. Evil descriptor.",
    "notes": "Verified reference: https://dndtools.net/spells/spell-compendium--86/nights-caress--4594/",
    "favorite": false
  },
  {
    "id": "s-5-baleful-polymorph",
    "name": "Baleful Polymorph",
    "level": 5,
    "school": "Transmutation",
    "status": "spellbook",
    "source": "Confirmed fifth-circle spellbook access; 250 gp per spell; Blessed Book",
    "casting": "1 standard action",
    "components": "V, S",
    "range": "Close (25 ft. + 5 ft./2 levels)",
    "target": "One creature",
    "duration": "Permanent",
    "save": "Fortitude negates; Will partial after 24 hours",
    "sr": "Yes",
    "detailsSource": "3.5 SRD / Player's Handbook",
    "description": "Transforms a target into a Small or smaller animal with at most 1 HD. It initially keeps alignment, HP, original HD for HD-based effects and language comprehension, but loses class features and other normal abilities; gear falls off. A lethal form grants +4 on the initial save. After 24 hours a failed Will save also removes its old memories and language comprehension and changes HP/HD to the animal's. Ending the spell restores these. Incorporeal/gaseous creatures are immune; shapechangers can revert as a standard action.",
    "notes": "Verified reference: https://www.d20srd.org/srd/spells/balefulPolymorph.htm",
    "favorite": false
  },
  {
    "id": "s-5-vulnerability",
    "name": "Vulnerability",
    "level": 5,
    "school": "Transmutation",
    "status": "spellbook",
    "source": "Confirmed fifth-circle spellbook access; 250 gp per spell; Blessed Book",
    "casting": "1 standard action",
    "components": "V, S",
    "range": "Touch",
    "target": "One creature touched",
    "duration": "1 round/level",
    "save": "Will negates",
    "sr": "Yes",
    "detailsSource": "Spell Compendium p. 232",
    "description": "Reduces existing damage reduction by 5, plus 5 for every four caster levels above 9th, never reducing DR below 5. Does not change the bypass condition or reduce spell resistance. Printed examples cite reductions of 10 at CL 15 and 15 at CL 19; the stated formula reaches those reductions at CL 13 and 17 respectively. Use the stated formula unless the DM rules otherwise.",
    "notes": "Verified reference: https://dndtools.net/spells/spell-compendium--86/vulnerability--4756/",
    "favorite": false
  },
  {
    "id": "s-5-cloudkill",
    "name": "Cloudkill",
    "level": 5,
    "school": "Conjuration",
    "status": "spellbook",
    "source": "Confirmed fifth-circle spellbook access; 250 gp per spell; Blessed Book",
    "casting": "1 standard action",
    "components": "V, S",
    "range": "Medium (100 ft. + 10 ft./level)",
    "target": "Effect: 20-ft.-radius spread, 20 ft. high",
    "duration": "1 minute/level",
    "save": "Fortitude partial; see text",
    "sr": "No",
    "detailsSource": "3.5 SRD / Player's Handbook",
    "description": "Creation subschool. Toxic fog kills living creatures of 3 HD or fewer outright; 4–6 HD must save or die, taking 1d4 Constitution damage each round on a successful save. The text also states that creatures of 6+ HD take 1d4 Constitution damage per round, halved by Fortitude; the printed rules overlap at exactly 6 HD, so adjudicate that boundary. Poison immunity prevents the effect; holding breath does not. Cloud drifts 10 ft./round away from caster, sinks into low areas, and cannot penetrate liquid or be cast underwater.",
    "notes": "Verified reference: https://www.d20srd.org/srd/spells/cloudkill.htm",
    "favorite": false
  },
  {
    "id": "s-5-shadow-evocation",
    "name": "Shadow Evocation",
    "level": 5,
    "school": "Illusion",
    "status": "spellbook",
    "source": "Confirmed fifth-circle spellbook access; 250 gp per spell; Blessed Book",
    "casting": "1 standard action",
    "components": "V, S",
    "range": "As simulated spell",
    "target": "Effect: as simulated spell",
    "duration": "As simulated spell",
    "save": "Will disbelief (interaction); plus simulated spell's save",
    "sr": "Yes",
    "detailsSource": "3.5 SRD / Player's Handbook",
    "description": "Shadow subschool. Replicates a sorcerer/wizard evocation of level 4 or lower. Believers suffer normal effects; disbelievers take 20% damage and associated special effects are 20% effective or likely, while purely nondamaging effects fail against them. Objects automatically disbelieve. The simulated spell's normal save and resistance rules also apply, with the save DC based on level 5. This is Illusion, not Evocation.",
    "notes": "Verified reference: https://www.d20srd.org/srd/spells/shadowEvocation.htm",
    "favorite": false
  },
  {
    "id": "s-5-passwall",
    "name": "Passwall",
    "level": 5,
    "school": "Transmutation",
    "status": "spellbook",
    "source": "Confirmed fifth-circle spellbook access; 250 gp per spell; Blessed Book",
    "casting": "1 standard action",
    "components": "V, S, M (sesame seeds)",
    "range": "Touch",
    "target": "Effect: 5-ft. wide, 8-ft. high passage; depth 10–25 ft.",
    "duration": "1 hour/level (D)",
    "save": "None",
    "sr": "No",
    "detailsSource": "3.5 SRD / Player's Handbook",
    "description": "Opens a temporary passage through wood, plaster or stone, not metal or harder material. Depth is 10 ft. at CL 9, plus 5 ft. per three additional levels, capped at 25 ft. at CL 18. Multiple castings can traverse thicker walls. Natural expiration ejects occupants toward the nearest exit; dismissal or dispelling sends them toward the far exit if one exists.",
    "notes": "Verified reference: https://www.d20srd.org/srd/spells/passwall.htm",
    "favorite": false
  },
  {
    "id": "s-5-fabricate",
    "name": "Fabricate",
    "level": 5,
    "school": "Transmutation",
    "status": "spellbook",
    "source": "Confirmed fifth-circle spellbook access; 250 gp per spell; Blessed Book",
    "casting": "1 round per 10 cu. ft. (1 cu. ft. for minerals)",
    "components": "V, S, M (appropriate raw materials)",
    "range": "Close (25 ft. + 5 ft./2 levels)",
    "target": "Up to 10 cu. ft./level; minerals 1 cu. ft./level",
    "duration": "Instantaneous",
    "save": "None",
    "sr": "No",
    "detailsSource": "3.5 SRD / Player's Handbook",
    "description": "Reshapes raw material into mundane finished goods of the same substance, with quality limited by the input. Cannot create or transform creatures or magic items. Complex workmanship requires the relevant Craft check. Consumes raw materials of the normal crafting cost; casting time scales with volume.",
    "notes": "Verified reference: https://www.d20srd.org/srd/spells/fabricate.htm",
    "favorite": false
  },
  {
    "id": "s-5-prying-eyes",
    "name": "Prying Eyes",
    "level": 5,
    "school": "Divination",
    "status": "spellbook",
    "source": "Confirmed fifth-circle spellbook access; 250 gp per spell; Blessed Book",
    "casting": "1 minute",
    "components": "V, S, M (crystal marbles)",
    "range": "1 mile",
    "target": "Effect: 1d4 + caster level floating eyes",
    "duration": "1 hour/level or until return (D)",
    "save": "None",
    "sr": "No",
    "detailsSource": "3.5 SRD / Player's Handbook",
    "description": "Creates scouting eyes with 120-ft. normal vision, 1 HP, AC 18, fly 30 ft. (perfect), Hide +16 and Spot equal to CL (max +15). Give instructions of up to 25 words. Each must return to your hand to replay observations (one round per hour recorded), then vanishes. Eyes outside one mile vanish; illusions, darkness, fog and dispelling can defeat them.",
    "notes": "Verified reference: https://www.d20srd.org/srd/spells/pryingEyes.htm",
    "favorite": false
  },
  {
    "id": "s-5-telepathic-bond",
    "name": "Telepathic Bond",
    "level": 5,
    "school": "Divination",
    "status": "spellbook",
    "source": "Confirmed fifth-circle spellbook access; 250 gp per spell; Blessed Book",
    "casting": "1 standard action",
    "components": "V, S, M (eggshells of two kinds)",
    "range": "Close (25 ft. + 5 ft./2 levels)",
    "target": "You plus one willing creature/3 levels; no two more than 30 ft. apart",
    "duration": "10 minutes/level (D)",
    "save": "None",
    "sr": "No",
    "detailsSource": "3.5 SRD / Player's Handbook",
    "description": "Links consenting creatures with Intelligence 3 or higher for mutual mental communication independent of language. Once formed, distance on the same plane is unlimited, but it cannot cross planes. You may omit yourself when casting. Permanency can bind two creatures per casting.",
    "notes": "Verified reference: https://www.d20srd.org/srd/spells/telepathicBond.htm",
    "favorite": false
  },
  {
    "id": "s-5-contact-other-plane",
    "name": "Contact Other Plane",
    "level": 5,
    "school": "Divination",
    "status": "spellbook",
    "source": "Confirmed fifth-circle spellbook access; 250 gp per spell; Blessed Book",
    "casting": "10 minutes",
    "components": "V",
    "range": "Personal",
    "target": "You",
    "duration": "Concentration",
    "save": "None (personal; Intelligence check)",
    "sr": "No (personal)",
    "detailsSource": "3.5 SRD / Player's Handbook",
    "description": "Ask a distant extraplanar power one brief question per round, maximum one question per two caster levels. Responses may be correct, unknown, lies or random. On failing the plane-specific Intelligence check, INT and CHA become 8 and arcane casting ceases for 1–5 weeks; no answer is received. DCs: Elemental 7, Energy 8, Astral 9 (1 week); demideity 10/2 weeks, lesser 12/3, intermediate 14/4, greater 16/5. Consult the linked percentile table for each answer; greater deity has 88% true answers.",
    "notes": "Verified reference: https://www.d20srd.org/srd/spells/contactOtherPlane.htm",
    "favorite": false
  },
  {
    "id": "s-5-xorn-movement",
    "name": "Xorn Movement",
    "level": 5,
    "school": "Transmutation",
    "status": "spellbook",
    "source": "Confirmed fifth-circle spellbook access; 250 gp per spell; Blessed Book",
    "casting": "1 standard action",
    "components": "V, S, F (scale from xorn hide)",
    "range": "Touch",
    "target": "One creature touched",
    "duration": "1 round/level; see text",
    "save": "Will negates (harmless)",
    "sr": "Yes (harmless)",
    "detailsSource": "Spell Compendium p. 244",
    "description": "Subject moves and breathes within natural stone or earth without leaving a tunnel; cannot traverse worked stone, brick or metal. Move Earth pushes it 30 ft. and stuns 1 round (Fortitude negates stun). If still embedded at expiration, it is expelled into the nearest sufficiently large space and takes 1d6 damage per 5 ft. travelled. Requires reusable xorn scale focus.",
    "notes": "Verified reference: https://dndtools.net/spells/spell-compendium--86/xorn-movement--4491/",
    "favorite": false
  },
  {
    "id": "s-5-break-enchantment",
    "name": "Break Enchantment",
    "level": 5,
    "school": "Abjuration",
    "status": "spellbook",
    "source": "Confirmed fifth-circle spellbook access; 250 gp per spell; Blessed Book",
    "casting": "1 minute",
    "components": "V, S",
    "range": "Close (25 ft. + 5 ft./2 levels)",
    "target": "Up to one creature/level, all within 30 ft. of one another",
    "duration": "Instantaneous",
    "save": "See text",
    "sr": "No",
    "detailsSource": "3.5 SRD / Player's Handbook",
    "description": "Removes enchantments, transmutations and curses, potentially even instantaneous effects. For each effect roll 1d20 + CL (max +15) against DC 11 + effect CL; cursed magic items use DC 25. Effects immune to Dispel Magic qualify only if level 5 or lower. A permanent cursed item itself remains cursed; its victim is freed.",
    "notes": "Verified reference: https://www.d20srd.org/srd/spells/breakEnchantment.htm",
    "favorite": false
  },
  {
    "id": "s-5-dismissal",
    "name": "Dismissal",
    "level": 5,
    "school": "Abjuration",
    "status": "spellbook",
    "source": "Confirmed fifth-circle spellbook access; 250 gp per spell; Blessed Book",
    "casting": "1 standard action",
    "components": "V, S, DF (divine casters)",
    "range": "Close (25 ft. + 5 ft./2 levels)",
    "target": "One extraplanar creature",
    "duration": "Instantaneous",
    "save": "Will negates; adjusted DC",
    "sr": "Yes",
    "detailsSource": "3.5 SRD / Player's Handbook",
    "description": "Banishes a creature with the extraplanar subtype if it fails Will against DC equal to normal spell DC + your caster level - target HD. There is a 20% chance it arrives on a plane other than its home plane.",
    "notes": "Verified reference: https://www.d20srd.org/srd/spells/dismissal.htm",
    "favorite": false
  },
  {
    "id": "s-5-greater-dimension-door",
    "name": "Greater Dimension Door",
    "level": 5,
    "school": "Conjuration",
    "status": "spellbook",
    "source": "Confirmed fifth-circle spellbook access; 250 gp per spell; Blessed Book",
    "casting": "1 standard action",
    "components": "V",
    "range": "Touch",
    "target": "You and touched objects or willing creatures",
    "duration": "1 round/2 levels",
    "save": "None; Will negates (object)",
    "sr": "No; Yes (object)",
    "detailsSource": "Spell Compendium p. 64",
    "description": "Teleportation subschool. Functions as Dimension Door except that the caster may transport the targets once each round as a move action without provoking attacks of opportunity. Each jump reaches 25 ft. + 5 ft. per two caster levels. Retain Dimension Door's passenger, load and destination restrictions except as modified by this spell. Published as Dimension Door, Greater.",
    "notes": "Verified reference: https://dnd.arkalseif.info/spells/spell-compendium--86/dimension-door-greater--4378/",
    "favorite": false
  }
];
  window.STARTER_SPELLS.push(...window.FIFTH_CIRCLE_ACQUISITIONS);
  window.MAEROVAN_ACQUISITIONS=[{"id":"s-1-alarm","name":"Alarm","level":1,"school":"Abjuration","casting":"1 standard action","components":"V, S, F/DF","range":"Close","target":"20-ft.-radius emanation","duration":"2 hours/level (D)","save":"None","sr":"No","description":"Mental or audible alarm when a Tiny or larger creature enters; password bypasses it.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-1-expeditious-retreat","name":"Expeditious Retreat","level":1,"school":"Transmutation","casting":"1 standard action","components":"V, S","range":"Personal","target":"You","duration":"1 minute/level (D)","save":"—","sr":"—","description":"Gain +30 ft. enhancement to base land speed.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-1-feather-fall","name":"Feather Fall","level":1,"school":"Transmutation","casting":"1 immediate action","components":"V","range":"Close","target":"One Medium or smaller falling creature/object per level, within 20 ft. of one another","duration":"Until landing or 1 round/level","save":"Will negates (harmless/object)","sr":"Yes (object)","description":"Reduce falling speed to 60 ft. per round; affected subjects land without falling damage while spell lasts.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-1-true-strike","name":"True Strike","level":1,"school":"Divination","casting":"1 standard action","components":"V, F","range":"Personal","target":"You","duration":"See text","save":"—","sr":"—","description":"Gain +20 insight on next single attack roll before end of next round; ignore concealment miss chance.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-1-comprehend-languages","name":"Comprehend Languages","level":1,"school":"Divination","casting":"1 standard action","components":"V, S, M/DF","range":"Personal","target":"You","duration":"10 minutes/level","save":"—","sr":"—","description":"Understand spoken language or read writing touched; does not enable speaking or writing the language.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-2-detect-thoughts","name":"Detect Thoughts","level":2,"school":"Divination","casting":"1 standard action","components":"V, S, F/DF","range":"60 ft.","target":"Cone-shaped emanation","duration":"Concentration, up to 1 minute/level (D)","save":"Will negates (see text)","sr":"No","description":"Study intelligent minds in a cone; successive rounds reveal presence, intelligence and surface thoughts.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-2-rope-trick","name":"Rope Trick","level":2,"school":"Transmutation","casting":"1 standard action","components":"V, S, M","range":"Touch","target":"One touched rope 5–30 ft. long","duration":"1 hour/level (D)","save":"None","sr":"No","description":"Create extradimensional refuge for up to eight creatures; climb the rope to enter.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-2-alter-self","name":"Alter Self","level":2,"school":"Transmutation","casting":"1 standard action","components":"V, S","range":"Personal","target":"You","duration":"10 minutes/level (D)","save":"—","sr":"—","description":"Assume a form of your own creature type within one size category and up to 5 HD; subject to form and template restrictions.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-2-knock","name":"Knock","level":2,"school":"Transmutation","casting":"1 standard action","components":"V","range":"Medium","target":"One door, box or chest (up to 10 sq. ft./level)","duration":"Instantaneous; 10 minutes for arcane lock","save":"None","sr":"No","description":"Open up to two mundane or magical means of closure; temporarily suppress arcane lock.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-2-resist-energy","name":"Resist Energy","level":2,"school":"Abjuration","casting":"1 standard action","components":"V, S, DF","range":"Touch","target":"Creature touched","duration":"10 minutes/level","save":"Fortitude negates (harmless)","sr":"Yes (harmless)","description":"Grant resistance 10 to one energy type, 20 at CL 7, 30 at CL 11.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-2-web","name":"Web","level":2,"school":"Conjuration","casting":"1 standard action","components":"V, S, M","range":"Medium","target":"20-ft.-radius spread","duration":"10 minutes/level (D)","save":"Reflex negates (see text)","sr":"No","description":"Anchor sticky webs to solid points; entangle creatures, impede movement and provide cover.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-3-arcane-sight","name":"Arcane Sight","level":3,"school":"Divination","casting":"1 standard action","components":"V, S","range":"Personal","target":"You","duration":"1 minute/level (D)","save":"—","sr":"—","description":"See magical auras within 120 ft.; determine aura strength and location and inspect spellcasting ability.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-3-tongues","name":"Tongues","level":3,"school":"Divination","casting":"1 standard action","components":"V, M/DF","range":"Touch","target":"Creature touched","duration":"10 minutes/level","save":"Will negates (harmless)","sr":"No","description":"Subject can speak and understand languages of intelligent creatures.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-3-protection-from-energy","name":"Protection from Energy","level":3,"school":"Abjuration","casting":"1 standard action","components":"V, S, DF","range":"Touch","target":"Creature touched","duration":"10 minutes/level or until discharged","save":"Fortitude negates (harmless)","sr":"Yes (harmless)","description":"Absorb 12 damage per caster level (maximum 120) of one chosen energy type.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-3-slow","name":"Slow","level":3,"school":"Transmutation","casting":"1 standard action","components":"V, S, M","range":"Close","target":"One creature/level, no two more than 30 ft. apart","duration":"1 round/level","save":"Will negates","sr":"Yes","description":"Affected creatures take only a move or standard action per turn, move at half speed, and suffer −1 attack, AC and Reflex.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-3-phantom-steed","name":"Phantom Steed","level":3,"school":"Conjuration","casting":"10 minutes","components":"V, S","range":"0 ft.","target":"One quasi-real horse-like creature","duration":"1 hour/level (D)","save":"None","sr":"No","description":"Conjure a mount with speed 20 ft./level (max 240 ft.); gains terrain and flight capabilities at higher CL.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-4-stoneskin","name":"Stoneskin","level":4,"school":"Abjuration","casting":"1 standard action","components":"V, S, M (250 gp diamond dust)","range":"Touch","target":"Creature touched","duration":"10 minutes/level or until discharged","save":"Will negates (harmless)","sr":"Yes (harmless)","description":"Grant DR 10/adamantine until 10 damage/level (maximum 150) has been prevented.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-4-polymorph","name":"Polymorph","level":4,"school":"Transmutation","casting":"1 standard action","components":"V, S, M","range":"Touch","target":"Willing living creature touched","duration":"1 minute/level (D)","save":"None","sr":"No","description":"Change living subject into an eligible living form up to CL or subject HD (max 15); follows form restrictions.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-4-solid-fog","name":"Solid Fog","level":4,"school":"Conjuration","casting":"1 standard action","components":"V, S, M","range":"Medium","target":"Fog spreads 20-ft. radius, 20 ft. high","duration":"1 minute/level","save":"None","sr":"No","description":"Obscures sight, reduces movement to 5 ft. and impedes ranged attacks; severe wind disperses it.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-4-scrying","name":"Scrying","level":4,"school":"Divination","casting":"1 hour","components":"V, S, M/DF, F","range":"See text","target":"One creature","duration":"1 minute/level","save":"Will negates","sr":"Yes","description":"Observe distant subject through a magical sensor; familiarity and connections modify its save.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-5-permanency","name":"Permanency","level":5,"school":"Universal","casting":"2 rounds","components":"V, S, XP","range":"See text","target":"See text","duration":"Permanent","save":"None","sr":"No","description":"Make specified eligible spells permanent, subject to caster-level and XP requirements; teleportation circle requires CL 17 and 4,500 XP.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-5-telekinesis","name":"Telekinesis","level":5,"school":"Transmutation","casting":"1 standard action","components":"V, S","range":"Long","target":"See text","duration":"Concentration up to 1 round/level or instantaneous","save":"Will negates (object; see text)","sr":"Yes (object; see text)","description":"Move objects, perform combat maneuvers or violently thrust objects; limits vary by mode.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-5-lesser-planar-binding","name":"Lesser Planar Binding","level":5,"school":"Conjuration","casting":"10 minutes","components":"V, S","range":"Close","target":"One elemental or outsider of 6 HD or less","duration":"Instantaneous","save":"Will negates","sr":"No (see text)","description":"Call creature into a prepared trap; negotiate or compel a service under calling rules.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-6-antimagic-field","name":"Antimagic Field","level":6,"school":"Abjuration","casting":"1 standard action","components":"V, S, M/DF","range":"10 ft.","target":"10-ft.-radius emanation centered on you","duration":"10 minutes/level (D)","save":"None","sr":"See text","description":"Suppress most magic within mobile field; artifacts and specified exceptions unaffected.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-6-true-seeing","name":"True Seeing","level":6,"school":"Divination","casting":"1 standard action","components":"V, S, M (250 gp ointment)","range":"Touch","target":"Creature touched","duration":"1 minute/level","save":"Will negates (harmless)","sr":"Yes (harmless)","description":"See things as they really are within 120 ft.; reveals invisibility, illusions and many transformations.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-6-move-earth","name":"Move Earth","level":6,"school":"Transmutation","casting":"See text","components":"V, S, M","range":"Long","target":"Dirt in area up to 750 ft. square and 10 ft. deep","duration":"Instantaneous","save":"None","sr":"No","description":"Reshape soil and earth slowly; does not directly move or reshape solid rock.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false},{"id":"s-6-flesh-to-stone","name":"Flesh to Stone","level":6,"school":"Transmutation","casting":"1 standard action","components":"V, S, M","range":"Medium","target":"One creature","duration":"Instantaneous","save":"Fortitude negates","sr":"Yes","description":"Turn a creature and carried gear into an inert stone statue; only creatures of flesh are affected.","status":"spellbook","source":"Maerovan's recovered spellbooks; Meridian downtime","detailsSource":"D&D 3.5 SRD / Player's Handbook","notes":"Transcribed into Blessed Book; no ink or access fee. Source: https://www.d20srd.org/srd/spellLists/sorcererWizardSpells.htm","favorite":false}];
  for(const r of window.MAEROVAN_ACQUISITIONS)if(!window.STARTER_SPELLS.some(x=>x.level===r.level&&x.name.toLowerCase()===r.name.toLowerCase()))window.STARTER_SPELLS.push(r);
  window.COURT_TRANSCRIPTIONS=[{"id":"s-2-arcane-lock","level":2,"name":"Arcane Lock","school":"Abjuration","casting":"1 standard action","components":"V, S, M (25 gp gold dust)","range":"Touch","target":"Door, chest or portal touched","duration":"Permanent","save":"None","sr":"No","description":"Magically secures a closure; caster may open freely. Increases break DC by 10; knock temporarily suppresses it.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false},{"id":"s-2-make-whole","level":2,"name":"Make Whole","school":"Transmutation","casting":"1 standard action","components":"V, S","range":"Close","target":"One object up to 10 cu. ft./level","duration":"Instantaneous","save":"Will negates (harmless, object)","sr":"Yes (harmless, object)","description":"Repairs broken mundane objects; does not restore lost magical abilities or repair constructs.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false},{"id":"s-2-gentle-repose","level":2,"name":"Gentle Repose","school":"Necromancy","casting":"1 standard action","components":"V, S, M/DF","range":"Touch","target":"Corpse touched","duration":"1 day/level","save":"Will negates (object)","sr":"Yes (object)","description":"Preserves remains against decay and extends the effective time available for resurrection.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false},{"id":"s-3-magic-circle-against-evil","level":3,"name":"Magic Circle against Evil","school":"Abjuration","casting":"1 standard action","components":"V, S, M/DF","range":"Touch","target":"10-ft.-radius emanation from touched creature","duration":"10 minutes/level","save":"Will negates (harmless)","sr":"No; see text","description":"Extends protection from evil to creatures within the circle; reversed version can contain a called creature subject to its special rules.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false},{"id":"s-3-explosive-runes","level":3,"name":"Explosive Runes","school":"Abjuration","casting":"1 standard action","components":"V, S","range":"Touch","target":"One touched object weighing no more than 10 lb.","duration":"Permanent until discharged (D)","save":"Reflex half; see text","sr":"Yes","description":"Traps written material with a 6d6 force explosion when read; the reader receives no save.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false},{"id":"s-3-nondetection","level":3,"name":"Nondetection","school":"Abjuration","casting":"1 standard action","components":"V, S, M (50 gp diamond dust)","range":"Touch","target":"Creature or object touched","duration":"1 hour/level","save":"Will negates (harmless, object)","sr":"Yes (harmless, object)","description":"Divinations must pass a caster-level check against DC 11 + caster level, or 15 + caster level if cast on self or own possessions.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false},{"id":"s-3-shrink-item","level":3,"name":"Shrink Item","school":"Transmutation","casting":"1 standard action","components":"V, S","range":"Touch","target":"One nonmagical object up to 2 cu. ft./level","duration":"1 day/level (D)","save":"Will negates (object)","sr":"Yes (object)","description":"Reduces an object's linear dimensions to one-sixteenth and can transform it into clothlike material; restores on command.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false},{"id":"s-3-halt-undead","level":3,"name":"Halt Undead","school":"Necromancy","casting":"1 standard action","components":"V, S, M","range":"Medium","target":"Up to three undead, no two more than 30 ft. apart","duration":"1 round/level","save":"Will negates; see text","sr":"Yes","description":"Immobilises undead; unintelligent undead receive no saving throw. Damage breaks the effect on that creature.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false},{"id":"s-4-stone-shape","level":4,"name":"Stone Shape","school":"Transmutation","casting":"1 standard action","components":"V, S, M/DF","range":"Touch","target":"Stone or stone object up to 10 cu. ft. + 1 cu. ft./level","duration":"Instantaneous","save":"None","sr":"No","description":"Reshapes existing stone; fine detail and moving mechanisms are unreliable.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false},{"id":"s-4-detect-scrying","level":4,"name":"Detect Scrying","school":"Divination","casting":"1 standard action","components":"V, S, M","range":"40 ft.","target":"40-ft.-radius emanation centered on caster","duration":"24 hours","save":"None","sr":"No","description":"Alerts caster to magical observation; opposed caster-level checks may reveal the scrier's image and approximate direction/distance.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false},{"id":"s-5-transmute-rock-to-mud","level":5,"name":"Transmute Rock to Mud","school":"Transmutation","casting":"1 standard action","components":"V, S, M/DF","range":"Medium","target":"Up to two 10-ft. cubes/level","duration":"Permanent; see text","save":"None; see text","sr":"No","description":"Changes natural unworked rock into mud; creatures caught in it may be impeded. Does not affect magical or worked stone.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false},{"id":"s-5-transmute-mud-to-rock","level":5,"name":"Transmute Mud to Rock","school":"Transmutation","casting":"1 standard action","components":"V, S, M/DF","range":"Medium","target":"Up to two 10-ft. cubes/level","duration":"Permanent","save":"See text","sr":"No","description":"Turns ordinary mud or quicksand into soft stone; creatures in the area may become trapped.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false},{"id":"s-6-guards-and-wards","level":6,"name":"Guards and Wards","school":"Abjuration","casting":"30 minutes","components":"V, S, M, F","range":"Anywhere within area to be warded","target":"Up to 200 sq. ft./level, 20 ft. high","duration":"2 hours/level (D)","save":"See text","sr":"See text","description":"Protects a building with obscuring fog, locked doors, webs, confusion and additional selected effects.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false},{"id":"s-6-wall-of-iron","level":6,"name":"Wall of Iron","school":"Conjuration","casting":"1 standard action","components":"V, S, M (50 gp gold dust plus iron)","range":"Medium","target":"Iron wall up to one 5-ft. square/level","duration":"Instantaneous","save":"See text","sr":"No","description":"Creates an iron wall that can be anchored or toppled. Thickness is 1 inch per four caster levels.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false},{"id":"s-6-undeath-to-death","level":6,"name":"Undeath to Death","school":"Necromancy","casting":"1 standard action","components":"V, S, M/DF (500 gp diamond powder)","range":"Medium","target":"Several undead in a 40-ft.-radius burst","duration":"Instantaneous","save":"Will negates","sr":"Yes","description":"Destroys 1d4 HD of undead per caster level (max 20d4), resolving lower-HD undead first; creatures of 9 HD or more are unaffected.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false},{"id":"s-6-legend-lore","level":6,"name":"Legend Lore","school":"Divination","casting":"See text","components":"V, S, M (250 gp incense), F (four ivory strips)","range":"Personal","target":"You","duration":"See text","save":"None","sr":"No","description":"Reveals lore about a legendary person, place or object. Casting time depends on available knowledge and proximity.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false},{"id":"s-9-imprisonment","level":9,"name":"Imprisonment","school":"Abjuration","casting":"1 standard action","components":"V, S","range":"Touch","target":"Creature touched","duration":"Instantaneous","save":"Will negates","sr":"Yes","description":"Buries the subject in magical suspended animation far beneath the earth; Freedom can release it at the correct location.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false},{"id":"s-9-prismatic-sphere","level":9,"name":"Prismatic Sphere","school":"Abjuration","casting":"1 standard action","components":"V","range":"10 ft.","target":"10-ft.-radius sphere centered on caster","duration":"10 minutes/level (D)","save":"See text","sr":"See text","description":"Creates a stationary sphere of seven colored defensive layers, each with separate effects and counters.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false},{"id":"s-9-soul-bind","level":9,"name":"Soul Bind","school":"Necromancy","casting":"1 standard action","components":"V, S, F (black sapphire worth at least 1,000 gp per HD)","range":"Close","target":"Corpse","duration":"Permanent","save":"Will negates","sr":"No","description":"Captures a newly dead soul within a gem; prevents resurrection while bound. Corpse must have died within one round per caster level.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false},{"id":"s-9-energy-drain","level":9,"name":"Energy Drain","school":"Necromancy","casting":"1 standard action","components":"V, S","range":"Close","target":"Ray","duration":"Instantaneous","save":"Fortitude partial; see text","sr":"Yes","description":"Ranged touch ray imposes 2d4 negative levels without an initial save; later Fortitude saves determine permanent loss. Undead gain temporary HP instead.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false},{"id":"s-9-wail-of-the-banshee","level":9,"name":"Wail of the Banshee","school":"Necromancy","casting":"1 standard action","components":"V","range":"Close","target":"One living creature/level within a 40-ft.-radius spread","duration":"Instantaneous","save":"Fortitude negates","sr":"Yes","description":"Kills living creatures that hear the wail on failed saves, subject to death-effect and sonic defenses.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false},{"id":"s-9-refuge","level":9,"name":"Refuge","school":"Conjuration","casting":"1 standard action","components":"V, S, M (1,500 gp specially prepared object)","range":"Touch","target":"Object touched","duration":"Permanent until discharged","save":"None","sr":"No","description":"Creates a breakable token that transports its holder to the caster's abode, or in the alternate mode brings the caster to the holder.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false},{"id":"s-9-etherealness","level":9,"name":"Etherealness","school":"Transmutation","casting":"1 standard action","components":"V, S","range":"Touch","target":"You and up to one willing creature/3 levels","duration":"1 minute/level (D)","save":"Will negates (harmless)","sr":"Yes (harmless)","description":"Moves caster and linked willing creatures onto the Ethereal Plane for the duration; subject to planar limitations.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false},{"id":"s-9-shades","level":9,"name":"Shades","school":"Illusion","casting":"1 standard action","components":"V, S","range":"See text","target":"See text","duration":"See text","save":"Will disbelief; see text","sr":"Yes; see text","description":"Functions as shadow conjuration, simulating qualifying conjuration spells of 8th level or lower at 80% reality against disbelievers.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false},{"id":"s-9-weird","level":9,"name":"Weird","school":"Illusion","casting":"1 standard action","components":"V, S","range":"Medium","target":"Any number of creatures, no two more than 30 ft. apart","duration":"Instantaneous","save":"Will disbelief, then Fortitude partial","sr":"Yes","description":"Multiple-target phantasmal killer. Failed Will and Fortitude saves kill; successful Fortitude save instead causes damage, stun and Strength damage.","status":"spellbook","source":"Shattered Court spellbooks; Meridian transcription","detailsSource":"Player's Handbook 3.5 / d20 SRD","notes":"Recovered original books retained; transcription completed using established Meridian downtime convention. Consult full SRD spell text for exceptions.","favorite":false}];
  for(const r of window.COURT_TRANSCRIPTIONS)if(!window.STARTER_SPELLS.some(s=>s.level===r.level&&s.name.toLowerCase()===r.name.toLowerCase()))window.STARTER_SPELLS.push(r);
  window.DEFAULT_SLOTS = [5,8,8,8,8,7,7,7,7,6];
  // Latest documented preparation, not a claim about current unused slots.
  window.STARTER_PREPARATION = {
    0: ['Message','Ghost Sound','Mage Hand','Detect Magic'],
    1: ['Shield','Shield','Nerveskitter','Nerveskitter','Benign Transposition','Silent Image'],
    2: ['False Life','Glitterdust','Glitterdust','Necrotic Cyst','Command Undead','See Invisibility','Spectral Hand','Necrotic Scrying'],
    3: ['Necrotic Bloat','Bands of Steel','Bands of Steel','Haste','Greater Mage Armour','Dispel Magic','Dispel Magic'],
    4: ['Necrotic Domination','Animate Dead','Enervation','Greater Invisibility','Dimension Door','Orb of Force'],
    5: ['Overland Flight','Teleport','Teleport','Magic Jar','Waves of Fatigue'],
    6: ['Spectral Dragon','Heartfreeze','Analyse Dweomer']
  };
})();