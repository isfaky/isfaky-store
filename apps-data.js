/* ISFAKY STORE — catalogue data
   HOW TO ADD / EDIT AN APP:
   Copy one block below, change the values, keep the commas correct.
   - id: unique short slug, lowercase, no spaces (e.g. "vlc")
   - category: "android" | "pc" | "games" | "tools"
   - url: OFFICIAL developer download / website link only (https)
   - Do NOT invent version numbers, ratings or file sizes.
   - featured: true = appears in the hero banner carousel
   - trending / popular: true = appears in those home rows
   - icon: single emoji OR 1-2 letter monogram shown on the tile
*/
window.ISFAKY_APPS = [
  // ---------- Android Apps ----------
  { id:"whatsapp", name:"WhatsApp", developer:"Meta", category:"android", platform:"Android", icon:"☎", art:"art-green", featured:true, popular:true,
    description:"Message and call people around the world for free, over Wi-Fi or mobile data.",
    url:"https://www.whatsapp.com/download/" },
  { id:"telegram", name:"Telegram", developer:"Telegram", category:"android", platform:"Android", icon:"➤", art:"art-blue", popular:true,
    description:"A cloud-based messaging app with fast sync across all your devices.",
    url:"https://telegram.org/" },
  { id:"signal", name:"Signal", developer:"Signal Foundation", category:"android", platform:"Android", icon:"❝", art:"art-blue",
    description:"Private messaging with end-to-end encryption, calls and group chats.",
    url:"https://signal.org/download/" },
  { id:"capcut", name:"CapCut", developer:"ByteDance", category:"android", platform:"Android", icon:"✂", art:"art-black", popular:true,
    description:"Video editor for trimming, captions, effects and trending templates.",
    url:"https://www.capcut.com/" },

  // ---------- PC Software ----------
  { id:"vlc", name:"VLC Media Player", developer:"VideoLAN", category:"pc", platform:"Windows / macOS / Linux", icon:"▶", art:"art-orange", featured:true, popular:true,
    description:"Free, open-source media player that plays almost any video or audio format.",
    url:"https://www.videolan.org/vlc/download.html" },
  { id:"firefox", name:"Mozilla Firefox", developer:"Mozilla", category:"pc", platform:"Windows / macOS / Linux / Android", icon:"🦊", art:"art-fire", featured:true, popular:true,
    description:"Fast, private open-source web browser from Mozilla. No account needed.",
    url:"https://www.mozilla.org/firefox/download/" },
  { id:"7zip", name:"7-Zip", developer:"Igor Pavlov", category:"pc", platform:"Windows", icon:"7z", art:"art-grey", trending:true,
    description:"Free open-source file archiver for ZIP, 7z and many other formats.",
    url:"https://www.7-zip.org/download.html" },
  { id:"gimp", name:"GIMP", developer:"GIMP Team", category:"pc", platform:"Windows / macOS / Linux", icon:"🎨", art:"art-violet", trending:true,
    description:"Free, open-source image editor — a powerful alternative for photo editing.",
    url:"https://www.gimp.org/downloads/" },
  { id:"libreoffice", name:"LibreOffice", developer:"The Document Foundation", category:"pc", platform:"Windows / macOS / Linux", icon:"▣", art:"art-blue", popular:true,
    description:"Free office suite with Writer, Calc, Impress and more.",
    url:"https://www.libreoffice.org/download/" },
  { id:"obs", name:"OBS Studio", developer:"OBS Project", category:"pc", platform:"Windows / macOS / Linux", icon:"●", art:"art-black", trending:true,
    description:"Free, open-source software for video recording and live streaming.",
    url:"https://obsproject.com/" },

  // ---------- Games ----------
  { id:"minecraft", name:"Minecraft", developer:"Mojang / Microsoft", category:"games", platform:"Android / PC / Console", icon:"⛏", art:"art-earth", featured:true, popular:true,
    description:"Build, explore and survive in endless blocky worlds. Official site links to all platforms.",
    url:"https://www.minecraft.net/en-us" },
  { id:"efootball", name:"eFootball", developer:"KONAMI", category:"games", platform:"Android / PC / Console", icon:"⚽", art:"art-football", popular:true, trending:true,
    description:"KONAMI's free-to-play football game with online matches and club teams.",
    url:"https://www.konami.com/efootball/en/" },
  { id:"freefire", name:"Free Fire", developer:"Garena", category:"games", platform:"Android / iOS", icon:"🔥", art:"art-fire", popular:true,
    description:"Fast-paced 10-minute battle royale matches with 50 players.",
    url:"https://ff.garena.com/en/" },
  { id:"ea-fc", name:"EA SPORTS FC", developer:"Electronic Arts", category:"games", platform:"PC / Console / Mobile", icon:"🏆", art:"art-black", trending:true,
    description:"EA SPORTS football franchise — official site for FC Mobile and console editions.",
    url:"https://www.ea.com/games/ea-sports-fc" },

  // ---------- Online Tools ----------
  { id:"photopea", name:"Photopea", developer:"Photopea", category:"tools", platform:"Web browser", icon:"🎨", art:"art-violet", featured:true, trending:true,
    description:"Full image editor that runs in your browser — no install, no sign-up.",
    url:"https://www.photopea.com/" },
  { id:"fonts", name:"Google Fonts", developer:"Google", category:"tools", platform:"Web browser", icon:"Aa", art:"art-blue", popular:true,
    description:"Browse and download free, open-source fonts for design and websites.",
    url:"https://fonts.google.com/" },
  { id:"tinypng", name:"TinyPNG", developer:"TinyPNG", category:"tools", platform:"Web browser", icon:"▣", art:"art-cyan", trending:true,
    description:"Compress PNG and JPEG images in your browser to reduce file size.",
    url:"https://tinypng.com/" },
  { id:"canva", name:"Canva", developer:"Canva", category:"tools", platform:"Web / Android / PC", icon:"✦", art:"art-purple", popular:true,
    description:"Design graphics, presentations, posters and social posts with templates.",
    url:"https://www.canva.com/" },

  // ---------- Movies & TV (free legal streaming sites only) ----------
  { id:"toffee", name:"Toffee", developer:"Banglalink", category:"movies", platform:"Web / Android / PC", icon:"📱", art:"art-green",
    description:"Bangladeshi movies, dramas and live TV — official Banglalink streaming service.",
    url:"https://www.toffee.com.bd/" },
  { id:"bongo", name:"Bongo", developer:"Bongo", category:"movies", platform:"Web / Android / PC", icon:"🎬", art:"art-purple",
    description:"Bangla movies, dramas and TV shows — official Bongo streaming platform.",
    url:"https://bongosamaj.com/bd/en/home" },
  { id:"hoichoi", name:"Hoichoi", developer:"Hoichoi", category:"movies", platform:"Web / Android / PC", icon:"📽", art:"art-red",
    description:"Bangla movies and originals — free episodes available on the official app/site.",
    url:"https://hoichoi.tv/" },
  { id:"tubi", name:"Tubi", developer:"Fox Corporation", category:"movies", platform:"Web / Android / PC", icon:"🍿", art:"art-blue",
    description:"Free movies and TV shows from Hollywood and around the world.",
    url:"https://tubitv.com/" },
  { id:"pluto-tv", name:"Pluto TV", developer:"Paramount", category:"movies", platform:"Web / Android / PC", icon:"📺", art:"art-dark",
    description:"Free live TV channels and on-demand movies from official sources.",
    url:"https://pluto.tv/" },
  { id:"youtube", name:"YouTube Movies", developer:"Google", category:"movies", platform:"Web / Android / PC", icon:"▶", art:"art-fire",
    description:"Official free movies and TV shows — watch legally on YouTube.",
    url:"https://www.youtube.com/movies" }
];
