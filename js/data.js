// content of the site

const SITE = {
  name: "Mateusz Świderski",
  role: "Gameplay & Multiplayer Programmer",

  roles: ["Enemy AI", "Multiplayer", "Unity · Unreal Engine 5"],

  availability: "Open to internships & junior roles",

  tagline:
    "I'm a gameplay programmer focused on enemy AI, combat and Unreal's Gameplay Ability System.",
  taglineSub:
    "Four team games at Futuregames in Unity and Unreal Engine 5, two of them as the only programmer. " +
    "Looking for an internship or a junior role.",

  location: "Warsaw, Poland",
  email: "mateusz.swiderski123@gmail.com",

  links: {
    github: "https://github.com/zax00000",
    itch: "",
    linkedin: "https://www.linkedin.com/in/mateusz-%C5%9Bwiderski-0977b5166/",
    cv: "cv.pdf",
  },

  photo: "",

  about: [
    "I'm a game programmer from Warsaw, in my final year of Computer Science " +
      "(Multimedia) at PJATK and studying game programming at Futuregames.",
    "What I enjoy most is the part of a game players push against: enemies, combat " +
      "and abilities. I also like the systems around it, from a party that " +
      "keeps its state across a whole run to a lobby that keeps friends in sync. On small " +
      "teams I've often been the only programmer, so I'm used to working directly with " +
      "designers and artists and turning their ideas into something playable.",
    "Next, I want to go deeper into Unreal's Gameplay Ability System and build combat " +
      "on top of it. Away from the screen, I keep a saltwater aquarium at home.",
  ],
};

// skills
const SKILLS = [
  { group: "Programming",     items: ["C#", "C++", "Unreal Blueprints"] },
  { group: "Engines & Tools", items: ["Unity", "Unreal Engine 5", "Git", "Perforce", "Diversion", "Tracy Profiler"] },
  { group: "Enemy AI",        items: ["Behaviour trees", "NavMesh navigation", "Boss attack patterns", "Traps & environmental hazards"] },
  { group: "Multiplayer",     items: ["Steam sessions & friend invites", "Lobby & ready-up", "Replication & server events", "Voice chat (VOIP)", "Text chat"] },
];

// education and experience
const TIMELINE = {
  education: [
    {
      org: "Polish-Japanese Academy of Information Technology (PJATK), Warsaw",
      period: "Final year",
      title: "Computer Science, Multimedia specialization",
    },
    {
      org: "Futuregames",
      period: "Sep 2025 - present",
      title: "Game Programming",
      meta: "Unity | Unreal Engine 5 | Team projects",
      bullets: [
        "Four team game projects: two in Unity (one for Android) and two in Unreal Engine 5.",
        "Worked as a programmer alongside producers, designers and artists, on 3–7 week productions.",
      ],
    },
  ],

  experience: [
    {
      org: "Statistics Poland (GUS), Warsaw",
      period: "Sep - Dec 2024",
      title: "IT Intern",
      bullets: [
        "Processed statistical data in R / RStudio.",
        "Worked with the office's internal data-processing systems.",
      ],
    },
    {
      org: "Bi Rabbit, Warsaw",
      period: "May - Jun 2024",
      title: "IT Intern",
      bullets: [
        "Set up and configured virtual servers on Linux and Windows Server.",
        "Installed and ran a database and an API server.",
        "Modified and compiled a Unity frontend.",
      ],
    },
  ],
};

// projects

const PROJECTS = [
  {
    id: "prism-of-darkness",
    featured: true,
    status: "Released on itch.io",
    title: "Prism Of Darkness",
    subtitle: "A reactive turn-based RPG in a dark-fantasy world, where you parry and time your hits.",
    context: "Futuregames, Team Project 4",
    year: "2026",
    duration: "5 weeks (incl. 1 week prototyping)",
    team: "8 people (only programmer)",
    role: "Programmer, Gameplay Systems & UI",
    engine: "Unreal Engine 5.8 (Blueprints)",
    platforms: ["Windows"],
    summary:
      "A dark-fantasy turn-based RPG vertical slice: a party of three heroes travels " +
      "across a node-based map and fights through cinematic encounters, parrying enemy " +
      "attacks and timing prompts to strengthen their own, under a risk-reward " +
      "stress system. I was the only programmer on an eight-person team, and built the run " +
      "around the fights: the map, the party state carried between them, the tutorial " +
      "and the input and UI layer.",
    contributions: [
      "Built the run map: each node sets up its own fight (how many enemies and heroes take " +
        "part), with items on the map and in the arena, hero stats shown on the map, and a " +
        "first node that is always the tutorial.",
      "Implemented stress and carried the party's state across the run: health, stress, " +
        "status effects and chosen skills are saved between fights instead of resetting with " +
        "each level.",
      "Wrote the tutorial, which walks the player through attacking, parrying, skills and " +
        "status effects step by step, with a basic and an advanced tutorial and an option to " +
        "skip it.",
      "Between fights: a skill-selection panel driven by ability points, and potions " +
        "rewarded after a win that are dragged and dropped onto the hero who gets them.",
      "Combat controls: keyboard shortcuts with key prompts on screen, full gamepad " +
        "support, the parry on its own key, and multipliers for the quick-time events.",
      "Presentation: win and lose animations, main-menu camera views, settings and support " +
        "for different screen resolutions.",
    ],
    highlight: {
      title: "A party that survives the level change",
      problem:
        "Every fight is its own level, and Unreal destroys the heroes whenever a level " +
        "loads. Without anything else, health, stress, status effects and chosen skills " +
        "would reset after each encounter, and the stress system and the run map would " +
        "lose their point.",
      solution:
        "The run is kept in an object that stays alive between levels: it remembers where " +
        "the party is on the map, who is in the team, their potions and the rewards still " +
        "to give out. Before a level changes, everything that needs keeping saves itself " +
        "through one shared interface, so the heroes' health, stress and skills all end " +
        "up in a single save. Saving happens in the background behind a loading screen, " +
        "and a second click can't start another load while one is running. When the next " +
        "level is ready, each hero gets its data back.",
      result:
        "Damage and stress carry from fight to fight, so the player has to look after the " +
        "party across the whole run. The same save also remembers whether the tutorial was " +
        "skipped and the audio settings.",
    },
    tech: ["Unreal Engine 5", "Blueprints", "CommonUI", "Enhanced Input", "Turn-based combat"],
    thumb: "assets/games/prism-of-darkness/thumb.jpg",
    shots: [
      { src: "assets/games/prism-of-darkness/01.jpg", caption: "A fight in the burning streets. The turn order runs down the right edge." },
      { src: "assets/games/prism-of-darkness/02.jpg", caption: "A melee hit, with the enemy's status effects above its health bar." },
      { src: "assets/games/prism-of-darkness/03.jpg", caption: "Skills play out as sequence-driven cinematic shots." },
      { src: "assets/games/prism-of-darkness/04.jpg", caption: "An enemy caster and its ghouls in the cathedral." },
    ],
    video: "https://www.youtube.com/embed/KmauFZWv4-4",
    links: [
      { label: "Play on itch.io", url: "https://futuregames.itch.io/prismofdarkness", kind: "itch" },
      { label: "Code", url: "https://github.com/zax00000/PrismOfDarkness", kind: "github" },
    ],
  },

  {
    id: "exorcism-of-elizabeth",
    featured: true,
    status: "Not publicly released",
    title: "Exorcism of Elizabeth",
    subtitle: "A first-person online co-op horror game set in a haunted mansion.",
    context: "Futuregames, Team Project 3",
    year: "2026",
    duration: "7 weeks",
    team: "12 people (2 programmers)",
    role: "Programmer, Multiplayer, Voice & Text Chat",
    engine: "Unreal Engine 5.7 (Blueprints)",
    platforms: ["PC"],
    summary:
      "A first-person online co-op horror game: players team up in a haunted mansion " +
      "to exorcise the ghost of Elizabeth. Built entirely in Blueprints over seven " +
      "weeks. As one of two programmers I made the multiplayer part: the Steam " +
      "connection that lets friends " +
      "join each other, the lobby, proximity voice chat and text chat. I also made the portal " +
      "system and the settings menu.",
    contributions: [
      "Connected the game to Steam: a friends list in the lobby, with avatars and online " +
        "status, sends invites so friends can join each other's game directly.",
      "Built the lobby the game boots into: each joining player gets a platform showing " +
        "their character; the lobby tracks names and ready state, lets the host kick players " +
        "and start the match once enough players are ready, then travels everyone into the " +
        "level.",
      "Ready-up that everyone sees: each player's name and ready state go through the " +
        "server, and every lobby screen updates to match.",
      "Proximity voice chat: you hear each player from where their character stands and " +
        "quieter with distance, plus a radio mode that puts the voice through a radio effect " +
        "for everyone.",
      "Text chat, opened with Enter: a message goes to the server, which passes it on to " +
        "every player.",
      "Host-only Start Match, Leave Party back to the start-up map, and the win screen.",
      "Portal doors that work in multiplayer: each door shows the room on the other side " +
        "and moves the player there when they step through.",
      "The settings menu: rebindable keys and mouse sensitivity, a volume slider for each " +
        "sound channel (master, effects, music, ambience, voice chat), and video options such " +
        "as pixelization, shadows, resolution, V-Sync and a frame cap. All of it is saved between " +
        "sessions.",
    ],
    highlight: {
      title: "Doors that look into another room",
      problem:
        "The mansion's doors lead to rooms in other parts of the house. A simple teleport " +
        "would show a dark or wrong doorway, make the camera jump and go off as soon as the " +
        "player touched the door frame.",
      solution:
        "Each door shows a live view of the room behind the door it is linked to, seen from " +
        "the player's angle, so the doorway looks like a real opening. The game checks when " +
        "the player actually steps through the doorway, not just when they touch it, and " +
        "then moves them to the other door keeping their speed and the direction they are " +
        "looking, without the camera jumping. The door opens when the player presses E " +
        "and closes by itself after three seconds. All of it is built for multiplayer: " +
        "the server has the final say on opening the door and moving players through it, " +
        "everyone sees the door open and close, and each player sees the view through it " +
        "from their own angle.",
      result:
        "Through an open door you already see the room you are about to enter, and walking " +
        "through keeps your speed and the direction you are looking, so the jump to " +
        "another part of the house feels like walking into the next room.",
    },
    tech: ["Unreal Engine 5", "Blueprints", "Online multiplayer", "Steam", "Voice chat"],
    thumb: "assets/games/exorcism-of-elizabeth/thumb.jpg",
    clip: "assets/games/exorcism-of-elizabeth/clip.mp4",
    clipCaption: "Two players get ready in the lobby and start the match. Then the text chat, the pixel filter switched off in the settings, and three portal doors. They look like any other door in the house, but each one leads to a room on a different floor, and you can already see that room before you step through. The other player goes through the first one, and you walk through the next two yourself. Brightened a little.",
    shots: [
      { src: "assets/games/exorcism-of-elizabeth/01.jpg", caption: "The lobby with Steam: each player gets a platform with their Steam name, avatar and ready state, and Start Match unlocks once players are ready." },
      { src: "assets/games/exorcism-of-elizabeth/02.jpg", caption: "The + slots open the Steam friend list, with an invite button per friend (friends' names blurred)." },
      { src: "assets/games/exorcism-of-elizabeth/03.jpg", caption: "A teleport door open: through it you already see the room it leads to." },
      { src: "assets/games/exorcism-of-elizabeth/04.jpg", caption: "One step through the door: the player is now in that bedroom, in another part of the mansion." },
      { src: "assets/games/exorcism-of-elizabeth/05.jpg", caption: "Text chat in the mansion: Enter opens it and messages from every player appear over the game." },
      { src: "assets/games/exorcism-of-elizabeth/06.jpg", caption: "The ritual hall, with the pentagram, candles and the wall of TVs." },
      { src: "assets/games/exorcism-of-elizabeth/07.jpg", caption: "The settings menu I made, opened from the pause menu: rebindable keys and mouse sensitivity, volume for each sound channel including voice chat, and video options." },
    ],
    video: "",
    links: [{ label: "Code", url: "https://github.com/zax00000/ExorcismOfElizabeth", kind: "github" }],
  },

  {
    id: "ecdysis",
    featured: true,
    status: "Available on itch.io",
    title: "Ecdysis",
    subtitle: "A mobile action platformer about surviving a monster-filled cave, or becoming a monster yourself.",
    context: "Futuregames, Team Project 2",
    year: "2026",
    duration: "4 weeks",
    team: "10 people (2 programmers)",
    role: "Programmer, Enemy AI & Traps",
    engine: "Unity 6 (C#)",
    platforms: ["Android"],
    summary:
      "A Metroidvania-inspired action platformer for Android: fight your way through a " +
      "cave system full of monsters and find a way out. Built in four weeks by a " +
      "10-person team with two programmers. I wrote the enemy AI, including its " +
      "behaviour-tree framework, and the environmental traps.",
    contributions: [
      "Wrote my own small behaviour-tree system and built every enemy on it (melee, " +
        "charging and ranged enemies and two bosses) from reusable pieces such as detect, " +
        "chase, patrol and attack. Enemies patrol until the player comes into range.",
      "Made 3D pathfinding work in a side-scrolling level: enemies only move along the " +
        "level's lane, only face left or right, and ranged enemies only shoot when the player " +
        "is at about their height.",
      "Charging enemy: locks its facing, accelerates along the lane, stops after a set time " +
        "or distance, then recovers on a cooldown.",
      "Stone Boss: light attacks plus a ground pound whose shockwave expands outward and " +
        "only hits a grounded player, so it can be jumped over.",
      "Fire Boss: keeps its distance, dashes away when the player closes in, and mixes " +
        "single shots with a sweeping four-shot volley (see the technical highlight).",
      "Traps: proximity-triggered spikes, lava that moves along a path and burns while you " +
        "stand in it, floating orbs that patrol and explode on contact, and a bouncing ball " +
        "that turns back at platform edges.",
      "Cave hazards for the stone and volcanic areas: stalagmites that burst up when the " +
        "player steps on a trigger, gravity wells and walls that shove the player away, and " +
        "lava pools that drift around and burn anything standing in them.",
      "Enemies and traps all hurt the player in the same way, and take projectiles and " +
        "effects from the team's shared pool instead of creating new ones.",
    ],
    highlight: {
      title: "A ranged boss you can't just stand next to",
      problem:
        "A ranged boss falls apart if the player simply walks up and stays in its face. And " +
        "picking attacks purely at random can leave a long stretch where its signature " +
        "heavy attack never appears.",
      solution:
        "When the player comes close, the Fire Boss fires one shot at point-blank range and " +
        "jumps back, always to a spot it can really stand on, so it never ends up in a wall " +
        "or off the arena. A short cooldown keeps it from doing this all the time. Its " +
        "attacks aren't purely random either: the big volley comes up now and then, is " +
        "guaranteed after three small attacks in a row, and gets more likely when the boss " +
        "is cornered and has nowhere to jump.",
      result:
        "The player has to keep pressing in and dodging the volley instead of standing " +
        "still, and the boss's big attack turns up reliably rather than by luck.",
    },
    tech: ["Unity 6", "C#", "Behaviour Trees", "NavMesh"],
    thumb: "assets/games/ecdysis/thumb.jpg",
    shots: [
      { src: "assets/games/ecdysis/01.jpg", caption: "The Stone Boss. Its ground-pound shockwave can be jumped over." },
      { src: "assets/games/ecdysis/02.jpg", caption: "Several enemy types fighting the player at once." },
      { src: "assets/games/ecdysis/03.jpg", caption: "Enemies closing in from both sides of the lane." },
      { src: "assets/games/ecdysis/04.jpg", caption: "The lava section of the cave." },
    ],
    video: "https://www.youtube.com/embed/o8Hqj9x4lXU",
    links: [
      { label: "Download on itch.io", url: "https://futuregames.itch.io/ecdysis", kind: "itch" },
      { label: "Code", url: "https://github.com/zax00000/Ecdysis", kind: "github" },
    ],
  },

  {
    id: "these-demons-of-mine",
    featured: true,
    status: "Released on itch.io",
    title: "These Demons of Mine",
    subtitle: "A 3D action-platformer where you fight anxiety, stress and fear made flesh.",
    context: "Futuregames, Team Project 1",
    year: "2025",
    duration: "3 weeks",
    team: "12 people (only programmer)",
    role: "Programmer, Enemy AI & UI",
    engine: "Unity 6 (C#)",
    platforms: ["Windows"],
    summary:
      "A surreal 3D action-platformer about facing your inner monsters: move, dash, " +
      "wall-jump and parry through enemies that embody anxiety, stress and fear. My " +
      "first Unity team project, built in three weeks by a 12-person team where I was " +
      "the only programmer. I focused on the enemy AI and helped implement the UI and menus.",
    contributions: [
      "Built all three enemy types (Fear, Stress and Slime), each with its own movement, " +
        "attack pattern and reaction to being hit.",
      "Fear: an ambush that opens decoy portals around the player, then strikes with a " +
        "scythe from the last one. A parry pulls Fear out into a melee fight; every cycle the " +
        "player only dodges makes the next one faster, down to 0.6 s between portals.",
      "Stress: a single enemy that splits into a swarm of eight copies and releases them " +
        "together (see the technical highlight).",
      "Slime: grows while it chases the player and gets tougher at each size step, and " +
        "alternates punches with a grab that pins the player and drains health until the " +
        "Slime dies. Both attacks can be parried.",
      "Shared enemy basics: one manager that tells every enemy who to chase, hitboxes timed " +
        "to the attack animations, a stun and knockback with a moment of invulnerability when " +
        "an enemy is hit, and enemies that react when the player dies.",
      "Helped implement the in-game UI and menus.",
    ],
    highlight: {
      title: "Making a swarm arrive as one wave",
      problem:
        "Stress spawns its eight copies one by one over several seconds. If each copy " +
        "started chasing the moment it appeared, they would reach the player in a trickle " +
        "and could be cut down one at a time, so it would not feel like a swarm.",
      solution:
        "The original enemy leads the group: each copy reports to it when it appears and " +
        "waits without attacking. When the last copy is out and a short moment has passed, " +
        "the leader starts the whole group at once. They can deal damage, start running " +
        "and all head for the player together. A copy that dies drops out of the group.",
      result:
        "Stress hits as one wave of enemies rather than a queue, which is what makes the " +
        "encounter read as being overwhelmed by stress.",
    },
    tech: ["Unity", "C#", "NavMesh", "Enemy AI", "Coroutines"],
    thumb: "assets/games/these-demons-of-mine/thumb.jpg",
    shots: [
      { src: "assets/games/these-demons-of-mine/02.jpg", caption: "Stress: one enemy splits into a swarm that rushes the player as a single wave." },
      { src: "assets/games/these-demons-of-mine/03.jpg", caption: "Fear in melee. It only steps out of its portals after the player parries its scythe." },
      { src: "assets/games/these-demons-of-mine/04.jpg", caption: "Wall-jumping clear of the Stress swarm." },
      { src: "assets/games/these-demons-of-mine/01.jpg", caption: "Mushroom platforms in the forest level." },
    ],
    video: "https://www.youtube.com/embed/3JCFWz0yUK4",
    links: [
      { label: "Play on itch.io", url: "https://futuregames.itch.io/thesedemonsofmine", kind: "itch" },
      { label: "Code", url: "https://github.com/zax00000/TheseDemonsOfMine", kind: "github" },
    ],
  },

  {
    id: "lost-shrine",
    featured: false,
    group: "specialization",
    title: "Lost Shrine",
    subtitle: "A small third-person adventure: pull levers, climb ledges and find three relics to open the way out.",
    context: "Futuregames, Specialization, week 8",
    year: "2026",
    duration: "1 week",
    team: "Solo",
    role: "Gameplay programmer",
    engine: "Unreal Engine 5.9 (C++)",
    summary:
      "The hero explores an old shrine: a courtyard, a long corridor, a lever room, a gallery " +
      "with a jump between two platforms, and a hall. Levers open the doors on the way, and the " +
      "exit gate only opens once all three relics are found.",
    contributions: [
      "Climbing: walking into a wall with an orange edge takes the hero up the wall and over " +
        "the edge in one smooth move. It works in the middle of a jump too.",
      "Levers: the hero walks up to the right spot, turns to the lever and only then pulls it, " +
        "and the door it belongs to slides into the floor.",
      "A camera that follows behind the hero with a slight delay, turns with the mouse and " +
        "moves closer when a wall gets in the way.",
      "Fixed cameras: in the corridor and at the exit the view glides over to a camera that " +
        "stays in one place and keeps turning to look at the hero.",
      "When the view switches to another camera, the keys being held keep their direction until " +
        "they are let go, so the hero never suddenly turns back.",
      "Everything the player needs is on screen: the controls, the relic count, a hint at each " +
        "lever, a message when the gate opens and a win screen.",
    ],
    tech: ["Unreal Engine 5", "C++", "Third-person", "Camera system", "Climbing", "UMG"],
    thumb: "assets/games/lost-shrine/thumb.jpg",
    clip: "assets/games/lost-shrine/clip.mp4",
    clipCaption: "The whole game from the courtyard to the exit, with the long walks sped up or left out: the first lever, the jump in the gallery, the climb to the last relic and the gate that opens after it.",
    shots: [
      { src: "assets/games/lost-shrine/01.jpg", caption: "Climbing: walking into the wall under the orange edge is enough. The third relic is waiting on top." },
      { src: "assets/games/lost-shrine/02.jpg", caption: "A hint shows up at the lever; pulling it opens the door to the gallery." },
      { src: "assets/games/lost-shrine/03.jpg", caption: "In the gallery: a jump from the balcony to the next platform, where the second relic and another lever are." },
      { src: "assets/games/lost-shrine/04.jpg", caption: "The corridor seen from its fixed camera, which keeps turning to look at the hero." },
      { src: "assets/games/lost-shrine/05.jpg", caption: "The end: all three relics are found, the gate is open and the hero has reached the glowing plate behind it." },
    ],
    links: [{ label: "Code", url: "https://github.com/zax00000/specialization-projects/tree/main/LostShrine", kind: "github" }],
  },
  {
    id: "island-shaper",
    featured: false,
    group: "specialization",
    title: "Island Shaper",
    subtitle: "A terrain editor in the style of old tycoon games: shape the land, build stations, and the railway finds its own way.",
    context: "Futuregames, Specialization, week 7",
    year: "2026",
    duration: "1 week",
    team: "Solo",
    role: "Gameplay programmer",
    engine: "Unreal Engine 5.8 (C++)",
    summary:
      "A tile world generated as a mesh in code. The player raises and lowers single corners " +
      "or whole tiles one step at a time, and the slopes around follow. Every new station is " +
      "joined to the one before it by a railway that finds its own way over the land, and a " +
      "train runs back and forth on it.",
    contributions: [
      "Pressing the R key makes a new random 64 × 64 world: hills and valleys from layered " +
        "Perlin noise, rounded to whole steps, with water in the lowest places.",
      "The ground is built in code, flat-shaded like the old games, with a pixel-sharp " +
        "grass texture, darker slopes and separate water.",
      "Editing a corner or a whole tile with the mouse, marked with a ring under the " +
        "cursor; neighbouring corners follow, so no slope is ever steeper than one step.",
      "Railways that find their own way with A*: they run over flat tiles and even ramps, " +
        "never go from one ramp straight onto another, and climbing costs more than staying " +
        "on the flat.",
      "Smooth curved tracks with rails, sleepers and station platforms, rebuilt after every " +
        "change; a track with no way through disappears until there is one again.",
      "Trains that drive to the end of their track, load for two seconds and come back, " +
        "facing the way they go and keeping their place when the track changes.",
    ],
    tech: ["Unreal Engine 5", "C++", "Procedural mesh", "A* pathfinding", "Perlin noise", "Bézier curves"],
    thumb: "assets/games/island-shaper/thumb.jpg",
    clip: "assets/games/island-shaper/clip.mp4",
    clipCaption: "Raising a hill, then placing three stations: the railway finds its way around the hill, and trains start running. When the ground on the route is raised, the tracks go around it.",
    shots: [
      { src: "assets/games/island-shaper/01.jpg", caption: "Two hills raised with the tile tool and a peak with the corner tool; three stations joined by two railways, each with its own train." },
      { src: "assets/games/island-shaper/02.jpg", caption: "Up close: the rails and sleepers follow a smooth curve over flat tiles and ramps, and the train runs back and forth between its two stations." },
      { src: "assets/games/island-shaper/03.jpg", caption: "Pressing the R key makes a new random world from a new seed." },
    ],
    links: [{ label: "Code", url: "https://github.com/zax00000/specialization-projects/tree/main/IslandShaper", kind: "github" }],
  },
  {
    id: "crypt-hero",
    featured: false,
    group: "specialization",
    title: "Crypt Hero",
    subtitle: "An action-RPG prototype: stats with modifiers, two skills, loot and a Diablo-style inventory.",
    context: "Futuregames, Specialization, week 6",
    year: "2026",
    duration: "1 week",
    team: "Solo",
    role: "Gameplay programmer",
    engine: "Unreal Engine 5.8 (C++)",
    summary:
      "A Sorcerer fights skeletons and brutes in a crypt, gains levels, spends stat points and " +
      "equips the loot they drop.",
    contributions: [
      "Character stats: four main stats and five worked out from them (max life, max mana, " +
        "damage, armor class, chance to hit), with the formulas set per class.",
      "Bonuses from items and buffs, flat or percentage, that remember where they came " +
        "from, so taking off an item or ending a buff removes exactly what it added; timed " +
        "bonuses remove themselves.",
      "Stats are only recalculated when something changes, and the HUD updates when it is " +
        "told to instead of checking every frame.",
      "Two skills with mana costs, cooldowns and a message saying why a skill can't be cast: " +
        "Firebolt, a projectile that gets stronger with Magic, and War Cry, a timed boost to damage and armor class.",
      "An 8 × 4 bag where items take several cells, equipment slots with stat requirements, " +
        "a potion belt, and loot that goes straight into the bag.",
      "Combat with a to-hit roll against armor class and a damage roll, and level-ups that " +
        "give stat points.",
    ],
    tech: ["Unreal Engine 5", "C++", "RPG systems", "Inventory", "Data assets", "UMG"],
    thumb: "assets/games/crypt-hero/thumb.jpg",
    clip: "assets/games/crypt-hero/clip.mp4",
    clipCaption: "Putting on armor and a ring, then spending points on Strength after each level until the sword and the great axe can be equipped. The damage goes up with every step.",
    shots: [
      { src: "assets/games/crypt-hero/01.jpg", caption: "Level 2 with five stat points to spend, three skeletons closing in, and the tooltip of a dropped Sapphire Ring." },
      { src: "assets/games/crypt-hero/02.jpg", caption: "Firebolt has taken a skeleton down to 8 of 20 life; War Cry is active (damage 5, armor class 15)." },
      { src: "assets/games/crypt-hero/03.jpg", caption: "Leather Armor and the Ruby Ring equipped: armor class goes from 4 to 10 and max life from 31 to 37." },
      { src: "assets/games/crypt-hero/04.jpg", caption: "Five points in Strength unlock the Short Sword (needs 20): damage goes from 4 to 8." },
    ],
    links: [{ label: "Code", url: "https://github.com/zax00000/specialization-projects/tree/main/CryptHero", kind: "github" }],
  },

  {
    id: "rival-tribes",
    featured: false,
    group: "specialization",
    title: "Rival Tribes",
    subtitle: "Two AI tribes play a strategy game against each other: utility AI picks the goal, GOAP plans the moves.",
    context: "Futuregames, Specialization, week 5",
    year: "2026",
    duration: "1 week",
    team: "Solo",
    role: "AI programmer",
    engine: "Unreal Engine 5.8 (C++)",
    summary:
      "Red, the Warlord, and Blue, the Builder, start with one village each and play on their own " +
      "until one of them has no villages left or 100 turns have passed. Every turn each tribe " +
      "collects food and wood, then builds a village, farm, mill or barracks, trains a soldier or attacks.",
    contributions: [
      "Utility AI picks each tribe's long-term goal (expand, build an army or attack) " +
        "from both tribes' situation and the tribe's personality, and sticks with its goal a " +
        "little so it doesn't switch every turn when the scores are close.",
      "A GOAP planner that uses A* to find the fastest way to the goal, not across the " +
        "map, but through the states the tribe could be in (resources, buildings, soldiers). " +
        "A plan costs the number of turns it takes, including waiting for income, so the AI " +
        "builds a farm or a mill first when that gets it there sooner.",
      "Replanning when the goal changes, the plan is finished, or the next step can no " +
        "longer be done or paid for, for example when the enemy has trained more soldiers.",
      "An economy based on what each tribe owns, and new villages placed on the best free " +
        "spot nearby.",
      "HUD panels with each tribe's resources, goal scores, current plan and why it last " +
        "replanned, plus an event log.",
    ],
    tech: ["Unreal Engine 5", "C++", "GOAP", "Utility AI", "A*", "Game AI"],
    thumb: "assets/games/rival-tribes/thumb.jpg",
    clip: "assets/games/rival-tribes/clip.mp4",
    clipCaption: "A whole match from the first villages to \"Red wins!\", sped up.",
    shots: [
      { src: "assets/games/rival-tribes/01.jpg", caption: "Turn 15: Red has picked Attack, Blue is building an army; the panels show the goal scores and each GOAP plan." },
      { src: "assets/games/rival-tribes/02.jpg", caption: "Turn 44: ten red and eleven blue soldiers wait by their capitals." },
      { src: "assets/games/rival-tribes/03.jpg", caption: "Turn 65: Red has taken every village and wins." },
    ],
    links: [{ label: "Code", url: "https://github.com/zax00000/specialization-projects/tree/main/RivalTribes", kind: "github" }],
  },

  {
    id: "family-sim",
    featured: false,
    group: "specialization",
    title: "Family Sim",
    subtitle: "A family of four looks after its own needs with utility AI.",
    context: "Futuregames, Specialization, week 4",
    year: "2026",
    duration: "1 week",
    team: "Solo",
    role: "AI programmer",
    engine: "Unreal Engine 5.8 (C++)",
    summary:
      "Mom, Dad, Emma and Leo get hungry, tired, bored and lonely, and each decides on their " +
      "own what to do next: eat, sleep, watch TV, play on the computer or talk to someone.",
    contributions: [
      "Needs that drop at a different speed for each family member, shown live together " +
        "with what each sim is about to do.",
      "Objects that tell the sims what they can do with them and what it gives them; sims " +
        "do the same for each other, which is how talking works.",
      "Utility AI: hunger and tiredness get urgent much faster than boredom or loneliness, " +
        "nearer things score higher, and a sim would rather wait than do something pointless.",
      "A queue of actions (walk there, then use it), and objects that get reserved, so two " +
        "sims never use the same one.",
    ],
    tech: ["Unreal Engine 5", "C++", "Utility AI", "Smart objects", "Game AI"],
    thumb: "assets/games/family-sim/thumb.jpg",
    clip: "assets/games/family-sim/clip.mp4",
    clipCaption: "An ordinary day, sped up: they sleep, eat, play on the computer and talk to each other, all on their own.",
    shots: [
      { src: "assets/games/family-sim/01.jpg", caption: "Each sim's needs and action queue on the left, the house on the right." },
      { src: "assets/games/family-sim/02.jpg", caption: "Later the same day: Leo has gone to play on the computer." },
    ],
    links: [{ label: "Code", url: "https://github.com/zax00000/specialization-projects/tree/main/FamilySim", kind: "github" }],
  },

  {
    id: "turn-based-game",
    featured: false,
    group: "specialization",
    title: "Turn Based Tactics",
    subtitle: "Blue against an AI-controlled Red on a 10 × 10 board.",
    context: "Futuregames, Specialization, week 3",
    year: "2026",
    duration: "1 week",
    team: "Solo",
    role: "Programmer",
    engine: "Unreal Engine 5.8 (C++)",
    summary:
      "A small tactics game: Blue and Red take turns on a 10 × 10 board with walls, and in " +
      "its turn every unit can move once and attack once. You play Blue against a simple AI, " +
      "or turn the AI off and play with two people on one computer.",
    contributions: [
      "Breadth-first search for movement: the reachable area spreads out from the unit one " +
        "step at a time, so it goes around walls and other units.",
      "A board made of tiles placed by hand in the level: each tile works out its own place " +
        "on the grid, so the board can be reshaped in the editor, and a wall is simply a " +
        "missing tile.",
      "Tile colours show the options of the selected unit (green to move, red to attack) " +
        "and a right click only checks the colour of the tile under the mouse.",
      "Three unit types (soldier, sniper, brawler), each with its own health, move range, " +
        "attack range and damage.",
      "The AI plays Red's units one by one: each picks the closest enemy, takes the " +
        "shortest move that puts it in range and attacks; if it can't reach this turn, it " +
        "gets as close as it can.",
    ],
    tech: ["Unreal Engine 5", "C++", "Turn-based", "Game AI", "Pathfinding"],
    thumb: "assets/games/turn-based-game/thumb.jpg",
    clip: "assets/games/turn-based-game/clip.mp4",
    clipCaption: "A battle cut short: moving, shooting and Red's turns, until Blue wins in round five.",
    shots: [
      { src: "assets/games/turn-based-game/01.jpg", caption: "A soldier selected: green tiles are where it can walk this turn, found step by step around the walls." },
      { src: "assets/games/turn-based-game/02.jpg", caption: "After moving up, the sniper's 7-tile range reaches three Red units, marked in red; a right click on one shoots it." },
      { src: "assets/games/turn-based-game/03.jpg", caption: "Red's turn: the AI soldier (yellow) has walked into range of the closest Blue unit and attacks it (red). Grey units are done for this turn." },
      { src: "assets/games/turn-based-game/04.jpg", caption: "The start of a match: four units a side, with the controls and rules on screen." },
    ],
    links: [{ label: "Code", url: "https://github.com/zax00000/specialization-projects/tree/main/TurnBasedGame", kind: "github" }],
  },

  {
    id: "top-down-shooter",
    featured: false,
    group: "specialization",
    title: "Top Down Shooter",
    subtitle: "Survive 50 zombies in a small arena with a pistol and a shotgun.",
    context: "Futuregames, Specialization, week 2",
    year: "2026",
    duration: "1 week",
    team: "Solo",
    role: "Programmer",
    engine: "Unreal Engine 5.8 (C++)",
    summary:
      "A top-down arena shooter: aim with the mouse, pick up a medkit or a shotgun, and kill " +
      "all 50 zombies before they kill you.",
    contributions: [
      "Health and damage shared by the hero and the zombies through one parent class.",
      "Mouse aiming that hits exactly where the cursor points, measured at the height of " +
        "the gun so the camera's perspective doesn't throw it off.",
      "Weapons described by their numbers (fire rate, bullets per shot, spread), so the " +
        "pistol and the 7-pellet shotgun use the same shooting code.",
      "Medkit and shotgun pickups, slow and fast zombies, and zombies that spawn faster and " +
        "faster.",
    ],
    tech: ["Unreal Engine 5", "C++", "Gameplay"],
    thumb: "assets/games/top-down-shooter/thumb.jpg",
    clip: "assets/games/top-down-shooter/clip.mp4",
    clipCaption: "Starting with the pistol, then picking up the shotgun and using it on the green and red zombies.",
    shots: [
      { src: "assets/games/top-down-shooter/01.jpg", caption: "Zombies closing in on the hero, who has picked up the shotgun." },
      { src: "assets/games/top-down-shooter/02.jpg", caption: "Slow green zombies and a fast red runner." },
      { src: "assets/games/top-down-shooter/03.jpg", caption: "The start of a run: the orange shotgun lies on the floor." },
    ],
    links: [{ label: "Code", url: "https://github.com/zax00000/specialization-projects/tree/main/TopDownShooter", kind: "github" }],
  },

  {
    id: "pebble",
    featured: false,
    group: "specialization",
    title: "Pebble",
    subtitle: "A Peggle-like built on Unreal's Chaos physics.",
    context: "Futuregames, Specialization, week 1",
    year: "2026",
    duration: "1 week",
    team: "Solo",
    role: "Programmer",
    engine: "Unreal Engine 5.8 (C++)",
    summary:
      "Aim, shoot the ball into the pegs and clear every orange one. The bounce comes from " +
      "Unreal's physics and physical materials rather than hand-written movement.",
    contributions: [
      "A physics ball kept on one plane, with extra collision checks so a fast ball can't " +
        "slip through thin bricks.",
      "Pegs that light up when they're hit, a moving bucket at the bottom that gives a free " +
        "ball, and an aim guide that shows where the ball will go.",
      "Rules: 10 balls per level, random orange pegs each time, scoring, two levels, and a " +
        "ball resting on lit pegs is woken up and clears them.",
    ],
    tech: ["Unreal Engine 5", "C++", "Chaos physics"],
    thumb: "assets/games/pebble/thumb.jpg",
    clip: "assets/games/pebble/clip.mp4",
    clipCaption: "Two shots on the second level: pegs light up when the ball hits them and disappear once it is gone.",
    shots: [
      { src: "assets/games/pebble/01.jpg", caption: "Aiming: the guide shows where the ball will fly." },
    ],
    links: [{ label: "Code", url: "https://github.com/zax00000/specialization-projects/tree/main/Pebble", kind: "github" }],
  },

  {
    id: "prop-hunt",
    featured: false,
    group: "unreal",
    title: "Prop Hunt",
    subtitle: "Online hide-and-seek for 2–8 players: hiders turn into props, the hunter finds them.",
    context: "Futuregames, Network Programming",
    year: "2026",
    team: "Solo",
    role: "Gameplay & network programmer",
    engine: "Unreal Engine 5.8 (C++)",
    summary:
      "A small online prop hunt for 2–8 players: each round one random player becomes the " +
      "hunter, the others hide by turning into objects in the level, and caught hiders wait " +
      "in a cage. The server has the final say on everything that happens.",
    contributions: [
      "Rounds: lobby, ready check, a random hunter, 20 seconds to hide, a 3-minute hunt, a " +
        "cage for caught hiders, win conditions and the next round.",
      "Everyone sees the same round, timer and number of hiders left, and who is the " +
        "hunter, who is ready and who has been caught.",
      "Disguising and catching go through the server: it checks every catch itself, and " +
        "everyone sees which object a hider has turned into.",
      "Hosting and joining games: a server browser, connecting by IP, and Steam when it's " +
        "running (local network otherwise).",
    ],
    tech: ["Unreal Engine 5", "C++", "Replication", "RPCs", "Online sessions", "Steam"],
    thumb: "assets/games/prop-hunt/thumb.jpg",
    clip: "assets/games/prop-hunt/clip.mp4",
    clipCaption: "Finding a server in the browser and joining it, then a round seen from both sides: a hider turns into a crate, the hunter shoots the wrong crate (the red line), then finds the right one, and the hider ends up in the cage.",
    shots: [
      { src: "assets/games/prop-hunt/01.jpg", caption: "The hunt: the hunter is released and has three minutes to find the hiders." },
      { src: "assets/games/prop-hunt/02.jpg", caption: "A hider's view after turning into one of the blue cones on the map." },
      { src: "assets/games/prop-hunt/03.jpg", caption: "During the 20-second hide phase the hunter's screen stays black." },
      { src: "assets/games/prop-hunt/04.jpg", caption: "Round over: the caught hider is locked in the cage." },
      { src: "assets/games/prop-hunt/05.jpg", caption: "The lobby with two players connected, waiting for everyone to press R." },
    ],
    links: [{ label: "Code", url: "https://github.com/zax00000/unreal-cpp-projects/tree/main/PropHunt", kind: "github" }],
  },

  {
    id: "snow-shader",
    featured: false,
    group: "unreal",
    title: "Deformable Snow",
    subtitle: "A snow material that remembers where the player walked: prints, ridges, drifts and sparkle.",
    context: "Futuregames, 3D & Shader Programming",
    year: "2026",
    team: "Solo",
    role: "Shader programmer",
    engine: "Unreal Engine 5.8 (Materials, Blueprints)",
    summary:
      "There is no snow simulation. A 256×256 render target stores one number per spot: how " +
      "far the snow there is pressed down. A Blueprint stamps the player's feet into it every " +
      "frame, and the snow material reads it back to sink, colour and shade the ground.",
    contributions: [
      "Footprints that stay: every frame a Blueprint paints the new prints into a texture " +
        "that remembers them, and they slowly fill back in over about 17 seconds.",
      "Prints land exactly under the feet: the material and the Blueprint work out the same " +
        "spot on the snow from the player's position in the world.",
      "The snow surface itself sinks under each print, with a small ridge around it, and " +
        "gentle drifts cover the field without an obvious repeating pattern.",
      "Sparkle that glows on fresh snow only; trodden snow is darker and glossier and loses " +
        "it.",
      "Checked how expensive the shader is with Unreal's own tools, and exposed 21 settings " +
        "so artists can change the look without touching the material.",
    ],
    tech: ["Unreal Engine 5", "Materials", "Render targets", "Vertex displacement", "HDR & Bloom", "Blueprints"],
    thumb: "assets/games/snow-shader/thumb.jpg",
    clip: "assets/games/snow-shader/clip.mp4",
    clipCaption: "Running in a circle: footprints and ridges stay behind the character, then the snow slowly fills them in again.",
    shots: [
      { src: "assets/games/snow-shader/01.jpg", caption: "A looped trail behind the character: the snow sinks under the feet and a ridge rises along both edges." },
      { src: "assets/games/snow-shader/02.jpg", caption: "Close up: separate footprints on the left, and on the right a trench with a sunk, sparkling floor and a raised rim." },
      { src: "assets/games/snow-shader/03.jpg", caption: "The snow material on a preview sphere, with the HDR sparkle that fresh snow gets." },
      { src: "assets/games/snow-shader/04.jpg", caption: "Shader Complexity view in the editor, with the pixel (PS) and vertex (VS) shader cost marked on the scale." },
    ],
    links: [{ label: "Code", url: "https://github.com/zax00000/unreal-cpp-projects/tree/main/DeformableSnow", kind: "github" }],
  },

  {
    id: "dots-engine",
    featured: false,
    group: "unreal",
    title: "DotsEngine: 100 000 Dots",
    subtitle: "Optimising a deliberately slow C++ engine: the goal was 40 000 colliding dots, mine also runs 100 000.",
    context: "Futuregames, Computer Technology",
    year: "2026",
    team: "Solo",
    role: "Engine programmer (optimisation)",
    engine: "C++ · OpenGL",
    summary:
      "The course hands out a small C++/OpenGL engine that bounces coloured dots around a box " +
      "and is slow on purpose. The goal was Leaderboard mode with 40 000 dots at 60–100 FPS, " +
      "under 300 MB and without memory leaks, using an octree and multithreading. My version " +
      "runs it at about 380 FPS and 124 MB in a 1600×900 window. With 100 000 dots it still " +
      "runs at about 100 FPS and 127 MB, as the clip shows.",
    contributions: [
      "Memory: every dot used to build its own sphere and shader, and rebuilt them on every " +
        "collision without freeing the old ones. Now all dots share one, and a dead dot's " +
        "slot is reused.",
      "Rendering: all dots are drawn in one go instead of one by one.",
      "Collisions: the original checked every pair of dots twice, 1.6 billion checks at " +
        "40 000 dots. Now an octree finds only the pairs that are close, each of them once.",
      "Threading: worker threads are made once and reused. Each thread moves its own share " +
        "of dots without waiting on the others, and finding pairs and preparing the drawing " +
        "run on threads too.",
      "Bounces: colliding dots are pushed apart by exactly how much they overlap, the " +
        "lighter one moving more, and bounce off each other. The original left them " +
        "overlapping, so they collided again every frame.",
      "Measured with the Tracy profiler: timings for each system and graphs of the numbers " +
        "for every frame.",
    ],
    tech: ["C++", "OpenGL", "Octree", "Multithreading", "Instanced rendering", "Tracy"],
    thumb: "assets/games/dots-engine/thumb.jpg",
    clip: "assets/games/dots-engine/clip.mp4",
    clipCaption: "From 200 dots to 15 000, 40 000 and then 100 000 in Leaderboard mode, with the FPS and memory use in the panel.",
    shots: [
      { src: "assets/games/dots-engine/01.jpg", caption: "Leaderboard mode with 40 000 dots: about 385 FPS and 124 MB in the panel." },
      { src: "assets/games/dots-engine/02.jpg", caption: "The same mode with 200 dots, where single dots and their sizes are easy to see." },
    ],
    links: [{ label: "Code", url: "https://github.com/zax00000/unreal-cpp-projects/tree/main/DotsEngine", kind: "github" }],
  },

  {
    id: "mycraft",
    featured: false,
    group: "unreal",
    title: "MyCraft",
    subtitle: "Place and remove coloured cubes, Minecraft-style.",
    context: "Futuregames, Game Programming with C++",
    year: "2026",
    team: "Solo",
    role: "Programmer",
    engine: "Unreal Engine 5.7 (Blueprints)",
    summary:
      "A small building toy in Blueprints: aim at the world, place a cube, knock one out, and " +
      "switch between red, green and blue cubes, with a HUD that counts what you have done.",
    contributions: [
      "Aim at a cube to place a new one on the side you're looking at, or knock out the one " +
        "you're aiming at.",
      "Several cube types, each colouring itself when it is placed.",
      "A HUD with the number of cubes created, destroyed and in the level, and the selected " +
        "type.",
    ],
    tech: ["Unreal Engine 5", "Blueprints", "Enhanced Input", "UMG"],
    thumb: "assets/games/mycraft/thumb.jpg",
    clip: "assets/games/mycraft/clip.mp4",
    clipCaption: "Building with red, green and blue cubes, then knocking three of them out. Sped up.",
    shots: [
      { src: "assets/games/mycraft/01.jpg", caption: "A pyramid and three towers built in the game, with the HUD counting cubes created, destroyed and in the level." },
      { src: "assets/games/mycraft/02.jpg", caption: "The same build from another side; the selected type switches between red, green and blue." },
      { src: "assets/games/mycraft/03.jpg", caption: "Right-click knocks cubes out: a gap in the base, and the Destroyed counter goes up." },
    ],
    links: [{ label: "Code", url: "https://github.com/zax00000/unreal-cpp-projects/tree/main/MyCraft", kind: "github" }],
  },

  {
    id: "mini-rts",
    featured: false,
    group: "unreal",
    title: "Mini RTS",
    subtitle: "Buy woodchoppers with gold and bring in ten wood before the minute is up.",
    context: "Futuregames, Game Programming with C++",
    year: "2026",
    team: "Solo",
    role: "Programmer",
    engine: "Unreal Engine 5.7 (Blueprints)",
    summary:
      "A small resource-gathering game built in Blueprints, with a main menu: gold comes in every second, X spends it on a new worker, " +
      "and each worker finds the closest resource node, takes from it and carries it back " +
      "to base. Ten wood inside 60 seconds wins the round; otherwise it is lost.",
    contributions: [
      "Workers that look for the closest resource node, take from it and carry the resource " +
        "back to their home position, then go out again.",
      "Resource nodes with a type, a colour per type and an amount that runs down each time " +
        "a worker takes from them.",
      "The round rules in the level: gold over time, buying workers for gold, and the win and " +
        "lose checks against the wood total and a 60-second timer.",
      "A game UI with the gold, wood and stone totals and an end-game message, and a main menu with " +
        "a volume slider.",
    ],
    tech: ["Unreal Engine 5", "Blueprints", "UMG"],
    thumb: "assets/games/mini-rts/thumb.jpg",
    clip: "assets/games/mini-rts/clip.mp4",
    clipCaption: "A round from the first worker to ten wood and \"You Win!\".",
    shots: [
      { src: "assets/games/mini-rts/01.jpg", caption: "Workers (the spheres) bought with gold, going between the resource nodes (the cones) and base; the wood total in the corner is at 8." },
      { src: "assets/games/mini-rts/02.jpg", caption: "Ten wood brought in before the minute is up, and the round ends with \"You Win!\"." },
      { src: "assets/games/mini-rts/03.jpg", caption: "The main menu the game starts in." },
    ],
    links: [{ label: "Code", url: "https://github.com/zax00000/unreal-cpp-projects/tree/main/MiniRTS", kind: "github" }],
  },

  {
    id: "kim-ai",
    featured: false,
    group: "unity",
    title: "Kim: Pathfinding AI",
    subtitle: "Kim collects every burger and reaches the exit while zombies roam the yard.",
    context: "Futuregames, Artificial Intelligence",
    year: "2025–26",
    team: "Solo",
    role: "AI programmer",
    engine: "Unity 6 (C#)",
    summary:
      "An AI assignment over three levels: Kim has to pick up all the burgers and then reach " +
      "the goal without getting caught by zombies. The level, grid and zombies came with the " +
      "course; I wrote Kim's decision making and pathfinding.",
    contributions: [
      "Decision making: a state machine that re-checks its priorities every frame: flee when " +
        "a zombie is close, otherwise go for the nearest burger, and head for the goal once " +
        "all burgers are collected.",
      "A* pathfinding on the grid, with an extra cost on tiles near zombies so Kim's routes " +
        "keep away from them instead of only avoiding walls.",
      "Replanning: a new path when the behaviour changes or when the target has moved far " +
        "enough, instead of recalculating every frame.",
    ],
    tech: ["Unity", "C#", "A*", "State machine", "Game AI"],
    thumb: "assets/games/kim-ai/thumb.jpg",
    clip: "assets/games/kim-ai/clip.mp4",
    clipCaption: "Level 3 seen from above: the yellow path leads to the next burger and the green one to the exit. Sped up.",
    shots: [
      { src: "assets/games/kim-ai/01.jpg", caption: "Level 1: Kim, two burgers, a zombie and the goal at the top." },
      { src: "assets/games/kim-ai/02.jpg", caption: "Kim on the way to the next burger." },
      { src: "assets/games/kim-ai/03.jpg", caption: "Kim at the start of the level." },
    ],
    links: [{ label: "Code", url: "https://github.com/zax00000/unity-csharp-projects/tree/main/Kim", kind: "github" }],
  },

  {
    id: "card-game",
    featured: false,
    group: "unity",
    title: "Dungeon Card Battler",
    subtitle: "A hero's party holds off skeletons with a hand of spell cards.",
    context: "Futuregames, Data Structures & Algorithms",
    year: "2025",
    team: "Solo",
    role: "Programmer",
    engine: "Unity 6 (C#)",
    summary:
      "A grid battle where you cast spell cards (Fireball, Firewall, Lightning Strike and " +
      "Heal) at skeletons marching on your knights, paying for each card with mana. The " +
      "game framework came with the course; my part was the data structures behind the " +
      "cards and the spells.",
    contributions: [
      "The deck: draw and discard piles as stacks. You draw from the top, and when the " +
        "draw pile runs out the discard pile is shuffled back in.",
      "Firewall: the tiles are lined up in a queue, growing north and south from the " +
        "target, and catch fire one by one, so the wall spreads across the board.",
      "Burning tiles: a dictionary keeps how long each tile has left to burn, so every tile " +
        "burns out on its own, and units take damage over time.",
    ],
    tech: ["Unity", "C#", "Stack", "Queue", "Dictionary"],
    thumb: "assets/games/card-game/thumb.jpg",
    clip: "assets/games/card-game/clip.mp4",
    clipCaption: "Lightning Strike, Firewall and Fireball cast one after another at the skeletons.",
    shots: [
      { src: "assets/games/card-game/01.jpg", caption: "Aiming Firewall: the highlighted column shows where the wall will go." },
      { src: "assets/games/card-game/02.jpg", caption: "The wall spreads north and south from the target, one tile at a time." },
      { src: "assets/games/card-game/03.jpg", caption: "Fireball sets an area on fire; each tile burns out on its own timer." },
      { src: "assets/games/card-game/04.jpg", caption: "Lightning Strike jumps from skeleton to skeleton along the longest chain it can find, hitting each one for 25–40 damage." },
    ],
    links: [{ label: "Code", url: "https://github.com/zax00000/unity-csharp-projects/tree/main/DungeonCardBattler", kind: "github" }],
  },

  {
    id: "data-structures",
    featured: false,
    group: "unity",
    title: "Data Structures Exercises",
    subtitle: "Six puzzles that decode a hidden message, each with a different data structure.",
    context: "Futuregames, Data Structures & Algorithms",
    year: "2025",
    team: "Solo",
    role: "Programmer",
    engine: "Unity 6 (C#)",
    summary:
      "Six small tasks, each a hidden message stored in a different way. The task is to " +
      "write the decoder with the right data structure; the editor then shows whether the " +
      "message comes out right.",
    contributions: [
      "Arrays: following a path of directions through a 2D grid of numbers.",
      "Lists, stacks and queues: an interleaved message split into a Stack and a Queue and " +
        "read back alternately.",
      "Binary search trees: each word goes into its own tree and is read back in pre-order, " +
        "reverse in-order, post-order or level order. I wrote the traversals myself.",
      "Recursion: a function that keeps dividing a value by 4 until it drops below 128.",
      "A dictionary built from pairs of letters, used to translate the message letter by " +
        "letter.",
    ],
    tech: ["C#", "Stack", "Queue", "Dictionary", "Binary search tree", "Recursion"],
    thumb: "assets/games/data-structures/thumb.jpg",
    shots: [
      { src: "assets/games/data-structures/01.jpg", caption: "The result in the Unity editor: with all six decoders in place, the hidden limerick comes out line by line." },
      { src: "assets/games/data-structures/02.jpg", caption: "Task 3: even values go into a Stack, odd ones into a Queue, then they are read back in turn." },
      { src: "assets/games/data-structures/03.jpg", caption: "Task 6: a dictionary built from pairs of letters translates the message letter by letter." },
    ],
    links: [{ label: "Code", url: "https://github.com/zax00000/unity-csharp-projects/tree/main/DataStructures", kind: "github" }],
  },

  {
    id: "vampire-survivors-like",
    featured: false,
    group: "unity",
    title: "Survivors-like",
    subtitle: "The final assignment of the C# course: a top-down horde survival game.",
    context: "Futuregames, Game Programming with C#",
    year: "2025",
    team: "Solo",
    role: "Programmer",
    engine: "Unity 6 (C#)",
    summary:
      "A small survivors-like. The player moves " +
      "with a sword orbiting around them and shoots towards the mouse, enemies swarm in, " +
      "every kill gives experience, and each level up pauses the game for a choice of upgrade.",
    contributions: [
      "Game flow as a state machine in the GameManager (playing, paused, level-up and " +
        "death), with a pause menu, a game-over screen with restart, and a settings scene " +
        "(volume, fullscreen, V-Sync).",
      "Experience bar and level display; three upgrades on level up: movement speed, damage " +
        "and max health.",
      "Difficulty that rises every 30 seconds: enemies spawn faster and with more health.",
      "An enemy that circles the player while closing in, built on top of the basic enemy.",
      "High score saved to a JSON file, and sound effects for shooting, hits, deaths and " +
        "level ups.",
    ],
    tech: ["Unity", "C#", "State machine", "UI", "JSON save"],
    thumb: "assets/games/vampire-survivors-like/thumb.jpg",
    clip: "assets/games/vampire-survivors-like/clip.mp4",
    clipCaption: "Shooting one enemy after another while the swarm grows, with the sword circling the player. A level up gives a choice of upgrade.",
    shots: [
      { src: "assets/games/vampire-survivors-like/01.jpg", caption: "Level 2: the sword orbits the player while three enemy types close in." },
      { src: "assets/games/vampire-survivors-like/02.jpg", caption: "Level up pauses the game for one of three upgrades." },
      { src: "assets/games/vampire-survivors-like/03.jpg", caption: "A minute in, the swarm is much bigger and tougher." },
      { src: "assets/games/vampire-survivors-like/04.jpg", caption: "The pause menu." },
      { src: "assets/games/vampire-survivors-like/05.jpg", caption: "Main menu with the saved high score." },
    ],
    links: [{ label: "Code", url: "https://github.com/zax00000/unity-csharp-projects/tree/main/SurvivorsLike", kind: "github" }],
  },
];

// groups of the course projects
const COURSE_GROUPS = [
  { id: "specialization", title: "Specialization",      note: "Eight one-week solo projects in Unreal Engine 5 and C++." },
  { id: "unreal",         title: "Unreal Engine & C++", note: "Solo course assignments in Unreal Engine 5 (C++ and Blueprints), plus a C++/OpenGL engine." },
  { id: "unity",          title: "Unity & C#",           note: "Solo course assignments in Unity 6 and C#." },
];
