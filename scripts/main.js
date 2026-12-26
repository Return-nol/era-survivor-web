/* Era Survivor — Landing Page Interactions & Bilingual i18n (EN / ID) */

(function () {
  "use strict";

  const STORAGE_KEY = "es_lang";

  const I18N = {
    en: {
      brandSub: "By Case File A",
      navCombo: "Combos",
      navEras: "Eras",
      navHeroes: "Heroes",
      navPrivacy: "Privacy",
      heroKicker: "CASE FILE // 06 · ONE-THUMB ACTION ROGUELITE",
      heroTitle: "Survive Every Era. Chain Wild Combos.",
      heroSubtitle:
        "Survivor.io one-thumb survival collides with Balatro-style left-to-right synergy chains across 3 distinct eras. Outlast the 4:30 boss, brace for the 5:00 Apex Extinction, and turn five skill slots into an unstoppable cascade.",
      ctaBeta: "Join Closed Beta",
      ctaPlaySoon: "Google Play — Coming Soon",
      ctaExplore: "Explore Eras",
      specEras: "Playable Eras",
      specHeroes: "Heroes",
      specSynergies: "Synergies",
      specOfflineVal: "Offline",
      specOffline: "Offline-First",
      exhibitPort: "PORTRAIT 9:16 · ANDROID",
      exhibitVer: "BUILD 2026",
      exhibitCaption: "EXHIBIT 01 // TEMPORAL RIFT KEY ART",
      exhibitTag: "DOSSIER OPEN",
      comboKicker: "EXHIBIT 02 // SYNERGY ENGINE",
      comboTitle: "Five Slots. Left to Right. Escalating Chaos.",
      comboLead:
        "Every run locks your hero's signature weapon into Slot 1. Draft four more skills around it—each slot reads and amplifies the slot to its left, turning a single swing into a lightning-fed chain reaction.",
      buildPrehistoric: "Prehistoric Thunder",
      buildTK: "Three Kingdoms Gale",
      buildGraveyard: "Nusantara Blood Curse",
      btnRunChain: "Run Chain",
      btnRunning: "Chaining...",
      comboMultLabel: "Chain Multiplier",
      comboNote: "Lv.1 → Lv.5 → Evolution",
      comboIdleLog: 'Press "Run Chain" to step through how Slots 1 → 5 fire in order.',
      erasKicker: "EXHIBIT 03 // FIELD DOSSIERS",
      erasTitle: "Three Distinct Eras. No Recycled Arenas.",
      erasLead:
        "Each chapter is an infinite open-world map with its own terrain hazards, horde schedule, destructible props, and bespoke boss formation. No invisible walls—only living pressure.",
      eraNamePrehistoric: "Prehistoric Age",
      eraNameTK: "Three Kingdoms",
      eraNameGraveyard: "Sacred Graveyard",
      eraExtinctionLabel: "Hard Deadline — Apex Extinction",
      heroesKicker: "EXHIBIT 04 // ROSTER",
      heroesTitle: "Four Heroes. Four Exclusive Signature Weapons.",
      heroesLead:
        "Every hero starts at 0:00 with a weapon no other hero can draft. Unlock historical fighters with earned Gold alone, or grab special heroes with Chrono Crystals or a single optional purchase.",
      tierStarter: "STARTER",
      tierHistorical: "HISTORICAL",
      tierSpecial: "SPECIAL",
      tierBundle: "HERO + MAP",
      h1Name: "Caveman",
      h1Weapon: "Stone Axe → Primal Thunder Axe",
      h1Bio: "Balanced brawler whose heavy axe grows from a front slash into a 360° thunder-lit cleave.",
      h1Unlock: "<strong>Starter Hero</strong> · Free at install",
      h2Name: "Lu Bu",
      h2Weapon: "Sky Piercer → Red Dragon Halberd",
      h2Bio: "Relentless vanguard piercing dense formations with long-reach halberd thrusts and rear crescent arcs.",
      h2Unlock: "<strong>Unlock with Gold</strong> · 10,000 Coins",
      h3Name: "Pocong",
      h3Weapon: "Shroud Hop-Slam → Eclipse Hopper",
      h3Bio: "Hops straight into the swarm and lands with a ghostly 360° shockwave that scatters surrounding foes.",
      h3Unlock: "<strong>Crystals or $0.99</strong> · 3,500 ✦",
      h4Name: "Kuntilanak",
      h4Weapon: "Banshee Crescent → Crimson Banshee",
      h4Bio: "Swift floating phantom firing homing spectral crescents and a full spirit lash around herself.",
      h4Unlock: "<strong>Hero + Map Bundle</strong> · 5,500 ✦ or $1.99",
      studioKicker: "STUDIO & SUPPORT",
      studioTitle: "Crafted by Case File A",
      studioCopy:
        "Independent game studio crafting sharp, atmospheric mobile experiences with fair free-to-play pacing, offline-first playability, and bilingual English & Bahasa Indonesia support from day one. Questions, bug reports, or closed-beta feedback? Reach us directly.",
      studioVisit: "Visit casefilea.com",
      studioPrivacy: "Privacy Policy",
      footerCopy:
        "One-thumb action survival meets left-to-right combo chains. Built for portrait mobile play in English and Bahasa Indonesia.",
      footerColGame: "Game",
      footerColLegal: "Legal & Studio",
      footerRights: "All rights reserved.",
      footerTag: "ERASURVIVOR.CASEFILEA.COM",
      docTitle: "Era Survivor — One-Thumb Action Roguelite Across History"
    },
    id: {
      brandSub: "Oleh Case File A",
      navCombo: "Kombo",
      navEras: "Era",
      navHeroes: "Hero",
      navPrivacy: "Privasi",
      heroKicker: "BERKAS KASUS // 06 · ACTION ROGUELITE SATU JEMPOL",
      heroTitle: "Bertahan Tiap Era. Rangkai Kombo Liar.",
      heroSubtitle:
        "Aksi bertahan hidup satu jempol ala Survivor.io bertemu rantai sinergi kiri-ke-kanan ala Balatro di 3 era berbeda. Kalahkan boss menit 4:30, hadapi batas keras 5:00 Apex Extinction, dan ubah lima slot skill menjadi ledakan berantai.",
      ctaBeta: "Gabung Closed Beta",
      ctaPlaySoon: "Google Play — Segera Hadir",
      ctaExplore: "Jelajahi Era",
      specEras: "Era Dimainkan",
      specHeroes: "Hero",
      specSynergies: "Sinergi",
      specOfflineVal: "Offline",
      specOffline: "Utamakan Offline",
      exhibitPort: "POTRET 9:16 · ANDROID",
      exhibitVer: "RILIS 2026",
      exhibitCaption: "EKSHIBIT 01 // KEY ART RETAKAN WAKTU",
      exhibitTag: "BERKAS DIBUKA",
      comboKicker: "EKSHIBIT 02 // MESIN SINERGI",
      comboTitle: "Lima Slot. Kiri ke Kanan. Reaksi Berantai.",
      comboLead:
        "Setiap run mengunci senjata khas hero di Slot 1. Pilih empat skill tambahan di sebelahnya—tiap slot membaca dan melipatgandakan efek slot di kirinya hingga satu ayunan memicu badai penuh.",
      buildPrehistoric: "Petir Zaman Purba",
      buildTK: "Badai Tiga Kerajaan",
      buildGraveyard: "Kutukan Darah Nusantara",
      btnRunChain: "Jalankan Rantai",
      btnRunning: "Merangkai...",
      comboMultLabel: "Pengali Rantai",
      comboNote: "Lv.1 → Lv.5 → Evolusi",
      comboIdleLog: 'Tekan "Jalankan Rantai" untuk melihat urutan aktif Slot 1 → 5.',
      erasKicker: "EKSHIBIT 03 // ARSIP MEDAN",
      erasTitle: "Tiga Era Berbeda. Tanpa Arena Daur Ulang.",
      erasLead:
        "Setiap chapter adalah peta open-world tak terbatas dengan rintangan medan, jadwal horde, objek yang bisa dihancurkan, dan formasi boss unik. Tanpa tembok tak terlihat—hanya tekanan musuh nyata.",
      eraNamePrehistoric: "Zaman Purba",
      eraNameTK: "Tiga Kerajaan",
      eraNameGraveyard: "Kuburan Keramat",
      eraExtinctionLabel: "Batas Keras — Apex Extinction",
      heroesKicker: "EKSHIBIT 04 // DAFTAR HERO",
      heroesTitle: "Empat Hero. Empat Senjata Khas Eksklusif.",
      heroesLead:
        "Setiap hero mulai sejak 0:00 dengan senjata khas yang tak bisa diambil hero lain. Buka petarung sejarah murni pakai Gold, atau miliki hero spesial lewat Chrono Crystals maupun opsi beli ringan.",
      tierStarter: "PEMULA",
      tierHistorical: "SEJARAH",
      tierSpecial: "SPESIAL",
      tierBundle: "HERO + MAP",
      h1Name: "Manusia Purba",
      h1Weapon: "Kapak Batu → Kapak Guntur Purba",
      h1Bio: "Petarung seimbang dengan kapak berat yang berkembang dari tebasan depan menjadi ayunan 360° berpetir.",
      h1Unlock: "<strong>Hero Pemula</strong> · Gratis sejak awal",
      h2Name: "Lu Bu",
      h2Weapon: "Tombak Langit → Halberd Naga Merah",
      h2Bio: "Garda depan tanpa henti yang menembus barisan musuh dengan tusukan jauh dan sabit belakang.",
      h2Unlock: "<strong>Buka dengan Gold</strong> · 10.000 Koin",
      h3Name: "Pocong",
      h3Weapon: "Lompat-Hantam Kafan → Pelompat Gerhana",
      h3Bio: "Melompat ke tengah kerumunan lalu menghantam tanah dengan gelombang kejut 360° yang menghempaskan musuh.",
      h3Unlock: "<strong>Kristal atau Rp 15.000</strong> · 3.500 ✦",
      h4Name: "Kuntilanak",
      h4Weapon: "Sabit Kuntilanak → Sabit Merah Darah",
      h4Bio: "Sosok melayang gesit yang menembakkan sabit spektral pelacak dan cambuk roh ke segala arah.",
      h4Unlock: "<strong>Paket Hero + Map</strong> · 5.500 ✦ / Rp 29.000",
      studioKicker: "STUDIO & DUKUNGAN",
      studioTitle: "Dibuat oleh Case File A",
      studioCopy:
        "Studio game independen yang merancang pengalaman mobile tajam dan atmosferik dengan ritme free-to-play adil, fokus offline-first, serta dukungan penuh Bahasa Inggris & Bahasa Indonesia. Punya pertanyaan atau laporan bug? Hubungi kami langsung.",
      studioVisit: "Kunjungi casefilea.com",
      studioPrivacy: "Kebijakan Privasi",
      footerCopy:
        "Aksi bertahan hidup satu jempol bertemu kombo berantai kiri-ke-kanan. Dirancang untuk layar potret mobile dalam Bahasa Inggris dan Bahasa Indonesia.",
      footerColGame: "Game",
      footerColLegal: "Legal & Studio",
      footerRights: "Hak cipta dilindungi.",
      footerTag: "ERASURVIVOR.CASEFILEA.COM",
      docTitle: "Era Survivor — Action Roguelite Satu Jempol Lintas Era"
    }
  };

  const COMBO_BUILDS = {
    prehistoric: {
      title: { en: "Prehistoric Thunder", id: "Petir Zaman Purba" },
      desc: {
        en: "A wide front slash sparks chain lightning, erupts magma on kill, ramps damage with a power boost, and fires the boost a second time.",
        id: "Tebasan depan memicu sambaran petir, meledakkan magma saat musuh tumbang, melipatgandakan damage, lalu mengulangi penguatan itu sekali lagi."
      },
      slots: [
        {
          role: { en: "Signature Weapon", id: "Senjata Khas" },
          name: { en: "Stone Axe", id: "Kapak Batu" },
          effect: { en: "Sweeps enemies ahead every 0.55s.", id: "Menebas musuh di depan tiap 0,55 dtk." },
          mult: 1.0,
          stepLabel: { en: "Slot 1 · Stone Axe sweeps the front line (x1.0 base).", id: "Slot 1 · Kapak Batu menyapu barisan depan (dasar x1.0)." }
        },
        {
          role: { en: "Hit Trigger", id: "Pemicu Serang" },
          name: { en: "Thunder Spear", id: "Tombak Petir" },
          effect: { en: "Every 3 hits, hurls a piercing bolt.", id: "Tiap 3 hantaman, menembakkan petir tembus." },
          mult: 1.5,
          stepLabel: { en: "Slot 2 · Thunder Spear chains off Slot 1 hits (x1.5).", id: "Slot 2 · Tombak Petir terpicu dari hantaman Slot 1 (x1.5)." }
        },
        {
          role: { en: "Kill Trigger", id: "Pemicu Gugur" },
          name: { en: "Lava Burst", id: "Ledakan Lava" },
          effect: { en: "Every 3 kills, blasts nearby magma.", id: "Tiap 3 kill, meledakkan magma di sekitar." },
          mult: 2.4,
          stepLabel: { en: "Slot 3 · Kills spark overlapping Lava Bursts (x2.4).", id: "Slot 3 · Musuh tumbang memicu Ledakan Lava (x2.4)." }
        },
        {
          role: { en: "Power Boost", id: "Penguat Daya" },
          name: { en: "Mini Meteor", id: "Meteor Mini" },
          effect: { en: "Calls down meteors with boosted impact.", id: "Menjatuhkan meteor dengan daya hancur ekstra." },
          mult: 3.6,
          stepLabel: { en: "Slot 4 · Amplifies the left chain with meteors (x3.6).", id: "Slot 4 · Melipatgandakan rantai kiri dengan meteor (x3.6)." }
        },
        {
          role: { en: "Repeat Left", id: "Ulangi Kiri" },
          name: { en: "Fire Totem", id: "Totem Api" },
          effect: { en: "Repeats Slot 4 power along the ring.", id: "Mengulangi efek Slot 4 di sekeliling orbit." },
          mult: 5.4,
          echoTarget: 3,
          stepLabel: { en: "Slot 5 · Mirrors Slot 4 for a blistering x5.4 finish!", id: "Slot 5 · Menggandakan Slot 4 hingga total x5.4!" }
        }
      ]
    },
    three_kingdoms: {
      title: { en: "Three Kingdoms Gale", id: "Badai Tiga Kerajaan" },
      desc: {
        en: "Lu Bu's halberd sends out homing jade blades, pulls hordes into a bamboo cyclone, and repeats the storm with the Emperor's War Banner.",
        id: "Halberd Lu Bu melepaskan bilah giok pelacak, menarik horde ke putaran angin bambu, lalu mengulang badai lewat Panji Perang."
      },
      slots: [
        {
          role: { en: "Signature Weapon", id: "Senjata Khas" },
          name: { en: "Sky Piercer", id: "Tombak Langit" },
          effect: { en: "Long piercing thrust through stacked foes.", id: "Tusukan jauh yang menembus barisan musuh." },
          mult: 1.0,
          stepLabel: { en: "Slot 1 · Sky Piercer opens a corridor (x1.0 base).", id: "Slot 1 · Tombak Langit membuka celah barisan (dasar x1.0)." }
        },
        {
          role: { en: "Swing Trigger", id: "Pemicu Ayun" },
          name: { en: "Flying Blade", id: "Bilah Terbang" },
          effect: { en: "Every 2 swings, seeks priority targets.", id: "Tiap 2 ayunan, bilah memburu target terdekat." },
          mult: 1.6,
          stepLabel: { en: "Slot 2 · Homing jade blades launch on swings (x1.6).", id: "Slot 2 · Bilah giok melesat tiap ayunan (x1.6)." }
        },
        {
          role: { en: "Kill Trigger", id: "Pemicu Gugur" },
          name: { en: "Bamboo Cyclone", id: "Siklon Bambu" },
          effect: { en: "Vortex pulls scattered enemies inward.", id: "Pusaran menarik musuh yang tersebar ke tengah." },
          mult: 2.5,
          stepLabel: { en: "Slot 3 · Bamboo Cyclone clumps the horde tight (x2.5).", id: "Slot 3 · Siklon Bambu mengumpulkan kerumunan (x2.5)." }
        },
        {
          role: { en: "Power Boost", id: "Penguat Daya" },
          name: { en: "Jade Chakram", id: "Cakram Giok" },
          effect: { en: "Slices through the vortex at high multiplier.", id: "Menyayat pusaran dengan pengali tinggi." },
          mult: 3.8,
          stepLabel: { en: "Slot 4 · Chakrams shred the grouped swarm (x3.8).", id: "Slot 4 · Cakram mencabik kerumunan padat (x3.8)." }
        },
        {
          role: { en: "Repeat Left", id: "Ulangi Kiri" },
          name: { en: "War Banner", id: "Panji Perang" },
          effect: { en: "Copies and recasts the card on its left.", id: "Menyalin dan memicu ulang kartu di kirinya." },
          mult: 5.7,
          echoTarget: 3,
          stepLabel: { en: "Slot 5 · War Banner recasts Slot 4 for x5.7 peak!", id: "Slot 5 · Panji Perang mengulang Slot 4 ke puncak x5.7!" }
        }
      ]
    },
    graveyard: {
      title: { en: "Nusantara Blood Curse", id: "Kutukan Darah Nusantara" },
      desc: {
        en: "Kuntilanak's spectral crescents feed spirit wisps, erupt cursed fog around fallen foes, and echo the crimson strike from her haunted vanguard.",
        id: "Sabit Kuntilanak membangkitkan roh pengawal, meledakkan kabut kutukan tiap musuh gugur, lalu menggandakan serangan merah darah."
      },
      slots: [
        {
          role: { en: "Signature Weapon", id: "Senjata Khas" },
          name: { en: "Banshee Crescent", id: "Sabit Kuntilanak" },
          effect: { en: "Homing crescent plus 360° spirit lash.", id: "Sabit pelacak ditambah cambuk roh 360°." },
          mult: 1.0,
          stepLabel: { en: "Slot 1 · Spectral crescents slice outward (x1.0 base).", id: "Slot 1 · Sabit spektral menyayat ke segala arah (dasar x1.0)." }
        },
        {
          role: { en: "Hit Trigger", id: "Pemicu Serang" },
          name: { en: "Phantom Kris", id: "Keris Gaib" },
          effect: { en: "Pierces armor on rapid crescent hits.", id: "Menusuk cepat di sela hantaman sabit." },
          mult: 1.5,
          stepLabel: { en: "Slot 2 · Phantom Kris darts into wounded foes (x1.5).", id: "Slot 2 · Keris Gaib menusuk musuh terluka (x1.5)." }
        },
        {
          role: { en: "Kill Trigger", id: "Pemicu Gugur" },
          name: { en: "Tombstone Drop", id: "Hantam Nisan" },
          effect: { en: "Crushes clusters under spectral stones.", id: "Menjatuhkan batu nisan ke tengah gerombolan." },
          mult: 2.3,
          stepLabel: { en: "Slot 3 · Tombstones seal the kill zone (x2.3).", id: "Slot 3 · Batu nisan menghantam zona gugur (x2.3)." }
        },
        {
          role: { en: "Power Boost", id: "Penguat Daya" },
          name: { en: "Moon Vortex", id: "Pusaran Bulan" },
          effect: { en: "Empowers every cursed strike inside.", id: "Menguatkan tiap serangan kutukan di dalamnya." },
          mult: 3.6,
          stepLabel: { en: "Slot 4 · Moon Vortex multiplies cursed hits (x3.6).", id: "Slot 4 · Pusaran Bulan menggandakan serangan (x3.6)." }
        },
        {
          role: { en: "Repeat Left", id: "Ulangi Kiri" },
          name: { en: "War Banner", id: "Panji Perang" },
          effect: { en: "Repeats Slot 4 to blanket the graveyard.", id: "Mengulangi Slot 4 untuk menyapu area kuburan." },
          mult: 5.4,
          echoTarget: 3,
          stepLabel: { en: "Slot 5 · Echoes Moon Vortex for a x5.4 curse burst!", id: "Slot 5 · Pusaran Bulan terulang hingga x5.4!" }
        }
      ]
    }
  };

  const ERAS = {
    prehistoric: {
      image: "assets/era_prehistoric.webp",
      alt: {
        en: "Prehistoric Age volcanic arena artwork",
        id: "Ilustrasi arena vulkanik Zaman Purba"
      },
      code: { en: "CH.01 // VOLCANIC PLAINS", id: "CH.01 // DATARAN VULKANIK" },
      tag: { en: "INFINITE MAP", id: "PETA TAK TERBATAS" },
      subindex: { en: "CASE FILE // ERA 01", id: "BERKAS KASUS // ERA 01" },
      heading: { en: "Prehistoric Age", id: "Zaman Purba" },
      summary: {
        en: "Ochre volcanic ash, giant ribcage fossils, and slowing tar pits surround roaming raptor packs and Pterodactyl V-formations. Break dino egg nests for meat, XP magnets, and area bombs.",
        id: "Abu vulkanik oker, fosil rusuk raksasa, dan kolam tar memperlambat gerak di antara kawanan raptor dan formasi V Pterodactyl. Pecahkan sarang telur dino untuk daging, magnet XP, dan bom area."
      },
      facts: {
        en: [
          "Tar pits slow movement while ember ash drifts across the battlefield.",
          "Three Dino Horde Surges strike at 0:55, 2:15, and 3:45.",
          "At 4:30, 16 Triceratops Guards form a breakable Living Ring around the boss."
        ],
        id: [
          "Kolam tar memperlambat langkah di tengah partikel abu dan bara vulkanik.",
          "Tiga gelombang Dino Horde menerjang pada menit 0:55, 2:15, dan 3:45.",
          "Pada 4:30, 16 Triceratops Guard membentuk Living Ring yang bisa dijebol DPS tinggi."
        ]
      },
      bossLabel: { en: "Final Boss — Alpha T-Rex", id: "Boss Akhir — Alpha T-Rex" }
    },
    three_kingdoms: {
      image: "assets/era_three_kingdoms.webp",
      alt: {
        en: "Three Kingdoms courtyard battlefield artwork",
        id: "Ilustrasi medan perang Tiga Kerajaan"
      },
      code: { en: "CH.02 // WARLORDS COURTYARD", id: "CH.02 // BENTENG TIGA KERAJAAN" },
      tag: { en: "INFINITE MAP", id: "PETA TAK TERBATAS" },
      subindex: { en: "CASE FILE // ERA 02", id: "BERKAS KASUS // ERA 02" },
      heading: { en: "Three Kingdoms", id: "Tiga Kerajaan" },
      summary: {
        en: "Low fortified courtyards, burning war banners, and disciplined shield brutes test your positioning. Shatter ancient urns for emergency healing and carve through escalating imperial squads.",
        id: "Dinding benteng rendah, panji perang berkobar, dan pasukan perisai menguji posisi bermainmu. Pecahkan guci kuno untuk pemulihan darurat dan terobos gelombang pasukan kekaisaran."
      },
      facts: {
        en: [
          "Low courtyard walls funnel militia, scouts, and heavy shield brutes.",
          "War banners rally nearby elites with distinct telegraph cues.",
          "Unique imperial boss arena culminates in the Shadow Emperor showdown."
        ],
        id: [
          "Dinding benteng rendah mengarahkan milisi, pengintai, dan pasukan perisai berat.",
          "Panji perang mengumpulkan musuh elite dengan tanda serangan yang jelas.",
          "Formasi arena boss unik yang berujung pada duel Kaisar Bayangan."
        ]
      },
      bossLabel: { en: "Final Boss — Warlord Tyrant", id: "Boss Akhir — Panglima Tirani" }
    },
    graveyard: {
      image: "assets/era_graveyard.webp",
      alt: {
        en: "Sacred Graveyard moonlit fog artwork",
        id: "Ilustrasi kabut malam Kuburan Keramat"
      },
      code: { en: "CH.03 // NUSANTARA FOLKLORE", id: "CH.03 // MISTIS NUSANTARA" },
      tag: { en: "HERO + MAP BUNDLE", id: "PAKET HERO + MAP" },
      subindex: { en: "CASE FILE // ERA 03", id: "BERKAS KASUS // ERA 03" },
      heading: { en: "Sacred Graveyard", id: "Kuburan Keramat" },
      summary: {
        en: "Drifting cursed mist, flickering incense orbs, and weathered tombstones set the stage for Nusantara's nocturnal spirits. Survive the four-pattern Dukun Altar ritual at the climax.",
        id: "Kabut terkutuk, bara kemenyan, dan batu nisan tua menjadi latar arwah malam Nusantara. Bertahanlah dari ritual 4 pola Altar Dukun di puncak pertarungan."
      },
      facts: {
        en: [
          "Cursed mist blankets moonlit paths packed with agile nocturnal spirits.",
          "Dukun Phase 2 resurrects ritual altars with clear visual telegraphs.",
          "Included with Kuntilanak in the Tier 3 Hero + Map bundle (or Chrono Crystals)."
        ],
        id: [
          "Kabut kutukan menyelimuti jalur malam yang dipenuhi roh lincah.",
          "Fase 2 Dukun membangkitkan ulang altar ritual dengan telegraph yang terbaca.",
          "Tersedia bersama Kuntilanak dalam paket Hero + Map (atau Chrono Crystals)."
        ]
      },
      bossLabel: { en: "Final Boss — Dukun Agung", id: "Boss Akhir — Dukun Agung" }
    }
  };

  let currentLang = "en";
  let currentBuild = "prehistoric";
  let currentEra = "prehistoric";
  let chainTimer = null;
  let isChaining = false;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const qp = (params.get("lang") || "").toLowerCase();
    if (qp === "en" || qp === "id") return qp;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "id") return saved;
    } catch (_) {
      // Ignore storage access errors
    }
    return "en";
  }

  function applyStaticTranslations(lang) {
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.title = dict.docTitle;

    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        if (dict[key].includes("<strong>")) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    $$(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function renderCombo(buildKey) {
    const build = COMBO_BUILDS[buildKey] || COMBO_BUILDS.prehistoric;
    const titleEl = $("#combo-build-title");
    const descEl = $("#combo-build-desc");
    const stripEl = $("#combo-strip");
    const multEl = $("#combo-mult-value");
    const logEl = $("#combo-log-text");

    if (titleEl) titleEl.textContent = build.title[currentLang];
    if (descEl) descEl.textContent = build.desc[currentLang];
    if (multEl) {
      multEl.textContent = "x1.0";
      multEl.classList.remove("is-pop");
    }
    if (logEl) logEl.textContent = I18N[currentLang].comboIdleLog;

    if (stripEl) {
      stripEl.innerHTML = build.slots
        .map((slot, idx) => {
          return `
            <div class="combo-slot" data-step="${idx}">
              <div class="slot-head">
                <span class="slot-num">0${idx + 1}</span>
                <span class="slot-role">${slot.role[currentLang]}</span>
              </div>
              <h4 class="slot-name">${slot.name[currentLang]}</h4>
              <p class="slot-effect">${slot.effect[currentLang]}</p>
              <div class="slot-mult">
                <span>${currentLang === "id" ? "Output" : "Output"}</span>
                <span>x${slot.mult.toFixed(1)}</span>
              </div>
            </div>
          `;
        })
        .join("");
    }

    $$(".build-tab").forEach((tab) => {
      const active = tab.getAttribute("data-build") === buildKey;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  }

  function stopChain() {
    if (chainTimer) {
      clearTimeout(chainTimer);
      chainTimer = null;
    }
    isChaining = false;
    const btn = $("#run-chain-btn");
    if (btn) {
      btn.disabled = false;
      const span = btn.querySelector("span");
      if (span) span.textContent = I18N[currentLang].btnRunChain;
    }
  }

  function runChain() {
    stopChain();
    isChaining = true;
    const build = COMBO_BUILDS[currentBuild];
    const slots = $$(".combo-slot");
    const multEl = $("#combo-mult-value");
    const logEl = $("#combo-log-text");
    const btn = $("#run-chain-btn");

    if (btn) {
      btn.disabled = true;
      const span = btn.querySelector("span");
      if (span) span.textContent = I18N[currentLang].btnRunning;
    }

    slots.forEach((s) => s.classList.remove("is-active", "is-complete", "is-echo-target"));

    let step = 0;
    const advance = () => {
      if (step >= build.slots.length) {
        stopChain();
        return;
      }

      const data = build.slots[step];
      slots.forEach((s, i) => {
        s.classList.toggle("is-active", i === step);
        if (i < step) s.classList.add("is-complete");
        s.classList.toggle("is-echo-target", data.echoTarget === i);
      });

      if (multEl) {
        multEl.textContent = `x${data.mult.toFixed(1)}`;
        multEl.classList.remove("is-pop");
        void multEl.offsetWidth;
        multEl.classList.add("is-pop");
      }
      if (logEl) {
        logEl.textContent = data.stepLabel[currentLang];
      }

      step += 1;
      chainTimer = setTimeout(advance, step < build.slots.length ? 760 : 620);
    };

    advance();
  }

  function renderEra(eraKey) {
    const era = ERAS[eraKey] || ERAS.prehistoric;
    const img = $("#era-image");
    const code = $("#era-code");
    const tag = $("#era-tag");
    const subindex = $("#era-subindex");
    const heading = $("#era-heading");
    const summary = $("#era-summary");
    const facts = $("#era-facts");
    const bossLabel = $("#era-boss-label");

    if (img) {
      img.src = era.image;
      img.alt = era.alt[currentLang];
    }
    if (code) code.textContent = era.code[currentLang];
    if (tag) tag.textContent = era.tag[currentLang];
    if (subindex) subindex.textContent = era.subindex[currentLang];
    if (heading) heading.textContent = era.heading[currentLang];
    if (summary) summary.textContent = era.summary[currentLang];
    if (bossLabel) bossLabel.textContent = era.bossLabel[currentLang];

    if (facts) {
      facts.innerHTML = era.facts[currentLang]
        .map(
          (line) => `
            <li class="era-fact">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <path d="M3 8l3 3 7-7"/>
              </svg>
              <span>${line}</span>
            </li>
          `
        )
        .join("");
    }

    $$(".era-tab").forEach((tab) => {
      const active = tab.getAttribute("data-era") === eraKey;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  }

  function setLang(lang, persist = true) {
    currentLang = lang === "id" ? "id" : "en";
    stopChain();
    applyStaticTranslations(currentLang);
    renderCombo(currentBuild);
    renderEra(currentEra);

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, currentLang);
      } catch (_) {
        // Ignore storage errors
      }
    }
  }

  function setupMobileMenu() {
    const toggle = $("#menu-toggle");
    const list = $("#nav-links");
    if (!toggle || !list) return;

    toggle.addEventListener("click", () => {
      const open = list.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    $$("a", list).forEach((link) => {
      link.addEventListener("click", () => {
        list.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function setupScrollReveal() {
    const targets = $$(".reveal");
    if (!targets.length) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      targets.forEach((t) => t.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((t) => io.observe(t));
  }

  document.addEventListener("DOMContentLoaded", () => {
    currentLang = detectInitialLang();
    setLang(currentLang, false);

    $$(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.getAttribute("data-lang"), true));
    });

    $$(".build-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        stopChain();
        currentBuild = tab.getAttribute("data-build");
        renderCombo(currentBuild);
      });
    });

    const runBtn = $("#run-chain-btn");
    if (runBtn) {
      runBtn.addEventListener("click", runChain);
    }

    $$(".era-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        currentEra = tab.getAttribute("data-era");
        renderEra(currentEra);
      });
    });

    setupMobileMenu();
    setupScrollReveal();
  });
})();
