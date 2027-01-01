/* =====================================================================
   BRIDGE OF CONFLICT — ENGLISH TEXTS OF THE SITE
   ---------------------------------------------------------------------
   Loaded after js/content.js on the English pages (index.html and every
   <page>.en.html): everything here replaces the Russian text with the
   same key; whatever is not here (links, the battle hour, the stats
   address...) comes from js/content.js. Arrays are replaced whole, so an
   array here must carry every field of its Russian twin (icons, flags,
   pictures). A change of a Russian text in js/content.js needs the same
   change here. The commands (COMMANDS markers) are written by
   tools/commands_site.py of the game repository from Commands.en.txt.
   ===================================================================== */

(function () {
  var en = {
    lang: "en",

    links: {
      orionGuide: "orion.en.html"
    },

    header: {
      menu: [
        { text: "How to start", href: "index.html#start", page: "" },
        { text: "Classes", href: "classes.en.html", page: "classes" },
        { text: "Magic", href: "magic.en.html", page: "magic" },
        { text: "Events", href: "events.en.html", page: "events" },
        { text: "Houses", href: "houses.en.html", page: "houses" },
        { text: "Commands", href: "commands.en.html", page: "commands" },
        { text: "Rules", href: "rules.en.html", page: "rules" },
        { text: "Updates", href: "updates.en.html", page: "updates" },
        { text: "Statistics", href: "stats.en.html", page: "stats" }
      ],
      play: "Play",
      orionGuide: "Orion client guide",
      discord: "Discord"
    },

    pages: {
      classes: { title: "Classes", lead: "Six classes, a ready set from the first minute." },
      magic: { title: "Class magic", lead: "Chivalry of the Warrior, Necromancy of the Mage, Bushido of the Archer and Ninjitsu of the Outcasts: every spell, move and the shard rules." },
      events: { title: "Events", lead: "The Battle for the Bridge, the siege, the dungeon, the Rift, caravans and holidays." },
      houses: { title: "Houses", lead: "The Truce settlement: plots, your own house from a foundation or a ready one with prices, furniture, a garden and living plants." },
      commands: { title: "Player commands", lead: "Every command of the server - easy to put on hotkeys with a Say macro." },
      rules: { title: "Rules and FAQ", lead: "Death and debt, the rules of the server and answers to frequent questions." },
      updates: { title: "Updates", lead: "What is new on the server - every update in order." },
      stats: { title: "Statistics", lead: "Online, the bridge, factions, the campaign, the rating and the world - updated every 15 minutes." }
    },

    pulse: {
      online: "Online now",
      peak: "record",
      keepers: "The bridge is held by",
      bridgeLive: "The Battle for the Bridge is on!",
      siegeLive: "The Siege of Britain is on!",
      dungeon: "The dungeon",
      dungeonOpen: "is open",
      more: "All statistics",
      factionNames: { order: "the Order", chaos: "the Chaos", outcast: "the Outcasts" }
    },

    /* ---------- CLASS MAGIC (magic.en.html) ---------- */
    magic: {
      title: "Class magic",
      lead: "Chivalry of the Warrior, Necromancy of the Mage, Bushido of the Archer and Ninjitsu of the Outcasts: every spell and move, its cost and the shard rules.",
      labels: { rules: "Shard rules", spell: "Spell / move", words: "Words of power", mana: "Mana", skill: "Skill", reagents: "Reagents", effect: "What it does", tips: "How to play" },
      schools: [
        {
          id: "chivalry", icon: "⚔️", title: "Chivalry",
          lead: "The magic of the **Warrior**: Chivalry 100. The Book of Chivalry comes with the class kit; a lost one comes back at login.",
          rules: [
            "**No tithing points** - the spells cost mana only.",
            "**The same karma for everyone** (10000): the power of the spells does not depend on your karma, the numbers below are true for every Warrior.",
            "**Sacred Journey (the teleport) is closed** - it is not in the book.",
            "**Close Wounds - out of combat only**: 10 seconds without hits and damage, both for you and for the one you heal (a fight with monsters counts too).",
            "**Enemy of One - against monsters only**: no bonus against players, their pets, summoned creatures and companions.",
            "Chivalry spells can be cast on the move."
          ],
          spells: [
            { name: "Close Wounds", words: "Obsu Vulni", mana: 10, skill: 0, text: "Heals you or an ally for 33-35. Out of combat only." },
            { name: "Cleanse by Fire", words: "Expor Flamus", mana: 10, skill: 5, text: "Cures the poison of you or an ally." },
            { name: "Remove Curse", words: "Extermo Vomica", mana: 20, skill: 5, text: "Removes every curse: Clumsy, Weaken, Feeblemind, Curse, the curses of a necromancer." },
            { name: "Consecrate Weapon", words: "Consecrus Arma", mana: 10, skill: 15, text: "For 10 seconds your weapon hits the lowest resistance of the target." },
            { name: "Divine Fury", words: "Divinum Furis", mana: 15, skill: 25, text: "Full stamina and for 20 seconds +10% hit chance, swing speed and damage, but -20% defence." },
            { name: "Dispel Evil", words: "Dispiro Malas", mana: 10, skill: 35, text: "Within 8 tiles: dispels summoned creatures (not the animated dead), evil monsters flee; a player in a necromancer form may lose 5 mana and stamina." },
            { name: "Enemy of One", words: "Forul Solum", mana: 20, skill: 45, text: "About 3 minutes: +50% damage against the chosen kind of monster, but such monsters hit you twice as hard." },
            { name: "Holy Light", words: "Augus Luminos", mana: 10, skill: 55, text: "A flash: 20-22 energy damage to every enemy within 3 tiles." },
            { name: "Noble Sacrifice", words: "Dium Prostra", mana: 20, skill: 65, text: "Within 3 tiles: resurrects, cures, removes curses and heals the allies for 20-22. The price: you keep 1 hit point, 1 mana and 1 stamina." }
          ],
          tips: [
            "Before you close in: **Consecrate Weapon** + **Divine Fury** - the strongest damage of the Warrior.",
            "Poisoned - **Cleanse by Fire**; cursed by a mage or a necromancer - **Remove Curse**.",
            "**Close Wounds** - between fights: step away, 10 seconds without damage, heal.",
            "**Holy Light** - against a crowd and companions around you.",
            "**Enemy of One** - for hunting and the dungeon, it does not work against players."
          ]
        },
        {
          id: "necromancy", icon: "💀", title: "Necromancy",
          lead: "The second school of the **Mage**: Necromancy 100 and Spirit Speak 100 (the power of the curses). The Necromancer spellbook (blessed, it stays with you at death) comes with the class kit.",
          rules: [
            "**Exorcism is closed** - the book has 16 spells.",
            "**Animate Dead - 2 undead servants at most.** Raise a third one and the oldest crumbles.",
            "**Vengeful Spirit - one revenant** at a time.",
            "**The forms** (Lich, Wraith, Vampiric Embrace, Horrific Beast) work as usual. There is no horse in a form: it goes into the shadow and comes back by itself when you are human again and 10 seconds out of combat.",
            "**Necromancer reagents** (Bat Wing, Grave Dust, Daemon Blood, Nox Crystal, Pig Iron) - 1 gold each at the vendor and in sets at the obelisk. The Mage kit has 50 of each.",
            "Summoned creatures count against the common limit of followers."
          ],
          spells: [
            { name: "Curse Weapon", words: "An Sanct Gra Char", mana: 7, skill: 0, reagents: "Pig Iron", text: "For 30 seconds the hits of your weapon heal you for 50% of the damage dealt." },
            { name: "Pain Spike", words: "In Sar", mana: 5, skill: 20, reagents: "Grave Dust, Pig Iron", text: "Direct damage, armour does not help (about 18 on a Warrior). If the target lives for 10 seconds, the damage comes back. A repeat within these 10 seconds: 3-7 damage, and the return is put off by 2 seconds. Good to finish a target." },
            { name: "Corpse Skin", words: "In Agle Corp Ylem", mana: 11, skill: 20, reagents: "Bat Wing, Grave Dust", text: "A curse for 40 seconds and more: -15 fire and poison resistance of the target (+10 physical and cold). Then strike with fire and poison." },
            { name: "Evil Omen", words: "Pas Tym An Sanct", mana: 11, skill: 20, reagents: "Bat Wing, Nox Crystal", text: "About 9 seconds: the next damage to the target +25% (poison - one level stronger), its Resisting Spells counts as 50." },
            { name: "Blood Oath", words: "In Jux Mani Xen", mana: 13, skill: 20, reagents: "Daemon Blood", text: "An oath of blood: a part of the damage the target deals to you hits the target itself. Against a melee fighter." },
            { name: "Wraith Form", words: "Rel Xen Um", mana: 17, skill: 20, reagents: "Nox Crystal, Pig Iron", text: "A wraith: +15 physical, -5 fire and energy; your hits steal the mana of the target (up to 20%)." },
            { name: "Mind Rot", words: "Wis An Ben", mana: 17, skill: 30, reagents: "Bat Wing, Pig Iron, Daemon Blood", text: "The spells of the target cost 25% more mana (twice as much for monsters), for 20 seconds and more. Against mages." },
            { name: "Summon Familiar", words: "Kal Xen Bal", mana: 17, skill: 30, reagents: "Bat Wing, Grave Dust, Daemon Blood", text: "A familiar helper: Horde Minion, Shadow Wisp, Dark Wolf, Death Adder or Vampire Bat." },
            { name: "Animate Dead", words: "Uus Corp", mana: 23, skill: 40, reagents: "Grave Dust, Daemon Blood", text: "Raises the corpse of a monster as a servant; the stronger the monster was, the stronger the undead. 2 at most." },
            { name: "Horrific Beast", words: "Rel Xen Vas Bal", mana: 11, skill: 40, reagents: "Bat Wing, Daemon Blood", text: "A beast: +25% weapon damage and fast hit point regeneration." },
            { name: "Poison Strike", words: "In Vas Nox", mana: 17, skill: 50, reagents: "Nox Crystal", text: "A burst of poison on the target and everyone next to it (2 tiles): the farther from the target, the less damage." },
            { name: "Wither", words: "Kal Vas An Flam", mana: 23, skill: 60, reagents: "Nox Crystal, Grave Dust, Pig Iron", text: "A wave of cold around you (4 tiles): about 30 damage to every enemy. Against a crowd and companions." },
            { name: "Strangle", words: "In Bal Nox", mana: 29, skill: 65, reagents: "Daemon Blood, Nox Crystal", text: "Strangling: poison damage in ticks; the less stamina the target has, the stronger. Against runners." },
            { name: "Lich Form", words: "Rel Xen Corp Ort", mana: 23, skill: 70, reagents: "Grave Dust, Daemon Blood, Nox Crystal", text: "A lich: fast mana regeneration (+13), +10 cold and poison, -10 fire, but your hit points slowly melt." },
            { name: "Vengeful Spirit", words: "Kal Xen Bal Beh", mana: 41, skill: 80, reagents: "Bat Wing, Grave Dust, Pig Iron", text: "A revenant hunts the chosen target and attacks it. One at a time." },
            { name: "Vampiric Embrace", words: "Rel Xen An Sanct", mana: 23, skill: 99, reagents: "Bat Wing, Nox Crystal, Pig Iron", text: "A vampire: your hits heal you for 20% of the damage, +15 stamina regeneration, +3 mana, -25 fire." }
          ],
          tips: [
            "Against a Warrior: **Corpse Skin** and **Evil Omen**, then Flame Strike or **Poison Strike**.",
            "A melee fighter next to you - **Blood Oath**: let him hit himself.",
            "Against a mage - **Mind Rot**: his spells get dearer.",
            "Running away or keeping away - **Vengeful Spirit** or **Strangle**.",
            "Companions and a crowd around - **Wither**.",
            "After a hunt - **Animate Dead** on the monster corpses: two servants go with you."
          ]
        },
        {
          id: "bushido", icon: "🏹", title: "Bushido",
          lead: "The moves of the **Archer**: Bushido 100. Every Archer gets the Book of Bushido (it cannot be given away); a lost one comes back at login, and duels and the battle royale give it too.",
          rules: [
            "**The moves** (Honorable Execution, Lightning Strike, Momentum Strike) are turned on in the book and fire with your next shot; the mana is spent when it hits.",
            "**Confidence** is a spell: it heals until something hits you.",
            "**A bow cannot parry**, so Evasion and Counter Attack do nothing for an Archer - they work only with a melee weapon or a shield.",
            "Double Shot and Armor Pierce are moves of the bow (Archery 90), not Bushido."
          ],
          spells: [
            { name: "Honorable Execution", words: "move", mana: 0, skill: 25, text: "A shot 20% stronger. Kill with it - +40 health and 13% faster shots for 20 seconds. No kill - your resists are 40 lower for 7 seconds." },
            { name: "Confidence", words: "confidence", mana: 10, skill: 25, text: "About 30-40 health over 5 seconds. The first damage you take stops the heal." },
            { name: "Counter Attack", words: "move", mana: 5, skill: 40, text: "A strike back after a parry. Does not work with a bow." },
            { name: "Lightning Strike", words: "move", mana: 5, skill: 50, text: "A more accurate shot (within the Archer's hit chance cap) that sometimes ignores armor." },
            { name: "Evasion", words: "evasion", mana: 10, skill: 60, text: "A few seconds of more parries. Does not work with a bow." },
            { name: "Momentum Strike", words: "move", mana: 10, skill: 70, text: "If one more enemy within bow range attacks you, he takes a full arrow too." }
          ],
          tips: [
            "A duel - **Lightning Strike** on every shot while the mana lasts.",
            "Two on you - **Momentum Strike**: every shot hits both.",
            "The enemy is nearly dead - **Honorable Execution**: a kill gives health and speed, a miss leaves you open to magic.",
            "Got away and nobody hits you - **Confidence**, then a bandage."
          ]
        },
        {
          id: "ninjitsu", icon: "🥷", title: "Ninjitsu",
          lead: "The magic of the **Outcasts**: the Assassin has Ninjitsu 150, the Pickpocket and the Poisoner 100. Every Outcast gets the Book of Ninjitsu; a lost one comes back at login.",
          rules: [
            "**Every move works in an Animal Form** - Ninjitsu and weapon moves, in any form. No stealing in a form.",
            "**The moves** (Backstab, Surprise Attack, Focus Attack, Ki Attack, Death Strike) are turned on in the book and fire with your next weapon hit; the mana is spent at the hit.",
            "**Backstab and Surprise Attack - only from hiding** (Hiding or Stealth).",
            "The horse of an Outcast goes into the shadow when you hide or take an animal form, and comes back by itself when you are seen again and 10 seconds out of combat.",
            "**Smoke bombs** (Smoke Bomb): at the vendor, at the fence and in loot; they need Ninjitsu 50 and 10 mana. The command `[smoke` throws one from the backpack.",
            "Shadow Jump and a smoke bomb clear the mark of a tracker (the archer's Tracking). An archer with Detect Hidden 150 finds the hidden.",
            "Ninja spells can be cast on the move."
          ],
          spells: [
            { name: "Animal Form", words: "a form", mana: 10, skill: 0, text: "An animal of your choice, the higher the skill, the wider the choice. Fast running: Grey Wolf, Forest Ostard, Llama, Bake Kitsune, Unicorn, Ki-Rin; Rat and Rabbit help to sneak. No stealing in a form." },
            { name: "Mirror Image", words: "a double", mana: 10, skill: 20, text: "A double next to you for 55 seconds (about 67 for the Assassin): it distracts the enemies. Takes one follower slot." },
            { name: "Focus Attack", words: "a move", mana: 10, skill: 30, text: "A stronger hit: +23% damage at Ninjitsu 100, +52% at 150; the weapon properties (Hit Lightning and others) fire more often." },
            { name: "Backstab", words: "a move", mana: 30, skill: 40, text: "A hit from hiding: +28% damage at Ninjitsu 100, +42% at 150. Then no stealth for 5 seconds." },
            { name: "Shadow Jump", words: "a jump", mana: 15, skill: 50, text: "From hiding - a jump to a visible spot up to 11 tiles away, you stay hidden." },
            { name: "Surprise Attack", words: "a move", mana: 20, skill: 60, text: "A hit from hiding: for 8 seconds the defence of the target is 16% lower (25% for the Assassin)." },
            { name: "Ki Attack", words: "a move", mana: 25, skill: 80, text: "2 seconds to run up and hit: the farther you ran (up to 20 tiles), the more damage, up to +50% against a player." },
            { name: "Death Strike", words: "a move", mana: 30, skill: 85, text: "5 seconds after the hit the target takes direct damage: up to 50 from the Assassin if it made 5 steps in that time, about 16 otherwise. The Assassin only (Ninjitsu 150)." }
          ],
          tips: [
            "Assassin: hide, sneak up, **Surprise Attack** or **Backstab**, then **Death Strike** - the target runs and takes the full damage.",
            "**Shadow Jump** - get behind an archer or escape a chase.",
            "A bad fight - a smoke bomb (`[smoke`), **Mirror Image** and a jump away.",
            "**Animal Form** of a fast animal - catch up or run away without a horse.",
            "**Focus Attack** - for a long fight when you cannot hide."
          ]
        }
      ]
    },

    guide: {
      title: "Guides",
      lead: "Everything about the server - on separate pages.",
      items: [
        { icon: "🗡️", title: "Classes", text: "Warrior, Archer, Mage, Pickpocket, Assassin, Poisoner: strengths and weaknesses.", href: "classes.en.html" },
        { icon: "📖", title: "Class magic", text: "Chivalry of the Warrior, Necromancy of the Mage, Bushido of the Archer, Ninjitsu of the Outcasts: spells and rules.", href: "magic.en.html" },
        { icon: "🌉", title: "Events", text: "The Battle for the Bridge, the Siege of Britain, the dungeon, the Rift, caravans, holidays.", href: "events.en.html" },
        { icon: "🏠", title: "Houses", text: "The Truce settlement: plots, your own house or a ready one, furniture, a garden and living plants.", href: "houses.en.html" },
        { icon: "⌨️", title: "Commands", text: "Every player command - for macros and hotkeys.", href: "commands.en.html" },
        { icon: "📜", title: "Rules and FAQ", text: "Death and debt, the rules of the server, frequent questions.", href: "rules.en.html" },
        { icon: "🆕", title: "Updates", text: "What is new on the server - every update.", href: "updates.en.html" },
        { icon: "📊", title: "Statistics", text: "Online, rating, the campaign of the week, the world right now.", href: "stats.en.html" }
      ]
    },

    videos: {
      title: "Videos",
      lead: "Battles for the Bridge and Sieges of Britain - recorded on the server.",
      kinds: { bridge: "Battle for the Bridge", siege: "Siege" },
      play: "Watch",
      all: "All videos on YouTube",
      openYt: "Not playing? Open it on YouTube",
      close: "Close",
      bridgeTitle: "This is the Battle for the Bridge"
    },

    hero: {
      eyebrow: "Ultima Online · Bridge of Conflict",
      title: "War for Britain",
      subtitle: "Ultima Online, Felucca. One city, three factions, one bridge - and not a minute of peace",
      btnPlay: "Start playing",
      btnDiscord: "Join the Discord",
      btnVote: "Vote for the server",
      voteNote: "Vote every 6 hours and get **Vote Coins**: from the game with the command **[vote**, or right here - on the TopG page type **the name of your character** into the name field, the coin comes into the game. A streak of 7, 14 and 30 days gives bonus coins.",
      image: { src: "img/hero.jpg", note: "the bridge at sunset" }
    },

    battle: {
      labelNext: "Until the Battle for the Bridge",
      labelLive: "The battle is on!",
      labelLiveSub: "Until the end of the battle",
      schedule: "Every day at 20:00 Kyiv time (Europe/Kyiv)",
      localPrefix: "your time:",
      siegeNext: "Until the Siege of Britain",
      siegeWindow: "The Siege of Britain is today - until its window opens",
      siegeToday: "The Siege of Britain is today: the exact hour is announced in the game 15 minutes before",
      siegeLive: "The Siege of Britain is on!",
      siegeNote: "Once a week, in the evening. No Battle for the Bridge on a siege day",
      units: ["hours", "minutes", "seconds"]
    },

    /* ---------- HALL OF FAME (stats.en.html) ---------- */
    fame: {
      title: "Hall of fame",
      lead: "Season champions, the Battle for the Bridge, weekly campaigns, sieges and the best duellists - everything already written into the history of the server.",
      since: "The chronicle is kept since",
      seasons: { title: "Season champions", season: "Season", empty: "The first season is still on - its champion will appear here.", points: "pts" },
      bridge: { title: "Battle for the Bridge", wins: "Wins of all time", draw: "draw", last: "The last battles", hero: "relic", loot: "the Outcasts' loot", empty: "No battles yet." },
      weeks: { title: "Weekly campaigns", week: "the week of", none: "no winner", empty: "No weekly results yet." },
      sieges: { title: "Sieges of Britain", won: "Britain held", lost: "Britain fell", total: "Sieges", wonCount: "repelled", min: "min", kills: "soldiers killed", empty: "No sieges yet." },
      duels: { title: "Duellists of the month", empty: "No duel champion yet." }
    },

    /* ---------- SERVER STATISTICS (stats.en.html). Names and texts that come from the server stay Russian. ---------- */
    live: {
      title: "The server now",
      lead: "The statistics of the server are updated every 15 minutes. Names of places and events come from the game in Russian.",
      loading: "Loading the statistics…",
      failed: "The statistics are not available now. Come back later.",
      updated: "Updated",
      stale: "No fresh data for a while - the server may be restarting.",
      minAgo: "min ago",
      justNow: "just now",
      tiles: { online: "Online now", peakToday: "Record today", peakAll: "Record of all time", players: "Players" },
      accounts: "accounts", characters: "characters", uptime: "Without a restart:",
      units: { d: "d", h: "h", min: "min" },
      elo: "Elo",
      factionNames: { order: "Order", chaos: "Chaos", outcast: "Outcasts", outcasts: "Outcasts" },
      bridge: { title: "Battle for the Bridge", live: "It is on right now!", next: "The next one - every day at", keepers: "Keepers of the Bridge", until: "until", none: "No keepers now" },
      factions: { title: "Factions", note: "Active accounts of the last {days} days" },
      campaign: { title: "Campaign of the week", ends: "Results", champion: "Champion of last week", noGoals: "The goals appear on Monday." },
      rating: { title: "Season rating", season: "Season", ends: "End of the season", champion: "Champion of the Bridge", empty: "Nobody has points in this season yet.", points: "pts" },
      duels: { title: "Duels of the month", empty: "No duels this month yet.", record: "wins / losses" },
      achievements: { title: "Achievements", empty: "Nobody has achievements yet.", note: "points · gold steps" },
      world: { title: "The world", tradePoints: "Trade points", free: "nobody's", holiday: "Holiday", noHoliday: "No holiday now", rift: "The Rift" },
      siege: {
        title: "Siege of Britain",
        off: "There are no sieges now.",
        live: "The siege is on!",
        wave: "Wave", army: "of the army in the city", heart: "The Heart of Britain", barricades: "gates stand",
        marshal: "The Black Marshal is in the city!",
        last: "The last siege",
        defenders: "Defenders of Britain"
      },
      dungeon: {
        title: "The Deceit dungeon",
        off: "The dungeon is closed now.",
        next: "The next raid",
        today: "Today",
        boss: "Boss",
        task: "The task of the wings",
        chest: "The boss chest was taken by",
        states: {
          idle: "waits for the next raid",
          wings: "a raid is on: wings and seals",
          boss: "fighting the boss in the main hall!",
          hold: "the boss is down - the battle for the Altar of Souls!",
          loot: "the winners share the boss chest"
        },
        wingNames: { order: "The Order wing", chaos: "The Chaos wing" }
      },
      rift: {
        idle: "sleeps. Next: {kind}",
        waiting: "{kind} waits to be opened",
        countdown: "{kind} is opening",
        active: "{kind}: the fight is on",
        breach: "A BREACH! {kind}: the creatures roam around",
        claiming: "{kind}: the boss is down, the loot is shared"
      }
    },

    about: {
      title: "About the server",
      lead: "Bridge of Conflict is a shard where the war never ends. The community speaks Russian: the game texts are in Russian, the names of items and creatures are in English.",
      items: [
        { icon: "🏰", title: "The enemy is always near", text: "The whole world is Britain and its surroundings: you never ride far to find a fight." },
        { icon: "⚔️", title: "Fight from the first minute", text: "No months of grinding: pick a class and get a ready combat set - skills, stats, gear and 1000 gold in the bank." },
        { icon: "💰", title: "Death costs money", text: "Your killer takes a share of the price of your gear." },
        { icon: "⚖️", title: "A fair war", text: "Faction balance, protection against kill farming, ratings and monthly seasons with prizes." }
      ]
    },

    factions: {
      title: "Three factions",
      lead: "Pick a side. Nobody is neutral in Britain.",
      labels: { base: "Base", classes: "Classes", enemy: "Enemy" },
      items: [
        {
          id: "order", icon: "🛡️", name: "The Order",
          text: "The defenders of order.",
          base: "The castle of Britain",
          classes: ["Warrior", "Archer", "Mage"],
          enemy: "The Chaos",
          image: { src: "img/order.jpg", note: "the castle of Britain" }
        },
        {
          id: "chaos", icon: "🔥", name: "The Chaos",
          text: "Those who want to see Britain burn.",
          base: "A fortress on the north-eastern island",
          classes: ["Warrior", "Archer", "Mage"],
          enemy: "The Order",
          image: { src: "img/chaos.jpg", note: "the Chaos fortress on the island" }
        },
        {
          id: "outcasts", icon: "🗡️", name: "The Outcasts",
          text: "Thieves, assassins and poisoners from the sewers. They attack anyone of the Order and the Chaos and are wanted for 5 minutes after an attack.",
          base: "The sewers of Britain",
          classes: ["Pickpocket", "Assassin", "Poisoner"],
          enemy: "Everyone",
          extra: "They live by theft, hidden caches, robbing the treasuries and breaking up the Battle for the Bridge.",
          image: { src: "img/outcasts.jpg", note: "the sewers of Britain" }
        }
      ],
      balanceTitle: "Faction balance",
      balance: "The target shares are 37.5% / 37.5% / 25%. A faction that falls behind gets +25% gold and rating points; an overfull one is closed to newcomers.",
      shares: [
        { id: "order", name: "Order", value: 37.5, label: "37.5%" },
        { id: "chaos", name: "Chaos", value: 37.5, label: "37.5%" },
        { id: "outcasts", name: "Outcasts", value: 25, label: "25%" }
      ]
    },

    /* ---------- CLASSES (classes.en.html) ---------- */
    classes: {
      title: "Six classes",
      lead: "A ready combat set from the first minute. The strengths and weaknesses are known in advance.",
      labels: { skills: "Key skills", swipe: "Swipe sideways →" },
      items: [
        {
          icon: "⚔️", name: "Warrior", role: "Melee", factions: ["order", "chaos"],
          stats: { Str: 150, Dex: 100, Int: 50 },
          skills: ["Swords 150", "Healing 150", "Parry 150", "Tactics 150", "Chivalry 100"],
          more: { text: "Chivalry: every spell", href: "magic.en.html#chivalry" },
          pros: ["The toughest", "The best bandage healing"],
          cons: ["No magic resistance", "Has to catch the target"]
        },
        {
          icon: "🏹", name: "Archer", role: "Ranged", factions: ["order", "chaos"],
          stats: { Str: 100, Dex: 130, Int: 70 },
          skills: ["Archery 150", "Detect Hidden 150", "Bushido 100", "Tracking 55"],
          pros: ["Damage from afar", "Knocks the Outcasts out of hiding"],
          cons: ["Light armour", "Arrows run out"],
          more: { text: "Bushido: every move", href: "magic.en.html#bushido" }
        },
        {
          icon: "🔮", name: "Mage", role: "A glass cannon", factions: ["order", "chaos"],
          stats: { Str: 70, Dex: 80, Int: 150 },
          skills: ["Magery 150", "Necromancy 100", "Spirit Speak 100", "Resisting Spells 150"],
          more: { text: "Necromancy: every spell", href: "magic.en.html#necromancy" },
          pros: ["The biggest damage", "The curses and forms of a necromancer"],
          cons: ["Wears no armour", "Helpless without reagents"]
        },
        {
          icon: "🧤", name: "Pickpocket", role: "Theft and scouting", factions: ["outcasts"],
          stats: { Str: 80, Dex: 150, Int: 70 },
          skills: ["Stealing 150", "Hiding 150", "Stealth 150", "Fencing 150", "Snooping 60"],
          pros: ["The best thief", "Ninjitsu: animal form and the shadow jump"],
          more: { text: "Ninjitsu: every move", href: "magic.en.html#ninjitsu" },
          cons: ["The weakest in an open fight"]
        },
        {
          icon: "🗡️", name: "Assassin", role: "A strike from the shadows", factions: ["outcasts"],
          stats: { Str: 90, Dex: 150, Int: 60 },
          skills: ["Ninjitsu 150", "Fencing 150", "Hiding 150"],
          pros: ["The strongest first strike", "Shadow Jump and smoke bombs"],
          more: { text: "Ninjitsu: every move", href: "magic.en.html#ninjitsu" },
          cons: ["A long fight is not for him"]
        },
        {
          icon: "⚗️", name: "Poisoner", role: "Poisons and sabotage", factions: ["outcasts"],
          stats: { Str: 90, Dex: 130, Int: 80 },
          skills: ["Poisoning 150", "Alchemy 150"],
          pros: ["The strongest poisons", "Explosion potions against a crowd"],
          more: { text: "Ninjitsu: every move", href: "magic.en.html#ninjitsu" },
          cons: ["Weaker than the Assassin in melee"]
        }
      ],
      factionNames: { order: "Order", chaos: "Chaos", outcasts: "Outcasts" },
      note: "The stats always add up to 300, the skills of every class to 1000; the build is fixed, items give up to +20 to a skill."
    },

    /* ---------- EVENTS (events.en.html) ---------- */
    events: {
      title: "Events",
      lead: "Something always happens in Britain - and almost all of it can be won back, broken up or stolen.",
      items: [
        {
          icon: "🌉", name: "Battle for the Bridge", when: "Every day · 20:00 · 45 minutes", featured: true,
          text: "Three signal braziers; at the 25th minute an Ancient Wyrm arrives (15,000 hit points, fire breath). Carry its Heart into your treasury.",
          points: [
            "The winners are the Keepers of the Bridge for a day: -10% at the vendors, +10% to rewards.",
            "The best fighter gets a class relic.",
            "The Outcasts can break up the battle with raids on the treasuries, powder kegs and stealing the Heart."
          ],
          image: { src: "img/bridge-battle.jpg", note: "Battle for the Bridge: the braziers and the Ancient Wyrm" }
        },
        {
          icon: "🌀", name: "The Rift", when: "About every hour and a half",
          text: "Cooperative PvE: 8 sites and 4 kinds (Undead, Abyss, Elements, Spider Nest) - three waves and a boss. Not opened in 20 minutes - a breach, the creatures spread around."
        },
        {
          icon: "🐎", name: "Caravans", when: "Every 1-2 hours · 4 roads, 8 routes",
          text: "Merchants, the treasury, alchemists, a convoy with a prisoner, smuggling at night. The Order and the Chaos hire on as guards, the Outcasts and bandits attack. A caravan stops at the workshops a faction holds and pays into their till."
        },
        {
          icon: "🏰", name: "The Deceit dungeon", when: "Every day · 18:00", wide: true,
          text: "A daily raid of three factions: wings with seals, the Guardian, Soul Shards, five different bosses and the battle for the chest. Details in the section \"The Deceit dungeon\".",
          points: [
            "A new theme and a new task of the wings every time.",
            "It adapts to the number of fighters: fit for one player and for a party.",
            "Its own currency Crypt Coin and a shop of looks."
          ]
        },
        {
          icon: "🏪", name: "Trade points", when: "12 workshops with flags all over the city",
          text: "The armoury, the stable, the tavern, the smithy, the jeweller and others. A capture gives a 10% discount and a till with gold; the capture progress is shown by a bar on the screen. The Outcasts rob the tills."
        },
        {
          icon: "👹", name: "Patrols and wildlife", when: "All the time",
          text: "Gangs in the streets, orc patrols outside the city, rare monsters at night."
        },
        {
          icon: "⚔️", name: "Duels", when: "4 rings in Green Acres",
          text: "Rings with stands for the spectators. Fight in your own gear or in equal sets. Its own duel rating and the Duel Champion of the month."
        },
        {
          icon: "🏡", name: "The Truce settlement", when: "A portal in the Star Room · always open",
          text: "A peaceful town behind a stone wall in the Green zone: no fighting and no stealing here. Buy a plot from the keeper at the fountain and build your house, one per account. There is also a market, townsfolk, statues of the champions of the month, chess, checkers, backgammon and darts. The launcher downloads the new map of the settlement."
        },
        {
          icon: "🏴", name: "Campaign of the week", when: "Every Monday",
          text: "New goals for the factions; the Outcasts get goals that get in the way. The winner puts up banners at its start and wears the title Champion of the Week."
        },
        {
          icon: "🛡️", name: "Siege of Britain", when: "Once a week · a random evening 19:00-21:30", wide: true,
          text: "The army of the Black Banner marches on the city from all four gates: infantry, crossbowmen, mages, healers, standard bearers, knights, shadows and sappers with powder. A truce in the city - all the factions defend the central square together: an iron fence, five gates and the Heart of Britain - the orange statue in the centre. The fallen rise at the Heart in 15 seconds; an obelisk, an enchantress and a quartermaster stand on the square. At the end the Black Marshal comes. The reward is siege medals, the best faction becomes the Defenders of Britain. If the city falls, all the trade points become nobody's. More in the section \"Siege of Britain\"."
        },
        {
          icon: "🏛️", name: "Olympus", when: "Every Friday · 21:00", wide: true,
          text: "An island in the jungle with an ancient temple, everyone for himself. A fee of 10,000 gold, 5 fighters or more. The fallen lose everything but the items that cannot be lost - the winner takes it all: the fees and the items of the fallen. The Wrath of Zeus throws lightning into the glowing places, the Eye of Zeus punishes collusion, gifts of the gods appear on the altar, the Chosen of the gods shines and cannot hide, the last two meet in a final duel at the altar. Spectators bet gold on the fighters. Sign up in the game: [olympus."
        },
        {
          icon: "🏆", name: "Ratings and seasons", when: "Every month", wide: true,
          text: "8 categories: PvP, PvE, Rift, Hunter, Battle for the Bridge, Influence, Rat Catcher, Authority. Ranks from Recruit to Legend of the Bridge. Every month the top 3 get prizes, the best one the title Champion of the Bridge."
        }
      ]
    },

    dungeon: {
      title: "The Deceit dungeon",
      lead: "Every day at 18:00 Kyiv time portals open at the starts of the factions. Three factions, three ways and one chest.",
      when: "Every day · 18:00 · about 40 minutes",
      items: [
        { icon: "🧱", title: "Wings and seals", text: "The Order and the Chaos start each in its own wing, far from each other, and fill a seal: two stages and the Guardian of the seal at the end." },
        { icon: "🎯", title: "The task of the day", text: "Every raid has its own task of the wings: defeat the enemies, break the seal crystals, collect the key shards or light the braziers." },
        { icon: "💎", title: "Soul Shards", text: "The Guardian drops a Soul Shard and opens the way into the main hall. The shards go onto the Altar of Souls - and the boss appears. A shard can be taken away." },
        { icon: "🐉", title: "Five bosses", text: "The Lich King, the Lord of the Abyss, the Brood Mother, the Horde Chief and the Primordial - each with its own theme, servants and mechanics." },
        { icon: "🏆", title: "The battle for the altar", text: "After the boss dies the chest goes to the faction that alone holds the Altar of Souls for 60 seconds. Everyone who wounded the boss gets a share of the reward." },
        { icon: "🗡️", title: "The Outcasts", text: "Secret passages into both wings and the hall: defiling the seals, stealing the shards, invisible traps, cursing the altar and breaking open the chest." },
        { icon: "✨", title: "Places of power", text: "Six crystals: 5 seconds next to one - a random power for 2 minutes. No more than three powers in the dungeon at once." },
        { icon: "⚖️", title: "Fair difficulty", text: "The dungeon adapts to the number of fighters. Bots of your faction help a lone player - each side gets up to three." }
      ],
      bossesTitle: "Themes and bosses",
      bosses: [
        { icon: "💀", name: "The Lich King", text: "Undead · a wave of grave cold" },
        { icon: "🔥", name: "The Lord of the Abyss", text: "Demons · a rain of fire" },
        { icon: "🕷️", name: "The Brood Mother", text: "Spiders · webs and deadly poison" },
        { icon: "🪓", name: "The Horde Chief", text: "Orcs · a war cry and powder kegs" },
        { icon: "🌪️", name: "The Primordial", text: "Elementals · changes its element" }
      ],
      reward: "Crypt Coin is the currency of the dungeon: for the seals, the Guardian, the boss, wins inside and in the chest. The Crypt Keeper in the Star Room takes it (the portal on the platform at the bank) - looks only: cloaks, masks, sashes, a bone horse, effects."
    },

    /* ---------- HOUSES (houses.en.html) ---------- */
    houses: {
      title: "The Truce settlement",
      lead: "Houses are built only here: behind a stone wall in the Green zone, with a fountain on the square and straight streets.",
      image: { src: "img/houses/settlement.webp", note: "the square with the fountain in the centre of the settlement" },
      items: [
        { icon: "🌀", title: "How to get there", text: "Through the **Star Room**: the portal to the room stands on the stone platform at the **Britain bank**, and in the room there is a portal to the settlement. Details below." },
        { icon: "🕊️", title: "Full peace", text: "Inside the walls you cannot fight, steal or look into other people's bags. Travel magic does not work, logging out is instant." },
        { icon: "🔑", title: "One house per account", text: "The plots are sold by the keeper at the fountain. Payment from the bank. After the purchase an arrow on the screen leads to the house." },
        { icon: "🧱", title: "A house does not decay", text: "A house does not fall apart with time. It is demolished only if the owner's account does not log in for **90 days** - then the price and every item of the house come to the bank." }
      ],
      routeTitle: "The way to the settlement",
      routeImage: { src: "img/houses/bank_gate.webp", note: "the platform at the Britain bank: the golden portal to the Star Room and the moongate \"Bank\"" },
      route: [
        "Go to the **Britain bank** - it is in the centre of the city, east of the Order start. If your faction holds the **moongate \"Bank\"**, you can step right to it.",
        "Climb the **stone platform at the bank**. The golden portal **Gate to the Star Room** stands on it - step on it. The portal does not let in those who fought in the last **30 seconds**.",
        "You are in the **Star Room** - a safe zone with shops and the advisor. Find the glowing portal **Gate to the Truce settlement** in the room and step on it.",
        "The portal window opens: **\"To the gates of the settlement\"** - to the square before the southern gates; **\"Straight to my house\"** - if you already have a house.",
        "Go through the southern gates to the **fountain** in the centre - there is the keeper who sells plots and houses."
      ],
      routeNote: "The way back: the portal **Gate to the Star Room** stands at the southern gates of the settlement, and from the Star Room the portal **Gate to Britain** leads to the bank. None of these portals lets you through in combat - 30 seconds without a fight first.",
      plotsTitle: "Plots",
      plots: [
        { name: "Small", count: "28 plots", size: "13×13", foundation: "a foundation of 7-10 tiles", price: "30,500 - 59,000", ready: "or one of 9 ready houses" },
        { name: "Medium", count: "12 plots", size: "18×18", foundation: "a foundation of 11-14 tiles", price: "46,500 - 111,000", ready: "or one of 3 ready houses" },
        { name: "Large", count: "4 plots", size: "22×22", foundation: "a foundation of 15-18 tiles, three floors", price: "86,500 - 179,000", ready: "or one of 5 ready houses" }
      ],
      plotsNote: "A foundation can be rectangular too: for example, 8×10 on a small plot. The price depends on the size. A board at the gates shows every plot: which are free and the way to the one you need.",
      customTitle: "Your own house from a foundation",
      custom: [
        "Buy a foundation - and build it yourself in the **house editor** (the house sign → Customize this House): walls, floors, storeys, stairs, the roof, doors and windows.",
        "You can rebuild as many times as you like. The money spent in the editor does not come back at a demolition.",
        "The keeper also sells the **Interior Decorator** (10,001) - to lift, lower and turn the items in the house."
      ],
      readyTitle: "Ready houses",
      readyLead: "The classic houses of Britain: buy one and live in it. A ready house cannot be rebuilt in the editor. A ready house on a large plot costs three times its usual price - the prices below include it.",
      groups: [
        { title: "For a small plot", houses: [
          { img: "6a", name: "Wooden house", size: "8×8", price: "35,250" },
          { img: "68", name: "Small brick house", size: "8×8", price: "36,750" },
          { img: "6c", name: "Wood and plaster house", size: "8×8", price: "36,750" },
          { img: "6e", name: "Thatched-roof cottage", size: "8×8", price: "36,750" },
          { img: "64", name: "Stone and plaster house", size: "8×8", price: "37,000" },
          { img: "66", name: "Field stone house", size: "8×8", price: "37,000" },
          { img: "a0", name: "Stone workshop", size: "8×8", price: "50,500" },
          { img: "a2", name: "Marble workshop", size: "7×8", price: "52,500" },
          { img: "98", name: "Small tower", size: "8×8", price: "73,500" }
        ] },
        { title: "For a medium plot", houses: [
          { img: "9c", name: "Sandstone house with patio", size: "12×10", price: "76,500" },
          { img: "9a", name: "Log cabin", size: "8×14", price: "81,750" },
          { img: "9e", name: "Two-story villa", size: "12×12", price: "113,750" }
        ] },
        { title: "For a large plot", houses: [
          { img: "8c", name: "Large house with patio", size: "16×15", price: "387,750" },
          { img: "74", name: "Large brick house", size: "15×15", price: "394,500" },
          { img: "96", name: "Marble house with patio", size: "15×15", price: "481,500" },
          { img: "78", name: "Two-story stone house", size: "15×15", price: "486,000" },
          { img: "76", name: "Two-story wooden house", size: "15×15", price: "488,250" }
        ] }
      ],
      stepsTitle: "How to buy a house",
      steps: [
        "Put the gold into the bank - the payment is taken from there.",
        "Go from the Britain bank through the Star Room into the settlement (see \"The way to the settlement\" above) and walk to the fountain.",
        "Talk to the keeper: choose the size of the plot and a free plot.",
        "Choose a foundation of the size you need or press \"Ready houses\" and choose a house.",
        "An arrow on the screen leads you to the house. Forgot the way - the keeper has a button \"The way to the house\"."
      ],
      furnishTitle: "Furnishing the house",
      furnishLead: "Three traders work at the settlement market (the northern street, at the stalls): the furniture maker, the gardener and the decorator. More than 200 items: from a stool to a fountain.",
      furnishImages: [
        { src: "img/houses/furnished.webp", note: "a room: a bed, a fireplace, a tapestry, a bookcase, rugs, a table with chairs, an armour on a stand" },
        { src: "img/houses/garden.webp", note: "a garden: an apple tree, a peach tree, a cherry blossom, a fountain, a water trough, a scarecrow, potted plants, a street lamp" }
      ],
      shops: [
        { icon: "🪑", title: "Furniture maker", text: "Chests, cabinets and dressers, chairs and thrones, tables, beds. The workshop: an anvil, a forge, a loom, a spinning wheel, an oven, a mill, mannequins, **furniture dye**.", price: "300 - 30,000" },
        { icon: "🌳", title: "Gardener", text: "Potted plants and cacti, small trees in tubs, **an apple tree, a peach tree and a cherry blossom**, a scarecrow, nets, a water trough - and **living plants** (see below).", price: "20 - 30,000" },
        { icon: "🕯️", title: "Decorator", text: "Rugs and hides, paintings and tapestries, swords and shields for the wall, lamps and lanterns, statues, **fireplaces**, **a fountain**, **an armour on a stand**.", price: "100 - 50,000" }
      ],
      placeTitle: "How to place furniture",
      place: [
        "Double-click the trader (or say \"buy\") - a window opens: a section at the top, an item in the list, a **picture**, the size and the price on the right. Many items have **\"View 1 / View 2\"** - turned in different ways.",
        "Payment - from the backpack, then from the bank. The purchase goes into the backpack.",
        "**A small item**: put it on the floor of your house and say **I wish to lock this down** - the item is locked down. To release it - **I wish to release this**.",
        "**A chest or a cabinet**: place it and say **I wish to secure this** - only you can open it.",
        "**A big item** (a bed, a table, a fireplace, a rug, a tree) is sold as a **deed**: double-click it in the house and point at the place. To turn it back into a deed - double-click an axe and point at the item.",
        "To lift, lower and turn a locked item - the **Interior Decorator** (sold by the keeper). The item limit depends on the size of the house."
      ],
      rareTitle: "Rare decor",
      rareLead: "These items are **not sold**. They come from a **rare decor ticket**: double-click the ticket and choose one item from the list. An item from a ticket is not lost at death.",
      rareImage: { src: "img/houses/rare_decor.webp", note: "all 16 items of the rare decor" },
      rareHow: [
        "**The hero of the Rift** - the one who dealt the most damage - gets a ticket with a share of the cache.",
        "**Places 1-3 of the season rating** - the ticket is in the gift box, in the overall table and in every category.",
        "**The shop of every holiday** sells a ticket for **80 tokens** of the holiday."
      ],
      plantsTitle: "Living plants",
      plantsLead: "Grow your own plant: from a seed in 9-10 days if you water and treat it. Crossing plants breeds new kinds and colours.",
      plantsImage: { src: "img/houses/plants.webp", note: "a pot, a seed, a sprout, water, a garden potion and a few grown plants" },
      plantsBuy: "At the gardener, the section \"Living plants\": **a pot of soil** - 100, **of fertile soil** - 500 (at the start the plant sometimes grows faster), **a seed** of a random plant - 200, **a pitcher of water** - 20, four **garden potions** at 50. The garden potions are only for plants: you cannot drink them or pour them into a potion keg.",
      plantsSteps: [
        "**Water the soil**: a pitcher of water in the backpack, double-click the pot and press the water drops. Dry soil does not take a seed.",
        "**Plant the seed**: double-click the seed and point at the pot.",
        "**Place the pot**: in your house, locked down (I wish to lock this down), or keep it in the backpack or the bank. Anywhere else the plant does not grow.",
        "**Take care of it**: once a day the plant goes to the next stage if it is healthy. The window of the pot shows the water, the pests, the fungus, the poison and the disease. Keep the water at **two drops** - too little and too much harm alike.",
        "After **9 stages** the plant is grown: make it **decorative** (no more care needed) or collect **seeds and resources** from it."
      ],
      careTitle: "Garden potions",
      care: [
        { name: "Pest cure", text: "removes the pests" },
        { name: "Fungus cure", text: "removes the fungus" },
        { name: "Healing fertilizer", text: "cures the poison and the disease, restores the health" },
        { name: "Strengthening fertilizer", text: "lowers the risk of pests and fungus for the future" }
      ],
      plantsNote: "An empty pitcher is filled at a **water trough** (the deed \"Water trough\" at the gardener) - its water never runs out. Drag a potion onto the pot or press the button in the window of the pot. A plant with poor health does not grow until it is healed. **Crossing**: carry the pollen from one blooming plant to another - the seeds get a new kind or colour, bright and rare ones too."
    },

    /* ---------- SIEGE (events.en.html) ---------- */
    siege: {
      title: "Siege of Britain",
      lead: "Once a week the army of the Black Banner marches on the city. The feud is forgotten: the Order, the Chaos and the Outcasts hold the central square together.",
      when: "A random evening of the week · 19:00-21:30 · up to an hour. The day is known in advance ([siege), the hour 15 minutes before. No Battle for the Bridge on that day.",
      items: [
        { icon: "🤝", title: "Truce", text: "While the siege is on, nobody in the city can harm each other or steal - no faction. The bots of every faction defend the city too." },
        { icon: "⚔️", title: "Four waves", text: "The army comes from all four gates of the city and attacks everyone it sees on the way. The more defenders, the bigger and tougher the army." },
        { icon: "🏰", title: "The fortified square", text: "The stepped square is closed by an iron fence with five gates. You can see and shoot through the fence. The defenders open the gates with a double click, the army only breaks them." },
        { icon: "🗿", title: "The Heart of Britain", text: "The orange statue in the centre of the square. If the army destroys it, the city falls at once." },
        { icon: "💣", title: "Sappers", text: "They run with powder to the gates and to the Heart. Kill a sapper on the way and his keg blows up among his own soldiers." },
        { icon: "♻️", title: "Rising at the Heart", text: "Those who fall in the city come back inside the fence in 15 seconds and cannot be hurt for the first 5 seconds. The faction starts are closed until the end of the siege." },
        { icon: "🧪", title: "Supplies", text: "On the square stand an obelisk with the gear of your class, an enchantress with buffs and a quartermaster with potions, supplies and horses." },
        { icon: "🏳️", title: "If the city falls", text: "The Heart is destroyed or an hour has passed - the tills of all the trade points are emptied and all the points become nobody's." }
      ],
      armyTitle: "The army of the Black Banner",
      army: [
        { icon: "🛡️", name: "Infantry and crossbowmen", text: "The core of every wave" },
        { icon: "🔮", name: "Battle mages", text: "Fire and lightning from afar" },
        { icon: "⛑️", name: "Healers", text: "They heal the soldiers - hit them first" },
        { icon: "🚩", name: "Standard bearers", text: "The soldiers next to them hit harder" },
        { icon: "🐎", name: "Knights and shadows", text: "They hunt mages and the wounded" }
      ],
      marshal: "**The Black Marshal Kael** on a war horse comes with his guard after the last wave. He picks the weak, the healers, the mages and those who strayed from their own. Three times he blows his horn - reinforcements come, and the Marshal changes the fight: first a warrior (a charge, a whirlwind of the blade), then a mage (fire, lightning, paralysis, teleport, a stone wall), at the end he falls into a rage. Defeat the Marshal - and the siege is repelled.",
      reward: "**Siege medals** - for damage to the army, healing players of any faction and hits on the Marshal. The quartermaster in the Star Room (the portal on the platform at the bank) trades them for looks: the cloak and the robe of the Black Banner, the helm of the Black Marshal, a war horse, effects. The faction that did the most for the victory becomes the **Defenders of Britain**: banners at its start and the title Defender of Britain until the next siege."
    },

    /* ---------- UPDATES (updates.en.html): the list comes from the server and is written in Russian ---------- */
    updates: {
      title: "Updates",
      lead: "Everything new on the server, newest first. The update notes are written in Russian - your browser can translate them.",
      loading: "Loading the list of updates…",
      failed: "The list of updates is not available now. Come back later.",
      label: "Update",
      more: "Show all updates",
      less: "Collapse"
    },

    death: {
      kicker: "Warning",
      title: "Death and debt",
      items: [
        "Your gear is insured automatically.",
        "At a death from a player your bank pays the killer 50% of the price of your gear - not more than 5000.",
        "Not enough money - the items fall into the corpse.",
        "A death from monsters and in a safe zone is free.",
        "In the Battle for the Bridge the debt is only 20%.",
        "Resurrection at your start in 8 seconds."
      ]
    },

    holidays: {
      title: "Holidays and seasons",
      lead: "The arena lives by the real calendar.",
      badgeNext: "Next",
      badgeNow: "On now",
      items: [
        { icon: "🎂", name: "The birthday of the server", when: "8-10 December", start: [12, 8], end: [12, 10] },
        { icon: "🎄", name: "New Year", when: "20 December - 10 January", start: [12, 20], end: [1, 10] },
        { icon: "💘", name: "Saint Valentine's Day", when: "12-16 February", start: [2, 12], end: [2, 16] },
        { icon: "🌷", name: "Women's Day (8 March)", when: "6-9 March", start: [3, 6], end: [3, 9] },
        { icon: "🥚", name: "Easter", when: "The Orthodox Easter and the week after it", easter: "orthodox", easterDays: 7 },
        { icon: "🔥", name: "Kupala Night", when: "21-27 June", start: [6, 21], end: [6, 27] },
        { icon: "🌾", name: "Harvest festival", when: "20-30 September", start: [9, 20], end: [9, 30] },
        { icon: "🎃", name: "Halloween", when: "25 October - 5 November", start: [10, 25], end: [11, 5] }
      ],
      note: "Every holiday has its own currency and shop, its own mount, decorations all over the arena, daily tasks and a holiday battle royale.",
      weather: "The weather of the arena follows the real calendar: it snows in winter."
    },

    veterans: {
      title: "Veterans",
      text: "The service counts active months - from 10 hours a month. For the service you get titles, bonuses to the talisman collection and Mondain's Steed: the colour of the horse depends on the years of service.",
      milestonesLabel: "Steps of service",
      milestones: ["1 month", "3 months", "6 months", "1 year", "2 years", "3 years", "4 years"],
      note: "All cosmetic, no effect on combat.",
      image: { src: "img/steed.jpg", note: "Mondain's Steed of different colours" }
    },

    start: {
      title: "How to start",
      lead: "Five steps from the download to your first fight.",
      steps: [
        { title: "Get the launcher", text: "Download and run `BoC-Launcher.exe`: it suggests a folder (for example `C:\\Games\\Bridge of Conflict`, not Program Files), downloads the client (about 1.8 GB), sets it to the server {server} and makes a shortcut. Then just start the launcher - it keeps the client up to date. You can choose the client in it: ClassicUO or Orion. If Windows says \"Windows protected your PC\", press \"More info\" → \"Run anyway\"." },
        { title: "Create an account and a character", text: "Type any login and password on the login screen - the account is created at the first login. Up to 3 characters per account." },
        { title: "Choose a faction", text: "A new character appears in the Star Room and picks a faction and a class there. The faction is shared by the whole account and can be changed once in 7 days." },
        { title: "Choose a class", text: "And get a ready set + 1000 gold." },
        { title: "Fight!", text: "The novice path helps you: 6 steps with rewards (`[Novice`). The game texts are in Russian; ask in the Discord - we will help." }
      ],
      commandsTitle: "Useful commands",
      commandsAll: "All commands →",
      commands: [
        { cmd: "[events", text: "the schedule and the news" },
        { cmd: "[BoCMe", text: "your character" },
        { cmd: "[Rating", text: "the rating" },
        { cmd: "[Campaign", text: "the campaign of the week" },
        { cmd: "[Duel", text: "duels" },
        { cmd: "[dungeon", text: "what is going on in the dungeon" },
        { cmd: "[news", text: "the latest updates" },
        { cmd: "[Guide", text: "the handbook (in Russian)" }
      ],
      chatTitle: "Chat",
      chatTip: "To write into the current channel, start the line with a comma: `,hello all`"
    },

    /* ---------- PLAYER COMMANDS (commands.en.html) ---------- */
    commands: {
      title: "Player commands",
      lead: "Type them in the game as ordinary text starting with `[`. Any command can go on a hotkey: a \"Say\" macro with the text of the command. Most commands have a Russian and an English name; the game windows they open are in Russian.",
      /* COMMANDS:BEGIN */
      groups: [
        {
          title: "Character and help",
          items: [
            { cmd: "[commands / [команды", text: "a window with every command of the server by group" },
            { cmd: "[BoCMe", text: "your faction, class, wanted status and gold in the bank" },
            { cmd: "[BoCPanel", text: "show or hide the character panel with quick buttons" },
            { cmd: "[BoCStats", text: "stats: the base, the bonuses of items and spells, the total" },
            { cmd: "[Guide", text: "the handbook of the server: factions, classes, events, rating (in Russian)" },
            { cmd: "[Novice", text: "the novice path: steps and rewards" },
            { cmd: "[BoCRules", text: "the rules of death, rewards and insurance" },
            { cmd: "[Faction", text: "the window to choose or change the faction (once in 7 days)" },
            { cmd: "[lang en / [lang ru", text: "the language of item properties, house menus and messages; no word - switch" },
            { cmd: "[news / [новости", text: "the latest updates of the server" },
            { cmd: "[Password old new new / [пароль", text: "change the account password: the old one, then the new one twice" }
          ]
        },
        {
          title: "Events",
          items: [
            { cmd: "[events / [события", text: "the event schedule and the latest news of Britain" },
            { cmd: "[dungeon / [подземелье", text: "what is going on in the Deceit dungeon now" },
            { cmd: "[siege / [осада", text: "when the Siege of Britain is and what happens there" },
            { cmd: "[BoCRiftInfo", text: "what the Rift is doing now" },
            { cmd: "[moongates / [врата", text: "the moongates of Britain: whose they are, where they lead, when the ways change" },
            { cmd: "[Holiday", text: "the window of the current holiday: tasks, currency, shop" },
            { cmd: "[report / [итоги", text: "the results of the last Battle for the Bridge or Siege: damage, healing, kills" },
            { cmd: "[olympus / [олимп", text: "Olympus: the rules, signing up (fee 10,000 gold) and bets on the fighters" },
            { cmd: "[bounty / [головы", text: "bounties: kill streaks, contracts, where the target was seen" },
            { cmd: "[contract / [заказ", text: "put a bounty on an enemy's head (500-10,000 gold + 10%, for 24 hours)" },
            { cmd: "[where bridge / [куда", text: "an arrow to a running event: bridge, siege, rift, relic, dungeon, caravan" },
            { cmd: "[legends / [легенды", text: "the legends of Britain: places found, stories, hints and an arrow to a place" },
            { cmd: "[arrow off / [стрелка", text: "the arrow to an event when it starts: off or on (whole account)" }
          ]
        },
        {
          title: "Looks and comfort",
          items: [
            { cmd: "[palette / [палитра", text: "the colour of your backpack: colours open for deeds in the game, the choice is free" },
            { cmd: "[wardrobe / [гардероб", text: "a holiday item from the bank as a look over the worn one (looks only)" },
            { cmd: "[skins / [облики", text: "hide the looks of other players and see their real clothes" },
            { cmd: "[birthday 15.03 / [деньрождения", text: "your birthday (day and month, once): a greeting and a gift" },
            { cmd: "[sounds / [звуки", text: "turn the event sounds off or on (for the whole account)" },
            { cmd: "[sync / [синхр", text: "the key for the launcher: the same ClassicUO settings and macros on every device; [sync undo - the previous version" },
            { cmd: "[stack / [сложить", text: "join equal stacks in the bank and its bags - frees places" },
            { cmd: "[home", text: "a travel scroll to your house (7 seconds standing still, the scroll from the obelisk)" },
            { cmd: "[base", text: "a travel scroll to the start of your faction (7 seconds standing still)" }
          ]
        },
        {
          title: "Rating and rewards",
          items: [
            { cmd: "[Rating", text: "the season rating: overall, PvP, PvE, Rift, Hunter" },
            { cmd: "[marks / [знаки", text: "your Faction Marks and how many are left to the faction war horse" },
            { cmd: "[achievements / [достижения", text: "steps, points, gold, titles; [achievements others - target a player" },
            { cmd: "[titles / [звания", text: "the title over your head: ranks, champion, holidays, achievements" },
            { cmd: "[Campaign", text: "the campaign of the week: faction goals and progress" },
            { cmd: "[Duel", text: "challenge a player to a duel (target)" },
            { cmd: "[Duel watch / leave / top", text: "the duel stands: watch / leave / the table of the best" },
            { cmd: "[trophy / [трофеи", text: "the daily contract of the Trophy Hunter and your progress" },
            { cmd: "[Veteran", text: "veteran status: time served, steps, rewards" },
            { cmd: "[vote / [голос", text: "vote for the server on the top lists and get Vote Coins" }
          ]
        },
        {
          title: "In combat and gestures",
          items: [
            { cmd: "[companion / [спутник", text: "the archer's companion: a wolf, a panther or a bear - follows you and attacks the enemy" },
            { cmd: "[arm / [оружие", text: "put the weapon and the shield into the backpack, again - take them back" },
            { cmd: "[ride / [конь", text: "get off the horse or mount your own (up to 2 tiles); no horse - the whistle" },
            { cmd: "[smoke / [дым", text: "throw a smoke bomb from the backpack" },
            { cmd: "[track / [след", text: "archer: track the nearest hidden enemy - a mark for 30 s" },
            { cmd: "[flare / [сигнал", text: "archer: a flare arrow reveals hidden enemies nearby" },
            { cmd: "[drink heal", text: "drink a heal potion; also cure, refresh, mana, invisibility and others" },
            { cmd: "[drink greater heal", text: "drink a potion of that strength only (lesser, greater, total)" },
            { cmd: "[bandageself", text: "bandage yourself" },
            { cmd: "[bow", text: "a bow (on foot)" },
            { cmd: "[salute", text: "a salute (on foot)" }
          ]
        },
        {
          title: "House: say it aloud",
          items: [
            { cmd: "I wish to lock this down", text: "in a house: lock an item down (target) - nobody takes it, it does not decay" },
            { cmd: "I wish to release this", text: "in a house: release it, the item can be picked up again" },
            { cmd: "I wish to secure this", text: "in a house: lock a chest - only the owner or those allowed open it" },
            { cmd: "I wish to unsecure this", text: "in a house: remove the protection of a chest or a cabinet" },
            { cmd: "I wish to place a trash barrel", text: "in a house: place a trash barrel (owner and co-owner)" },
            { cmd: "I wish to place a strongbox", text: "in a house: a private box for a co-owner or a friend of the house" },
            { cmd: "remove thyself", text: "in a house: send a person out (target)" },
            { cmd: "I ban thee", text: "in a house: send out and ban (target)" }
          ]
        },
        {
          title: "Other phrases",
          items: [
            { cmd: ",text", text: "write into the current chat channel (the Britain channel is linked with the Discord)" },
            { cmd: "buy / sell", text: "next to a vendor - buy or sell" },
            { cmd: "advisor ...?", text: "a question to the advisor Thalor in the Star Room - aloud next to him (in Russian)" },
            { cmd: "Bot name, ...", text: "talk to a faction fighter by name - he answers" },
            { cmd: "найм", text: "next to a caravan recruiter - hire on as a guard (the word is Russian)" }
          ]
        }
      ]
      /* COMMANDS:END */
    },

    rules: {
      title: "Rules",
      lead: "In short: fight fair.",
      items: [
        { title: "Respect the players", text: "Characters fight, not people. Treat other players with respect." },
        { title: "No third-party programs", text: "Third-party programs that give an advantage in the game are forbidden." },
        { title: "No bug abuse", text: "Using bugs of the game is forbidden. Found a bug - report it to the administration." },
        { title: "No kill farming with your own characters", text: "Farming kills and rating on your own characters is forbidden." },
        { title: "One player - one account", text: "Every player plays on one account only." },
        { title: "No selling game values for money", text: "Game gold, items and characters are not sold for real money." },
        { title: "The decisions of the administration are binding", text: "The decisions of the administration are binding for every player." }
      ]
    },

    faq: {
      title: "Frequent questions",
      items: [
        { q: "Do I have to grind?", a: "No. You pick a class and get a ready combat set at once: skills, stats, gear and 1000 gold in the bank. The build is fixed, the stats always add up to 300, items give up to +20 to a skill." },
        { q: "What happens if I am killed?", a: "Your gear is insured automatically. If a player killed you, your bank pays the killer 50% of the price of your gear (not more than 5000), in the Battle for the Bridge only 20%. Not enough money - the items fall into the corpse. A death from monsters and in a safe zone is free. Resurrection at your start in 8 seconds." },
        { q: "Can I play alone?", a: "Yes. Alone you can fight duels, hunt patrols and night monsters, walk the novice path, and as an Outcast steal and break open caches. There is always someone to fight in the city: when there are few players, faction fighters - bots of every class - come out into the streets. In the dungeon bots of your faction help a lone player, and the difficulty adapts to the number of fighters." },
        { q: "Who are the faction fighters?", a: "Characters run by the server: a warrior, an archer and a mage for the Order and the Chaos, a pickpocket, an assassin and a poisoner for the Outcasts. They ride, go in squads, capture workshops, guard and rob caravans, fight for the bridge and go into the dungeon. The more real players online, the fewer bots." },
        { q: "Who are the Outcasts?", a: "The third faction: thieves, assassins and poisoners from the sewers, enemies of everyone. They attack anyone of the Order and the Chaos and are wanted for 5 minutes after an attack. The classes are Pickpocket, Assassin, Poisoner. They live by theft, caches, robbing the tills and breaking up the Battle for the Bridge." },
        { q: "When are the main events?", a: "The Deceit dungeon - every day at 18:00 Kyiv time, the Battle for the Bridge - every day at 20:00, it lasts 45 minutes. The Rift opens about every hour and a half, caravans every 1-2 hours, a new Campaign of the week every Monday. The schedule in the game: `[events`." },
        { q: "Can I build a house?", a: "Yes, in the Truce settlement: the portal on the platform at the Britain bank leads to the Star Room, and from there a portal leads to the settlement. Plots and ready houses are sold by the keeper at the fountain, payment from the bank, one house per account. If the owner does not log in for 3 months, the house is demolished, and the price of the foundation and every item come back to his bank. To see the walls and streets of the settlement, start the game through the launcher: it downloads the new map." },
        { q: "Which client do I need?", a: "The launcher from the site (the button \"Download the launcher\"): it downloads ClassicUO, Orion and the game files 7.0.102.3 itself, sets them to our server and keeps them updated. If you have your own ClassicUO, set the address {server} and the client version 7.0.102.3, but the game files must be of the same version, or the map will differ." }
      ]
    },

    footer: {
      discord: "Discord",
      client: "Download the launcher",
      youtube: "Our YouTube channel",
      voteHint: "Vote on TopG: type the name of your character - the **Vote Coin** comes into the game", // 262
      time: "Server time - Kyiv (Europe/Kyiv)",
      timeNow: "Now on the server:",
      legal: "Ultima Online is a trademark of Electronic Arts. YouTube is a trademark of Google LLC. Bridge of Conflict is a non-commercial fan server."
    },

    ui: {
      placeholder: "A place for a picture",
      menuOpen: "Open the menu",
      todoLink: "The link is not filled in yet",
      toTop: "Back to top",
      menu: "Main menu",
      language: "Site language",
      privacy: "Privacy",
      terms: "Terms",
      gold: "gold"
    }
  };

  function merge(dst, src) {
    for (var k in src) {
      if (!Object.prototype.hasOwnProperty.call(src, k)) continue;
      var v = src[k];
      if (v && typeof v === 'object' && !Array.isArray(v) && dst[k] && typeof dst[k] === 'object' && !Array.isArray(dst[k])) merge(dst[k], v);
      else dst[k] = v;
    }
    return dst;
  }

  merge(window.content, en);
})();
