// ✏️  EDIT THIS FILE ONLY.  Paste each channel's links between the quotes (empty = button shows "Soon").
// After editing, re-upload the whole `website` folder to Netlify (Deploys → drag & drop).
window.FOURFOLD = {
  contactEmail: "",   // the channels' business Gmail (not your personal one)

  channels: [
    {
      id: "ch1_challenge", name: "DareVault", mono: "DV", color: "#FF5A1F", color2: "#FFB300",
      tag: "Big stakes. Bigger moments.",
      about: "Challenges, giveaways and insane stunts: the moments everyone talks about, cut to under a minute.",
      topics: ["Challenges", "Giveaways", "Stunts", "Road trips"],
      lang: "English (US)",
      youtube: "https://www.youtube.com/channel/UCapIPfHjlz06RdZUxXUdzgA", instagram: "", facebook: ""
    },
    {
      id: "ch2_trending", name: "Scroll Pulse", mono: "SP", color: "#6A5CFF", color2: "#00C6FF",
      tag: "The internet's loudest moments.",
      about: "Streamers, IRL chaos and viral clips, cut while they're still hot.",
      topics: ["Streamers", "IRL", "Reactions", "Viral"],
      lang: "English (UK)",
      youtube: "https://www.youtube.com/@ScrollPulseClips", instagram: "", facebook: ""
    },
    {
      id: "ch3_gaming", name: "Respawn Rush", mono: "RR", color: "#00C277", color2: "#0B6B4F",
      tag: "Gaming chaos, daily.",
      about: "GTA 6, gaming streams and clutch moments, in English and Malayalam.",
      topics: ["GTA 6", "Myths", "Funny moments", "Streams"],
      lang: "English + മലയാളം",
      youtube: "https://www.youtube.com/@RespawnRushMallu", instagram: "", facebook: ""
    },
    {
      id: "ch4_podcast", name: "Mic Theory", mono: "MT", color: "#FF8A00", color2: "#3B3FB6",
      tag: "Big ideas in 60 seconds.",
      about: "The sharpest minutes from long podcasts: money, mind, tech and life.",
      topics: ["Podcasts", "Tech & society", "Parenting", "Mindset"],
      lang: "English (UK) + മലയാളം",
      youtube: "", instagram: "", facebook: ""
    }
  ],

  // Clips shown on the site (preview files live in website/clips/). Add `url` once a clip is posted.
  clips: [
    { id: "dv3", channel: "ch1_challenge", lang: "EN", title: "The toll booth lady became Santa's elf", credit: "Freecash Road Trip", url: "" },
    { id: "dv6", channel: "ch1_challenge", lang: "EN", title: "Someone is winning this $70K RV",        credit: "Freecash Road Trip", url: "" },
    { id: "dv2", channel: "ch1_challenge", lang: "EN", title: "She called in sick just to meet Santa",  credit: "Freecash Road Trip", url: "" },
    { id: "dv5", channel: "ch1_challenge", lang: "EN", title: "Santa admits he has favourite kids",     credit: "Freecash Road Trip", url: "" },
    { id: "dv4", channel: "ch1_challenge", lang: "EN", title: "She screamed 'Oh my God, Santa Claus!'", credit: "Freecash Road Trip", url: "" },
    { id: "mt2", channel: "ch4_podcast", lang: "EN", title: "Their own research was read out in court", credit: "Mindful Podcast", url: "" },
    { id: "rr1", channel: "ch3_gaming",  lang: "EN", title: "GTA 6 myth: a snake in the trunk?!",       credit: "Foltyn", url: "" },
    { id: "mt1", channel: "ch4_podcast", lang: "EN", title: "Social media is designed to hook kids",    credit: "Mindful Podcast", url: "" },
    { id: "rr2", channel: "ch3_gaming",  lang: "ML", title: "GTA 6-ൽ മരിക്കാത്ത ഒരു NPC!",             credit: "Foltyn", url: "" },
    { id: "dv1", channel: "ch1_challenge", lang: "EN", title: "Santa is still looking for Mrs. Claus",  credit: "Freecash Road Trip", url: "" },
    { id: "mt3", channel: "ch4_podcast", lang: "ML", title: "മാതാപിതാക്കളേ, ഇത് നിങ്ങളുടെ തെറ്റല്ല",    credit: "Mindful Podcast", url: "" },
    { id: "rr3", channel: "ch3_gaming",  lang: "EN", title: "GTA 6 NPCs are absolutely wild",           credit: "Foltyn", url: "" }
  ]
};
