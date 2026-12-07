/* Combat reference only. Never edits spellbook tags, slots or character data. */
(() => {
  'use strict';
  const key = name => String(name??'').toLowerCase().replace(/[’‘']/g,'').replace(/[^a-z0-9]/g,'').replace(/armour/g,'armor');
  const names = value => new Set(value.trim().split(/\s*\|\s*/).map(key));
  // Checked against the campaign catalogue, including late study acquisitions.
  // Separate lists are intentional: e.g. a fog can cover allies or divide enemies.
  const defensive = names(`
    Absorption | Adamantine Wings | Aid | Air Walk | Alter Self | Antimagic Field | Antimagic Ray | Arcane Sight | Barkskin | Benign Transposition |
    Blink | Brilliant Aura | Break Enchantment | Celerity | Chain Dispel | Cloak of Chaos | Death Ward | Delay Poison | Detect Poison | Detect Magic | Detect Scrying |
    Dimension Door | Dimension Jumper | Dispel Magic | Displacement | Divert Teleport | Effulgent Epuration | Elemental Body | Enlarge Person | Reduce Person |
    Ethereal Jaunt | Etherealness | Expeditious Retreat | False Life | Feather Fall | Fiendish Clarity | Fire Shield | Fly | Fog Cloud |
    Foresight | Freedom | Freedom of Movement | Gaseous Form | Ghostform | Ghost Trap | Globe of Invulnerability |
    Greater Arcane Sight | Greater Blink | Greater Celerity | Greater Dimension Door | Greater Dispel Magic | Greater Dispelling Screen |
    Greater Glacial Ward | Greater Heroism | Greater Invisibility | Greater Mage Armor | Greater Mirror Image | Greater Restoration | Greater Teleport |
    Guards and Wards | Haste | Heal | Heart of Stone | Heroics | Hide from Dragons | Holy Aura | Invisibility | Invisibility Sphere | Iron Body | Ironguard |
    Lesser Globe of Invulnerability | Levitate | Mage Armor | Mage's Disjunction | Mage's Private Sanctum | Magic Circle against Evil | Mass Guardian Spirit |
    Mass Heal | Mass Invisibility | Mind Blank | Mirror Image | Moment of Prescience | Mysterious Redirection | Necrotic Empowerment | Nerveskitter | Project Image | Nondetection |
    Obscure Object | Overland Flight | Phase Door | Phantom Steed | Planar Bubble | Plane Shift | Greater Plane Shift | Polymorph | Prismatic Sphere | Prismatic Wall |
    Protection from Arrows | Protection from Chaos | Protection from Energy | Protection from Evil | Protection from Good | Protection from Law |
    Protection from Spells | Ray Deflection | Ray Reflection | Reaving Dispel | Refuge | Regenerate | Remove Curse | Remove Paralysis |
    Repulsion | Resist Energy | Resistance | Restoration | Retributive Enervation | Rope Trick | Sanctuary | Screen | See Invisibility | Sequester |
    Shapechange | Shield | Shield of Faith | Shield Other | Silent Image | Solid Fog | Spell Immunity | Spell Resistance | Spell Turning | Spell Matrix |
    Stoneskin | Stone to Flesh | Superior Invisibility | Teleport | Telepathic Bond | Time Stop | True Seeing | Unholy Aura | Unicorn Heart |
    Unyielding Form of Inevitable Death | Veil of Undeath | Wall of Force | Wall of Greater Dispel Magic | Wall of Iron | Wall of Stone | Xorn Movement |
    Energy Absorption | Energy Immunity | Soulbanned Zone | Wall of Eyes | Dimension Anchor | Dimensional Lock | Magic Circle against Good |
    Magic Circle against Chaos | Magic Circle against Law | Protection from Fire | Mass Resist Energy | Protection from Energy, Mass
  `);
  const offensive = names(`
    Acid Fog | Acid Splash | Animate Rope | Antimagic Field | Antimagic Ray | Animate Breath | Arrow of Bone | Assay Spell Resistance |
    Avasculate | Avascular Mass | Backbiter | Baleful Polymorph | Bands of Steel | Banishment | Bestow Curse | Bestow Greater Curse |
    Black Tentacles | Blackfire | Blindness/Deafness | Blinding Color Surge | Burning Hands | Call Kolyarut | Cause Fear | Chain Dispel | Chill Touch |
    Choking Cobwebs | Circle of Death | Cloudkill | Color Spray | Command Undead | Conjure Greater Midnight Construct | Contagion | Control Undead |
    Deadly Lahar | Deep Slumber | Dimension Anchor | Dimensional Lock | Disintegrate | Dismissal | Dispel Magic | Disrupt Undead | Enervation |
    Energy Drain | Energy Ebb | Energy Transformation Field | Entangle | Evil Glare | Explosive Runes | Expunge the Supernatural | Eyebite | Fear |
    Fierce Pride of the Beastlands | Finger of Death | Fireball | Flensing | Flesh to Stone | Fog Cloud | Forcecage | Freezing Fog | Gate | Ghoul Touch |
    Glass Strike | Glitterdust | Greater Bestow Curse | Greater Dispel Magic | Greater Dispelling Screen | Greater Glacial Ward |
    Greater Luminous Assassin | Greater Planar Binding | Greater Shadow Conjuration | Greater Shadow Evocation | Greater Stunning Breath | Grease |
    Gutwrench | Halt Undead | Harm | Haste | Heartfreeze | Hold Monster | Hold Person | Horrid Wilting | Ice Storm | Imprisonment |
    Incarnum Bladestorm | Incendiary Cloud | Lesser Planar Binding | Lightning Bolt | Mage's Disjunction | Magic Jar | Magic Missile | Mass Make Manifest | Maze |
    Necrotic Bloat | Necrotic Burst | Necrotic Curse | Necrotic Cyst | Necrotic Domination | Necrotic Eruption | Necrotic Termination | Necrotic Tumor |
    Night's Caress | Orb of Force | Phantasmal Killer | Phantasmal Thief | Planar Binding | Plague | Polymorph Any Object | Power Word Kill | Power Word Stun |
    Prismatic Sphere | Prismatic Spray | Prismatic Wall | Pulse of Hate | Ray of Enfeeblement | Ray of Exhaustion | Reaving Dispel | Repulsion | Retributive Enervation |
    Reverse Gravity | Scare | Scintillating Pattern | Shades | Shadow Conjuration | Shadow Evocation | Shatter | Skeletal Guard | Sleep | Slow | Solid Fog |
    Solipsism | Soul Bind | Soul's Treasure Lost | Soulbanned Zone | Spectral Dragon | Spectral Hand | Spiritwall | Steal Life | Stinking Cloud | Stun Ray |
    Sword of Darkness | Symbol of Death | Symbol of Fear | Symbol of Pain | Symbol of Weakness | Telekinesis | Temporal Stasis | Time Stop |
    Touch of Fatigue | Touch of the Graveborn | Transmute Mud to Rock | Transmute Rock to Mud | Trap the Soul | True Strike | Truename Binding | Truename Dispel |
    Undeath to Death | Undead Torch | Unname | Vampiric Touch | Vulnerability | Wail of the Banshee | Wall of Eyes | Wall of Force |
    Wall of Greater Dispel Magic | Wall of Iron | Wall of Stone | Waterspout | Waves of Exhaustion | Waves of Fatigue | Web | Weird | Silent Image | Project Image | Plane Shift | Greater Plane Shift | Dreaded Form of the Eye Tyrant | Eye of the Beholder | Whirling Blade | Wraithstrike |
    Earthbind | Fimbulwinter | Animate Dead | Plague of Undead | Awaken Undead | Animate Dread Warrior | Greater Seed of Undeath | Create Undead | Create Greater Undead |
    Magic Weapon | Greater Magic Weapon | Keen Edge | Prayer | Bless | Holy Sword
  `);
  const defTags = new Set(['defensive','buff','healing','countermagic','barrier']);
  const offTags = new Set(['offensive','damage','kill','control','debuff','countermagic','summon']);
  function classify(spell,tags=[]){
    const k=key(spell.name),t=tags.map(key);
    return {
      defensive:defensive.has(k)||t.some(x=>defTags.has(x)),
      offensive:offensive.has(k)||t.some(x=>offTags.has(x))||/^summon(monster|naturesally)/.test(k)||/^orbof/.test(k)
    };
  }
  // Hand-picked combat effects only, including useful off-list options.
  // Levels reflect the spell list noted (wizard unless explicitly marked).
  const reality = [
    ['Protect the party',[
      ['Freedom of Movement',4,'Cleric','Keep a key ally moving through magical restraints and grapples.','freedomOfMovement'],
      ['Death Ward',4,'Cleric','Protect a living ally from death effects, energy drain and negative energy.','deathWard'],
      ['True Seeing',6,'Wizard','Expose most magical concealment and transformations. It does not see through solid cover.','trueSeeing'],
      ['Greater Heroism',6,'Wizard','Boost one ally’s attacks, saves and skill checks, and grant fear immunity.','greaterHeroism'],
      ['Energy Immunity',7,'Wizard','Cover one energy type on a key target. Fire or sonic may matter where existing divine immunities do not.'],
      ['Spell Turning',7,'Wizard','Turn eligible spells that target you; not areas, effects or touch spells.','spellTurning'],
      ['Mind Blank',8,'Wizard','Protect a key target from mind-affecting magic and many divinations.','mindBlank'],
      ['Superior Invisibility',8,'Wizard','Conceal a scout or striker; account for True Seeing and cover.'],
      ['Foresight',9,'Wizard','Prevent surprise and flat-footedness for the subject.','foresight'],
      ['Prismatic Sphere',9,'Wizard','Create a layered emergency shelter. Coordinate who can pass before using it.','prismaticSphere']
    ]],
    ['Rescue, reposition and recover',[
      ['Haste',3,'Wizard','Give several allies mobility and an extra attack when they full attack.','haste'],
      ['Dimension Door',4,'Wizard','Extract nearby allies if teleportation works here. The user takes no further actions until their next turn.','dimensionDoor'],
      ['Heal',6,'Cleric','Restore a living ally and clear many disabling conditions. It damages undead instead.','heal'],
      ['Greater Teleport',7,'Wizard','Extract the group on the same plane if local interdiction permits.','teleportGreater'],
      ['Freedom',9,'Wizard','Release one creature from qualifying magical restraints, including Maze and Imprisonment; for those, cast at the place they were taken.','freedom'],
      ['Mass Heal',9,'Cleric','Recover multiple living allies at once. Choose living targets; do not include undead allies.','healMass']
    ]],
    ['Split the battlefield',[
      ['Solid Fog',4,'Wizard','Slow movement and obstruct sight in a lane. Freedom of Movement can defeat its movement restriction.','solidFog'],
      ['Wall of Force',5,'Wizard','Partition a battlefield with a force barrier; check teleportation and Disintegrate.','wallOfForce'],
      ['Wall of Stone',5,'Wizard','Block routes or protect an approach where the stone can be supported.','wallOfStone'],
      ['Forcecage',7,'Wizard','Isolate a creature only if it fits. Consider size, teleportation and disintegration.','forcecage'],
      ['Reverse Gravity',7,'Wizard','Disrupt grounded opponents. Flight or a handhold can change the result.','reverseGravity'],
      ['Dimensional Lock',8,'Wizard','Close an area to many extradimensional travel effects, including allied escape.','dimensionalLock'],
      ['Maze',8,'Wizard','Temporarily remove one eligible creature; check SR and divine immunity to banishment or imprisonment.','maze']
    ]],
    ['Strip defenses and pressure enemies',[
      ['Greater Dispel Magic',6,'Wizard','Remove active spells. Resolve the dispel check and its caster-level cap separately.','dispelMagicGreater'],
      ['Avascular Mass',8,'Wizard','Damage and potentially pin eligible living targets. Check the immunities and defenses of each target.'],
      ['Horrid Wilting',8,'Wizard','Damage selected living creatures rather than indiscriminately hitting everything in an area.','horridWilting'],
      ["Mage's Disjunction",9,'Wizard','Strip magic in an area. Dangerous around allied equipment and artifacts.','magesDisjunction'],
      ['Time Stop',9,'Wizard','Reposition and establish effects while time is stopped; you cannot directly affect other creatures during it.','timeStop']
    ]]
  ];
  window.GRIMOIRE_COMBAT_GUIDE={key,classify,reality};
})();
