/* =====================================================================
   BRIDGE OF CONFLICT — ENGLISH TEXTS OF THE HOME PAGE (index.html)
   ---------------------------------------------------------------------
   Loaded after js/content.js: everything here replaces the Russian text
   with the same key; whatever is not here (links, the battle hour,
   the stats address...) comes from js/content.js. Arrays are replaced
   whole. The other pages of the site are in Russian (ru.html and the rest).
   ===================================================================== */

(function () {
  var en = {
    lang: "en",

    header: {
      menu: [
        { text: "How to start", href: "index.html#start", page: "" },
        { text: "About", href: "index.html#about", page: "" },
        { text: "Factions", href: "index.html#factions", page: "" },
        { text: "Guides (RU)", href: "ru.html#guide", page: "" },
        { text: "Statistics", href: "stats.html", page: "stats" }
      ],
      play: "Play",
      orionGuide: "Orion client guide (RU)",
      discord: "Discord"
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

    guide: {
      title: "Guides",
      lead: "The detailed pages are in Russian - your browser can translate them.",
      items: [
        { icon: "🗡️", title: "Classes (RU)", text: "Warrior, Archer, Mage, Pickpocket, Assassin, Poisoner: strengths and weaknesses.", href: "classes.html" },
        { icon: "🌉", title: "Events (RU)", text: "The Battle for the Bridge, the Siege of Britain, the dungeon, the Rift, caravans, holidays.", href: "events.html" },
        { icon: "🏠", title: "Houses (RU)", text: "The Truce settlement: plots, your own house or a ready one, furniture, a garden.", href: "houses.html" },
        { icon: "⌨️", title: "Commands (RU)", text: "Every player command - for macros and hotkeys.", href: "commands.html" },
        { icon: "📜", title: "Rules and FAQ (RU)", text: "Death and debt, the rules of the server, frequent questions.", href: "rules.html" },
        { icon: "🆕", title: "Updates (RU)", text: "What is new on the server - every update.", href: "updates.html" },
        { icon: "📊", title: "Statistics", text: "Online, rating, the campaign of the week, the world right now.", href: "stats.html" }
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
      commandsAll: "All commands (RU) →",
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

    footer: {
      discord: "Discord",
      client: "Download the launcher",
      youtube: "Our YouTube channel",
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
      privacy: "Privacy (RU)",
      terms: "Terms (RU)"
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
