/* ============================================================================
   BioPod Corridor Network — CONTENT FILE
   ============================================================================

   ⚠⚠ DO NOT OPEN THIS FILE IN MICROSOFT WORD ⚠⚠
   Word silently replaces straight quotes ("like this") with curly quotes
   ("like this"). JavaScript only understands straight quotes, so the whole
   file stops working and the website loses all its formatting.

   Open it with: Notepad, Notepad++, or VS Code (free, recommended).
   If you already broke it in Word, don't try to fix it by hand — ask for a
   fresh copy.

   ----------------------------------------------------------------------------
   WHAT'S IN HERE
     0. AUDIO     — which sound files the ambient/traffic players look for
     1. SPECIES   — the birds, their profiles, and their call recordings
     2. PODS      — BioPod map locations and which birds are there
     3. PLANTS    — the native micro-garden species
     4. DEMO      — the fake sightings in the "recent" list
     5. T         — translations for Chinese, Malay and Tamil

   GOLDEN RULE: every piece of text sits inside "straight quotes" and lines
   end with a comma. If the page goes blank, press Ctrl+Z and try again.
   ============================================================================ */


/* ============================================================================
   0. AUDIO — ambient and traffic soundscapes
   ----------------------------------------------------------------------------
   The site tries each filename in order until one plays. That means you can
   drop in ANY common audio format without converting it — just make sure the
   file is named "ambient-forest" or "traffic-noise" with its REAL extension.

   Common mistake: renaming forest.wav to ambient-forest.mp3 does NOT convert
   it. The file is still a WAV and most browsers refuse to play it. Keep the
   original extension and the list below will find it.
   ============================================================================ */

const AMBIENT_FILES = [
  "audio/ambient-forest.mp3",
  "audio/ambient-forest.wav",
  "audio/ambient-forest.m4a",
  "audio/ambient-forest.ogg",
  "audio/ambient-forest.aac",
  "audio/ambient-forest.flac"
];

const TRAFFIC_FILES = [
  "audio/traffic-noise.mp3",
  "audio/traffic-noise.wav",
  "audio/traffic-noise.m4a",
  "audio/traffic-noise.ogg",
  "audio/traffic-noise.aac",
  "audio/traffic-noise.flac"
];


/* ============================================================================
   1. SPECIES
   ----------------------------------------------------------------------------
   tags:  "target"   = one of the four literature-backed target species
          "isolated" = confirmed genetically isolated by Cros et al. (2020)
          "sentinel" = attracts mixed flocks, used as a supporting call
   photo: leave "" for a placeholder, or "images/filename.jpg"
   recs:  "file" must match the filename in audio/ EXACTLY
   ============================================================================ */

const SPECIES = [

  {
    id: "stb",
    tags: ["target", "isolated"],
    photo: "images/short-tailed-babbler.jpg",
    focus: "center 40%",
    photoCredit: "Photo: Wich’yanan L, <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>, via Wikimedia Commons. Taken in Thailand.",
    sci: "Pellorneum malaccense",
    badge: { en:"Genetically isolated", zh:"基因隔离", ms:"Terpencil dari segi genetik", ta:"மரபணு ரீதியாக தனிமைப்பட்டது" },
    name: { en:"Short-tailed Babbler", zh:"短尾雅鹛", ms:"Rimba Ekor Pendek", ta:"குறுவால் பபுள்ளர்" },
    blurb: {
      en: "A shy understorey insectivore that forages in leaf litter and rarely rises above the shrub layer.",
      zh: "害羞的林下食虫鸟，在落叶层中觅食，很少飞到灌木层以上。",
      ms: "Burung pemakan serangga yang pemalu, mencari makan di sampah daun dan jarang naik ke atas lapisan renek.",
      ta: "இலையுதிர் தரையில் இரை தேடும் வெட்கமான பூச்சி உண்ணி; புதர் அடுக்குக்கு மேலே அரிதாகவே செல்லும்."
    },
    identification: {
      en: "One of the two species Cros et al. (2020) confirmed as genetically split within the Central Catchment. It stays low in dense forest understorey, turning over leaf litter for invertebrates. Because it almost never crosses open ground, its absence from a stretch of Park Connector is a direct signal that the corridor is not functioning for forest specialists.",
      zh: "Cros 等人（2020）确认在中央集水区内部发生基因分裂的两个物种之一。它停留在茂密的森林下层，翻动落叶寻找无脊椎动物。由于它几乎从不穿越开阔地，它在某段公园连道上的缺席，直接说明该走廊对森林专性物种并未发挥作用。",
      ms: "Salah satu daripada dua spesies yang disahkan oleh Cros et al. (2020) telah terpisah secara genetik di dalam Kawasan Tadahan Tengah. Ia kekal rendah di lapisan bawah hutan yang tebal, membalikkan sampah daun untuk mencari invertebrata. Kerana ia hampir tidak pernah merentasi tanah terbuka, ketiadaannya di sesuatu bahagian Rangkaian Penghubung Taman adalah isyarat langsung bahawa koridor itu tidak berfungsi untuk spesies hutan.",
      ta: "Cros மற்றும் பலர் (2020) மத்திய நீர்ப்பிடிப்புப் பகுதிக்குள் மரபணு ரீதியாகப் பிரிந்துவிட்டதாக உறுதிப்படுத்திய இரு உயிரினங்களில் ஒன்று. அடர்ந்த காட்டின் கீழ் அடுக்கில் தங்கி, முதுகெலும்பில்லாத உயிரினங்களுக்காக இலைக் குப்பையைப் புரட்டுகிறது. திறந்த நிலத்தைக் கடப்பதே இல்லை என்பதால், ஒரு பூங்கா இணைப்புப் பகுதியில் இது இல்லாதிருப்பது அந்த வழித்தடம் காட்டு உயிரினங்களுக்கு வேலை செய்யவில்லை என்பதை நேரடியாகக் காட்டுகிறது."
    },
    facts: {
      layer:  { en:"Ground & low understorey", zh:"地面与低层林下", ms:"Tanah & lapisan bawah rendah", ta:"தரை மற்றும் தாழ் அடுக்கு" },
      diet:   { en:"Leaf-litter invertebrates", zh:"落叶层无脊椎动物", ms:"Invertebrata sampah daun", ta:"இலைக் குப்பை உயிரினங்கள்" },
      where:  { en:"CCNR interior", zh:"中央集水区内部", ms:"Pedalaman CCNR", ta:"CCNR உட்பகுதி" },
      status: { en:"Genetically isolated", zh:"基因隔离", ms:"Terpencil secara genetik", ta:"மரபணு ரீதியாக தனிமை" }
    },
    recs: [
      { file:"audio/XC1016059 - Short-tailed Babbler - Pellorneum malaccense malaccense.mp3",
        xc:"XC1016059", type:{ en:"Contact call", zh:"联络叫声", ms:"Panggilan hubungan", ta:"தொடர்பு அழைப்பு" } },
      { file:"audio/XC1087841 - Short-tailed Babbler - Pellorneum malaccense.mp3",
        xc:"XC1087841", type:{ en:"Contact call (alternate take)", zh:"联络叫声（另一版本）", ms:"Panggilan hubungan (rakaman lain)", ta:"தொடர்பு அழைப்பு (மாற்று பதிவு)" } }
    ],
    pods: ["BP-01", "BP-02"]
  },

  {
    id: "cwb",
    tags: ["target", "isolated"],
    photo: "images/chestnut-winged-babbler.jpg",
    focus: "center",
    photoCredit: "Photo: Nigel Voaden, <a href=\"https://creativecommons.org/licenses/by-sa/2.0/\" target=\"_blank\" rel=\"noopener\">CC BY-SA 2.0</a>, via Wikimedia Commons. Taken in Danum Valley, Borneo — the same forest Cros et al. (2020) compared Singapore’s populations against.",
    sci: "Cyanoderma erythropterum",
    badge: { en:"Genetically isolated", zh:"基因隔离", ms:"Terpencil dari segi genetik", ta:"மரபணு ரீதியாக தனிமைப்பட்டது" },
    name: { en:"Chestnut-winged Babbler", zh:"栗翅雅鹛", ms:"Rimba Sayap Berangan", ta:"பழுப்பு இறக்கை பபுள்ளர்" },
    blurb: {
      en: "A lower and middle understorey specialist that gleans insects from foliage and depends on a dense shrub layer.",
      zh: "中下层林下专性鸟类，从叶片上捕食昆虫，依赖茂密的灌木层。",
      ms: "Pakar lapisan bawah dan tengah yang mengutip serangga dari dedaunan dan bergantung pada lapisan renek yang tebal.",
      ta: "இலைகளிலிருந்து பூச்சிகளைப் பொறுக்கும், அடர்ந்த புதர் அடுக்கைச் சார்ந்திருக்கும் நடு அடுக்கு நிபுணர்."
    },
    identification: {
      en: "The second species confirmed genetically isolated by Cros et al. (2020) — two populations less than 1.6 km apart that no longer interbreed. It moves through tangled vegetation in small parties, foraging on leaves and stems rather than the ground. It needs continuous dense shrub cover, which is exactly what an open Park Connector strip does not provide.",
      zh: "Cros 等人（2020）确认基因隔离的第二个物种——相距不到 1.6 公里的两个族群已不再杂交。它成小群穿行于纠结的植被中，在叶片和茎干上而非地面觅食。它需要连续茂密的灌木遮蔽，而这正是开阔的公园连道所缺乏的。",
      ms: "Spesies kedua yang disahkan terpencil secara genetik oleh Cros et al. (2020) — dua populasi kurang daripada 1.6 km jaraknya yang tidak lagi mengawan. Ia bergerak melalui tumbuhan yang berselirat dalam kumpulan kecil, mencari makan pada daun dan batang dan bukannya di tanah. Ia memerlukan perlindungan renek tebal yang berterusan, iaitu apa yang tidak disediakan oleh jalur Penghubung Taman yang terbuka.",
      ta: "Cros மற்றும் பலர் (2020) மரபணு ரீதியாகத் தனிமைப்பட்டதாக உறுதிப்படுத்திய இரண்டாவது உயிரினம் — 1.6 கி.மீ.க்கும் குறைவான தூரத்தில் உள்ள இரு கூட்டங்கள் இனி இனச்சேர்க்கை செய்வதில்லை. சிறு கூட்டங்களாக அடர்ந்த தாவரங்களினூடே நகர்ந்து, தரையில் அல்லாமல் இலை தண்டுகளில் இரை தேடுகிறது. தொடர்ச்சியான அடர்ந்த புதர் மறைவு தேவை — திறந்த பூங்கா இணைப்புப் பாதை தருவதில்லை."
    },
    facts: {
      layer:  { en:"Lower & mid understorey", zh:"中下层林下", ms:"Lapisan bawah & tengah", ta:"கீழ் மற்றும் நடு அடுக்கு" },
      diet:   { en:"Foliage-gleaned insects", zh:"叶面捕食昆虫", ms:"Serangga dari dedaunan", ta:"இலைகளில் பொறுக்கும் பூச்சிகள்" },
      where:  { en:"CCNR, Rail Corridor edge", zh:"中央集水区、铁道走廊边缘", ms:"CCNR, tepi Koridor Rel", ta:"CCNR, ரயில் வழித்தட விளிம்பு" },
      status: { en:"Genetically isolated", zh:"基因隔离", ms:"Terpencil secara genetik", ta:"மரபணு ரீதியாக தனிமை" }
    },
    recs: [
      { file:"audio/XC788237 - Chestnut-winged Babbler - Cyanoderma erythropterum erythropterum.mp3",
        xc:"XC788237", type:{ en:"Contact call", zh:"联络叫声", ms:"Panggilan hubungan", ta:"தொடர்பு அழைப்பு" } },
      { file:"audio/XC788235 - Chestnut-winged Babbler - Cyanoderma erythropterum erythropterum.mp3",
        xc:"XC788235", type:{ en:"Contact call (alternate take)", zh:"联络叫声（另一版本）", ms:"Panggilan hubungan (rakaman lain)", ta:"தொடர்பு அழைப்பு (மாற்று பதிவு)" } }
    ],
    pods: ["BP-03", "BP-04"]
  },

  {
    id: "ab",
    tags: ["target"],
    photo: "images/abbotts-babbler.jpg",
    focus: "center",
    photoCredit: "Photo: Rushenb, <a href=\"https://creativecommons.org/licenses/by-sa/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY-SA 4.0</a>, via Wikimedia Commons. Taken in Khao Yai National Park, Thailand.",
    sci: "Malacocincla abbotti",
    badge: { en:"Target species", zh:"目标物种", ms:"Spesies sasaran", ta:"இலக்கு உயிரினம்" },
    name: { en:"Abbott's Babbler", zh:"阿氏雅鹛", ms:"Rimba Abbott", ta:"அபோட் பபுள்ளர்" },
    blurb: {
      en: "A dense-undergrowth skulker that forages in leaf litter and low shrubs, and very rarely crosses open ground.",
      zh: "隐匿于茂密下层植被的鸟类，在落叶层和低灌木中觅食，极少穿越开阔地。",
      ms: "Penyembunyi semak tebal yang mencari makan di sampah daun dan pokok renek rendah, dan sangat jarang merentasi tanah terbuka.",
      ta: "அடர்ந்த புதர்களில் மறைந்திருக்கும் பறவை; இலைக் குப்பை மற்றும் தாழ் புதர்களில் இரை தேடும், திறந்த நிலத்தை அரிதாகவே கடக்கும்."
    },
    identification: {
      en: "A good indicator of understorey habitat quality precisely because it is so reluctant to leave cover. Confirmed in the Central Catchment and at Kranji Marshes. If Abbott's Babbler starts appearing at a BioPod, it is strong evidence that the planting has produced genuine forest-floor conditions rather than merely decorative greenery.",
      zh: "正因为它极不愿离开遮蔽处，它是林下栖地质量的良好指标。已在中央集水区和克兰芝湿地确认。如果阿氏雅鹛开始出现在生态舱附近，这有力地说明种植已产生真正的林地地面条件，而不仅仅是装饰性绿化。",
      ms: "Petunjuk yang baik bagi kualiti habitat lapisan bawah justeru kerana ia sangat enggan meninggalkan perlindungan. Disahkan di Kawasan Tadahan Tengah dan Paya Kranji. Jika Rimba Abbott mula muncul di BioPod, itu bukti kukuh bahawa penanaman telah menghasilkan keadaan lantai hutan yang sebenar, bukan sekadar hiasan hijau.",
      ta: "மறைவை விட்டு வெளியேற மிகவும் தயங்குவதால், கீழ் அடுக்கு வாழ்விட தரத்தின் நல்ல குறியீடாக உள்ளது. மத்திய நீர்ப்பிடிப்புப் பகுதி மற்றும் கிரான்ஜி சதுப்பு நிலங்களில் உறுதிப்படுத்தப்பட்டது. BioPod-இல் இது தோன்றத் தொடங்கினால், நடவு அலங்காரப் பசுமையாக இல்லாமல் உண்மையான காட்டுத் தரை நிலைமைகளை உருவாக்கியுள்ளது என்பதற்கு வலுவான சான்று."
    },
    facts: {
      layer:  { en:"Dense undergrowth", zh:"茂密下层植被", ms:"Semak tebal", ta:"அடர்ந்த புதர்" },
      diet:   { en:"Leaf litter & low shrub insects", zh:"落叶层与低灌木昆虫", ms:"Serangga sampah daun & renek rendah", ta:"இலைக் குப்பை மற்றும் புதர் பூச்சிகள்" },
      where:  { en:"CCNR, Kranji Marshes", zh:"中央集水区、克兰芝湿地", ms:"CCNR, Paya Kranji", ta:"CCNR, கிரான்ஜி சதுப்பு" },
      status: { en:"Understorey indicator", zh:"林下指标物种", ms:"Penunjuk lapisan bawah", ta:"கீழ் அடுக்கு குறியீடு" }
    },
    recs: [
      // NB: no apostrophe in "Abbotts" — the audio conversion stripped it from
      // the filename. This must match the actual file exactly.
      { file:"audio/XC950389 - Abbotts Babbler - Malacocincla abbotti olivacea.mp3",
        xc:"XC950389", type:{ en:"Contact call", zh:"联络叫声", ms:"Panggilan hubungan", ta:"தொடர்பு அழைப்பு" } },
      { file:"audio/XC950387 - Abbotts Babbler - Malacocincla abbotti olivacea.mp3",
        xc:"XC950387", type:{ en:"Contact call (alternate take)", zh:"联络叫声（另一版本）", ms:"Panggilan hubungan (rakaman lain)", ta:"தொடர்பு அழைப்பு (மாற்று பதிவு)" } }
    ],
    pods: ["BP-04", "BP-05"]
  },

  {
    id: "pstb",
    tags: ["target"],
    photo: "images/pin-striped-tit-babbler.jpg",
    focus: "center",
    photoCredit: "Photo: Rejoice Gassah, <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>, via iNaturalist and Wikimedia Commons. Taken in India.",
    sci: "Mixornis gularis",
    badge: { en:"Target species", zh:"目标物种", ms:"Spesies sasaran", ta:"இலக்கு உயிரினம்" },
    name: { en:"Pin-striped Tit-babbler", zh:"纹胸鹛", ms:"Rimba Jalur Halus", ta:"கோடிட்ட டிட்-பபுள்ளர்" },
    blurb: {
      en: "A sociable understorey insectivore whose repetitive contact call is used by other species as a safe-habitat cue.",
      zh: "群居的林下食虫鸟，其重复的联络叫声被其他物种用作栖地安全的信号。",
      ms: "Pemakan serangga lapisan bawah yang suka berkumpulan; panggilan hubungannya yang berulang digunakan oleh spesies lain sebagai isyarat habitat selamat.",
      ta: "கூட்டமாக வாழும் பூச்சி உண்ணி; இதன் மீண்டும் மீண்டும் வரும் அழைப்பை மற்ற உயிரினங்கள் பாதுகாப்பான வாழ்விடச் சமிக்ஞையாகப் பயன்படுத்துகின்றன."
    },
    identification: {
      en: "Recorded at Rifle Range Link and along forest edges. Especially valuable for a stepping-stone network because other birds treat its call as evidence that an area is safe and occupied — so a single Pin-striped Tit-babbler recording carries information for several species at once.",
      zh: "在来福枪靶场连道和森林边缘有记录。对踏脚石网络尤其有价值，因为其他鸟类将其叫声视为该区域安全且有鸟栖息的证据——因此一段纹胸鹛的录音同时为多个物种传递信息。",
      ms: "Direkodkan di Rifle Range Link dan di sepanjang pinggir hutan. Amat berharga bagi rangkaian batu loncatan kerana burung lain menganggap panggilannya sebagai bukti bahawa sesuatu kawasan itu selamat dan didiami — jadi satu rakaman sahaja membawa maklumat untuk beberapa spesies serentak.",
      ta: "ரைஃபிள் ரேஞ்ச் லிங்க் மற்றும் காட்டு விளிம்புகளில் பதிவாகியுள்ளது. படிக்கல் வலையமைப்புக்கு மிகவும் மதிப்புமிக்கது — மற்ற பறவைகள் இதன் அழைப்பை ஒரு பகுதி பாதுகாப்பானது என்பதற்கான சான்றாகக் கருதுகின்றன."
    },
    facts: {
      layer:  { en:"Understorey & forest edge", zh:"林下与森林边缘", ms:"Lapisan bawah & pinggir hutan", ta:"கீழ் அடுக்கு மற்றும் காட்டு விளிம்பு" },
      diet:   { en:"Insectivore", zh:"食虫", ms:"Pemakan serangga", ta:"பூச்சி உண்ணி" },
      where:  { en:"Rifle Range Link, forest edges", zh:"来福枪靶场连道、森林边缘", ms:"Rifle Range Link, pinggir hutan", ta:"ரைஃபிள் ரேஞ்ச் லிங்க்" },
      status: { en:"Safe-habitat signaller", zh:"栖地安全信号物种", ms:"Pemberi isyarat habitat selamat", ta:"பாதுகாப்பு சமிக்ஞை பறவை" }
    },
    recs: [
      { file:"audio/XC1087840 - Pin-striped Tit-Babbler - Mixornis gularis.mp3",
        xc:"XC1087840", type:{ en:"Contact call", zh:"联络叫声", ms:"Panggilan hubungan", ta:"தொடர்பு அழைப்பு" } },
      { file:"audio/XC937886 - Pin-striped Tit-Babbler - Mixornis gularis gularis.mp3",
        xc:"XC937886", type:{ en:"Contact call (alternate take)", zh:"联络叫声（另一版本）", ms:"Panggilan hubungan (rakaman lain)", ta:"தொடர்பு அழைப்பு (மாற்று பதிவு)" } }
    ],
    pods: ["BP-01", "BP-02", "BP-05", "BP-06"]
  },

  {
    id: "grtd",
    tags: ["sentinel"],
    photo: "images/greater-racket-tailed-drongo.jpg",
    focus: "center",
    photoCredit: "Photo: Sandeep Gangadharan, <a href=\"https://creativecommons.org/licenses/by/2.0/\" target=\"_blank\" rel=\"noopener\">CC BY 2.0</a>, via Flickr and Wikimedia Commons.",
    sci: "Dicrurus paradiseus",
    badge: { en:"Sentinel species", zh:"哨兵物种", ms:"Spesies pengawal", ta:"காவல் உயிரினம்" },
    name: { en:"Greater Racket-tailed Drongo", zh:"大盘尾", ms:"Cecawi Anting-anting", ta:"பெரிய ராக்கெட்-வால் கரிச்சான்" },
    blurb: {
      en: "A sentinel species whose calls draw other birds to flock at its location.",
      zh: "哨兵物种，其叫声会吸引其他鸟类前来聚集。",
      ms: "Spesies pengawal yang panggilannya menarik burung lain berkumpul di lokasinya.",
      ta: "இதன் அழைப்புகள் மற்ற பறவைகளை ஒன்று கூட்டும் காவல் உயிரினம்."
    },
    identification: {
      en: "Including drongo calls in the playback mix means a BioPod signals not just that one of your kind is here, but that a mixed flock is feeding here — a considerably stronger habitat cue. Drongos are also skilled vocal mimics, and their presence in a soundscape reads as an established, functioning community.",
      zh: "在播放组合中加入大盘尾的叫声，意味着生态舱传达的不只是这里有你的同类，而是这里有混合鸟群在觅食——这是强得多的栖地信号。大盘尾也是熟练的声音模仿者，它们在声景中的存在意味着一个成熟且运作良好的群落。",
      ms: "Memasukkan panggilan cecawi dalam campuran main balik bermakna BioPod memberi isyarat bukan sekadar ada spesies kamu di sini, tetapi ada kumpulan bercampur sedang makan di sini — isyarat habitat yang jauh lebih kuat. Cecawi juga peniru suara yang mahir, dan kehadirannya menandakan komuniti yang mantap.",
      ta: "ஒலிபரப்பில் கரிச்சான் அழைப்பைச் சேர்ப்பது என்பது BioPod உன் இனத்தில் ஒன்று இங்கே உள்ளது என்பதை மட்டுமல்ல, கலப்புக் கூட்டம் இங்கே இரை தேடுகிறது என்பதையும் சமிக்ஞை செய்கிறது — இது மிகவும் வலுவான சமிக்ஞை."
    },
    facts: {
      layer:  { en:"Mid to upper canopy", zh:"中上层树冠", ms:"Kanopi tengah ke atas", ta:"நடு முதல் மேல் மரக்கூரை" },
      diet:   { en:"Insects, small vertebrates", zh:"昆虫、小型脊椎动物", ms:"Serangga, vertebrata kecil", ta:"பூச்சிகள், சிறு முதுகெலும்பிகள்" },
      where:  { en:"Across forested sites", zh:"各森林地点", ms:"Merata tapak berhutan", ta:"காடுகள் முழுவதும்" },
      status: { en:"Flock leader", zh:"鸟群引导者", ms:"Ketua kumpulan", ta:"கூட்டத் தலைவர்" }
    },
    recs: [
      { file:"audio/XC1016058 - Greater Racket-tailed Drongo - Dicrurus paradiseus platurus.mp3",
        xc:"XC1016058", type:{ en:"Flock call", zh:"群体叫声", ms:"Panggilan kumpulan", ta:"கூட்டம் அழைப்பு" } },
      { file:"audio/XC1087838 - Greater Racket-tailed Drongo - Dicrurus paradiseus.mp3",
        xc:"XC1087838", type:{ en:"Flock call (alternate take)", zh:"群体叫声（另一版本）", ms:"Panggilan kumpulan (rakaman lain)", ta:"கூட்டம் அழைப்பு (மாற்று பதிவு)" } }
    ],
    pods: ["BP-01", "BP-03", "BP-06"]
  },

  {
    id: "ggl",
    tags: ["sentinel"],
    photo: "images/greater-green-leafbird.jpg",
    // tall portrait (3581×4021) — crop toward the top so the head stays in frame
    focus: "center 30%",
    photoCredit: "Photo: Nomdeploom, <a href=\"https://creativecommons.org/publicdomain/zero/1.0/\" target=\"_blank\" rel=\"noopener\">CC0 1.0</a>, via Wikimedia Commons. This is an immature bird — adult males have a black mask and throat.",
    sci: "Chloropsis sonnerati",
    badge: { en:"Sentinel species", zh:"哨兵物种", ms:"Spesies pengawal", ta:"காவல் உயிரினம்" },
    name: { en:"Greater Green Leafbird", zh:"大绿叶鹎", ms:"Daun Besar", ta:"பெரிய பச்சை இலைப்பறவை" },
    blurb: {
      en: "A vivid green canopy bird of lowland forest that joins mixed flocks, also acting as a sentinel species.",
      zh: "低地森林树冠层的鲜绿色鸟类，会加入混合鸟群，同样充当哨兵物种。",
      ms: "Burung kanopi hijau terang di hutan tanah rendah yang menyertai kumpulan bercampur, juga bertindak sebagai spesies pengawal.",
      ta: "தாழ்நில காட்டு மரக்கூரையின் பச்சை நிறப் பறவை; கலப்புக் கூட்டங்களில் சேரும், காவல் உயிரினமாகவும் செயல்படும்."
    },
    identification: {
      en: "Its presence in the soundscape reinforces the signal that a site is occupied by a healthy, established community rather than a single wandering individual. Males have a black mask and throat; females are clean-faced with a pale yellow throat. Both are canopy birds, so their calls carry further than the understorey babblers.",
      zh: "它在声景中的存在，强化了该地点由健康、成熟的群落而非单只游荡个体占据的信号。雄鸟有黑色脸罩和喉部；雌鸟脸部干净，喉部淡黄。两者都是树冠层鸟类，因此叫声比林下雅鹛传得更远。",
      ms: "Kehadirannya dalam landskap bunyi mengukuhkan isyarat bahawa sesuatu tapak didiami oleh komuniti yang sihat dan mantap, bukan seekor individu yang mengembara. Jantan mempunyai topeng dan kerongkong hitam; betina berwajah bersih dengan kerongkong kuning pucat. Kedua-duanya burung kanopi, jadi panggilannya sampai lebih jauh.",
      ta: "ஒலிச்சூழலில் இதன் இருப்பு, அந்த இடம் ஆரோக்கியமான நிலைபெற்ற சமூகத்தால் ஆக்கிரமிக்கப்பட்டுள்ளது என்ற சமிக்ஞையை வலுப்படுத்துகிறது. ஆண்களுக்குக் கருப்பு முகமூடி; பெண்கள் வெளிர் மஞ்சள் தொண்டையுடன். இரண்டும் மரக்கூரைப் பறவைகள், எனவே அழைப்புகள் தொலைவுக்குச் செல்லும்."
    },
    facts: {
      layer:  { en:"Canopy", zh:"树冠层", ms:"Kanopi", ta:"மரக்கூரை" },
      diet:   { en:"Insects, fruit, nectar", zh:"昆虫、果实、花蜜", ms:"Serangga, buah, nektar", ta:"பூச்சிகள், பழம், தேன்" },
      where:  { en:"Lowland forest canopy", zh:"低地森林树冠", ms:"Kanopi hutan tanah rendah", ta:"தாழ்நில காட்டு மரக்கூரை" },
      status: { en:"Sentinel species", zh:"哨兵物种", ms:"Spesies pengawal", ta:"காவல் உயிரினம்" }
    },
    recs: [
      { file:"audio/Greater_Green_Leafbird_Call_Type_1_KLICKAUD.mp3",
        xc:"Call type 1", type:{ en:"Contact call", zh:"联络叫声", ms:"Panggilan hubungan", ta:"தொடர்பு அழைப்பு" } }
    ],
    pods: ["BP-05"]
  }

];


/* ============================================================================
   2. PODS
   ----------------------------------------------------------------------------
   PLACEHOLDER COORDINATES — swap for Jun Yi's real site plot.
   To find lat/lng: right-click a spot in Google Maps, copy the two numbers.
   gap: 1 = highest priority, 2 = priority, 3 = secondary
   ============================================================================ */

const PODS = [
  {
    code: "BP-01", lat: 1.3436, lng: 103.7841, gap: 2,
    name: { en:"Rifle Range Link north", zh:"来福枪靶场连道北段", ms:"Rifle Range Link utara", ta:"ரைஃபிள் ரேஞ்ச் லிங்க் வடக்கு" },
    loc:  { en:"Gap 2 · Upper Peirce gene-flow barrier", zh:"缺口 2 · 上贝雅士基因流障碍", ms:"Jurang 2 · Halangan aliran gen Upper Peirce", ta:"இடைவெளி 2 · அப்பர் பியர்ஸ் மரபணு தடை" },
    species: ["stb", "pstb", "grtd"]
  },
  {
    code: "BP-02", lat: 1.3452, lng: 103.7855, gap: 2,
    name: { en:"Rifle Range Link south", zh:"来福枪靶场连道南段", ms:"Rifle Range Link selatan", ta:"ரைஃபிள் ரேஞ்ச் லிங்க் தெற்கு" },
    loc:  { en:"Gap 2 · Upper Peirce gene-flow barrier", zh:"缺口 2 · 上贝雅士基因流障碍", ms:"Jurang 2 · Halangan aliran gen Upper Peirce", ta:"இடைவெளி 2 · அப்பர் பியர்ஸ் மரபணு தடை" },
    species: ["stb", "pstb"]
  },
  {
    code: "BP-03", lat: 1.3513, lng: 103.7769, gap: 1,
    name: { en:"Rail Corridor west", zh:"铁道走廊西段", ms:"Koridor Rel barat", ta:"ரயில் வழித்தடம் மேற்கு" },
    loc:  { en:"Gap 1 · BKE crossing, BTNR to CCNR", zh:"缺口 1 · 武吉知马高速穿越处", ms:"Jurang 1 · Lintasan BKE, BTNR ke CCNR", ta:"இடைவெளி 1 · BKE கடவை" },
    species: ["cwb", "grtd"]
  },
  {
    code: "BP-04", lat: 1.3529, lng: 103.7783, gap: 1,
    name: { en:"Rail Corridor east", zh:"铁道走廊东段", ms:"Koridor Rel timur", ta:"ரயில் வழித்தடம் கிழக்கு" },
    loc:  { en:"Gap 1 · BKE crossing, BTNR to CCNR", zh:"缺口 1 · 武吉知马高速穿越处", ms:"Jurang 1 · Lintasan BKE, BTNR ke CCNR", ta:"இடைவெளி 1 · BKE கடவை" },
    species: ["cwb", "ab"]
  },
  {
    code: "BP-05", lat: 1.3768, lng: 103.8271, gap: 2,
    name: { en:"Thomson Nature Park edge", zh:"汤申自然公园边缘", ms:"Pinggir Taman Alam Thomson", ta:"தாம்சன் இயற்கைப் பூங்கா விளிம்பு" },
    loc:  { en:"Gap 3 · CCNR east to MacRitchie", zh:"缺口 3 · 中央集水区东至麦里芝", ms:"Jurang 3 · CCNR timur ke MacRitchie", ta:"இடைவெளி 3 · CCNR கிழக்கு முதல் மெக்ரிச்சி" },
    species: ["ab", "ggl", "pstb"]
  },
  {
    code: "BP-06", lat: 1.3489, lng: 103.7615, gap: 3,
    name: { en:"Bukit Batok Nature Park link", zh:"武吉巴督自然公园连道", ms:"Pautan Taman Alam Bukit Batok", ta:"புக்கிட் பாத்தோக் இயற்கைப் பூங்கா இணைப்பு" },
    loc:  { en:"Gap 4 · Bukit Batok NP to BTNR", zh:"缺口 4 · 武吉巴督自然公园至武吉知马", ms:"Jurang 4 · Taman Alam Bukit Batok ke BTNR", ta:"இடைவெளி 4 · புக்கிட் பாத்தோக் முதல் BTNR" },
    species: ["pstb", "grtd"]
  }
];


/* ============================================================================
   3. PLANTS — the native micro-garden
   ============================================================================ */

const PLANTS = [
  {
    sci: "Ixora congesta",
    tier: { en:"Shrub 0.5–2 m", zh:"灌木 0.5–2 米", ms:"Renek 0.5–2 m", ta:"புதர் 0.5–2 மீ" },
    name: { en:"Jungle Flame", zh:"龙船花", ms:"Bunga Jarum Hutan", ta:"காட்டு இக்சோரா" },
    text: {
      en: "Nectar source that attracts sunbirds. Dense branching occupies the critical understorey layer used by both isolated babblers, providing arthropod foraging substrate and escape-cover perching.",
      zh: "吸引太阳鸟的蜜源。茂密的分枝占据两种基因隔离雅鹛所使用的关键林下层，提供节肢动物觅食基质和躲避栖枝。",
      ms: "Sumber nektar yang menarik burung kelicap. Percabangan tebal menduduki lapisan bawah kritikal yang digunakan oleh kedua-dua burung rimba terpencil, menyediakan tempat mencari artropod dan tenggeran perlindungan.",
      ta: "தேன் சிட்டுகளை ஈர்க்கும் தேன் மூலம். அடர்ந்த கிளைகள் இரு தனிமைப்பட்ட பபுள்ளர்களும் பயன்படுத்தும் முக்கிய அடுக்கை நிரப்புகின்றன."
    }
  },
  {
    sci: "Curculigo capitulata",
    tier: { en:"Ground & low understorey", zh:"地面与低层林下", ms:"Tanah & lapisan bawah rendah", ta:"தரை மற்றும் தாழ் அடுக்கு" },
    name: { en:"Palm Grass", zh:"大叶仙茅", ms:"Rumput Palma", ta:"பாம் கிராஸ்" },
    text: {
      en: "Large pleated leaves create the damp, shaded leaf-litter conditions ground-foraging Short-tailed Babblers depend on. We originally proposed Heliconia for this role, but swapped it: Curculigo does the same job and is genuinely native to Singapore's forest understorey. Common, easy to source, no conservation concerns.",
      zh: "宽大的褶皱叶片营造出潮湿、遮荫的落叶层环境，正是地面觅食的短尾雅鹛所依赖的。我们原本提议使用赫蕉，后来更换：大叶仙茅功能相同，而且是新加坡森林下层真正的本地物种。常见、易于取得，无保育顾虑。",
      ms: "Daun berlipat yang besar mencipta keadaan sampah daun yang lembap dan teduh, yang diperlukan oleh Rimba Ekor Pendek untuk mencari makan di tanah. Kami asalnya mencadangkan Heliconia untuk peranan ini, tetapi menukarnya: Curculigo melakukan kerja yang sama dan benar-benar asli kepada lapisan bawah hutan Singapura. Biasa, mudah diperoleh, tiada kebimbangan pemuliharaan.",
      ta: "பெரிய மடிப்பு இலைகள் ஈரமான, நிழலான இலைக் குப்பை நிலைமைகளை உருவாக்குகின்றன — தரையில் இரை தேடும் குறுவால் பபுள்ளருக்கு இது தேவை. முதலில் ஹெலிகோனியாவை முன்மொழிந்தோம், பின்னர் மாற்றினோம்: குர்குலிகோ அதே வேலையைச் செய்கிறது, மேலும் இது சிங்கப்பூர் காட்டின் உண்மையான உள்நாட்டுத் தாவரம்."
    }
  },
  {
    sci: "Melastoma malabathricum",
    tier: { en:"Shrub 0.5–2 m", zh:"灌木 0.5–2 米", ms:"Renek 0.5–2 m", ta:"புதர் 0.5–2 மீ" },
    name: { en:"Singapore Rhododendron", zh:"野牡丹", ms:"Senduduk", ta:"சிங்கப்பூர் ரோடோடென்ட்ரான்" },
    text: {
      en: "Native fruiting shrub feeding both frugivorous and insectivorous species. Readily available through NParks' free plant distribution programme.",
      zh: "本地结果灌木，为食果和食虫物种提供食物。可通过国家公园局的免费植物分发计划轻松获得。",
      ms: "Pokok renek berbuah asli yang memberi makan kepada spesies pemakan buah dan serangga. Mudah diperoleh melalui program pengedaran tumbuhan percuma NParks.",
      ta: "பழம் தரும் உள்நாட்டுப் புதர் — பழம் மற்றும் பூச்சி உண்ணிகளுக்கு உணவு. NParks இலவச தாவர விநியோகத் திட்டம் மூலம் எளிதில் கிடைக்கும்."
    }
  },
  {
    sci: "Ficus villosa",
    tier: { en:"Climbing 2–5 m", zh:"攀缘 2–5 米", ms:"Memanjat 2–5 m", ta:"ஏறும் 2–5 மீ" },
    name: { en:"Shaggy-leaved Fig", zh:"毛叶榕", ms:"Ara Berbulu", ta:"முடி இலை அத்தி" },
    text: {
      en: "Listed by NParks as native to Singapore — an ornamental-leaved climber suited to shallow media. Its climbing habit greens the pod structure itself. We originally proposed Ficus pumila, which fills the same role but is native to subtropical China and Japan rather than here. Ficus punctata is a second native option if villosa proves hard to source.",
      zh: "国家公园局将其列为新加坡本地物种——一种叶片具观赏性、适合浅层基质的攀缘植物。其攀缘习性使生态舱结构本身绿化。我们原本提议薜荔，它功能相同，但原产于亚热带中国与日本，而非本地。若毛叶榕难以取得，斑叶榕是另一个本地选项。",
      ms: "Disenaraikan oleh NParks sebagai asli kepada Singapura — pemanjat berdaun hiasan yang sesuai untuk media cetek. Sifat memanjatnya menghijaukan struktur pod itu sendiri. Kami asalnya mencadangkan Ficus pumila, yang memainkan peranan sama tetapi asli kepada China dan Jepun subtropika, bukan di sini. Ficus punctata ialah pilihan asli kedua jika villosa sukar diperoleh.",
      ta: "NParks இதை சிங்கப்பூரின் உள்நாட்டுத் தாவரமாகப் பட்டியலிடுகிறது — அலங்கார இலைகளுடன், ஆழமற்ற மண்ணுக்கு ஏற்ற ஏறும் தாவரம். ஏறும் தன்மை பாட் அமைப்பையே பசுமையாக்குகிறது. முதலில் Ficus pumila-வை முன்மொழிந்தோம்; அது அதே வேலையைச் செய்தாலும் சீனா, ஜப்பானைச் சேர்ந்தது, இங்குள்ளது அல்ல."
    }
  },
  {
    sci: "Nephrolepis biserrata · Scleria ciliaris · Mapania cuspidata",
    tier: { en:"Ground layer 0–1 m", zh:"地被层 0–1 米", ms:"Lapisan tanah 0–1 m", ta:"தரை அடுக்கு 0–1 மீ" },
    name: { en:"Giant Sword Fern & native sedges", zh:"长叶肾蕨与本地莎草", ms:"Paku Pedang Gergasi & sedge asli", ta:"பெரிய வாள் ஃபெர்ன் மற்றும் கோரை" },
    text: {
      en: "The Giant Sword Fern is a common native fern with secure conservation status, sold by local nurseries. It holds ground-layer moisture and shelters the soil invertebrates babblers feed on. Paired with two native forest-floor sedges: Scleria ciliaris, and Mapania cuspidata where available — the latter is listed locally as Vulnerable, so it needs checking through NParks' Native Plant Centre rather than sourcing in bulk. This replaces Philydrum, which is a marsh plant needing standing water rather than a forest-floor species.",
      zh: "长叶肾蕨是常见的本地蕨类，保育状况稳定，本地苗圃有售。它保持地表层湿度，并为雅鹛取食的土壤无脊椎动物提供遮蔽。搭配两种本地林地莎草：Scleria ciliaris，以及在可取得时使用 Mapania cuspidata——后者在本地被列为易危，因此需透过国家公园局的本地植物中心确认，而非大量采购。此组合取代了毛药花，后者是需要积水的沼泽植物，而非林地物种。",
      ms: "Paku Pedang Gergasi ialah paku asli yang biasa dengan status pemuliharaan selamat, dijual oleh nurseri tempatan. Ia mengekalkan kelembapan lapisan tanah dan melindungi invertebrata tanah yang dimakan burung rimba. Dipasangkan dengan dua sedge lantai hutan asli: Scleria ciliaris, dan Mapania cuspidata jika ada — yang kedua disenaraikan sebagai Terancam di sini, jadi perlu disemak melalui Pusat Tumbuhan Asli NParks. Ini menggantikan Philydrum, iaitu tumbuhan paya yang memerlukan air bertakung, bukan spesies lantai hutan.",
      ta: "பெரிய வாள் ஃபெர்ன் என்பது பாதுகாப்பான நிலையில் உள்ள பொதுவான உள்நாட்டு ஃபெர்ன்; உள்ளூர் நாற்றங்கால்களில் கிடைக்கும். இது தரை ஈரப்பதத்தைத் தக்கவைத்து, பபுள்ளர்கள் உண்ணும் மண் உயிரினங்களுக்கு மறைவு தருகிறது. இரு உள்நாட்டு காட்டுத் தரை கோரைகளுடன் இணைக்கப்படுகிறது: Scleria ciliaris, மற்றும் கிடைக்கும்போது Mapania cuspidata — பிந்தையது உள்ளூரில் பாதிக்கப்படக்கூடியதாகப் பட்டியலிடப்பட்டுள்ளது, எனவே NParks உள்நாட்டுத் தாவர மையம் வழியாகச் சரிபார்க்க வேண்டும்."
    }
  },
  {
    sci: "",
    tier: { en:"Why it works", zh:"原理", ms:"Mengapa ia berkesan", ta:"ஏன் வேலை செய்கிறது" },
    name: { en:"Insects arrive on their own", zh:"昆虫自然到来", ms:"Serangga datang sendiri", ta:"பூச்சிகள் தாமாகவே வரும்" },
    text: {
      en: "Arthropod biomass rises naturally with native plant diversity and leaf-litter depth. The food base for all target babblers builds itself — no direct insect management needed.",
      zh: "节肢动物生物量随本地植物多样性和落叶层厚度自然增加。所有目标雅鹛的食物基础会自行建立——无需直接的昆虫管理。",
      ms: "Biojisim artropod meningkat secara semula jadi dengan kepelbagaian tumbuhan asli dan kedalaman sampah daun. Asas makanan terbina dengan sendirinya.",
      ta: "உள்நாட்டுத் தாவர பன்முகத்தன்மையுடன் பூச்சிகளின் எண்ணிக்கை இயற்கையாக உயரும். உணவுத் தளம் தானாகவே உருவாகும்."
    }
  }
];


/* ============================================================================
   4. DEMO SIGHTINGS — clearly fake, shown in the "recent sightings" list
   ============================================================================ */

const DEMO = [
  { sp:"pstb", pod:"BP-02", n:3, behav:"foraging, calling", time:"07:12" },
  { sp:"grtd", pod:"BP-01", n:1, behav:"perching",          time:"06:58" },
  { sp:"ab",   pod:"BP-05", n:1, behav:"in the planting",   time:"18:40" },
  { sp:"cwb",  pod:"BP-03", n:2, behav:"calling",           time:"07:25" },
  { sp:"stb",  pod:"BP-01", n:1, behav:"foraging",          time:"06:45" }
];


/* ============================================================================
   5. TRANSLATIONS
   ----------------------------------------------------------------------------
   English is read automatically from index.html — you don't list it here.
   NOTE: drafted by AI. Have a fluent speaker check the Malay and Tamil.
   ============================================================================ */

const T = {

  zh: {
    "skip":"跳至内容",
    "lang.label":"语言",
    "nav.listen":"聆听","nav.problem":"问题","nav.solution":"运作方式","nav.map":"生态舱地图",
    "nav.species":"鸟类与叫声","nav.bioscore":"生态评分","nav.data":"我们的数据","nav.cta":"记录目击",
    "hero.eyebrow":"新加坡绿色发展蓝图 2030 · 自然城市",
    "hero.title":"新加坡的森林鸟类被<em>困在</em>相距 1.6 公里之处。",
    "hero.lede":"地图上我们的公园看似彼此相连。但对短尾雅鹛而言并非如此。<strong>生态舱走廊网络</strong>运用声音、本地植栽，以及那些本就在公园连道上行走的人们，重新打开森林鸟类已不再使用的路径。",
    "hero.cta1":"先聆听","hero.cta2":"探索生态舱地图",
    "hero.live.title":"聆听走廊","hero.live.sub":"来自来福枪靶场连道试点站的环境音",
    "hero.live.note":"请戴上耳机。您听到的，是这些森林走廊今天声音的一小部分，也是它们变得更安静时可能失去的东西。",
    "audio.missing":"音频文件尚未添加",
    "stat.1":"中央集水区被切割成的子区块数量",
    "stat.2":"遗传多样性低于完整婆罗洲森林的倍数",
    "stat.3":"分隔两个不再杂交的雅鹛族群的距离",
    "stat.4":"每个生态舱的估计硬件成本",

    "listen.tag":"森林疗愈","listen.title":"健康的森林对人也有益",
    "listen.lede":"我们通常从保护野生动物与生态系统的角度谈保育。但还有另一个关心森林的理由：自然声景也能促进我们的健康。<br><br>当一条森林走廊失去鸟鸣，我们失去的不只是生态系统的一部分，也失去了人们行经其中时所体验到的部分自然声景。",
    "listen.now.tag":"今天的走廊","listen.now.title":"主要是车流噪音",
    "listen.now.p":"道路噪音主导 50–500 赫兹频段。这会掩盖森林鸟类用于沟通的频率，也与我们自身压力反应特别敏感的频段重叠。",
    "listen.now.track":"公园连道，正午","listen.now.sub":"人为声景",
    "listen.future.tag":"复原后的走廊","listen.future.title":"一条运作中的走廊该有的声音",
    "listen.future.p":"跨越宽广频段的层叠鸟鸣。这是生态舱在晨昏时段播放的内容，也是我们希望真实鸟类终有一天能自行发出的声音。",
    "listen.future.track":"森林内部，破晓","listen.future.sub":"自然声景",
    "listen.ev.title":"研究显示：",
    "listen.ev1.fig":"251 个地点","listen.ev1.title":"鸟鸣降低压力",
    "listen.ev1.p":"一项涵盖美国 66 座国家公园 251 个地点的综合研究发现，自然声音能改善健康指标、提升正向情绪，并降低压力与烦躁感。其中鸟类声音与压力降低特别相关；流水声则有助于情绪调节。",
    "listen.ev2.fig":"恢复更快","listen.ev2.title":"自然声音有帮助，即使是录音",
    "listen.ev2.p":"在一项研究中，40 名受试者先经由心算任务承受压力，随后分别聆听自然声音或道路车流噪音。<br><br>测量交感神经激活程度的皮肤电反应，在聆听自然声音时恢复得更快。<br><br>值得注意的是，受试者聆听的是录音，而非身处真实的森林。",
    "listen.ev3.fig":"森林医学","listen.ev3.title":"森林浴研究",
    "listen.ev3.p":"关于<em>森林浴</em>的研究已报告血压下降、皮质醇降低、副交感神经活性提升与情绪改善等效果。<br><br>这些研究已发展成如今所称的森林医学。",
    "listen.sg.title":"新加坡已在关注自然与健康",
    "listen.sg.p1":"国家公园局正朝<strong>2030 年设立 30 座疗愈花园</strong>迈进。这些花园经科学规划，以调动包括听觉在内的不同感官。<br><br>国家公园局委托的四项实证研究也发现，都市自然与新加坡民众的健康及福祉之间存在关联。其中一项研究发现，白天造访公园的人当晚的压力低于未造访者。",
    "listen.sg.p2":"新加坡国立大学的心智科学中心，也在本地雨林中开办疗愈性正念漫步课程。<br><br>因此，亲近自然的健康益处在本地已获认可。较少被注意到的，是当一条森林走廊变得安静许多、失去大部分自然声景时会发生什么。",
    "listen.sg.p3":"这是我们设计生态舱的另一个理由。<br><br>复原声景既可能帮助重新连接雅鹛族群，也能让公园连道成为更令人愉悦、更具疗愈感的散步场所。",

    "problem.tag":"问题","problem.title":"新加坡的森林鸟类正在被孤立",
    "problem.lede":"新加坡已失去超过 90% 的原始森林。剩下的由多片较小的森林区域组成，而生活其中的部分鸟类已不再在这些碎片之间移动。",
    "problem.1.title":"栖地已被分割成较小的区域",
    "problem.1.p1":"中央集水区自然保护区是新加坡最大的自然保护区，面积 2,880 公顷。然而，它已不再是一片连续的森林。<br><br>水库、高尔夫球场、高速公路、射击场和道路将它分割成<b>24 个独立的子区块</b>。",
    "problem.1.p2":"武吉知马高速公路在 1980 年代将武吉知马自然保护区与中央集水区分隔开来。<br><br>耗资 1,700 万新元的 Eco-Link@BKE 于 2013 年建成，以重新连接两座保护区。然而，它主要是为穿山甲、麝香猫和鼷鹿等地栖哺乳动物设计的。目前没有全面数据证实林下森林鸟类会使用它。",
    "problem.2.title":"这种分隔可在基因中看见",
    "problem.2.p1":"一项针对<b>六种鸣禽共 218 只个体</b>的全基因组研究发现，短尾雅鹛和栗翅雅鹛已在中央集水区内部形成两个基因上截然不同的族群。<br><br>这两个族群相距不到 1.6 公里。",
    "problem.2.stat":"南部族群被局限在仅 <b>483 公顷</b>的范围内。它已出现近亲繁殖的迹象，局部灭绝风险较高。",
    "problem.2.p2":"研究人员也指出，一个物种一旦从某地消失，若附近没有来源族群，即使栖地恢复适宜，它也可能无法回来。",
    "problem.3.title":"噪音使这段距离更难跨越",
    "problem.3.p1":"森林鸟类在决定是否穿越某地时会依赖声音。联络叫声、鸟群活动和周遭声景，能提供该地是否有同类栖息、是否安全的信息。<br><br>在新加坡，道路噪音集中在 <b>50–500 赫兹</b>，与本地森林鸟类用于沟通的频率重叠。",
    "problem.3.p2":"森林碎片之间的部分公园连道路段，以交通和施工噪音为主，而非鸟鸣。<br><br>对一只正在决定是否穿越的雅鹛而言，听起来空无一物的区域，可能更难被辨认为安全的栖地。",

    "sol.tag":"解决方案","sol.title":"生态舱走廊网络",
    "sol.lede":"BioPod 代表 <strong>Portable Ornithological Device</strong>（便携式鸟类装置）。它们是太阳能供电的生态装置，沿既有公园连道路线以约 100–150 米的间隔设置。<br><br>设计的用意，是让每个生态舱都足够接近下一个，使鸟类能听见并看见走廊的下一段。<br><br>它们并非目的地，而是帮助连接森林碎片的踏脚石。",
    "sol.1.title":"1 · 声学启动",
    "sol.1.p":"由 ESP32 微控制器驱动的防水扬声器，在自然活动时段播放经查证的本地联络叫声。",
    "sol.1.li1":"<b>时段：</b>06:00–08:00 与 18:00–20:00，采用不定间隔而非连续循环",
    "sol.1.li2":"<b>音量：</b>距离 1 米处 65–75 分贝，即自然鸣叫音量",
    "sol.1.li3":"<b>方向：</b>朝向邻近植被，而非步道",
    "sol.1.li4":"<b>范围：</b>至森林边缘 15–30 米",
    "sol.1.li5":"<b>电力：</b>5 瓦太阳能板与 18650 锂电池组，无日照时可维持 3–5 天",
    "sol.2.title":"2 · 本地微型花园",
    "sol.2.p":"每个生态舱周围有 5–10 平方米的本地植栽区，让被声音吸引而来的鸟类真正找到食物与遮蔽。若无此设计，声音本身将成为生态陷阱。",
    "sol.2.li1":"<b>结构：</b>三层结构——地被、灌木（0.5–2 米）、小型树冠（3–5 米）",
    "sol.2.li2":"<b>声学：</b>茂密植被可衰减交通噪音 3–5 分贝",
    "sol.2.li3":"<b>微气候：</b>覆盖物、苔藓与落叶重现凉爽湿润的林下条件",
    "sol.2.li4":"<b>气味：</b>分解中的落叶与本地植物挥发性有机物产生森林气味特征",
    "sol.2.li5":"<b>安全：</b>茂密的低矮灌木提供躲避空中掠食者的遮蔽",
    "sol.3.title":"3 · 公民科学二维码循环",
    "sol.3.p":"每个生态舱都会设有防水二维码面板。<br><br>无需应用程序或帐号，记录一次目击应可在 30 秒内完成。慢跑者、骑行者和遛狗人士都能在途中贡献观察记录。",
    "sol.3.li1":"<b>记录：</b>物种、数量与行为，即时标示于公开地图",
    "sol.3.li2":"<b>聆听：</b>提供英语、华语、马来语和淡米尔语的声音导览",
    "sol.3.li3":"<b>追踪：</b>每周 0–100 的走廊生态评分",
    "sol.3.li4":"<b>贡献：</b>记录格式对接国家公园局 SGBioAtlas 资料架构",
    "ethics.title":"为什么我们只使用联络叫声",
    "ethics.p":"我们不会播放领域或求偶叫声。<br><br>这类叫声可能造成野生鸟类紧迫、激烈的搜寻行为和能量耗损。<br><br>生态舱改用联络与群体叫声。这些叫声传达附近有同类存在，却不带领域播放所伴随的风险。<br><br>此做法遵循美国观鸟协会的播放伦理准则。国家公园局经验丰富的猛禽观察者与鸟类专家 <strong>Jacky Soh</strong>，以及我们咨询的国家公园局生态学家与都市重新设计专家小组，也各自独立提出了相同建议。",

    "map.tag":"生态舱地图","map.title":"找到生态舱，查看曾在该处记录到的鸟类",
    "map.lede":"将鼠标移到任一生态舱上可查看概览。点击即可看到该处记录的所有物种及其叫声。生态舱设置于四个优先破碎化缺口，透过叠合 Cros 等人（2020）的基因流障碍图、国家公园局公园连道图层与 eBird 新加坡密度数据筛选而出。",
    "map.hint":"移入查看概览 · 点击查看完整物种资料 · 先点击地图再滚动以缩放",
    "map.leg1":"最高优先缺口","map.leg2":"优先缺口","map.leg3":"次要缺口","map.leg4":"生态舱地点",
    "map.podsTitle":"所有试点生态舱",

    "sp.tag":"鸟类与叫声","sp.title":"我们正在唤回谁",
    "sp.lede":"四种根据文献选定的目标物种，加上两种能吸引混合鸟群的哨兵物种。点选任一鸟类可查看完整资料、录音，以及曾出现该鸟的生态舱。",
    "sp.f.all":"所有物种","sp.f.target":"目标物种","sp.f.isolated":"基因隔离","sp.f.sentinel":"哨兵物种",
    "sp.more":"查看完整资料",

    "pl.tag":"植栽","pl.title":"叫声吸引鸟类前来，而栖地才是让它们留下的理由。",
    "pl.lede":"我们咨询的两个专家群体都提出同一点：栖地品质是基础，声音是诱因。鸟类可能因叫声而前来探查，但只有在食物、遮蔽和保护稳定存在时，它才会持续使用这条走廊。",
    "pl.t3":"攀缘／小型树冠——2 至 5 米","pl.t3s":"毛叶榕攀附于舱体骨架或棚架",
    "pl.t2":"灌木层——0.5 至 2 米","pl.t2s":"龙船花与野牡丹——雅鹛的关键层",
    "pl.t1":"地被层——0 至 1 米","pl.t1s":"大叶仙茅、长叶肾蕨与本地莎草，保持湿度与落叶层",

    "bs.tag":"走廊健康","bs.title":"走廊生态评分",
    "bs.lede":"每周 0–100 的指数，衡量各走廊路段的声学与实际观测生物多样性丰富度，资料来自社区目击记录与被动监测。它把缓慢的生态过程转化为慢跑者也能看见变化的东西。",
    "bs.card.title":"来福枪靶场连道路段","bs.card.sub":"2026 年第 30 周 · 部署以来上升 9 分",
    "bs.trend.title":"走廊复苏的十二周","bs.trend.sub":"试点生态舱启用以来的每周生态评分",
    "bs.m1":"已记录目击数","bs.m2":"侦测到的物种数","bs.m3":"生态评分变化","bs.m4":"监测周数",
    "bs.metrics.title":"实际测量的项目",
    "bs.metrics.lede":"国家公园局生态学家小组明确指出，仅计算鸟类目击数并不足够。因此生态评分融合了他们建议的数项指标：",
    "bs.i1.t":"物种多样性","bs.i1.p":"每个生态舱随时间记录到多少不同物种，而非有多少只鸟。",
    "bs.i2.t":"觅食活动","bs.i2.p":"鸟类是在微型花园中进食，还是仅仅路过——这是判断它是栖地还是装饰的检验。",
    "bs.i3.t":"节点间移动","bs.i3.p":"透过 eBird 与 SGBioAtlas 群集分析侦测。这是最直接对应基因隔离问题的指标。",

    "log.tag":"公民科学","log.title":"您的目击可以成为有用的数据",
    "log.lede":"大约只需 20 秒。无需应用程序，也无需帐号。<br><br>每一笔目击记录，都帮助研究人员了解森林鸟类是否开始重新使用这些走廊。",
    "log.f.pod":"哪一个生态舱？ <span class=\"hint\">印在您扫描的面板上</span>",
    "log.f.species":"您看到或听到了什么？","log.f.count":"数量？","log.f.when":"什么时候？",
    "log.f.behaviour":"它在做什么？ <span class=\"hint\">可复选</span>",
    "log.f.notes":"还有其他吗？ <span class=\"hint\">选填</span>",
    "log.f.photo":"添加照片 <span class=\"hint\">选填——有助于确认物种</span>",
    "log.f.submit":"提交目击记录",
    "log.f.privacy":"我们收集生态舱编号、物种、数量、时间，以及您选择填写的备注或照片。我们不收集您的姓名、电邮或精确位置。请参阅<a href=\"#data\">您的数据如何被使用</a>。",
    "log.recent.title":"此走廊的近期目击","log.recent.sub":"示范记录——您的记录将显示在最上方",
    "log.ok":"谢谢——目击已记录。","log.err":"请先选择生态舱和物种。",
    "log.selectPod":"选择生态舱…","log.selectSpecies":"选择物种…","log.other":"其他鸟类","log.unsure":"不确定——只听到声音",
    "behav.foraging":"觅食","behav.perching":"停栖","behav.calling":"鸣叫","behav.flying":"飞过","behav.planting":"在植栽中",

    "end.tag":"结语","end.title":"两个族群，相距 1.6 公里，而它们之间只隔着一段声音",
    "end.lede":"我们以邀请您聆听开始这个网页。<br><br>现在，您了解了那段声音为何重要、这些森林走廊发生了什么变化，以及生态舱提案想要达成什么。",
    "end.r1.t":"为了鸟类","end.r1.p":"同一座保护区内的两个雅鹛族群已停止杂交。一串听得见、有植栽的踏脚石，给了它们穿越的理由与路径。",
    "end.r2.t":"为了公众","end.r2.p":"一条听起来充满生机的走廊，对行经其中的人有可量测的益处。复原鸟鸣既是生态介入，也是健康介入。",
    "end.r3.t":"为了科学","end.r3.p":"每一次扫描、每一笔目击记录，都在建立研究人员判断走廊介入是否真正奏效所需的高解析度数据集。",
    "end.closer.title":"再听一次",
    "end.closer.p":"与您在页面开头听到的是同一段录音。<br><br>现在，您更了解正在失去什么、它为何重要，以及我们提议如何应对。",
    "end.closer.track":"复原后的走廊","end.closer.sub":"我们正在努力的方向",
    "end.closer.cta1":"记录目击","end.closer.cta2":"寻找最近的生态舱",

    "data.tag":"我们的数据","data.title":"您的目击记录会怎么样？",
    "data.lede":"每一笔目击都会成为走廊上鸟类活动的地理参照、带时间戳的记录。<br><br>这些详细记录旨在协助评估走廊介入措施是否奏效，这也正是 Cros 等人（2020）的作者指出的有用数据类型。",
    "bs.demo":"<strong>示意数据。</strong>此处显示的生态评分展示的是生态舱部署后该指数的变化方式。这些并非真实观测数据。",
    "data.1.t":"资料去向",
    "data.1.p1":"生态舱记录的格式对接 <a href=\"https://biome.nparks.gov.sg\" target=\"_blank\" rel=\"noopener\">SGBioAtlas</a> 既有的资料架构，这是国家公园局的众包生物多样性平台，与全国 BIOME 资料库整合。",
    "data.1.p2":"该平台已有活跃的志工社群，花园鸟类调查活动自 2015 年以来已吸引超过 400 名参与者。生态舱融入这个既有文化，而非与之竞争。",
    "data.2.t":"研究人员与规划者能用它做什么",
    "data.2.l1":"侦测目标森林物种是否开始出现在生态舱地点",
    "data.2.l2":"追踪各走廊路段的物种多样性是否在数月至数年间改善",
    "data.2.l3":"比较设有生态舱的路段与未处理的对照路段",
    "data.2.l4":"辨识哪些公园连道路段在生态上确实发挥功能、哪些没有——这是市区重建局与国家公园局在规划未来绿色连结时可用的证据",
    "data.2.l5":"将移动数据用于 Cros 等人未解答的基因流问题",
    "disc.title":"在依据本网站任何内容之前，请先阅读",
    "disc.p1":"<strong>这是一项学生专题。</strong>生态舱走廊网络由六名学生为 BL6131 应用生物学永续发展专题所设计。它是一项提案与原型，而非已部署的国家公园局计划。",
    "disc.p2":"<strong>我们与国家公园局无隶属关系。</strong>我们咨询了一位经验丰富的国家公园局猛禽观察者，以及一个由国家公园局生态学家和都市重新设计专家组成的小组，他们的建议形塑了此设计——但两者皆未为本专题背书，也没有资料共享协议。上述 SGBioAtlas 整合是一条拟议途径，而非既有安排。",
    "disc.p3":"<strong>此处显示的目击数据与生态评分数字仅供示意。</strong>它们展示系统部署后的运作方式，并非真实观测。聆听走廊面板播放的是参考录音，而非实时串流。",
    "disc.p4":"<strong>鸟类福祉。</strong>此处所述的所有播放皆仅使用联络与群体叫声，于晨昏时段以自然音量播放。若您自行使用叫声播放，请遵循美国观鸟协会的伦理准则——对野生鸟类播放领域鸣唱会造成真实的紧迫。",
    "disc.p5":"<strong>录音。</strong>本网站的鸟类叫声来自 Xeno-Canto 档案库，版权仍属原录音者所有，依其各自的创用 CC 授权使用。每段录音均标示编目号。",
    "refs.title":"资料来源",
    "foot.blurb":"透过声学复育、本地植栽与公民科学，重新连接新加坡碎片化的森林鸟类族群。",
    "foot.explore":"探索","foot.take":"参与","foot.dataUse":"我们如何使用数据",
    "foot.legal":"一项符合新加坡绿色发展蓝图 2030 自然城市目标的学生专题。与国家公园局无隶属关系，亦未获其背书。鸟类录音版权仍属原录音者所有。",
    "d.id":"辨识特征","d.facts":"重点资料","d.sounds":"叫声","d.pods":"曾记录于",
    "d.layer":"活动层","d.diet":"食性","d.where":"分布","d.status":"状态",
    "d.close":"关闭","d.viewPod":"在地图上查看"
  },

  ms: {
    "skip":"Langkau ke kandungan",
    "lang.label":"Bahasa",
    "nav.listen":"Dengar","nav.problem":"Masalah","nav.solution":"Cara Ia Berfungsi","nav.map":"Peta Pod",
    "nav.species":"Burung & Panggilan","nav.bioscore":"BioScore","nav.data":"Data Kami","nav.cta":"Lapor penemuan",
    "hero.eyebrow":"Pelan Hijau SG 2030 · Bandar dalam Alam Semula Jadi",
    "hero.title":"Burung hutan Singapura <em>terkandas</em> 1.6 km antara satu sama lain.",
    "hero.lede":"Taman kita kelihatan bersambung di atas peta. Bagi Rimba Ekor Pendek, ia tidak. <strong>Rangkaian Koridor BioPod</strong> menggunakan bunyi, penanaman tumbuhan asli dan orang ramai yang sedia berjalan di Rangkaian Penghubung Taman untuk membuka semula laluan yang telah ditinggalkan oleh burung hutan kita.",
    "hero.cta1":"Dengar dahulu","hero.cta2":"Terokai peta pod",
    "hero.live.title":"Dengar koridor","hero.live.sub":"Bunyi ambien dari tapak perintis Rifle Range Link",
    "hero.live.note":"Pakai fon kepala anda. Apa yang anda dengar ialah sebahagian kecil daripada bunyi koridor hutan ini hari ini, dan apa yang mungkin hilang jika ia menjadi lebih sunyi.",
    "audio.missing":"Fail audio belum ditambah",
    "stat.1":"sub-petak hasil pemecahan Kawasan Tadahan Tengah",
    "stat.2":"kepelbagaian genetik lebih rendah berbanding hutan Borneo yang utuh",
    "stat.3":"memisahkan dua populasi rimba yang tidak lagi mengawan",
    "stat.4":"anggaran kos perkakasan bagi setiap pod",

    "listen.tag":"Terapi Hutan","listen.title":"Hutan yang sihat turut memberi manfaat kepada manusia",
    "listen.lede":"Kita biasanya bercakap tentang pemuliharaan dari segi melindungi hidupan liar dan ekosistem. Tetapi ada sebab lain untuk mengambil berat tentang hutan: landskap bunyi semula jadi juga boleh memberi manfaat kepada kesihatan kita.<br><br>Apabila koridor hutan kehilangan kicauan burungnya, bukan sahaja kita kehilangan sebahagian daripada ekosistem, tetapi kita juga kehilangan sebahagian daripada landskap bunyi semula jadi yang dialami orang ramai ketika berjalan melaluinya.",
    "listen.now.tag":"Koridor hari ini","listen.now.title":"Kebanyakannya bunyi lalu lintas",
    "listen.now.p":"Bunyi jalan raya mendominasi julat frekuensi 50–500 Hz. Ini boleh menutupi frekuensi yang digunakan burung hutan untuk berkomunikasi. Ia juga bertindih dengan julat frekuensi yang amat memberi kesan kepada tindak balas tekanan kita sendiri.",
    "listen.now.track":"Penghubung Taman, tengah hari","listen.now.sub":"Landskap bunyi antropogenik",
    "listen.future.tag":"Koridor yang dipulihkan","listen.future.title":"Bunyi koridor yang benar-benar berfungsi",
    "listen.future.p":"Kicauan burung berlapis merentasi julat frekuensi yang luas. Inilah yang disiarkan BioPod pada waktu subuh dan senja, dan apa yang kami harap akan disiarkan sendiri oleh burung sebenar suatu hari nanti.",
    "listen.future.track":"Pedalaman hutan, subuh","listen.future.sub":"Landskap bunyi semula jadi",
    "listen.ev.title":"Kajian menunjukkan:",
    "listen.ev1.fig":"251 tapak","listen.ev1.title":"Kicauan burung mengurangkan tekanan",
    "listen.ev1.p":"Sintesis merentasi 251 tapak di 66 taman negara AS mendapati bunyi semula jadi memperbaiki hasil kesihatan, meningkatkan emosi positif, dan mengurangkan tekanan serta rasa terganggu. Bunyi burung khususnya dikaitkan dengan pengurangan tekanan; bunyi air mengalir membantu mengawal emosi.",
    "listen.ev2.fig":"Pulih lebih cepat","listen.ev2.title":"Bunyi alam membantu, walaupun dirakam",
    "listen.ev2.p":"Dalam satu kajian, 40 peserta mula-mula diberi tekanan menggunakan tugasan kira-kira mental. Mereka kemudian didedahkan kepada bunyi alam atau bunyi lalu lintas jalan raya.<br><br>Kekonduksian kulit mereka, yang mengukur rangsangan sistem saraf simpatetik, kembali normal dengan lebih cepat apabila mendengar bunyi alam.<br><br>Yang penting, peserta mendengar rakaman dan bukannya berada di dalam hutan sebenar.",
    "listen.ev3.fig":"Perubatan hutan","listen.ev3.title":"Kajian tentang mandi hutan",
    "listen.ev3.p":"Kajian tentang <em>shinrin-yoku</em>, atau mandi hutan, telah melaporkan kesan termasuk tekanan darah yang lebih rendah, kortisol yang lebih rendah, peningkatan aktiviti parasimpatetik dan mood yang lebih baik.<br><br>Kajian ini telah berkembang menjadi apa yang kini dikenali sebagai perubatan hutan.",
    "listen.sg.title":"Singapura sudah pun meneliti alam dan kesihatan",
    "listen.sg.p1":"NParks sedang berusaha ke arah <strong>30 taman terapeutik menjelang 2030</strong>. Taman-taman ini direka dengan input saintifik untuk melibatkan pelbagai deria, termasuk pendengaran.<br><br>Empat kajian berasaskan bukti yang ditugaskan NParks juga mendapati kaitan antara alam bandar dengan kesihatan dan kesejahteraan di Singapura. Satu kajian mendapati orang yang melawat taman pada waktu siang kurang tertekan pada malam yang sama berbanding mereka yang tidak.",
    "listen.sg.p2":"Pusat Sains Minda NUS juga mengendalikan program berjalan penuh kesedaran di hutan hujan Singapura.<br><br>Justeru, manfaat kesihatan daripada meluangkan masa di alam semula jadi sudah pun diiktiraf di sini. Apa yang kurang jelas ialah apa yang berlaku apabila koridor hutan menjadi jauh lebih sunyi dan kehilangan sebahagian besar landskap bunyi semula jadinya.",
    "listen.sg.p3":"Itulah satu lagi sebab kami mereka bentuk BioPod.<br><br>Memulihkan landskap bunyi boleh membantu menyambung semula populasi burung rimba sambil menjadikan Rangkaian Penghubung Taman tempat yang lebih menyenangkan dan memulihkan untuk orang ramai berjalan.",

    "problem.tag":"Masalah","problem.title":"Burung hutan Singapura semakin terpencil",
    "problem.lede":"Singapura telah kehilangan lebih 90% hutan primernya. Yang tinggal terdiri daripada kawasan hutan yang lebih kecil, dan sebahagian burung yang hidup di dalamnya tidak lagi bergerak antara serpihan-serpihan ini.",
    "problem.1.title":"Habitat telah dipecahkan kepada kawasan yang lebih kecil",
    "problem.1.p1":"Rizab Alam Kawasan Tadahan Tengah ialah rizab alam terbesar Singapura dengan keluasan 2,880 ha. Namun, ia bukan lagi satu hutan yang berterusan.<br><br>Empangan, padang golf, lebuh raya, kawasan tembakan dan jalan raya telah membahagikannya kepada <b>24 sub-petak berasingan</b>.",
    "problem.1.p2":"Lebuh Raya Bukit Timah memisahkan Rizab Alam Bukit Timah daripada Kawasan Tadahan Tengah pada 1980-an.<br><br>Eco-Link@BKE bernilai S$17 juta dibina pada 2013 untuk menyambung semula kedua-dua rizab itu. Namun, ia direka terutamanya untuk mamalia daratan seperti tenggiling, musang dan pelanduk. Buat masa ini tiada data menyeluruh yang mengesahkan bahawa burung hutan lapisan bawah menggunakannya.",
    "problem.2.title":"Pemisahan ini dapat dilihat dalam gen mereka",
    "problem.2.p1":"Kajian genom menyeluruh ke atas <b>218 ekor burung daripada enam spesies</b> mendapati Rimba Ekor Pendek dan Rimba Sayap Berangan telah membentuk dua populasi yang berbeza secara genetik di dalam Kawasan Tadahan Tengah itu sendiri.<br><br>Kedua-dua populasi dipisahkan kurang daripada 1.6 km.",
    "problem.2.stat":"Populasi selatan terhad kepada hanya <b>483 ha</b> sahaja. Ia menunjukkan tanda-tanda mengawan sedarah dan menghadapi risiko kepupusan setempat yang lebih tinggi.",
    "problem.2.p2":"Penyelidik juga menyatakan bahawa setelah sesuatu spesies hilang dari sesuatu kawasan, ia mungkin tidak dapat kembali jika tiada populasi sumber berdekatan, walaupun habitat yang sesuai dipulihkan.",
    "problem.3.title":"Bunyi boleh menyukarkan lintasan",
    "problem.3.p1":"Burung hutan menggunakan bunyi ketika memutuskan sama ada untuk bergerak melalui sesuatu kawasan. Panggilan hubungan, pergerakan kumpulan dan landskap bunyi sekeliling boleh memberi mereka maklumat sama ada tapak itu didiami dan selamat.<br><br>Di Singapura, bunyi jalan raya tertumpu sekitar <b>50–500 Hz</b>, yang bertindih dengan frekuensi yang digunakan burung hutan asli untuk berkomunikasi.",
    "problem.3.p2":"Sesetengah bahagian Penghubung Taman antara serpihan hutan didominasi oleh bunyi lalu lintas dan pembinaan dan bukannya kicauan burung.<br><br>Bagi seekor rimba yang menimbang untuk menyeberang, kawasan yang kedengaran kosong mungkin lebih sukar dikenali sebagai habitat yang selamat.",

    "sol.tag":"Penyelesaian","sol.title":"Rangkaian Koridor BioPod",
    "sol.lede":"BioPod bermaksud <strong>Portable Ornithological Device</strong>. Ia adalah pod ekologi berkuasa suria yang diletakkan kira-kira 100–150 m antara satu sama lain di sepanjang laluan Penghubung Taman sedia ada.<br><br>Ideanya ialah setiap pod berada cukup dekat dengan pod seterusnya supaya burung dapat mendengar dan melihat bahagian koridor yang seterusnya.<br><br>Ia bukan bertujuan menjadi destinasi. Ia adalah batu loncatan yang membantu menghubungkan serpihan-serpihan hutan.",
    "sol.1.title":"1 · Pengaktifan akustik",
    "sol.1.p":"Pembesar suara kalis cuaca yang dipacu mikropengawal ESP32 memainkan panggilan hubungan burung asli yang disahkan pada waktu aktiviti semula jadi.",
    "sol.1.li1":"<b>Masa:</b> 06:00–08:00 dan 18:00–20:00, pada selang berubah-ubah dan bukan gelung berterusan",
    "sol.1.li2":"<b>Kelantangan:</b> 65–75 dB pada jarak 1 m, tahap suara burung semula jadi",
    "sol.1.li3":"<b>Arah:</b> menghala ke tumbuhan bersebelahan, bukan ke laluan pejalan kaki",
    "sol.1.li4":"<b>Jarak:</b> 15–30 m ke pinggir hutan",
    "sol.1.li5":"<b>Kuasa:</b> panel suria 5 W dan pek LiPo 18650, bertahan 3–5 hari tanpa matahari",
    "sol.2.title":"2 · Taman mikro tumbuhan asli",
    "sol.2.p":"Petak penanaman asli seluas 5–10 m² di sekeliling setiap pod, supaya burung yang tertarik oleh bunyi benar-benar menemui makanan dan perlindungan. Tanpanya, bunyi semata-mata menjadi perangkap ekologi.",
    "sol.2.li1":"<b>Struktur:</b> tiga lapisan — penutup bumi, renek (0.5–2 m), kanopi kecil (3–5 m)",
    "sol.2.li2":"<b>Akustik:</b> dedaunan tebal mengurangkan bunyi lalu lintas sebanyak 3–5 dB",
    "sol.2.li3":"<b>Mikroiklim:</b> sungkupan, lumut dan sampah daun mencipta semula keadaan lapisan bawah yang sejuk dan lembap",
    "sol.2.li4":"<b>Bau:</b> sampah daun mereput dan sebatian tumbuhan asli menghasilkan tanda bau hutan",
    "sol.2.li5":"<b>Keselamatan:</b> renek rendah yang tebal memberi perlindungan daripada pemangsa udara",
    "sol.3.title":"3 · Gelung sains warga kod QR",
    "sol.3.p":"Setiap pod akan mempunyai panel QR kalis cuaca.<br><br>Tiada aplikasi atau akaun diperlukan, dan melaporkan penemuan sepatutnya mengambil masa kurang daripada 30 saat. Pelari, penunggang basikal dan pemilik anjing boleh menyumbang pemerhatian sambil lalu.",
    "sol.3.li1":"<b>Lapor:</b> spesies, bilangan dan tingkah laku, dipetakan secara langsung",
    "sol.3.li2":"<b>Dengar:</b> panduan bunyi bernarasi dalam bahasa Inggeris, Mandarin, Melayu dan Tamil",
    "sol.3.li3":"<b>Jejak:</b> BioScore Koridor mingguan dari 0–100",
    "sol.3.li4":"<b>Sumbang:</b> log diformat untuk skema SGBioAtlas NParks",
    "ethics.title":"Mengapa kami hanya menggunakan panggilan hubungan",
    "ethics.p":"Kami tidak akan memainkan panggilan wilayah atau mengawan.<br><br>Panggilan sebegini boleh menyebabkan tekanan, pencarian agresif dan pembaziran tenaga pada burung liar.<br><br>Sebaliknya, BioPod akan menggunakan panggilan hubungan dan kumpulan. Panggilan ini menunjukkan bahawa burung lain daripada spesies yang sama berada berdekatan tanpa menimbulkan risiko yang sama seperti main balik wilayah.<br><br>Pendekatan ini mengikut garis panduan etika American Birding Association. Ia turut disyorkan secara berasingan oleh <strong>Jacky Soh</strong>, seorang pemerhati burung pemangsa dan pakar burung berpengalaman dengan NParks, serta oleh panel ahli ekologi dan pakar reka bentuk bandar NParks yang kami rujuk.",

    "map.tag":"Peta Pod","map.title":"Cari pod dan lihat burung yang pernah direkodkan di situ",
    "map.lede":"Tuding pada mana-mana pod untuk gambaran ringkas. Klik untuk melihat setiap spesies yang direkodkan di situ, berserta panggilannya. Pod terletak di empat jurang pemecahan keutamaan, disaring dengan menindih peta halangan aliran gen Cros et al. (2020), lapisan Penghubung Taman NParks dan data ketumpatan eBird Singapura.",
    "map.hint":"Tuding pod untuk gambaran ringkas · klik untuk butiran penuh spesies · klik peta sekali sebelum menatal untuk zum",
    "map.leg1":"Jurang keutamaan tertinggi","map.leg2":"Jurang keutamaan","map.leg3":"Jurang sekunder","map.leg4":"Tapak BioPod",
    "map.podsTitle":"Semua pod perintis",

    "sp.tag":"Burung & Panggilan","sp.title":"Siapa yang kami panggil pulang",
    "sp.lede":"Empat spesies sasaran yang dipilih berdasarkan kajian, serta dua spesies pengawal yang panggilannya menarik kumpulan bercampur. Pilih mana-mana burung untuk profil penuh, rakaman, dan pod tempat ia ditemui.",
    "sp.f.all":"Semua spesies","sp.f.target":"Spesies sasaran","sp.f.isolated":"Terpencil secara genetik","sp.f.sentinel":"Spesies pengawal",
    "sp.more":"Lihat profil penuh",

    "pl.tag":"Penanaman","pl.title":"Panggilan menarik burung datang, tetapi habitat yang memberi mereka sebab untuk tinggal.",
    "pl.lede":"Kedua-dua kumpulan pakar yang kami rujuk menegaskan perkara yang sama: kualiti habitat ialah asasnya, bunyi ialah insentifnya. Seekor burung mungkin datang menyiasat kerana panggilan, tetapi ia hanya akan terus menggunakan koridor itu jika makanan, perlindungan dan keselamatan sentiasa ada.",
    "pl.t3":"Memanjat / kanopi kecil — 2 hingga 5 m","pl.t3s":"Ficus villosa dijalarkan pada rangka pod atau para",
    "pl.t2":"Lapisan renek — 0.5 hingga 2 m","pl.t2s":"Ixora dan Melastoma — lapisan kritikal burung rimba",
    "pl.t1":"Lapisan tanah — 0 hingga 1 m","pl.t1s":"Rumput Palma, Paku Pedang Gergasi dan sedge asli menahan kelembapan dan sampah daun",

    "bs.tag":"Kesihatan Koridor","bs.title":"BioScore Koridor",
    "bs.lede":"Indeks mingguan 0–100 bagi kekayaan biodiversiti akustik dan yang diperhatikan bagi setiap bahagian koridor, dibina daripada log penemuan komuniti dan pemantauan pasif. Ia mengubah proses ekologi yang perlahan menjadi sesuatu yang boleh dilihat berubah oleh seorang pelari.",
    "bs.card.title":"Bahagian Rifle Range Link","bs.card.sub":"Minggu 30, 2026 · naik 9 mata sejak pemasangan",
    "bs.trend.title":"Dua belas minggu pemulihan koridor","bs.trend.sub":"BioScore mingguan sejak pod perintis mula beroperasi",
    "bs.m1":"penemuan dilaporkan","bs.m2":"spesies dikesan","bs.m3":"perubahan BioScore","bs.m4":"minggu dipantau",
    "bs.metrics.title":"Apa yang sebenarnya diukur",
    "bs.metrics.lede":"Panel ahli ekologi NParks menegaskan bahawa mengira penemuan burung sahaja tidak mencukupi. BioScore oleh itu menggabungkan beberapa penunjuk yang mereka syorkan:",
    "bs.i1.t":"Kepelbagaian spesies","bs.i1.p":"Berapa banyak spesies berbeza direkodkan di setiap pod dari masa ke masa, bukan sekadar berapa ekor burung.",
    "bs.i2.t":"Aktiviti mencari makan","bs.i2.p":"Sama ada burung makan di taman mikro atau sekadar lalu — ujian sama ada ia habitat atau hiasan.",
    "bs.i3.t":"Pergerakan antara nod","bs.i3.p":"Dikesan melalui analisis kelompok eBird dan SGBioAtlas. Inilah ukuran yang paling langsung berkaitan dengan pemencilan genetik.",

    "log.tag":"Sains Warga","log.title":"Penemuan anda boleh menjadi data yang berguna",
    "log.lede":"Ia mengambil masa kira-kira 20 saat. Tiada aplikasi dan tiada akaun.<br><br>Setiap penemuan membantu penyelidik memahami sama ada burung hutan mula menggunakan koridor ini semula.",
    "log.f.pod":"BioPod yang mana? <span class=\"hint\">tercetak pada panel yang anda imbas</span>",
    "log.f.species":"Apa yang anda lihat atau dengar?","log.f.count":"Berapa ekor?","log.f.when":"Bila?",
    "log.f.behaviour":"Apa yang ia lakukan? <span class=\"hint\">pilih mana-mana</span>",
    "log.f.notes":"Ada apa-apa lagi? <span class=\"hint\">pilihan</span>",
    "log.f.photo":"Tambah foto <span class=\"hint\">pilihan — membantu mengesahkan identiti</span>",
    "log.f.submit":"Hantar laporan",
    "log.f.privacy":"Kami mengumpul ID pod, spesies, bilangan, masa dan sebarang nota atau foto yang anda pilih untuk tambah. Kami tidak mengumpul nama, e-mel atau lokasi tepat anda. Lihat <a href=\"#data\">bagaimana data anda digunakan</a>.",
    "log.recent.title":"Penemuan terkini di koridor ini","log.recent.sub":"Entri demo — laporan anda akan muncul di atas",
    "log.ok":"Terima kasih — penemuan direkodkan.","log.err":"Sila pilih pod dan spesies dahulu.",
    "log.selectPod":"Pilih pod…","log.selectSpecies":"Pilih spesies…","log.other":"Burung lain","log.unsure":"Tidak pasti — hanya terdengar",
    "behav.foraging":"Mencari makan","behav.perching":"Bertenggek","behav.calling":"Memanggil","behav.flying":"Terbang lalu","behav.planting":"Dalam tanaman",

    "end.tag":"Di Mana Ini Berakhir","end.title":"Dua populasi, 1.6 km jaraknya, dan satu bunyi di antaranya",
    "end.lede":"Kami memulakan halaman ini dengan meminta anda mendengar.<br><br>Kini anda tahu mengapa bunyi itu penting, apa yang telah berubah di koridor hutan ini, dan apa yang cuba dicapai oleh cadangan BioPod.",
    "end.r1.t":"Untuk burung","end.r1.p":"Dua populasi burung rimba dalam satu rizab telah berhenti mengawan. Rantaian batu loncatan yang boleh didengar dan ditanami memberi mereka sebab dan laluan untuk menyeberang.",
    "end.r2.t":"Untuk orang ramai","end.r2.p":"Koridor yang kedengaran hidup secara terukur lebih baik untuk orang yang berjalan melaluinya. Memulihkan kicauan burung ialah campur tangan kesihatan dan juga ekologi.",
    "end.r3.t":"Untuk sains","end.r3.p":"Setiap imbasan dan setiap laporan penemuan membina set data resolusi halus yang diperlukan penyelidik untuk mengetahui sama ada campur tangan koridor benar-benar berkesan.",
    "end.closer.title":"Dengar sekali lagi",
    "end.closer.p":"Rakaman yang sama yang anda dengar di awal halaman ini.<br><br>Kini anda tahu lebih lanjut tentang apa yang sedang hilang, mengapa ia penting, dan apa yang kami cadangkan untuk mengatasinya.",
    "end.closer.track":"Koridor, dipulihkan","end.closer.sub":"Apa yang kami usahakan",
    "end.closer.cta1":"Lapor penemuan","end.closer.cta2":"Cari pod terdekat",

    "data.tag":"Data Kami","data.title":"Apa yang berlaku kepada penemuan anda?",
    "data.lede":"Setiap penemuan menjadi rekod aktiviti burung yang bergeorujukan dan bercap masa di sepanjang koridor.<br><br>Rekod terperinci ini bertujuan membantu menilai sama ada campur tangan koridor berkesan, iaitu jenis data yang turut dikenal pasti sebagai berguna oleh penulis Cros et al. (2020).",
    "bs.demo":"<strong>Angka ilustrasi.</strong> BioScore yang ditunjukkan di sini menggambarkan bagaimana indeks ini akan berkelakuan setelah pod dipasang. Ini bukan pemerhatian sebenar.",
    "data.1.t":"Ke mana ia pergi",
    "data.1.p1":"Log BioPod diformat untuk disalurkan ke dalam skema data sedia ada <a href=\"https://biome.nparks.gov.sg\" target=\"_blank\" rel=\"noopener\">SGBioAtlas</a>, platform biodiversiti sumber ramai NParks yang bersepadu dengan pangkalan data BIOME kebangsaan.",
    "data.1.p2":"Platform ini sudah mempunyai asas sukarelawan yang aktif, dan acara Garden Bird Count telah menarik lebih 400 peserta sejak 2015. BioPod menyertai budaya itu dan bukannya bersaing dengannya.",
    "data.2.t":"Apa yang penyelidik dan perancang boleh lakukan dengannya",
    "data.2.l1":"Mengesan sama ada spesies hutan sasaran mula muncul di lokasi pod",
    "data.2.l2":"Menjejak sama ada kepelbagaian spesies bagi setiap bahagian koridor bertambah baik",
    "data.2.l3":"Membandingkan bahagian berpod dengan bahagian kawalan yang tidak dirawat",
    "data.2.l4":"Mengenal pasti segmen PCN yang berfungsi dari segi ekologi dan yang tidak — bukti yang boleh digunakan URA dan NParks semasa merancang pautan hijau masa depan",
    "data.2.l5":"Menyalurkan data pergerakan kepada persoalan aliran gen yang ditinggalkan Cros et al.",
    "disc.title":"Sila baca ini sebelum anda bergantung pada apa-apa di sini",
    "disc.p1":"<strong>Ini ialah projek pelajar.</strong> Rangkaian Koridor BioPod direka oleh enam orang pelajar untuk projek kelestarian BL6131 Biologi Gunaan. Ia ialah cadangan dan prototaip, bukan program NParks yang telah dilaksanakan.",
    "disc.p2":"<strong>Kami tidak bergabung dengan NParks.</strong> Kami merujuk seorang pemerhati burung pemangsa NParks yang berpengalaman dan sekumpulan ahli ekologi serta pakar reka bentuk bandar NParks, dan nasihat mereka membentuk reka bentuk ini — tetapi kedua-duanya tidak mengesahkan projek ini, dan tiada perjanjian perkongsian data. Penyepaduan SGBioAtlas yang diterangkan di atas ialah laluan yang dicadangkan, bukan yang sedia wujud.",
    "disc.p3":"<strong>Data penemuan dan angka BioScore di sini adalah ilustrasi.</strong> Ia menunjukkan cara sistem akan berfungsi setelah dipasang, dan bukan pemerhatian sebenar. Panel dengar koridor memainkan rakaman rujukan, bukan siaran langsung.",
    "disc.p4":"<strong>Kebajikan burung.</strong> Semua main balik yang diterangkan di sini menggunakan panggilan hubungan dan kumpulan sahaja, pada waktu subuh dan senja, pada kelantangan semula jadi. Jika anda menggunakan main balik panggilan sendiri, sila ikut garis panduan etika American Birding Association — menyiarkan nyanyian wilayah kepada burung liar menyebabkan tekanan sebenar.",
    "disc.p5":"<strong>Rakaman.</strong> Panggilan burung di laman ini datang daripada arkib Xeno-Canto dan kekal menjadi hak milik perakam asalnya, digunakan di bawah lesen Creative Commons masing-masing. Nombor katalog ditunjukkan bersama setiap rakaman.",
    "refs.title":"Sumber",
    "foot.blurb":"Menyambung semula populasi burung hutan Singapura yang terpecah melalui pemulihan akustik, penanaman asli dan sains warga.",
    "foot.explore":"Terokai","foot.take":"Sertai","foot.dataUse":"Cara kami guna data",
    "foot.legal":"Projek pelajar yang sejajar dengan Pelan Hijau SG 2030 — Bandar dalam Alam Semula Jadi. Tidak bergabung dengan atau disahkan oleh NParks. Rakaman burung kekal hak milik perakam asalnya.",
    "d.id":"Pengenalan","d.facts":"Fakta utama","d.sounds":"Bunyi","d.pods":"Direkodkan di",
    "d.layer":"Lapisan","d.diet":"Pemakanan","d.where":"Lokasi","d.status":"Status",
    "d.close":"Tutup","d.viewPod":"Lihat pada peta"
  },

  ta: {
    "skip":"உள்ளடக்கத்திற்குச் செல்",
    "lang.label":"மொழி",
    "nav.listen":"கேளுங்கள்","nav.problem":"பிரச்சினை","nav.solution":"எப்படி வேலை செய்கிறது","nav.map":"பாட் வரைபடம்",
    "nav.species":"பறவைகள் & அழைப்புகள்","nav.bioscore":"பயோஸ்கோர்","nav.data":"எங்கள் தரவு","nav.cta":"பார்வையைப் பதிவு செய்",
    "hero.eyebrow":"SG பசுமைத் திட்டம் 2030 · இயற்கையில் நகரம்",
    "hero.title":"சிங்கப்பூரின் காட்டுப் பறவைகள் 1.6 கி.மீ. இடைவெளியில் <em>தனிமைப்பட்டுள்ளன</em>.",
    "hero.lede":"வரைபடத்தில் நமது பூங்காக்கள் இணைந்திருப்பது போலத் தெரிகிறது. குறுவால் பபுள்ளருக்கு அப்படி இல்லை. <strong>BioPod வழித்தட வலையமைப்பு</strong> ஒலி, உள்நாட்டுத் தாவரங்கள், மற்றும் ஏற்கெனவே பூங்கா இணைப்புப் பாதையில் நடப்பவர்களைப் பயன்படுத்தி, நமது காட்டுப் பறவைகள் பயன்படுத்துவதை நிறுத்திய பாதைகளை மீண்டும் திறக்கிறது.",
    "hero.cta1":"முதலில் கேளுங்கள்","hero.cta2":"பாட் வரைபடத்தை ஆராய்",
    "hero.live.title":"வழித்தடத்தைக் கேளுங்கள்","hero.live.sub":"ரைஃபிள் ரேஞ்ச் லிங்க் முன்னோடித் தளத்திலிருந்து சுற்றுப்புற ஒலி",
    "hero.live.note":"உங்கள் காதொலியை அணியுங்கள். நீங்கள் கேட்பது, இந்தக் காட்டு வழித்தடங்கள் இன்று ஒலிக்கும் விதத்தின் ஒரு சிறு பகுதி — அவை மேலும் அமைதியாகிவிட்டால் இழக்கப்படக்கூடியதும் இதுவே.",
    "audio.missing":"ஒலிக் கோப்பு இன்னும் சேர்க்கப்படவில்லை",
    "stat.1":"மத்திய நீர்ப்பிடிப்புப் பகுதி பிரிக்கப்பட்ட துணைத் துண்டுகள்",
    "stat.2":"அப்படியே உள்ள போர்னியோ காட்டை விடக் குறைவான மரபணு பன்முகத்தன்மை",
    "stat.3":"இனச்சேர்க்கை செய்யாத இரு பபுள்ளர் கூட்டங்களுக்கு இடையேயான தூரம்",
    "stat.4":"ஒரு பாட்டுக்கான மதிப்பிடப்பட்ட வன்பொருள் செலவு",

    "listen.tag":"காட்டு சிகிச்சை","listen.title":"ஆரோக்கியமான காடு மனிதர்களுக்கும் நன்மை தருகிறது",
    "listen.lede":"பாதுகாப்பு குறித்து நாம் வழக்கமாக வனவிலங்குகளையும் சுற்றுச்சூழல் அமைப்புகளையும் காப்பது என்ற கோணத்தில் பேசுகிறோம். ஆனால் காட்டைப் பற்றிக் கவலைப்பட மற்றொரு காரணமும் உள்ளது: இயற்கை ஒலிச்சூழல்கள் நமது ஆரோக்கியத்திற்கும் நன்மை தரக்கூடியவை.<br><br>ஒரு காட்டு வழித்தடம் தனது பறவைப் பாடலை இழக்கும்போது, சுற்றுச்சூழல் அமைப்பின் ஒரு பகுதியை மட்டுமல்ல, அதனூடே நடப்பவர்கள் அனுபவிக்கும் இயற்கை ஒலிச்சூழலின் ஒரு பகுதியையும் நாம் இழக்கிறோம்.",
    "listen.now.tag":"இன்றைய வழித்தடம்","listen.now.title":"பெரும்பாலும் போக்குவரத்து ஒலி",
    "listen.now.p":"சாலை ஒலி 50–500 Hz அதிர்வெண் வரம்பை ஆதிக்கம் செலுத்துகிறது. காட்டுப் பறவைகள் தொடர்பு கொள்ளப் பயன்படுத்தும் அதிர்வெண்களை இது மறைக்கக்கூடும். நமது சொந்த மன அழுத்த எதிர்வினை குறிப்பாக உணர்திறன் கொண்ட அதிர்வெண் வரம்புடனும் இது ஒன்றுபடுகிறது.",
    "listen.now.track":"பூங்கா இணைப்பு, நண்பகல்","listen.now.sub":"மனிதனால் உருவான ஒலிச்சூழல்",
    "listen.future.tag":"மீட்கப்பட்ட வழித்தடம்","listen.future.title":"செயல்படும் வழித்தடம் எப்படி ஒலிக்கும்",
    "listen.future.p":"பரந்த அதிர்வெண் வரம்பில் அடுக்கடுக்கான பறவைப் பாடல். விடியல் மற்றும் அந்தியில் BioPod ஒலிபரப்புவது இதுவே; ஒருநாள் உண்மையான பறவைகள் தாங்களே ஒலிக்க வேண்டும் என நாம் நம்புவதும் இதுவே.",
    "listen.future.track":"காட்டு உட்பகுதி, விடியல்","listen.future.sub":"இயற்கை ஒலிச்சூழல்",
    "listen.ev.title":"ஆய்வுகள் காட்டுவது:",
    "listen.ev1.fig":"251 இடங்கள்","listen.ev1.title":"பறவைப் பாடல் மன அழுத்தத்தைக் குறைக்கிறது",
    "listen.ev1.p":"அமெரிக்காவின் 66 தேசியப் பூங்காக்களில் உள்ள 251 இடங்களை உள்ளடக்கிய ஒரு தொகுப்பாய்வு, இயற்கை ஒலிகள் ஆரோக்கிய விளைவுகளை மேம்படுத்துவதையும், நேர்மறை உணர்வை அதிகரிப்பதையும், மன அழுத்தத்தையும் எரிச்சலையும் குறைப்பதையும் கண்டறிந்தது. குறிப்பாகப் பறவை ஒலிகள் மன அழுத்தக் குறைவுடன் தொடர்புடையவை.",
    "listen.ev2.fig":"விரைவான மீட்பு","listen.ev2.title":"இயற்கை ஒலிகள் உதவும், பதிவாக இருந்தாலும்",
    "listen.ev2.p":"ஒரு ஆய்வில், 40 பங்கேற்பாளர்களுக்கு முதலில் மனக் கணக்குப் பணி மூலம் அழுத்தம் கொடுக்கப்பட்டது. பின்னர் அவர்களுக்கு இயற்கை ஒலிகள் அல்லது சாலைப் போக்குவரத்து ஒலி கேட்கப்பட்டது.<br><br>அனுதாப நரம்பு மண்டலத் தூண்டுதலை அளவிடும் அவர்களின் தோல் கடத்துத்திறன், இயற்கை ஒலிகளைக் கேட்டபோது விரைவாக இயல்பு நிலைக்குத் திரும்பியது.<br><br>முக்கியமாக, பங்கேற்பாளர்கள் உண்மையான காட்டில் இல்லாமல் பதிவுகளையே கேட்டுக்கொண்டிருந்தனர்.",
    "listen.ev3.fig":"காட்டு மருத்துவம்","listen.ev3.title":"காட்டுக் குளியல் குறித்த ஆய்வு",
    "listen.ev3.p":"<em>ஷின்ரின்-யோகு</em> அல்லது காட்டுக் குளியல் குறித்த ஆய்வுகள், குறைந்த இரத்த அழுத்தம், குறைந்த கார்டிசோல், அதிகரித்த பாராசிம்பதெடிக் செயல்பாடு மற்றும் மேம்பட்ட மனநிலை உள்ளிட்ட விளைவுகளைப் பதிவு செய்துள்ளன.<br><br>இந்த ஆய்வு இப்போது காட்டு மருத்துவம் என அறியப்படும் துறையாக வளர்ந்துள்ளது.",
    "listen.sg.title":"சிங்கப்பூர் ஏற்கெனவே இயற்கையையும் ஆரோக்கியத்தையும் ஆராய்ந்து வருகிறது",
    "listen.sg.p1":"NParks <strong>2030-க்குள் 30 சிகிச்சைத் தோட்டங்கள்</strong> என்ற இலக்கை நோக்கிச் செயல்படுகிறது. இத்தோட்டங்கள் கேட்டல் உட்பட வெவ்வேறு புலன்களை ஈடுபடுத்தும் வகையில் அறிவியல் ஆலோசனையுடன் வடிவமைக்கப்பட்டுள்ளன.<br><br>NParks நியமித்த நான்கு சான்று அடிப்படையிலான ஆய்வுகளும், சிங்கப்பூரில் நகர்ப்புற இயற்கைக்கும் ஆரோக்கியம் மற்றும் நல்வாழ்வுக்கும் இடையேயான தொடர்பைக் கண்டறிந்துள்ளன. பகலில் பூங்காவிற்குச் சென்றவர்கள் அதே மாலையில் குறைந்த மன அழுத்தத்தில் இருந்தனர் என ஒரு ஆய்வு கண்டறிந்தது.",
    "listen.sg.p2":"NUS-இன் மனவியல் அறிவியல் மையமும் சிங்கப்பூரில் சிகிச்சை மழைக்காடு நடைப்பயிற்சித் திட்டத்தை நடத்துகிறது.<br><br>எனவே இயற்கையில் நேரம் செலவிடுவதன் ஆரோக்கிய நன்மைகள் இங்கே ஏற்கெனவே அங்கீகரிக்கப்பட்டுள்ளன. குறைவாகத் தெரிவது என்னவென்றால், ஒரு காட்டு வழித்தடம் மிகவும் அமைதியாகி, தனது இயற்கை ஒலிச்சூழலில் பெரும்பகுதியை இழக்கும்போது என்ன நடக்கிறது என்பதே.",
    "listen.sg.p3":"நாங்கள் BioPod-ஐ வடிவமைத்ததற்கு இது மற்றொரு காரணம்.<br><br>ஒலிச்சூழலை மீட்பது பபுள்ளர் கூட்டங்களை மீண்டும் இணைக்க உதவுவதோடு, பூங்கா இணைப்பு வலையமைப்பை மக்கள் நடப்பதற்கு மேலும் இனிமையான, புத்துணர்ச்சி தரும் இடமாகவும் மாற்றக்கூடும்.",

    "problem.tag":"பிரச்சினை","problem.title":"சிங்கப்பூரின் காட்டுப் பறவைகள் தனிமைப்படுகின்றன",
    "problem.lede":"சிங்கப்பூர் தனது அசல் காட்டில் 90%க்கும் மேல் இழந்துவிட்டது. மீதமுள்ளது சிறிய காட்டுப் பகுதிகளால் ஆனது; அவற்றில் வாழும் சில பறவைகள் இந்தத் துண்டுகளுக்கு இடையே இனி நகர்வதில்லை.",
    "problem.1.title":"வாழ்விடம் சிறிய பகுதிகளாகப் பிரிக்கப்பட்டுள்ளது",
    "problem.1.p1":"மத்திய நீர்ப்பிடிப்பு இயற்கைக் காப்பகம் 2,880 ஹெக்டேருடன் சிங்கப்பூரின் மிகப்பெரிய இயற்கைக் காப்பகம். இருப்பினும், அது இனி ஒரே தொடர்ச்சியான காடு அல்ல.<br><br>நீர்த்தேக்கங்கள், கோல்ஃப் மைதானங்கள், விரைவுச்சாலைகள், துப்பாக்கிச் சுடும் பகுதிகள் மற்றும் சாலைகள் அதை <b>24 தனித் துணைத் துண்டுகளாகப்</b> பிரித்துள்ளன.",
    "problem.1.p2":"புக்கிட் திமா விரைவுச்சாலை 1980களில் புக்கிட் திமா இயற்கைக் காப்பகத்தை மத்திய நீர்ப்பிடிப்புப் பகுதியிலிருந்து பிரித்தது.<br><br>இரு காப்பகங்களையும் மீண்டும் இணைக்க S$17 மில்லியன் மதிப்புள்ள Eco-Link@BKE 2013-இல் கட்டப்பட்டது. இருப்பினும், அது முக்கியமாக அலங்கு, புனுகுப்பூனை, சிறு மான் போன்ற தரையில் வாழும் பாலூட்டிகளுக்காக வடிவமைக்கப்பட்டது. கீழ் அடுக்குக் காட்டுப் பறவைகள் அதைப் பயன்படுத்துவதை உறுதிப்படுத்தும் முழுமையான தரவு தற்போது இல்லை.",
    "problem.2.title":"இந்தப் பிரிவை அவற்றின் மரபணுக்களில் காணலாம்",
    "problem.2.p1":"<b>ஆறு பாடும் பறவை இனங்களைச் சேர்ந்த 218 தனிப் பறவைகள்</b> மீதான மரபணு ஆய்வில், குறுவால் பபுள்ளர் மற்றும் பழுப்பு இறக்கை பபுள்ளர் மத்திய நீர்ப்பிடிப்புப் பகுதிக்குள்ளேயே மரபணு ரீதியாக வேறுபட்ட இரு கூட்டங்களை உருவாக்கியுள்ளன.<br><br>இவ்விரு கூட்டங்களுக்கும் இடையேயான தூரம் 1.6 கி.மீ.க்கும் குறைவு.",
    "problem.2.stat":"தெற்குக் கூட்டம் வெறும் <b>483 ஹெக்டேருக்குள்</b> மட்டுப்படுத்தப்பட்டுள்ளது. உள்-இனச்சேர்க்கையின் அறிகுறிகளுடன், உள்ளூர் அழிவுக்கான அதிக அபாயத்தை எதிர்கொள்கிறது.",
    "problem.2.p2":"ஒரு இனம் ஒரு பகுதியிலிருந்து மறைந்தபின், அருகில் மூலக் கூட்டங்கள் இல்லாவிட்டால், ஏற்ற வாழ்விடம் மீட்கப்பட்டாலும் அது திரும்பி வர முடியாமல் போகலாம் என்றும் ஆராய்ச்சியாளர்கள் குறிப்பிட்டனர்.",
    "problem.3.title":"ஒலி இந்த இடைவெளியைக் கடப்பதை கடினமாக்கும்",
    "problem.3.p1":"ஒரு பகுதியினூடே நகர வேண்டுமா என்பதைத் தீர்மானிக்கும்போது காட்டுப் பறவைகள் ஒலியைப் பயன்படுத்துகின்றன. தொடர்பு அழைப்புகள், கூட்ட நகர்வுகள் மற்றும் சுற்றியுள்ள ஒலிச்சூழல் ஒரு இடம் ஆக்கிரமிக்கப்பட்டுள்ளதா, பாதுகாப்பானதா என்ற தகவலைத் தரும்.<br><br>சிங்கப்பூரில் சாலை ஒலி <b>50–500 Hz</b> அளவில் குவிந்துள்ளது; இது உள்நாட்டுக் காட்டுப் பறவைகள் தொடர்பு கொள்ளப் பயன்படுத்தும் அதிர்வெண்களுடன் ஒன்றுபடுகிறது.",
    "problem.3.p2":"காட்டுத் துண்டுகளுக்கு இடையேயான சில பூங்கா இணைப்புப் பகுதிகளில் பறவைப் பாடலைவிட போக்குவரத்து மற்றும் கட்டுமான ஒலியே மேலோங்கியுள்ளது.<br><br>கடக்கலாமா என்று யோசிக்கும் பபுள்ளருக்கு, வெறுமையாக ஒலிக்கும் ஒரு பகுதியைப் பாதுகாப்பான வாழ்விடமாக அடையாளம் காண்பது கடினமாக இருக்கலாம்.",

    "sol.tag":"தீர்வு","sol.title":"BioPod வழித்தட வலையமைப்பு",
    "sol.lede":"BioPod என்பதன் விரிவாக்கம் <strong>Portable Ornithological Device</strong>. இவை ஏற்கெனவே உள்ள பூங்கா இணைப்புப் பாதைகளில் சுமார் 100–150 மீட்டர் இடைவெளியில் வைக்கப்படும், சூரிய சக்தியில் இயங்கும் சூழலியல் பாட்கள்.<br><br>ஒவ்வொரு பாட்டும் அடுத்ததற்குப் போதுமான அளவு அருகில் இருக்க வேண்டும் என்பதே நோக்கம் — அதனால் பறவைகள் வழித்தடத்தின் அடுத்த பகுதியைக் கேட்கவும் பார்க்கவும் முடியும்.<br><br>இவை இலக்குகளாக இருக்க வேண்டியவை அல்ல. காட்டுத் துண்டுகளை இணைக்க உதவும் படிக்கற்கள்.",
    "sol.1.title":"1 · ஒலி செயல்படுத்தல்",
    "sol.1.p":"ESP32 நுண்கட்டுப்பாட்டியால் இயக்கப்படும் வானிலைத் தாங்கும் ஒலிபெருக்கி, இயற்கையான செயல்பாட்டு நேரங்களில் சரிபார்க்கப்பட்ட உள்நாட்டுத் தொடர்பு அழைப்புகளை இயக்குகிறது.",
    "sol.1.li1":"<b>நேரம்:</b> 06:00–08:00 மற்றும் 18:00–20:00, தொடர்ச்சியான சுழற்சி அல்ல, மாறுபட்ட இடைவெளிகளில்",
    "sol.1.li2":"<b>ஒலியளவு:</b> 1 மீட்டரில் 65–75 dB, இயற்கையான பறவை ஒலி அளவு",
    "sol.1.li3":"<b>திசை:</b> நடைபாதையை நோக்கி அல்ல, அருகிலுள்ள தாவரங்களை நோக்கி",
    "sol.1.li4":"<b>தூரம்:</b> காட்டு விளிம்பு வரை 15–30 மீ",
    "sol.1.li5":"<b>மின்சாரம்:</b> 5 W சூரிய தகடு மற்றும் 18650 LiPo தொகுப்பு, சூரியன் இல்லாமல் 3–5 நாட்கள்",
    "sol.2.title":"2 · உள்நாட்டு நுண்-தோட்டம்",
    "sol.2.p":"ஒவ்வொரு பாட்டையும் சுற்றி 5–10 மீ² உள்நாட்டு நடவுப் பகுதி, ஒலியால் ஈர்க்கப்பட்ட பறவைகள் உண்மையிலேயே உணவும் மறைவும் காணும்படி. இது இல்லாவிட்டால், ஒலி மட்டும் ஒரு சூழலியல் பொறியாகிவிடும்.",
    "sol.2.li1":"<b>அமைப்பு:</b> மூன்று அடுக்கு — தரை மூடி, புதர் (0.5–2 மீ), சிறு மரக்கூரை (3–5 மீ)",
    "sol.2.li2":"<b>ஒலியியல்:</b> அடர்ந்த இலைகள் போக்குவரத்து ஒலியை 3–5 dB குறைக்கின்றன",
    "sol.2.li3":"<b>நுண்காலநிலை:</b> மூடாக்கு, பாசி மற்றும் இலைக் குப்பை குளிர்ச்சியான ஈரமான நிலைமைகளை மீட்டுருவாக்குகின்றன",
    "sol.2.li4":"<b>வாசனை:</b> மட்கும் இலைகளும் உள்நாட்டுத் தாவர வேதிப்பொருட்களும் காட்டு வாசனைக் குறியீட்டை உருவாக்குகின்றன",
    "sol.2.li5":"<b>பாதுகாப்பு:</b> அடர்ந்த தாழ் புதர்கள் வான்வழி வேட்டையாடிகளிடமிருந்து தப்ப மறைவு தருகின்றன",
    "sol.3.title":"3 · குடிமக்கள் அறிவியல் QR வளையம்",
    "sol.3.p":"ஒவ்வொரு பாட்டிலும் வானிலைத் தாங்கும் QR பலகை இருக்கும்.<br><br>செயலியோ கணக்கோ தேவையில்லை; ஒரு பார்வையைப் பதிவு செய்ய 30 வினாடிகளுக்கும் குறைவாகவே ஆக வேண்டும். ஓட்டப் பயிற்சியாளர்கள், சைக்கிள் ஓட்டுநர்கள், நாய் நடத்துபவர்கள் கடந்து செல்லும்போதே தங்கள் கண்காணிப்புகளைப் பங்களிக்கலாம்.",
    "sol.3.li1":"<b>பதிவு:</b> இனம், எண்ணிக்கை, நடத்தை — பொது வரைபடத்தில் நேரடியாகக் காட்டப்படும்",
    "sol.3.li2":"<b>கேளுங்கள்:</b> ஆங்கிலம், மாண்டரின், மலாய், தமிழில் ஒலி வழிகாட்டி",
    "sol.3.li3":"<b>கண்காணிப்பு:</b> வாராந்திர வழித்தட பயோஸ்கோர் 0–100",
    "sol.3.li4":"<b>பங்களிப்பு:</b> NParks SGBioAtlas திட்டத்திற்கு ஏற்ப வடிவமைக்கப்பட்ட பதிவுகள்",
    "ethics.title":"ஏன் நாங்கள் தொடர்பு அழைப்புகளை மட்டுமே பயன்படுத்துகிறோம்",
    "ethics.p":"நாங்கள் எல்லை அல்லது இணைசேர் அழைப்புகளை இயக்க மாட்டோம்.<br><br>இத்தகைய அழைப்புகள் காட்டுப் பறவைகளுக்கு அழுத்தம், ஆக்ரோஷமான தேடல் மற்றும் ஆற்றல் விரயத்தை ஏற்படுத்தக்கூடும்.<br><br>அதற்குப் பதிலாக, BioPod-கள் தொடர்பு மற்றும் கூட்ட அழைப்புகளைப் பயன்படுத்தும். இவ்வழைப்புகள் அதே இனத்தைச் சேர்ந்த பறவைகள் அருகில் உள்ளன என்பதைக் குறிக்கின்றன — எல்லை ஒலிபரப்புடன் தொடர்புடைய அதே அபாயங்களை உருவாக்காமல்.<br><br>இந்த அணுகுமுறை American Birding Association-இன் நெறிமுறை வழிகாட்டுதல்களைப் பின்பற்றுகிறது. NParks-இன் அனுபவம் வாய்ந்த வேட்டைப் பறவை நோக்கரும் பறவை நிபுணருமான <strong>Jacky Soh</strong> அவர்களாலும், நாங்கள் கலந்தாலோசித்த NParks சூழலியல் நிபுணர்கள் மற்றும் நகர மறுவடிவமைப்பு நிபுணர் குழுவாலும் தனித்தனியாக இது பரிந்துரைக்கப்பட்டது.",

    "map.tag":"பாட் வரைபடம்","map.title":"ஒரு பாட்டைக் கண்டறிந்து, அங்கு பதிவான பறவைகளைப் பாருங்கள்",
    "map.lede":"எந்தப் பாட்டின் மீதும் சுட்டியை வையுங்கள். அங்கு பதிவான ஒவ்வொரு இனத்தையும் அவற்றின் அழைப்புகளுடன் பார்க்க அதைக் கிளிக் செய்யுங்கள். Cros et al. (2020) மரபணு தடை வரைபடம், NParks பூங்கா இணைப்பு அடுக்கு மற்றும் eBird சிங்கப்பூர் தரவை ஒன்றுசேர்த்து தேர்ந்தெடுக்கப்பட்ட நான்கு முன்னுரிமை இடைவெளிகளில் பாட்கள் அமைந்துள்ளன.",
    "map.hint":"கண்ணோட்டத்திற்கு பாட் மீது சுட்டியை வையுங்கள் · முழு விவரத்திற்குக் கிளிக் செய்யுங்கள் · பெரிதாக்க முதலில் வரைபடத்தைக் கிளிக் செய்யுங்கள்",
    "map.leg1":"மிக முக்கிய இடைவெளி","map.leg2":"முன்னுரிமை இடைவெளி","map.leg3":"இரண்டாம் நிலை இடைவெளி","map.leg4":"BioPod தளம்",
    "map.podsTitle":"அனைத்து முன்னோடி பாட்கள்",

    "sp.tag":"பறவைகள் & அழைப்புகள்","sp.title":"நாம் யாரை அழைத்து வருகிறோம்",
    "sp.lede":"ஆய்வுகளின் அடிப்படையில் தேர்ந்தெடுக்கப்பட்ட நான்கு இலக்கு இனங்கள், மேலும் கலப்புக் கூட்டங்களை ஈர்க்கும் இரண்டு காவல் இனங்கள். முழு விவரம், பதிவுகள், மற்றும் அது காணப்பட்ட பாட்களைப் பார்க்க எந்தப் பறவையையும் தேர்ந்தெடுங்கள்.",
    "sp.f.all":"அனைத்து இனங்கள்","sp.f.target":"இலக்கு இனங்கள்","sp.f.isolated":"மரபணு தனிமை","sp.f.sentinel":"காவல் இனங்கள்",
    "sp.more":"முழு விவரத்தைப் பார்",

    "pl.tag":"நடவு","pl.title":"அழைப்புகள் பறவைகளை ஈர்க்கின்றன; தங்குவதற்கான காரணத்தைத் தருவது வாழ்விடமே.",
    "pl.lede":"நாங்கள் கலந்தாலோசித்த இரு நிபுணர் குழுக்களும் ஒரே கருத்தைச் சொன்னார்கள்: வாழ்விடத் தரமே அடித்தளம், ஒலி என்பது ஊக்கம். ஒரு பறவை அழைப்பைக் கேட்டு வரலாம், ஆனால் உணவு, மறைவு, பாதுகாப்பு நிலையாக இருந்தால் மட்டுமே அது வழித்தடத்தைத் தொடர்ந்து பயன்படுத்தும்.",
    "pl.t3":"ஏறும் / சிறு மரக்கூரை — 2 முதல் 5 மீ","pl.t3s":"பாட் சட்டகம் அல்லது பந்தலில் படரும் Ficus villosa",
    "pl.t2":"புதர் அடுக்கு — 0.5 முதல் 2 மீ","pl.t2s":"இக்சோரா மற்றும் மெலஸ்டோமா — பபுள்ளர்களின் முக்கிய அடுக்கு",
    "pl.t1":"தரை அடுக்கு — 0 முதல் 1 மீ","pl.t1s":"ஈரப்பதத்தையும் இலைக் குப்பையையும் தக்கவைக்கும் பாம் கிராஸ், வாள் ஃபெர்ன் மற்றும் கோரை",

    "bs.tag":"வழித்தட ஆரோக்கியம்","bs.title":"வழித்தட பயோஸ்கோர்",
    "bs.lede":"ஒவ்வொரு வழித்தடப் பகுதிக்கும் ஒலி மற்றும் நேரடிக் கண்காணிப்பு உயிர்ப் பன்முகத்தன்மையின் வாராந்திர 0–100 குறியீடு, சமூகப் பதிவுகள் மற்றும் செயலற்ற கண்காணிப்பிலிருந்து உருவாக்கப்படுகிறது. மெதுவான சூழலியல் செயல்முறையை ஓட்டப் பயிற்சியாளர் கூட மாற்றத்தைக் காணக்கூடியதாக மாற்றுகிறது.",
    "bs.card.title":"ரைஃபிள் ரேஞ்ச் லிங்க் பகுதி","bs.card.sub":"வாரம் 30, 2026 · நிறுவியதிலிருந்து 9 புள்ளிகள் உயர்வு",
    "bs.trend.title":"வழித்தட மீட்சியின் பன்னிரண்டு வாரங்கள்","bs.trend.sub":"முன்னோடி பாட்கள் இயங்கத் தொடங்கியதிலிருந்து வாராந்திர பயோஸ்கோர்",
    "bs.m1":"பதிவான பார்வைகள்","bs.m2":"கண்டறியப்பட்ட இனங்கள்","bs.m3":"பயோஸ்கோர் மாற்றம்","bs.m4":"கண்காணிக்கப்பட்ட வாரங்கள்",
    "bs.metrics.title":"உண்மையில் என்ன அளவிடப்படுகிறது",
    "bs.metrics.lede":"பறவைப் பார்வைகளை எண்ணுவது மட்டும் போதாது என்று NParks சூழலியல் நிபுணர் குழு தெளிவாகக் கூறியது. எனவே பயோஸ்கோர் அவர்கள் பரிந்துரைத்த பல குறியீடுகளை இணைக்கிறது:",
    "bs.i1.t":"இனப் பன்முகத்தன்மை","bs.i1.p":"ஒவ்வொரு பாட்டிலும் காலப்போக்கில் எத்தனை தனித்தனி இனங்கள் பதிவாகின்றன — எத்தனை பறவைகள் என்பதல்ல.",
    "bs.i2.t":"இரை தேடும் செயல்பாடு","bs.i2.p":"பறவைகள் நுண்-தோட்டத்தில் உண்கின்றனவா அல்லது வெறுமனே கடந்து செல்கின்றனவா — இது வாழ்விடமா அலங்காரமா என்பதற்கான சோதனை.",
    "bs.i3.t":"முனைகளுக்கு இடையேயான நகர்வு","bs.i3.p":"eBird மற்றும் SGBioAtlas கொத்து பகுப்பாய்வு மூலம் கண்டறியப்படுகிறது. மரபணுத் தனிமைப் பிரச்சினைக்கு நேரடியாகப் பொருந்தும் அளவீடு இதுவே.",

    "log.tag":"குடிமக்கள் அறிவியல்","log.title":"உங்கள் பார்வை பயனுள்ள தரவாக மாறலாம்",
    "log.lede":"சுமார் 20 வினாடிகள் ஆகும். செயலியோ கணக்கோ இல்லை.<br><br>ஒவ்வொரு பார்வையும், காட்டுப் பறவைகள் இந்த வழித்தடங்களை மீண்டும் பயன்படுத்தத் தொடங்குகின்றனவா என்பதைப் புரிந்துகொள்ள ஆராய்ச்சியாளர்களுக்கு உதவுகிறது.",
    "log.f.pod":"எந்த BioPod? <span class=\"hint\">நீங்கள் ஸ்கேன் செய்த பலகையில் அச்சிடப்பட்டுள்ளது</span>",
    "log.f.species":"நீங்கள் என்ன பார்த்தீர்கள் அல்லது கேட்டீர்கள்?","log.f.count":"எத்தனை?","log.f.when":"எப்போது?",
    "log.f.behaviour":"அது என்ன செய்து கொண்டிருந்தது? <span class=\"hint\">பலவற்றைத் தேர்வு செய்யலாம்</span>",
    "log.f.notes":"வேறு ஏதேனும்? <span class=\"hint\">விருப்பத்தேர்வு</span>",
    "log.f.photo":"புகைப்படம் சேர் <span class=\"hint\">விருப்பம் — அடையாளம் காண உதவும்</span>",
    "log.f.submit":"பார்வையைச் சமர்ப்பி",
    "log.f.privacy":"நாங்கள் பாட் ID, இனம், எண்ணிக்கை, நேரம், மற்றும் நீங்கள் சேர்க்கத் தேர்ந்தெடுக்கும் குறிப்புகள் அல்லது புகைப்படத்தைச் சேகரிக்கிறோம். உங்கள் பெயர், மின்னஞ்சல் அல்லது துல்லியமான இருப்பிடத்தைச் சேகரிப்பதில்லை. <a href=\"#data\">உங்கள் தரவு எப்படிப் பயன்படுத்தப்படுகிறது</a> என்பதைப் பாருங்கள்.",
    "log.recent.title":"இந்த வழித்தடத்தில் சமீபத்திய பார்வைகள்","log.recent.sub":"மாதிரி பதிவுகள் — உங்களுடையது மேலே தோன்றும்",
    "log.ok":"நன்றி — பார்வை பதிவு செய்யப்பட்டது.","log.err":"முதலில் ஒரு பாட் மற்றும் இனத்தைத் தேர்ந்தெடுக்கவும்.",
    "log.selectPod":"பாட்டைத் தேர்ந்தெடு…","log.selectSpecies":"இனத்தைத் தேர்ந்தெடு…","log.other":"வேறு பறவை","log.unsure":"உறுதியாகத் தெரியவில்லை — ஒலி மட்டும்",
    "behav.foraging":"இரை தேடுதல்","behav.perching":"அமர்ந்திருத்தல்","behav.calling":"அழைத்தல்","behav.flying":"பறந்து செல்லுதல்","behav.planting":"நடவுக்குள்",

    "end.tag":"இது எங்கே முடிகிறது","end.title":"இரு கூட்டங்கள், 1.6 கி.மீ. இடைவெளி, இடையே ஒரே ஒரு ஒலி",
    "end.lede":"இந்தப் பக்கத்தை நாங்கள் உங்களைக் கேட்கச் சொல்லித் தொடங்கினோம்.<br><br>இப்போது அந்த ஒலி ஏன் முக்கியம், இந்தக் காட்டு வழித்தடங்களில் என்ன மாறியுள்ளது, மற்றும் BioPod முன்மொழிவு என்ன செய்ய முயல்கிறது என்பது உங்களுக்குத் தெரியும்.",
    "end.r1.t":"பறவைகளுக்காக","end.r1.p":"ஒரே காப்பகத்திற்குள் இரு பபுள்ளர் கூட்டங்கள் இனச்சேர்க்கையை நிறுத்திவிட்டன. கேட்கக்கூடிய, நடவு செய்யப்பட்ட படிக்கற்களின் சங்கிலி அவற்றுக்குக் கடப்பதற்கான காரணத்தையும் வழியையும் தருகிறது.",
    "end.r2.t":"பொதுமக்களுக்காக","end.r2.p":"உயிர்ப்புடன் ஒலிக்கும் வழித்தடம் அதனூடே நடப்பவர்களுக்கு அளவிடக்கூடிய அளவில் சிறந்தது. பறவைப் பாடலை மீட்பது சூழலியல் தலையீடு மட்டுமல்ல, ஆரோக்கியத் தலையீடும் கூட.",
    "end.r3.t":"அறிவியலுக்காக","end.r3.p":"ஒவ்வொரு ஸ்கேனும், ஒவ்வொரு பதிவும், வழித்தடத் தலையீடுகள் உண்மையில் வேலை செய்கின்றனவா என்று ஆராய்ச்சியாளர்கள் அறியத் தேவையான நுண்ணிய தரவுத் தொகுப்பை உருவாக்குகிறது.",
    "end.closer.title":"மீண்டும் கேளுங்கள்",
    "end.closer.p":"இந்தப் பக்கத்தின் தொடக்கத்தில் நீங்கள் கேட்ட அதே பதிவு.<br><br>இப்போது என்ன இழக்கப்படுகிறது, அது ஏன் முக்கியம், அதற்கு நாங்கள் என்ன செய்ய முன்மொழிகிறோம் என்பது பற்றி உங்களுக்கு மேலும் தெரியும்.",
    "end.closer.track":"வழித்தடம், மீட்கப்பட்டது","end.closer.sub":"நாம் நோக்கிச் செல்வது",
    "end.closer.cta1":"பார்வையைப் பதிவு செய்","end.closer.cta2":"அருகிலுள்ள பாட்டைக் கண்டறி",

    "data.tag":"எங்கள் தரவு","data.title":"உங்கள் பார்வைக்கு என்ன நடக்கிறது?",
    "data.lede":"ஒவ்வொரு பார்வையும் வழித்தடம் முழுவதும் பறவை நடமாட்டத்தின் புவி-குறிப்பிடப்பட்ட, நேர-முத்திரையிடப்பட்ட பதிவாக மாறுகிறது.<br><br>இந்த விரிவான பதிவுகள் வழித்தடத் தலையீடுகள் வேலை செய்கின்றனவா என மதிப்பிட உதவும் நோக்கம் கொண்டவை — Cros et al. (2020) ஆசிரியர்களும் பயனுள்ளதாக அடையாளம் கண்ட தரவு வகை இதுவே.",
    "bs.demo":"<strong>விளக்கத்திற்கான புள்ளிவிவரங்கள்.</strong> இங்கு காட்டப்படும் பயோஸ்கோர், பாட்கள் நிறுவப்பட்டவுடன் இந்தக் குறியீடு எப்படிச் செயல்படும் என்பதை விளக்குகிறது. இவை உண்மையான கண்காணிப்புகள் அல்ல.",
    "data.1.t":"அது எங்கே செல்கிறது",
    "data.1.p1":"BioPod பதிவுகள் NParks-இன் <a href=\"https://biome.nparks.gov.sg\" target=\"_blank\" rel=\"noopener\">SGBioAtlas</a> தளத்தின் தற்போதைய தரவு அமைப்பில் சேரும் வகையில் வடிவமைக்கப்பட்டுள்ளன — இது தேசிய BIOME தரவுத்தளத்துடன் இணைக்கப்பட்ட பொது உயிர்ப் பன்முகத்தன்மைத் தளம்.",
    "data.1.p2":"இத்தளத்தில் ஏற்கெனவே செயலில் உள்ள தன்னார்வலர் குழு உள்ளது; Garden Bird Count நிகழ்வுகள் 2015 முதல் 400க்கும் மேற்பட்டோரை ஈர்த்துள்ளன. BioPod அந்தப் பண்பாட்டுடன் போட்டியிடாமல் இணைகிறது.",
    "data.2.t":"ஆராய்ச்சியாளர்களும் திட்டமிடுபவர்களும் இதைக் கொண்டு என்ன செய்யலாம்",
    "data.2.l1":"இலக்குக் காட்டு இனங்கள் பாட் இடங்களில் தோன்றத் தொடங்குகின்றனவா என்று கண்டறியலாம்",
    "data.2.l2":"ஒவ்வொரு வழித்தடப் பகுதியிலும் இனப் பன்முகத்தன்மை மேம்படுகிறதா எனக் கண்காணிக்கலாம்",
    "data.2.l3":"பாட் பொருத்தப்பட்ட பகுதிகளை சிகிச்சையளிக்கப்படாத கட்டுப்பாட்டுப் பகுதிகளுடன் ஒப்பிடலாம்",
    "data.2.l4":"எந்த PCN பகுதிகள் சூழலியல் ரீதியாகச் செயல்படுகின்றன, எவை செயல்படவில்லை என அடையாளம் காணலாம் — எதிர்கால பசுமை இணைப்புகளைத் திட்டமிடும்போது URA மற்றும் NParks பயன்படுத்தக்கூடிய சான்று",
    "data.2.l5":"Cros et al. விட்டுச்சென்ற மரபணு ஓட்டக் கேள்விக்கு நகர்வுத் தரவை வழங்கலாம்",
    "disc.title":"இங்குள்ள எதையும் நம்புவதற்கு முன் இதைப் படியுங்கள்",
    "disc.p1":"<strong>இது ஒரு மாணவர் திட்டம்.</strong> BioPod வழித்தட வலையமைப்பு BL6131 பயன்பாட்டு உயிரியல் நிலைத்தன்மைத் திட்டத்திற்காக ஆறு மாணவர்களால் வடிவமைக்கப்பட்டது. இது ஒரு முன்மொழிவும் மாதிரியும், செயல்படுத்தப்பட்ட NParks திட்டம் அல்ல.",
    "disc.p2":"<strong>நாங்கள் NParks உடன் இணைந்தவர்கள் அல்ல.</strong> அனுபவம் வாய்ந்த NParks வேட்டைப் பறவை நோக்கர் மற்றும் NParks சூழலியல் நிபுணர்கள், நகர மறுவடிவமைப்பு நிபுணர்கள் குழுவை நாங்கள் கலந்தாலோசித்தோம், அவர்களின் ஆலோசனை இந்த வடிவமைப்பை வடிவமைத்தது — ஆனால் இருவரும் இத்திட்டத்தை அங்கீகரிக்கவில்லை, தரவுப் பகிர்வு ஒப்பந்தமும் இல்லை. மேலே விவரிக்கப்பட்ட SGBioAtlas ஒருங்கிணைப்பு ஒரு முன்மொழியப்பட்ட வழி, ஏற்கெனவே உள்ளது அல்ல.",
    "disc.p3":"<strong>இங்கு காட்டப்படும் பார்வைத் தரவும் பயோஸ்கோர் எண்களும் விளக்கத்திற்கானவை.</strong> அவை அமைப்பு நிறுவப்பட்டவுடன் எப்படி வேலை செய்யும் என்பதைக் காட்டுகின்றன, உண்மையான கண்காணிப்புகள் அல்ல. வழித்தடத்தைக் கேளுங்கள் பலகை ஒரு குறிப்புப் பதிவை இயக்குகிறது, நேரலை அல்ல.",
    "disc.p4":"<strong>பறவை நலன்.</strong> இங்கு விவரிக்கப்பட்ட அனைத்து ஒலிபரப்பும் தொடர்பு மற்றும் கூட்ட அழைப்புகளை மட்டுமே, விடியல் மற்றும் அந்தி நேரங்களில், இயற்கையான ஒலியளவில் பயன்படுத்துகிறது. நீங்களே அழைப்பு ஒலிபரப்பைப் பயன்படுத்தினால், American Birding Association நெறிமுறைகளைப் பின்பற்றுங்கள் — காட்டுப் பறவைகளுக்கு எல்லைப் பாடலை ஒலிபரப்புவது உண்மையான அழுத்தத்தை ஏற்படுத்தும்.",
    "disc.p5":"<strong>பதிவுகள்.</strong> இத்தளத்தில் உள்ள பறவை அழைப்புகள் Xeno-Canto தொகுப்பிலிருந்து வந்தவை; அவை அசல் பதிவாளர்களின் உடைமையாகவே இருக்கின்றன, அந்தந்த Creative Commons உரிமங்களின் கீழ் பயன்படுத்தப்படுகின்றன. ஒவ்வொரு பதிவுடனும் பட்டியல் எண் காட்டப்படுகிறது.",
    "refs.title":"ஆதாரங்கள்",
    "foot.blurb":"ஒலி மீட்பு, உள்நாட்டு நடவு மற்றும் குடிமக்கள் அறிவியல் மூலம் சிங்கப்பூரின் துண்டிக்கப்பட்ட காட்டுப் பறவைக் கூட்டங்களை மீண்டும் இணைத்தல்.",
    "foot.explore":"ஆராயுங்கள்","foot.take":"பங்கேற்கவும்","foot.dataUse":"தரவை எப்படிப் பயன்படுத்துகிறோம்",
    "foot.legal":"SG பசுமைத் திட்டம் 2030 — இயற்கையில் நகரம் இலக்குடன் இணைந்த மாணவர் திட்டம். NParks உடன் இணைந்ததோ அங்கீகரிக்கப்பட்டதோ அல்ல. பறவைப் பதிவுகள் அசல் பதிவாளர்களின் உடைமை.",
    "d.id":"அடையாளம்","d.facts":"முக்கிய தகவல்","d.sounds":"ஒலிகள்","d.pods":"பதிவான இடங்கள்",
    "d.layer":"அடுக்கு","d.diet":"உணவு","d.where":"இடம்","d.status":"நிலை",
    "d.close":"மூடு","d.viewPod":"வரைபடத்தில் பார்"
  }
};

/* English strings generated by JavaScript rather than written in the HTML. */
const EN_EXTRA = {
  "sp.more":"View full profile",
  "log.ok":"Thank you — sighting recorded.",
  "log.err":"Please choose a pod and a species first.",
  "log.selectPod":"Select a pod…",
  "log.selectSpecies":"Select a species…",
  "log.other":"Other bird",
  "log.unsure":"Not sure — heard it only",
  "behav.foraging":"Foraging","behav.perching":"Perching","behav.calling":"Calling",
  "behav.flying":"Flying through","behav.planting":"In the planting",
  "d.id":"Identification","d.facts":"Key facts","d.sounds":"Sounds","d.pods":"Recorded at",
  "d.layer":"Layer","d.diet":"Diet","d.where":"Where","d.status":"Status",
  "d.close":"Close","d.viewPod":"View on map"
};
