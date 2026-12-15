const SITE_DATA = {
  meta: {
    brand: "Piston's Marine Logbook",
    author: "Kaan Tekin",
    alias: "a.k.a. Piston",
    slogan: {
      tr: "Keşfet. Öğren. Geliş.",
      en: "Explore. Learn. Grow."
    },
    linkedin: "https://www.linkedin.com/in/kaanstekin/"
  },

  ui: {
    tr: {
      navAbout: "Hakkımda",
      navCadets: "Stajyer Paketi",
      navPodcasts: "Podcast",
      navCareer: "Kariyer",
      navIndustry: "Endüstri & Teknoloji",
      navNews: "Haberler",
      navCulture: "Kültür & Seçki",
      navContact: "İletişim",
      heroBadge: "DENİZCİLİK MÜHENDİSLİĞİ NOTLARI & KAYNAK MERKEZİ",
      heroSubtitle: "Gemi makineleri, sürdürülebilir denizcilik ve genç denizciler için derlenmiş bağımsız dijital seyir defteri.",
      heroBtnPrimary: "Stajyer Paketini Keşfet",
      heroBtnSecondary: "Hakkımda",
      aboutTitle: "Kaptan Köşkü & Makine Dairesi Notu",
      aboutRole: "Gemi Makineleri İşletme Mezunu (Bölüm Birincisi) — Denizcilik Tutkunu",
      aboutBio1: "Gemi Makineleri İşletme programından bölüm birincisi ve onur öğrencisi olarak mezun oldum. Kimyasal tanker ve Ro-Ro gemilerinde gerçekleştirdiğim deniz stajlarımda; havuzlama (drydocking), ana ve yardımcı makine bakım-onarım operasyonları ile SIRE 2.0, PSC ve RNA denetim süreçlerinde saha deneyimi edindim.",
      aboutBio2: "Sivil toplum ve öğrenci yayınları bünyesinde sürdürülebilir denizcilik projelerine katkı sunuyor; akademik ve mesleki olarak alternatif deniz yakıtları, LNG sistemleri ve yeşil gemi teknolojileri üzerine araştırmalar yürütüyorum. Bu platformu, genç denizcilerin ve stajyerlerin ihtiyaç duyduğu güvenilir kaynaklara tek noktadan ulaşabilmesi amacıyla oluşturdum.",
      highlightsTitle: "Öne Çıkan Yetkinlik & Deneyimler",
      highlights: [
        "Bölüm Birincisi & Onur Öğrencisi",
        "Kimyasal Tanker & Ro-Ro Makine Stajı",
        "Drydocking & Makine Bakım-Onarım Tecrübesi",
        "SIRE 2.0, PSC & RNA Denetim Süreçleri",
        "Sürdürülebilir Denizcilik & Yayın Çalışmaları"
      ],
      interestsTitle: "Odak Alanlarım",
      interests: ["LNG Carriers & FSRU", "FLNG", "Alternative Fuels", "Green Shipping", "Offshore & Subsea", "Marine R&D"],
      ataturkQuote: "“Denizciliği Türk'ün büyük ülküsü olarak düşünmeli ve onu az zamanda başarmalıyız.”",
      ataturkAuthor: "Mustafa Kemal Atatürk",
      ataturkNote: "Türk Denizcilik Vizyonu & Mirası",
      cadetsTitle: "For Cadets — The Cadet Ultimate Pack",
      cadetsSubtitle: "Denizcilik yolculuğuna başlarken ihtiyacın olan her şey tek noktada.",
      searchPlaceholder: "Kaynak, kurum veya konu ara (örn: STCW, DNV, CV, LNG)...",
      filterAll: "Tümü",
      podcastsTitle: "Podcasts & Audio Logbook",
      podcastsSubtitle: "Kendi sesli seyir defterim ve denizcilik/İngilizce gelişimi için seçtiğim yayınlar.",
      featuredBadge: "BENİM PODCASTİM",
      careerTitle: "Career Resources",
      careerSubtitle: "Şirket listeleri, CV/LinkedIn rehberleri, DGS kılavuzları ve sertifikalı eğitim platformları.",
      industryTitle: "Industry & Technology",
      industrySubtitle: "Alternatif yakıtlar, karbonsuzlaşma, klas kuruluşları, makine üreticileri ve yeşil denizcilik eğitimleri.",
      newsTitle: "Maritime News & Press",
      newsSubtitle: "Küresel ve yerel denizcilik gündemini, filo yatırımlarını ve enerji dönüşümünü takip edebileceğin açık erişimli haber portalları.",
      cultureTitle: "Maritime Culture — Kitap & Sinema Seçkisi",
      cultureSubtitle: "Açık deniz ruhunu, mücadeleyi ve teknik merakı besleyen başucu eserleri.",
      booksHeading: "Okuma Listesi",
      moviesHeading: "İzleme Listesi",
      contactTitle: "Bağlantıda Kalalım",
      contactText: "Soruların, proje önerilerin veya denizcilik üzerine sohbet etmek için LinkedIn üzerinden bana doğrudan ulaşabilirsin.",
      contactBtn: "LinkedIn Profilime Git",
      footerNote: "Piston's Marine Logbook — Genç denizciler için açık erişimli bilgi merkezi.",
      openLink: "Kaynağa Git ↗",
      listenSpotify: "Spotify'da Dinle ↗"
    },
    en: {
      navAbout: "About Me",
      navCadets: "Cadet Pack",
      navPodcasts: "Podcasts",
      navCareer: "Career",
      navIndustry: "Industry & Tech",
      navNews: "News",
      navCulture: "Culture",
      navContact: "Contact",
      heroBadge: "MARINE ENGINEERING NOTES & RESOURCE HUB",
      heroSubtitle: "An independent digital logbook curating technical guides, career tools, and sustainable maritime insights for young seafarers.",
      heroBtnPrimary: "Explore Cadet Pack",
      heroBtnSecondary: "About Me",
      aboutTitle: "Bridge & Engine Room Profile",
      aboutRole: "Valedictorian Marine Machinery Operations Graduate — Maritime Enthusiast",
      aboutBio1: "I graduated as the valedictorian and an honor student in Marine Machinery Operations. During my seagoing service as an Engine Cadet onboard chemical tankers and Ro-Ro vessels, I gained hands-on field experience in drydocking, main and auxiliary engine maintenance, and SIRE 2.0, PSC, and RNA inspection processes.",
      aboutBio2: "Alongside contributing to sustainability-focused maritime initiatives and publications, my academic and technical focus centers on alternative marine fuels, LNG systems, and green shipping technologies. I created this platform to serve as a clean, reliable resource hub for maritime students and young seafarers.",
      highlightsTitle: "Key Highlights & Credentials",
      highlights: [
        "Department Valedictorian & Honor Student",
        "Chemical Tanker & Ro-Ro Engine Cadet Experience",
        "Drydocking & Marine Machinery Maintenance",
        "SIRE 2.0, PSC & RNA Inspection Protocols",
        "Sustainable Maritime & Editorial Initiatives"
      ],
      interestsTitle: "Core Focus Areas",
      interests: ["LNG Carriers & FSRU", "FLNG", "Alternative Fuels", "Green Shipping", "Offshore & Subsea", "Marine R&D"],
      ataturkQuote: "“We must consider maritime as the great national ideal of the Turks and achieve it in a short time.”",
      ataturkAuthor: "Mustafa Kemal Atatürk",
      ataturkNote: "Turkish Maritime Vision & Heritage",
      cadetsTitle: "For Cadets — The Cadet Ultimate Pack",
      cadetsSubtitle: "Everything you need to start your maritime journey, organized in one place.",
      searchPlaceholder: "Search resources, authorities, or topics (e.g., STCW, DNV, CV, LNG)...",
      filterAll: "All",
      podcastsTitle: "Podcasts & Audio Logbook",
      podcastsSubtitle: "My personal green shipping audio logbook alongside curated maritime and English listening shows.",
      featuredBadge: "MY PODCAST",
      careerTitle: "Career Resources",
      careerSubtitle: "Curated shipping company directories, CV/LinkedIn guides, academic transfer paths, and online academies.",
      industryTitle: "Industry & Technology",
      industrySubtitle: "Alternative fuels, decarbonization insights, classification societies, engine OEMs, and green shipping courses.",
      newsTitle: "Maritime News & Press",
      newsSubtitle: "Open-access global and Turkish maritime news portals covering fleet investments, safety, and energy transition.",
      cultureTitle: "Maritime Culture — Books & Cinema",
      cultureSubtitle: "Essential books and films capturing seafaring resilience, engineering curiosity, and life at sea.",
      booksHeading: "Reading List",
      moviesHeading: "Watchlist",
      contactTitle: "Let's Connect",
      contactText: "Feel free to reach out via LinkedIn for maritime discussions, project ideas, or networking.",
      contactBtn: "Connect on LinkedIn",
      footerNote: "Piston's Marine Logbook — Open-access knowledge hub for young seafarers.",
      openLink: "Open Resource ↗",
      listenSpotify: "Listen on Spotify ↗"
    }
  },

  cadetCategories: [
    { id: "all", tr: "Tümü", en: "All" },
    { id: "rights", tr: "Haklar & Mevzuat", en: "Rights & Regulations" },
    { id: "internship", tr: "Staj Süreci", en: "Internship" },
    { id: "onboard", tr: "Gemi Yaşamı", en: "Onboard Prep" },
    { id: "technical", tr: "Teknik Bilgi", en: "Technical Knowledge" },
    { id: "english", tr: "Denizcilik & Genel İngilizce", en: "Maritime & General English" },
    { id: "authorities", tr: "Resmî Kurumlar", en: "Official Authorities" }
  ],

  cadetResources: [
    {
      category: "rights",
      title: { tr: "Stajyer Hakları El Kitabı", en: "Cadet Rights Handbook" },
      desc: {
        tr: "Deniz stajına çıkacak öğrencilerin yasal hakları, çalışma koşulları ve temel sorumlulukları.",
        en: "Comprehensive Turkish guide covering legal rights, working conditions, and responsibilities of maritime cadets."
      },
      publisher: "DARGEB",
      type: { tr: "Rehber", en: "Handbook" },
      lang: "TR",
      url: "https://dargeb.com/stajyer-haklari-el-kitabi/"
    },
    {
      category: "rights",
      title: { tr: "Denizciler İçin Yıpranma Payı Kılavuzu", en: "Seafarers' Early Retirement & Service Credit Guide" },
      desc: {
        tr: "Fiili hizmet süresi zammı (yıpranma payı) ve sosyal güvenlik haklarına dair bilgilendirme rehberi.",
        en: "Detailed Turkish guide explaining actual service period increments and social security rights for seafarers."
      },
      publisher: "DARGEB",
      type: { tr: "Kılavuz", en: "Guide" },
      lang: "TR",
      url: "https://dargeb.com/yipranma-payi-kilavuzu/"
    },
    {
      category: "rights",
      title: { tr: "IMO STCW Sözleşmesi Genel Çerçevesi", en: "IMO STCW Convention Overview" },
      desc: {
        tr: "Gemiadamlarının eğitimi, belgelendirilmesi ve vardiya standartlarına dair uluslararası temel sözleşme.",
        en: "International standards of training, certification, and watchkeeping for seafarers worldwide."
      },
      publisher: "IMO",
      type: { tr: "Mevzuat", en: "Regulation" },
      lang: "EN",
      url: "https://www.imo.org/en/OurWork/HumanElement/Pages/STCW-Conv-LINK.aspx"
    },
    {
      category: "internship",
      title: { tr: "Açık Deniz Stajı İçin Stajyer Kılavuzu", en: "Seagoing Internship Guide for Cadets" },
      desc: {
        tr: "Staj başvurusundan evrak hazırlığına ve gemiye katılışa kadar adım adım açık deniz stajı rehberi.",
        en: "Step-by-step roadmap from internship applications and documentation to joining a vessel."
      },
      publisher: "DARGEB",
      type: { tr: "Kılavuz", en: "Guide" },
      lang: "TR",
      url: "https://dargeb.com/acik-deniz-staji-icin-stajyer-kilavuzu/"
    },
    {
      category: "internship",
      title: { tr: "Denizciler İçin Yabancı Gemiler Kılavuzu", en: "Guide for Working on Foreign Vessels" },
      desc: {
        tr: "Yabancı bayraklı gemilerde çalışma dinamikleri, çok uluslu ekip kültürü ve hazırlık tavsiyeleri.",
        en: "Practical insights on working aboard foreign-flagged vessels and adapting to multinational crews."
      },
      publisher: "DARGEB",
      type: { tr: "Kılavuz", en: "Guide" },
      lang: "TR",
      url: "https://dargeb.com/dargeb-dernegi-denizciler-icin-yabanci-gemiler-kilavuzu/"
    },
    {
      category: "onboard",
      title: { tr: "Emniyet Ekipmanlarından Sorumlu Zabit El Kitabı", en: "Safety Officer Handbook" },
      desc: {
        tr: "Gemi içi LSA/FFA emniyet ekipmanları, kontrolleri ve denetim hazırlıkları için pratik el kitabı.",
        en: "Practical onboard reference covering LSA/FFA safety equipment maintenance and inspection readiness."
      },
      publisher: "DARGEB",
      type: { tr: "El Kitabı", en: "Handbook" },
      lang: "TR",
      url: "https://dargeb.com/emniyet-ekipmanlarindan-sorumlu-zabit-el-kitabi/"
    },
    {
      category: "technical",
      title: { tr: "Güverte ve Makine Ders Notları Arşivi", en: "Deck & Engine Lecture Notes Archive" },
      desc: {
        tr: "Gemi makineleri ve güverte bölümleri için derlenmiş akademik ders notları ve sınav kaynakları.",
        en: "Curated Turkish academic lecture notes covering marine machinery and deck operations."
      },
      publisher: "DARGEB",
      type: { tr: "Ders Notu", en: "Study Notes" },
      lang: "TR",
      url: "https://dargeb.com/kategori/ders-notlari/"
    },
    {
      category: "english",
      title: { tr: "IMO SMCP — Standart Denizcilik İletişim Kalıpları", en: "IMO Standard Marine Communication Phrases (SMCP)" },
      desc: {
        tr: "Gemi içi ve gemi-liman arası güvenli iletişim için uluslararası standart denizcilik İngilizcesi kalıpları.",
        en: "Essential standardized English phrases adopted by IMO for safe onboard and ship-to-shore communication."
      },
      publisher: "IMO",
      type: { tr: "Standart", en: "Standard" },
      lang: "EN",
      url: "https://www.imo.org/en/OurWork/Safety/Pages/StandardMarineCommunicationPhrases.aspx"
    },
    {
      category: "english",
      title: { tr: "Voscreen (General English & Listening)", en: "Voscreen (General English & Listening)" },
      desc: {
        tr: "Kısa film ve video kesitleriyle İngilizce dinleme (listening) ve anlama refleksini geliştiren platform.",
        en: "Interactive video-based platform to sharpen English listening comprehension and natural phrasing."
      },
      publisher: "Voscreen",
      type: { tr: "Dil Aracı", en: "Language Tool" },
      lang: "EN",
      url: "https://www.voscreen.com"
    },
    {
      category: "english",
      title: { tr: "Busuu (General English & Practice)", en: "Busuu (General English & Practice)" },
      desc: {
        tr: "Seviye bazlı dil dersleri ve topluluk geri bildirimiyle düzenli İngilizce pratik imkânı.",
        en: "Structured language courses with native-speaker feedback for consistent English improvement."
      },
      publisher: "Busuu",
      type: { tr: "Uygulama", en: "App" },
      lang: "TR/EN",
      url: "https://www.busuu.com"
    },
    {
      category: "english",
      title: { tr: "Language Reactor (Chrome Eklentisi)", en: "Language Reactor (Chrome Extension)" },
      desc: {
        tr: "YouTube ve dijital içerikleri çift altyazı ve anlık kelime sözlüğüyle dil çalışma aracına dönüştürür.",
        en: "Browser extension adding dual subtitles and instant dictionary lookup to YouTube and streaming media."
      },
      publisher: "Language Reactor",
      type: { tr: "Eklenti", en: "Extension" },
      lang: "EN",
      url: "https://www.languagereactor.com/"
    },
    {
      category: "authorities",
      title: { tr: "IMO — Uluslararası Denizcilik Örgütü", en: "IMO — International Maritime Organization" },
      desc: {
        tr: "SOLAS, MARPOL ve küresel deniz emniyeti standartlarını belirleyen Birleşmiş Milletler uzmanlık kuruluşu.",
        en: "The UN specialized agency responsible for the safety, security, and environmental performance of shipping."
      },
      publisher: "IMO",
      type: { tr: "Resmî Kurum", en: "Authority" },
      lang: "EN",
      url: "https://www.imo.org/"
    },
    {
      category: "authorities",
      title: { tr: "T.C. UAB — Denizcilik Genel Müdürlüğü", en: "Turkish Directorate General of Maritime Affairs" },
      desc: {
        tr: "Gemiadamı yeterlikleri, staj mevzuatı, sınav duyuruları ve ulusal denizcilik istatistikleri.",
        en: "Official Turkish authority for seafarer certification, cadet regulations, exams, and maritime statistics."
      },
      publisher: "T.C. UAB",
      type: { tr: "Resmî Kurum", en: "Authority" },
      lang: "TR",
      url: "https://denizcilik.uab.gov.tr/"
    },
    {
      category: "authorities",
      title: { tr: "EMSA — Avrupa Deniz Emniyeti Ajansı", en: "EMSA — European Maritime Safety Agency" },
      desc: {
        tr: "Avrupa deniz emniyeti standartları, çevresel düzenlemeler ve teknik denetim raporları.",
        en: "Technical reports, safety standards, and environmental compliance updates across European waters."
      },
      publisher: "EMSA",
      type: { tr: "Resmî Kurum", en: "Authority" },
      lang: "EN",
      url: "https://www.emsa.europa.eu/"
    }
  ],

  podcasts: [
    {
      featured: true,
      title: "Piston's Green Shipping Logbook",
      host: "Kaan Tekin",
      tag: { tr: "Yeşil Denizcilik & Kariyer", en: "Green Shipping & Career" },
      desc: {
        tr: "Alternatif deniz yakıtları, sürdürülebilir gemi teknolojileri ve genç bir makinecinin saha notları üzerine kişisel podcast yayınım.",
        en: "My personal podcast covering alternative marine fuels, sustainable shipping tech, and field notes from a young marine engineer."
      },
      lang: "TR",
      url: "https://open.spotify.com/show/4PbmgaBZYDKkCxAscBcSES?si=5ac02be65c164ce8"
    },
    {
      featured: false,
      title: "Shaping a Better Maritime World",
      host: "Bureau Veritas",
      tag: { tr: "Sektörel & Teknik", en: "Maritime Industry" },
      desc: {
        tr: "Klas kuruluşu Bureau Veritas uzmanlarından karbonsuzlaşma, deniz güvenliği ve yeni nesil gemi teknolojileri üzerine İngilizce yayın.",
        en: "Expert discussions from Bureau Veritas on decarbonization, maritime safety, and emerging vessel technologies."
      },
      lang: "EN",
      url: "https://open.spotify.com/show/7ddoddqpJr1eBMuctJP9AQ?si=7fb2f76b5d0e4938"
    },
    {
      featured: false,
      title: "BBC Learning English Stories",
      host: "BBC",
      tag: { tr: "İngilizce Listening", en: "English Listening" },
      desc: {
        tr: "Kelime dağarcığını genişletmek ve akıcı İngilizce dinleme pratiği yapmak için kısa ve sürükleyici sesli hikayeler.",
        en: "Engaging short audio stories ideal for building vocabulary and sharpening daily English listening skills."
      },
      lang: "EN",
      url: "https://open.spotify.com/show/0KuFCfATcIhZ8sSNdTKUwi?si=40758e47a83d4436"
    }
  ],

  careerResources: [
    {
      title: { tr: "Denizcilik Şirketleri Listesi", en: "Maritime Companies Directory" },
      desc: {
        tr: "Staj ve iş başvuruları için derlenmiş güncel Türk ve uluslararası denizcilik şirketleri rehberi.",
        en: "Curated directory of Turkish and international shipping companies for cadetship and job applications."
      },
      publisher: "DARGEB",
      type: { tr: "Şirket Rehberi", en: "Directory" },
      lang: "TR",
      url: "https://dargeb.com/kategori/yayinlar/sirketler-listesi/"
    },
    {
      title: { tr: "Denizciler İçin CV Hazırlama Kılavuzu", en: "Maritime CV Preparation Guide" },
      desc: {
        tr: "Denizcilik sektörüne uygun, net ve profesyonel özgeçmiş hazırlama teknikleri.",
        en: "Structured guidelines on crafting an industry-standard maritime CV that stands out to crewing teams."
      },
      publisher: "DARGEB",
      type: { tr: "Kılavuz", en: "Guide" },
      lang: "TR",
      url: "https://dargeb.com/dargeb-dernegi-cv-hazirlama-kilavuzu/"
    },
    {
      title: { tr: "Denizciler İçin LinkedIn Kılavuzu", en: "LinkedIn Optimization Guide for Seafarers" },
      desc: {
        tr: "Denizcilik öğrencileri ve zabit adayları için profesyonel LinkedIn profili oluşturma ve networking rehberi.",
        en: "Actionable tips for building a strong maritime presence and professional network on LinkedIn."
      },
      publisher: "DARGEB",
      type: { tr: "Kılavuz", en: "Guide" },
      lang: "TR",
      url: "https://dargeb.com/dargeb-dernegi-denizciler-icin-linkedin-kilavuzu/"
    },
    {
      title: { tr: "DGS (Dikey Geçiş Sınavı) Kılavuzları", en: "Vertical Transfer Exam (DGS) Guides" },
      desc: {
        tr: "Önlisans denizcilik programlarından lisans mühendislik fakültelerine geçiş süreci ve tercih rehberleri.",
        en: "Academic progression guides for associate degree maritime graduates transitioning to B.Sc. engineering."
      },
      publisher: "DARGEB",
      type: { tr: "Akademik", en: "Academic" },
      lang: "TR",
      url: "https://dargeb.com/kategori/dgs-kilavuzu/"
    },
    {
      title: { tr: "Marine Insight Academy (Ücretli & Ücretsiz Kurslar)", en: "Marine Insight Academy (All Courses)" },
      desc: {
        tr: "Gemi makineleri, operasyonlar ve emniyet konularında çevrimiçi teknik sertifika programları.",
        en: "Online technical certificate programs covering marine engineering, vessel operations, and safety."
      },
      publisher: "Marine Insight",
      type: { tr: "Eğitim Platformu", en: "Academy" },
      lang: "EN",
      url: "https://academy.marineinsight.com/"
    },
    {
      title: { tr: "Marine Insight — Ücretsiz Denizcilik Kursları", en: "Marine Insight — Free Maritime Courses" },
      desc: {
        tr: "Denizcilik öğrencilerinin ücretsiz erişebileceği temel mühendislik ve operasyon modülleri.",
        en: "Complimentary online courses designed for maritime students and junior officers."
      },
      publisher: "Marine Insight",
      type: { tr: "Ücretsiz Kurs", en: "Free Course" },
      lang: "EN",
      url: "https://academy.marineinsight.com/free-courses/"
    }
  ],

  industryResources: [
    {
      title: { tr: "DNV Maritime — Alternatif Yakıtlar & Karbonsuzlaşma", en: "DNV Maritime — Alternative Fuels & Decarbonization" },
      desc: {
        tr: "LNG, metanol, amonyak, hidrojen ve gemi enerji verimliliği üzerine teknik raporlar ve analizler.",
        en: "Technical insights, whitepapers, and forecasts on LNG, methanol, ammonia, hydrogen, and vessel efficiency."
      },
      publisher: "DNV",
      type: { tr: "Klas Kuruluşu", en: "Class Society" },
      lang: "EN",
      url: "https://www.dnv.com/maritime/"
    },
    {
      title: { tr: "Lloyd's Register — Maritime Decarbonisation Hub", en: "Lloyd's Register — Maritime Decarbonisation Hub" },
      desc: {
        tr: "Sıfır emisyonlu yakıtlar, alternatif tahrik sistemleri ve gelecek nesil gemi teknolojileri araştırmaları.",
        en: "Research and engineering guidance on zero-emission fuels and next-generation propulsion systems."
      },
      publisher: "Lloyd's Register",
      type: { tr: "Klas Kuruluşu", en: "Class Society" },
      lang: "EN",
      url: "https://www.lr.org/en/expertise/maritime-energy-transition/"
    },
    {
      title: { tr: "Wärtsilä Marine — Sürdürülebilir Gemi Teknolojileri", en: "Wärtsilä Marine — Sustainable Marine Tech" },
      desc: {
        tr: "Çift yakıtlı (dual-fuel) motorlar, LNG sistemleri, hibrit tahrik ve enerji dönüşümü çözümleri.",
        en: "Engineering innovations in dual-fuel engines, LNG handling systems, hybrid propulsion, and energy saving."
      },
      publisher: "Wärtsilä",
      type: { tr: "Makine Üreticisi", en: "OEM Tech" },
      lang: "EN",
      url: "https://www.wartsila.com/marine"
    },
    {
      title: { tr: "MAN Energy Solutions — Geleceğin Deniz Yakıtları", en: "MAN Energy Solutions — Marine & Future Fuels" },
      desc: {
        tr: "İki ve dört zamanlı gemi ana makineleri ile LNG, metanol ve amonyak motor teknolojileri teknik bültenleri.",
        en: "Technical publications on two-stroke and four-stroke marine engines running on LNG, methanol, and ammonia."
      },
      publisher: "MAN ES",
      type: { tr: "Makine Üreticisi", en: "OEM Tech" },
      lang: "EN",
      url: "https://www.man-es.com/marine"
    },
    {
      title: { tr: "Green Shipping Ücretsiz Kursu", en: "Green Shipping Free Course" },
      desc: {
        tr: "Sürdürülebilir denizcilik, emisyon azaltımı ve yeşil gemi teknolojilerine giriş eğitimi.",
        en: "Introductory online course on sustainable shipping practices and emission reduction technologies."
      },
      publisher: "Marine Insight",
      type: { tr: "Ücretsiz Kurs", en: "Free Course" },
      lang: "EN",
      url: "https://academy.marineinsight.com/free-courses/green-shipping-free/"
    },
    {
      title: { tr: "Deniz Kirliliği (Marine Pollution) Ücretsiz Kursu", en: "Marine Pollution Free Course" },
      desc: {
        tr: "MARPOL kuralları, deniz kirliliğinin önlenmesi ve çevresel uyumluluk üzerine ücretsiz eğitim modülü.",
        en: "Free training module covering MARPOL regulations, pollution prevention, and environmental compliance."
      },
      publisher: "Marine Insight",
      type: { tr: "Ücretsiz Kurs", en: "Free Course" },
      lang: "EN",
      url: "https://academy.marineinsight.com/free-courses/marine-pollution-free/"
    },
    {
      title: { tr: "Denizde Kadın Yayınları", en: "Women in Maritime Publications" },
      desc: {
        tr: "Denizcilik sektöründe görev alan kadın zabit ve profesyonellerin deneyimleri ve farkındalık çalışmaları.",
        en: "Stories, interviews, and awareness publications highlighting women seafarers and maritime professionals."
      },
      publisher: "DARGEB",
      type: { tr: "Yayın / Kültür", en: "Publication" },
      lang: "TR",
      url: "https://dargeb.com/kategori/denizde-kadin/"
    }
  ],

  newsResources: [
    {
      title: { tr: "Offshore Energy — LNG, Alternative Fuels & Green Tech", en: "Offshore Energy — LNG, Alternative Fuels & Green Tech" },
      desc: {
        tr: "LNG, FSRU, FLNG, alternatif deniz yakıtları, yeşil denizcilik ve açık deniz enerji projeleri üzerine kapsamlı haber portalı.",
        en: "Comprehensive news coverage on LNG, FSRU/FLNG, alternative marine fuels, green shipping, and offshore energy."
      },
      publisher: "Offshore Energy",
      type: { tr: "Enerji & Denizcilik", en: "Energy & Marine" },
      lang: "EN",
      url: "https://www.offshore-energy.biz/"
    },
    {
      title: { tr: "Splash247 — Küresel Denizcilik & Armatörlük Haberleri", en: "Splash247 — Global Maritime & Shipping News" },
      desc: {
        tr: "Uluslararası deniz ticareti, yeni gemi siparişleri, alternatif yakıt yatırımları ve filo gelişmeleri.",
        en: "High-frequency global maritime journalism covering shipowners, newbuilds, decarbonization, and shipping markets."
      },
      publisher: "Splash247",
      type: { tr: "Küresel Basın", en: "Global News" },
      lang: "EN",
      url: "https://splash247.com/"
    },
    {
      title: { tr: "gCaptain — Deniz Emniyeti, Operasyon & Saha Haberleri", en: "gCaptain — Maritime Safety & Operations News" },
      desc: {
        tr: "Açık deniz operasyonları, deniz kazaları, mühendislik gelişmeleri ve aktif gemiadamlarına yönelik haber akışı.",
        en: "Leading maritime portal focused on offshore operations, marine incidents, engineering, and active mariners."
      },
      publisher: "gCaptain",
      type: { tr: "Operasyon & Saha", en: "Maritime Press" },
      lang: "EN",
      url: "https://gcaptain.com/"
    },
    {
      title: { tr: "Marine Insight — Global Shipping News", en: "Marine Insight — Global Shipping News" },
      desc: {
        tr: "Dünya denizcilik sektöründen güncel operasyonel gelişmeler, regülasyonlar ve filo haberleri.",
        en: "Daily global maritime news covering fleet innovations, regulations, and industry developments."
      },
      publisher: "Marine Insight",
      type: { tr: "Haber Portalı", en: "News" },
      lang: "EN",
      url: "https://www.marineinsight.com/category/shipping-news/"
    },
    {
      title: { tr: "Haber Denizde — Yerel Denizcilik Haberleri", en: "Haber Denizde — Turkish Maritime News" },
      desc: {
        tr: "Türk denizcilik sektörü, tersaneler, armatörler ve denizcilik eğitimine dair güncel haber akışı.",
        en: "Up-to-date news portal focusing on Turkish shipping, shipyards, and maritime education."
      },
      publisher: "Haber Denizde",
      type: { tr: "Yerel Basın", en: "Local News" },
      lang: "TR",
      url: "https://www.haberdenizde.com/"
    },
    {
      title: { tr: "7Deniz — Denizcilik ve Gemi İnşa Haberleri", en: "7Deniz — Turkish Shipping & Shipbuilding News" },
      desc: {
        tr: "Türkiye gemi inşa sanayii, liman işletmeciliği ve deniz ticareti odaklı sektörel haber kaynağı.",
        en: "Turkish maritime portal covering shipbuilding, ports, shipowners, and industry updates."
      },
      publisher: "7Deniz",
      type: { tr: "Yerel Basın", en: "Local News" },
      lang: "TR",
      url: "https://www.7deniz.net/"
    },
    {
      title: { tr: "Deniz Haber Ajansı — Sektörel Haber Akışı", en: "Deniz Haber Agency — Maritime News" },
      desc: {
        tr: "Türkiye ve dünya denizciliğinden günlük sıcak gelişmeler, mevzuat duyuruları ve sektörel analizler.",
        en: "Daily breaking news, regulatory updates, and maritime sector coverage from Turkey and worldwide."
      },
      publisher: "Deniz Haber",
      type: { tr: "Haber Ajansı", en: "News Agency" },
      lang: "TR",
      url: "https://www.denizhaber.net/"
    }
  ],

  culture: {
    books: [
      {
        title: "Martin Eden",
        author: "Jack London",
        note: {
          tr: "Denizcilik geçmişine sahip genç bir adamın okuma, öğrenme ve kendini inşa etme tutkusuyla verdiği tavizsiz mücadeleyi anlatan başyapıt.",
          en: "A timeless masterpiece following a young sailor's relentless pursuit of knowledge, self-education, and personal transformation."
        }
      },
      {
        title: "İhtiyar Balıkçı (The Old Man and the Sea)",
        author: "Ernest Hemingway",
        note: {
          tr: "Açık denizde sabır, dayanıklılık ve doğaya duyulan derin saygıyı yansıtan ölümsüz klasik.",
          en: "An enduring classic reflecting patience, resilience, and deep respect for the sea."
        }
      },
      {
        title: "Karanlığın Yüreği (Heart of Darkness)",
        author: "Joseph Conrad",
        note: {
          tr: "Uzun yıllar ticaret gemilerinde kaptanlık yapmış Conrad'ın denizcilik psikolojisini ve açık deniz atmosferini işlediği eser.",
          en: "Written by master mariner Joseph Conrad, exploring the psychological depth and atmosphere of seafaring life."
        }
      },
      {
        title: "Denizler Altında Yirmi Bin Fersah",
        author: "Jules Verne",
        note: {
          tr: "Gemi makineleri, denizaltı mühendisliği ve deniz teknolojilerine duyulan merakın edebiyattaki en ikonik yansıması.",
          en: "An iconic celebration of marine engineering, propulsion curiosity, and underwater exploration."
        }
      }
    ],
    movies: [
      {
        title: "The Finest Hours (2016)",
        meta: "Drama / True Story",
        note: {
          tr: "Fırtınada ikiye bölünen bir tankerin makine dairesini ayakta tutma mücadelesini konu alan gerçek olay uyarlaması.",
          en: "True story highlighting the heroic struggle to keep a split tanker's engine room alive during a massive storm."
        }
      },
      {
        title: "Master and Commander: The Far Side of the World (2003)",
        meta: "Historical / Maritime",
        note: {
          tr: "Denizcilik disiplini, gemi içi hiyerarşi, teknik onarım ve açık deniz mücadelesini en gerçekçi işleyen yapım.",
          en: "Realistic portrayal of naval discipline, onboard teamwork, repairs at sea, and maritime leadership."
        }
      },
      {
        title: "All Is Lost (2013)",
        meta: "Survival / Seamanship",
        note: {
          tr: "Açık denizde arıza tespiti, soğukkanlılık ve problem çözme becerisi üzerine neredeyse diyalogsuz saf denizcilik filmi.",
          en: "A gripping study in seamanship, troubleshooting, and composure under extreme pressure at sea."
        }
      },
      {
        title: "Captain Phillips (2013)",
        meta: "Modern Merchant Navy",
        note: {
          tr: "Modern ticaret gemisi operasyonları, köprüüstü/makine dairesi koordinasyonu ve ISPS deniz güvenliği dinamikleri.",
          en: "Modern merchant vessel operations, bridge-engine room coordination, and maritime security protocols."
        }
      }
    ]
  }
};
