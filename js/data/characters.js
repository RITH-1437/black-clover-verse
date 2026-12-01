/* Characters of the Clover, Heart and Spade kingdoms.
   rank = a Magic Knight's standing (Wizard King, captain, vice-captain,
   knight); royal and civilian characters carry no rank.
   grimoire = the leaf count of the grimoire shown in the story.
   Anime line: episodes 1-170 (through the Spade Kingdom war). Anything that
   only happens later is sp:"m" (whole record) or sits in an *M field. */
window.V.data.characters = [
  /* ------------------------------------------------------------ Black Bulls */
  {
    id: "asta", name: "Asta", kind: "Magic Knight", role: "Black Bulls knight born without mana",
    rank: "knight", side: "Clover Kingdom", orgs: ["sq-black-bulls", "kg-clover", "f-hage"],
    grimoire: "Five-leaf", status: "Alive", arc: "start", first: "Episode 1", featured: true, color: "#e8c56a",
    grimoireNote: "A rusted five-leaf clover grimoire, the leaf of the devil. It holds a single Anti-Magic sword and, later, a second one.",
    bio: "An orphan from Hage village who was born with no mana at all in a kingdom where magic decides your worth. He trained his body to the limit and refused to give up on his dream of becoming the Wizard King. At the Magic Knight exam the five-leaf clover grimoire chooses him, and he joins the Black Bulls, where his Anti-Magic swords let him cut through spells. Loud, stubborn and endlessly kind, he is the heart of his squad.",
    bioM: "Late in the story Asta's Anti-Magic is revealed to come from a devil who shares his grimoire, and his body begins to change under the pressure of devil power.",
    abilities: [
      { n: "Anti-Magic", d: "Swords that cancel magic on contact, including curses and devil spells." },
      { n: "Devil's strength", d: "Borrowed devil power that pushes his speed and strength far past a human's." },
      { n: "Never gives up", d: "His refusal to surrender is the thing every enemy remembers." }
    ]
  },
  {
    id: "yami", name: "Yami Sukehiro", kind: "Captain", role: "Captain of the Black Bulls",
    rank: "captain", side: "Clover Kingdom", orgs: ["sq-black-bulls", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "start", first: "Episode 1", featured: true, color: "#8b5cf6",
    bio: "The captain of the Black Bulls, a foreigner from the Hino Country who fights with Dark magic and a katana. Blunt, lazy and terrifying in a fight, he takes in the kingdom's misfits and turns them into a real squad. He is the first person to treat Asta as a knight rather than a joke.",
    bioM: "His past in the Hino Country, and the reason he left it, are explored much later in the story.",
    abilities: [
      { n: "Dark magic", d: "Blades and cloaks of darkness that swallow light and other spells." },
      { n: "Mana Zone", d: "Dominates the mana around him so his attacks cannot be dodged." }
    ]
  },
  {
    id: "noelle-silva", name: "Noelle Silva", kind: "Magic Knight", role: "Black Bulls water mage of the Silva royal family",
    rank: "knight", side: "Clover Kingdom", orgs: ["sq-black-bulls", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "start", first: "Episode 4", featured: true, color: "#7fb8ff",
    bio: "A princess of the Silva royal family who joins the Black Bulls to escape a family that calls her a failure. Her Water magic is enormous but hard to control, and her confidence grows with every battle beside Asta. Proud and quick to anger, she is also the first to protect the people she cares about.",
    bioM: "She learns to use her royal mana in a full Mana Zone and becomes one of the kingdom's strongest mages.",
    abilities: [
      { n: "Water magic", d: "Tidal attacks, armour and healing springs drawn from her vast mana." },
      { n: "Valkyrie armour", d: "Spell armour that multiplies her speed and striking power." }
    ]
  },
  {
    id: "finral", name: "Finral Roulacase", kind: "Magic Knight", role: "Black Bulls spatial mage and reluctant transport",
    rank: "knight", side: "Clover Kingdom", orgs: ["sq-black-bulls", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "start", first: "Episode 1", color: "#4dd0e1",
    bio: "A noble-born Black Bull who opens portals to move people and spells across the battlefield. A flirt who avoids fights, he still shows up when his squad needs a way out. His Spatial magic makes him one of the most useful support mages in the kingdom."
  },
  {
    id: "vanessa", name: "Vanessa Enoteca", kind: "Magic Knight", role: "Black Bulls thread mage from the Witch's Forest",
    rank: "knight", side: "Clover Kingdom", orgs: ["sq-black-bulls", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "dungeon", first: "Season 1", color: "#c9a3ff",
    bio: "A witch who left the Witch's Forest and joined the Black Bulls, where she drinks, gambles and fights with Thread magic. Her threads can bind enemies or, with her cat Rouge, rewrite the outcome of a fatal moment. She is fiercely loyal to the squad that gave her freedom."
  },
  {
    id: "gauche", name: "Gauche Adlai", kind: "Magic Knight", role: "Black Bulls mirror mage and devoted brother",
    rank: "knight", side: "Clover Kingdom", orgs: ["sq-black-bulls", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "dungeon", first: "Season 1", color: "#90caf9",
    bio: "A former noble who obsesses over his little sister Marie and fights with Mirror magic, copying himself and reflecting attacks. Cold and rude to everyone else, he slowly comes to trust the Black Bulls."
  },
  {
    id: "luck", name: "Luck Voltia", kind: "Magic Knight", role: "Black Bulls lightning mage who loves a fight",
    rank: "knight", side: "Clover Kingdom", orgs: ["sq-black-bulls", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "start", first: "Episode 3", color: "#ffe082",
    bio: "A cheerful Black Bull who grins through every battle and asks for stronger opponents. His Lightning magic makes him the fastest member of the squad. Behind the smile is a childhood spent being used as a weapon.",
    bioM: "His mother's experiments and the elf who once shared his body are revealed later."
  },
  {
    id: "magna", name: "Magna Swing", kind: "Magic Knight", role: "Black Bulls fire mage and Asta's first teacher",
    rank: "knight", side: "Clover Kingdom", orgs: ["sq-black-bulls", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "dungeon", first: "Season 1", color: "#ff8a65",
    bio: "A hot-blooded commoner who fights with Fire magic and a baseball-bat style. He takes Asta under his wing, teaches him to control his body and treats him like a little brother."
  },
  {
    id: "charmy", name: "Charmy Pappitson", kind: "Magic Knight", role: "Black Bulls cook with Cotton magic",
    rank: "knight", side: "Clover Kingdom", orgs: ["sq-black-bulls", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "dungeon", first: "Season 1", color: "#f8bbd0",
    bio: "The Black Bulls' cook, a tiny girl with an endless appetite and Cotton magic that she uses to bind and crush enemies. Her sheep Wooly and her dwarf heritage hide far more power than her naps suggest."
  },
  {
    id: "gordon", name: "Gordon Agrippa", kind: "Magic Knight", role: "Black Bulls poison mage",
    rank: "knight", side: "Clover Kingdom", orgs: ["sq-black-bulls", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "dungeon", first: "Season 1", color: "#a1887f",
    bio: "A quiet, gloomy Black Bull whose Poison magic and curse-warding fill the gaps the others leave. He talks to himself because no one listens, but his squadmates rely on him more than they say."
  },
  {
    id: "grey", name: "Grey", kind: "Magic Knight", role: "Black Bulls transformation mage",
    rank: "knight", side: "Clover Kingdom", orgs: ["sq-black-bulls", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "seabed", first: "Season 1", color: "#b0bec5",
    bio: "A shy Black Bull who hides behind a plain face and Transformation magic. Grey can copy the appearance of anyone seen and turn enemy spells into harmless shapes."
  },
  {
    id: "zora", name: "Zora Ideale", kind: "Magic Knight", role: "Black Bulls trap mage and self-appointed critic",
    rank: "knight", side: "Clover Kingdom", orgs: ["sq-black-bulls", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "seabed", first: "Season 2", color: "#a5d6a7",
    bio: "A masked commoner who despises corrupt Magic Knights and uses Trap magic to turn an enemy's own spells against them. He joins the Black Bulls after the Royal Knights exam and tests Asta's resolve.",
    bioM: "His father was a Magic Knight who died protecting commoners, which shaped his hatred of noble privilege."
  },
  {
    id: "henry", name: "Henry Legolant", kind: "Magic Knight", role: "Black Bulls house mage",
    rank: "knight", side: "Clover Kingdom", orgs: ["sq-black-bulls", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "seabed", first: "Season 2", color: "#bcaaa4",
    bio: "The Black Bulls' headquarters is his magic: Henry's body drains the mana of anyone who comes close, so he lives alone inside the house and moves it like a fortress. The squad's mana refills him and lets the building fight."
  },
  {
    id: "nacht", name: "Nacht Faust", kind: "Vice-captain", role: "Black Bulls vice-captain and devil host",
    rank: "vice-captain", side: "Clover Kingdom", orgs: ["sq-black-bulls", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "heart", first: "Manga", sp: "m", color: "#78909c",
    bio: "The Black Bulls' vice-captain, a Shadow mage who keeps several devils bound and trains Asta to use devil power. Cold and exacting, he hides a history of loss behind his sarcasm."
  },
  {
    id: "secre", name: "Secre Swallowtail", kind: "Magic Knight", role: "Black Bulls seal mage, the anti-bird Nero",
    side: "Clover Kingdom", orgs: ["sq-black-bulls", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "start", first: "Episode 1", color: "#fff176",
    bio: "A quiet mage who spent centuries sealed inside the form of a small anti-bird, watching over the five-leaf clover grimoire. Her Seal magic closes rifts and binds devils. She joins the Black Bulls in human form near the end of the elf arc.",
    bioM: "As Nero, she was the one who sealed the devil Zagred long ago and guarded the grimoire until Asta was ready."
  },

  /* ----------------------------------------------------------- Golden Dawn */
  {
    id: "william", name: "William Vangeance", kind: "Captain", role: "Captain of the Golden Dawn",
    rank: "captain", side: "Clover Kingdom", orgs: ["sq-golden-dawn", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "start", first: "Season 1", featured: true, color: "#a5d6a7",
    bio: "The calm captain of the Golden Dawn and one of the strongest mages in the Clover Kingdom. His World Tree magic grows enormous roots and binding branches. He wears a mask and carries a secret that tears the kingdom apart.",
    bioM: "He shares his body with the elf Patri, a bond that lies at the heart of the elf reincarnation arc."
  },
  {
    id: "yuno", name: "Yuno", kind: "Magic Knight", role: "Golden Dawn wind mage and Asta's rival",
    rank: "knight", rankM: "captain", side: "Clover Kingdom", orgs: ["sq-golden-dawn", "kg-clover", "f-hage"],
    grimoire: "Four-leaf", status: "Alive", arc: "start", first: "Episode 1", featured: true, color: "#b3e5fc",
    bio: "Asta's childhood rival from Hage village, a quiet prodigy chosen by a four-leaf clover grimoire and by the wind spirit Sylph. His Wind magic is fast and elegant, and his rivalry with Asta is the thing that pushes both of them forward. He wants to be the Wizard King as much as Asta does.",
    bioM: "He is later revealed to be a prince of the Spade Kingdom, and he takes command of the Golden Dawn.",
    abilities: [
      { n: "Wind magic", d: "Tornadoes, blades and flight, all shaped by perfect mana control." },
      { n: "Sylph's power", d: "The wind spirit multiplies his spells and acts on her own." }
    ]
  },
  {
    id: "klaus", name: "Klaus Lunettes", kind: "Magic Knight", role: "Golden Dawn steel mage and strict senior",
    rank: "knight", side: "Clover Kingdom", orgs: ["sq-golden-dawn", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "dungeon", first: "Season 1", color: "#90a4ae",
    bio: "A serious Golden Dawn knight who fights with Steel magic and believes in order and rules. He initially dismisses Asta and Yuno, then learns to respect what commoners can do."
  },
  {
    id: "mimosa", name: "Mimosa Vermillion", kind: "Magic Knight", role: "Golden Dawn plant mage of the Vermillion family",
    rank: "knight", side: "Clover Kingdom", orgs: ["sq-golden-dawn", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "dungeon", first: "Season 1", color: "#f48fb1",
    bio: "A cheerful royal of the Vermillion family whose Plant magic heals wounds and grows crushing vines. She joins the dungeon raid and becomes one of Asta's most faithful allies."
  },

  /* --------------------------------------------------------- Silver Eagles */
  {
    id: "nozel", name: "Nozel Silva", kind: "Captain", role: "Captain of the Silver Eagles",
    rank: "captain", side: "Clover Kingdom", orgs: ["sq-silver-eagles", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "start", first: "Season 1", featured: true, color: "#b0bec5",
    bio: "The eldest of the Silva royals and captain of the Silver Eagles. He fights with Mercury magic, controlling liquid metal with terrifying precision. He is cold to Noelle, and the reason for that coldness is one of the story's quiet tragedies.",
    bioM: "He was protecting Noelle from their family's cruelty in his own harsh way, a fact revealed later."
  },

  /* --------------------------------------------------------- Crimson Lions */
  {
    id: "fuegoleon", name: "Fuegoleon Vermillion", kind: "Captain", role: "Captain of the Crimson Lions",
    rank: "captain", side: "Clover Kingdom", orgs: ["sq-crimson-lions", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "start", first: "Season 1", featured: true, color: "#ff7043",
    bio: "The noble captain of the Crimson Lions, a fire mage who believes a knight's strength exists to protect the weak. He is the first captain to acknowledge Asta openly. He is gravely wounded during the royal capital attack and spends the elf arc recovering.",
    bioM: "He bonds with the fire spirit Salamander and returns to the front lines stronger than before."
  },
  {
    id: "mereoleona", name: "Mereoleona Vermillion", kind: "Captain", role: "Acting captain of the Crimson Lions",
    rank: "captain", rankNote: "Acting captain while Fuegoleon recovered.", side: "Clover Kingdom", orgs: ["sq-crimson-lions", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "seabed", first: "Season 2", featured: true, color: "#ff5252",
    bio: "Fuegoleon's elder sister, a monster of a fire mage who prefers fighting in the wild to court life. She takes over the Crimson Lions while her brother recovers and drags the squad through brutal training.",
    bioM: "She later learns Mana Zone and fights devils hand to hand."
  },
  {
    id: "leopold", name: "Leopold Vermillion", kind: "Magic Knight", role: "Crimson Lions fire mage and Fuegoleon's brother",
    rank: "knight", side: "Clover Kingdom", orgs: ["sq-crimson-lions", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "dungeon", first: "Season 1", color: "#ffab91",
    bio: "The youngest Vermillion, a proud fire mage who idolises his brother and calls Asta his rival. He is brave, hot-headed and always trying to prove himself."
  },

  /* ------------------------------------------------------------- Blue Rose */
  {
    id: "charlotte", name: "Charlotte Roselei", kind: "Captain", role: "Captain of the Blue Rose",
    rank: "captain", side: "Clover Kingdom", orgs: ["sq-blue-rose", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "seabed", first: "Season 1", featured: true, color: "#ce93d8",
    bio: "The stern captain of the Blue Rose, an all-woman squad of elite knights. Her Briar magic grows cursed thorns that bind and drain. She keeps her composure at all times, except around a certain Black Bulls captain.",
    bioM: "Her family's curse and her feelings for Yami are explored in the later story."
  },

  /* ----------------------------------------------------------- Green Mantis */
  {
    id: "jack", name: "Jack the Ripper", kind: "Captain", role: "Captain of the Green Mantis",
    rank: "captain", side: "Clover Kingdom", orgs: ["sq-green-mantis", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "seabed", first: "Season 1", featured: true, color: "#9ccc65",
    bio: "The grinning captain of the Green Mantis, whose Slash magic cuts through anything he can understand. He lives to find a fight he cannot win and treats every strong opponent as a gift."
  },

  /* ------------------------------------------------------------- Aqua Deer */
  {
    id: "rill", name: "Rill Boismortier", kind: "Captain", role: "Captain of the Aqua Deer",
    rank: "captain", side: "Clover Kingdom", orgs: ["sq-aqua-deer", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "seabed", first: "Season 2", featured: true, color: "#4fc3f7",
    bio: "A child prodigy and the youngest captain, who paints the world into being with Paint magic. Cheerful and easily bored, he treats battle as art and is far more dangerous than his age suggests."
  },

  /* -------------------------------------------------------- Coral Peacocks */
  {
    id: "dorothy", name: "Dorothy Unsworth", kind: "Captain", role: "Captain of the Coral Peacocks",
    rank: "captain", side: "Clover Kingdom", orgs: ["sq-coral-peacocks", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "seabed", first: "Season 2", featured: true, color: "#b39ddb",
    bio: "The captain of the Coral Peacocks, who spends most of her life asleep. Her Dream magic pulls enemies into a world she controls completely, and inside it she is almost unbeatable."
  },

  /* ---------------------------------------------------------- Purple Orcas */
  {
    id: "kaiser", name: "Kaiser Granvorka", kind: "Captain", role: "Captain of the Purple Orcas",
    rank: "captain", side: "Clover Kingdom", orgs: ["sq-purple-orcas", "kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "capital", first: "Season 1", featured: true, color: "#7986cb",
    bio: "A veteran captain who fights with Vortex magic and leads the Purple Orcas with steady discipline. He is one of the captains who stands against the Eye of the Midnight Sun at the royal capital."
  },

  /* -------------------------------------------------------- Wizard King */
  {
    id: "julius", name: "Julius Novachrono", kind: "Wizard King", role: "The Wizard King of the Clover Kingdom",
    rank: "wizard-king", side: "Clover Kingdom", orgs: ["kg-clover"],
    grimoire: "Three-leaf", status: "Alive", arc: "dungeon", first: "Season 1", featured: true, color: "#ffd54f",
    bio: "The Wizard King, the strongest mage in the Clover Kingdom and the man every Magic Knight answers to. Curious, cheerful and obsessed with new magic, he can stop and rewind time. He sees the potential in Asta long before anyone else does.",
    bioM: "His death and the strange second life that follows reshape the kingdom's politics."
  },

  /* -------------------------------------------------- Eye of the Midnight Sun */
  {
    id: "licht", name: "Licht", kind: "Elf", role: "Leader of the Eye of the Midnight Sun",
    rank: "", side: "Eye of the Midnight Sun", orgs: ["f-midnight-sun"],
    grimoire: "Four-leaf", status: "Deceased", arc: "elf", first: "Season 2", featured: true, color: "#fff6c2",
    bio: "The leader of the Eye of the Midnight Sun, an elf from the ancient past who wields Light magic. He believes the Clover Kingdom destroyed his people and wants revenge. The truth behind his hatred is more complicated than his followers know.",
    bioM: "He is the elf chief whose grimoire was taken and whose people were massacred by the first Wizard King's court."
  },
  {
    id: "patri", name: "Patri", kind: "Elf", role: "Elf leader of the Eye of the Midnight Sun's attack",
    side: "Eye of the Midnight Sun", orgs: ["f-midnight-sun"],
    status: "Alive", arc: "elf", first: "Season 2", featured: true, color: "#ffe082",
    bio: "An elf who shares his body with William Vangeance and commands Light magic. He is the one who plans the reincarnation of the elves and turns the Clover Kingdom against itself.",
    bioM: "His guilt over the massacre of his people and his bond with William drive the elf arc's ending."
  },
  {
    id: "rhya", name: "Rhya", kind: "Elf", role: "Third Eye of the Midnight Sun",
    side: "Eye of the Midnight Sun", orgs: ["f-midnight-sun"],
    grimoire: "Three-leaf", status: "Alive", arc: "capital", first: "Season 2", color: "#80cbc4",
    bio: "One of the Third Eye, an elf who can copy any magic he sees. He fights the captains at the royal capital and treats the whole war as an experiment."
  },
  {
    id: "vetto", name: "Vetto", kind: "Elf", role: "Third Eye of the Midnight Sun",
    side: "Eye of the Midnight Sun", orgs: ["f-midnight-sun"],
    grimoire: "Three-leaf", status: "Deceased", arc: "seabed", first: "Season 1", color: "#ef9a9a",
    bio: "The most brutal of the Third Eye, an elf who fights with Beast magic and turns his body into a weapon. He attacks the Seabed Temple and pushes the Black Bulls to their limit."
  },
  {
    id: "fana", name: "Fana", kind: "Elf", role: "Third Eye of the Midnight Sun",
    side: "Eye of the Midnight Sun", orgs: ["f-midnight-sun"],
    grimoire: "Three-leaf", status: "Alive", arc: "seabed", first: "Season 1", color: "#ff8a65",
    bio: "An elf of the Third Eye who fights with Fire magic and the fire spirit Salamander. She attacks the Seabed Temple and later learns the truth about her past."
  },

  /* ------------------------------------------------------------------ Heart */
  {
    id: "lolopechka", name: "Lolopechka", kind: "Princess", role: "Princess of the Heart Kingdom",
    side: "Heart Kingdom", orgs: ["kg-heart"],
    grimoire: "Three-leaf", status: "Alive", arc: "heart", first: "Season 2", featured: true, color: "#81d4fa",
    bio: "The princess of the Heart Kingdom and its strongest water mage, bound to the water spirit Undine. She sees the future through the kingdom's mana and asks the Clover Kingdom for help against the Spade Kingdom.",
    bioM: "Her curse and her connection to Megicula are central to the final arc."
  },
  {
    id: "gadjah", name: "Gadjah", kind: "Spirit Guardian", role: "Captain of the Heart Kingdom's spirit guardians",
    side: "Heart Kingdom", orgs: ["kg-heart"],
    grimoire: "Three-leaf", status: "Alive", arc: "heart", first: "Season 2", color: "#fff59d",
    bio: "The leader of the Heart Kingdom's spirit guardians, a Lightning mage who trains the Clover knights for the Spade war. Proud and honourable, he measures himself against the strongest outsiders."
  },

  /* ------------------------------------------------------------------ Spade */
  {
    id: "dante", name: "Dante Zogratis", kind: "Devil host", role: "Eldest of the Dark Triad, king of the Spade Kingdom",
    side: "Spade Kingdom", orgs: ["kg-spade"],
    grimoire: "Three-leaf", status: "Alive", arc: "spade", first: "Season 2", featured: true, color: "#ef5350",
    bio: "The eldest of the Zogratis siblings and the ruler of the Spade Kingdom. His Gravity magic and his devil's power let him crush a battlefield with a gesture. He believes only the strong have the right to rule."
  },
  {
    id: "vanica", name: "Vanica Zogratis", kind: "Devil host", role: "Middle of the Dark Triad",
    side: "Spade Kingdom", orgs: ["kg-spade"],
    grimoire: "Three-leaf", status: "Alive", arc: "spade", first: "Season 2", featured: true, color: "#e91e63",
    bio: "The middle Zogratis sibling, a Blood mage who treats war as a game. She is contracted to the devil Megicula and uses curses to turn her enemies' own strength against them."
  },
  {
    id: "zenon", name: "Zenon Zogratis", kind: "Devil host", role: "Youngest of the Dark Triad",
    side: "Spade Kingdom", orgs: ["kg-spade"],
    grimoire: "Three-leaf", status: "Alive", arc: "spade", first: "Season 2", featured: true, color: "#78909c",
    bio: "The youngest Zogratis sibling, a silent Spatial mage whose attacks appear without warning. He leads the Spade Kingdom's invasion and is the wall Yuno and the Golden Dawn must break."
  },

  /* ---------------------------------------------------------------- Civilians */
  {
    id: "orsi", name: "Father Orsi", kind: "Civilian", role: "Priest and father of the Hage church",
    side: "Clover Kingdom", orgs: ["f-hage"],
    status: "Alive", arc: "start", first: "Episode 1", color: "#bcaaa4",
    bio: "The priest who raised Asta, Yuno and the other orphans of Hage village. He has no magic worth speaking of, but he gave the two boys the belief that they could matter."
  }
];
