// English / Marathi switching.
// English lives in index.html (so the page works without JS and search engines see it).
// Marathi lives here, keyed by data-i18n. Attributes use data-i18n-attr="attr:key".
// Marathi wording of the objective, facilities, admissions and pledge is taken from the
// foundation's own pamphlet and visiting card. Other lines should be checked by a Marathi speaker.
(() => {
  const todo = (t) => `<span class="todo">${t}</span>`;
  const NAME = 'जयहरि फाऊंडेशन';      // as printed on the pamphlet and visiting card
  const HOME = 'मुक्ताई वसतिगृह';
  const LK = 'श्री. लक्ष्मण विठ्ठल कदम';
  const NK = 'सौ. नंदा लक्ष्मण कदम';

  const MR = {
    'meta.title': `${NAME} | ${HOME}`,
    'meta.desc': `${NAME} संचलित ${HOME}, पिंगोरी (ता. पुरंदर, जि. पुणे): एकल पालक असलेल्या आणि आर्थिकदृष्ट्या दुर्बल कुटुंबांतील मुलांना, जात-धर्माचा भेद न करता, मोफत शिक्षण, निवास आणि संगोपन.`,
    'skip': 'मुख्य मजकुराकडे जा',
    'brand': NAME,
    'brand.aria': `${NAME}, मुख्यपृष्ठ`,
    'nav.aria': 'मुख्य',
    'nav.about': 'आमच्याविषयी',
    'nav.home': 'आमचे वसतिगृह',
    'nav.help': 'मदत कशी करावी',
    'nav.trust': 'पारदर्शकता',
    'nav.contact': 'संपर्क',
    'donate': 'देणगी द्या',

    'hero.title': 'प्रत्येक मुलासाठी सुरक्षित, मायेचे घर',
    'hero.lead': `${NAME} संचलित ${HOME}, मु. पो. पिंगोरी, ता. पुरंदर, जि. पुणे येथे एकल पालक असलेल्या आणि आर्थिकदृष्ट्या दुर्बल कुटुंबांतील मुलांना, जात-धर्माचा भेद न करता, मोफत शिक्षण, निवास आणि संगोपन दिले जाते.`,
    'hero.cta': 'आत्ताच देणगी द्या',
    'hero.cta2': 'प्रवेश',
    'hero.alt': 'शेतात नुकतेच लावलेल्या नारळाच्या रोपाभोवती पाच मुले एकत्र बसली आहेत',
    'hero.cap': 'वृक्षारोपण, १४ ऑक्टोबर २०२६',

    'impact.title': 'एका दृष्टिक्षेपात',
    'stat.1v': '८ नोव्हें. २०२५',
    'stat.1': `${HOME} सुरू झाले`,
    'stat.2': 'विद्यार्थ्यांसाठी मोफत निवास, जेवण आणि शिक्षणाची सोय',
    'stat.3v': '५ वी पासून',
    'stat.3': 'पुढील विद्यार्थ्यांना प्रवेश',
    'stat.4v': 'ऑक्टो. २०२५',

    'about.title': `${NAME}विषयी`,
    'about.lead': 'संस्थेचे उद्दिष्ट: एकल पालक असलेल्या आणि आर्थिकदृष्ट्या दुर्बल कुटुंबांतील मुलांना, जात-धर्माचा भेद न करता, शिक्षण, निवास आणि संगोपन देणे.',
    'about.p1': `${LK} आणि ${NK} यांनी या संस्थेची स्थापना केली. १४ ऑक्टोबर २०२५ रोजी संस्थेची नोंदणी झाली. ८ नोव्हेंबर २०२५ रोजी ${HOME}चे उद्घाटन झाले आणि शैक्षणिक वर्ष २०२६-२७ च्या पहिल्या बॅचचे स्वागत झाले.`,
    'about.p2': 'प्रत्येक बालकाला प्रेम, शिक्षण आणि सुरक्षित भविष्य, हाच आमचा संकल्प.',
    'about.alt': `${LK} आणि ${NK}`,
    'about.cap': `संस्थापक ${LK} आणि ${NK}`,

    'home.title': `${HOME}तील जीवन`,
    'home.lead': `पुरंदरच्या डोंगरांच्या कुशीत, पिंगोरी येथे ${HOME}ची नवी इमारत आहे. येथे मुले एकत्र राहतात, शाळेत जातात, अभ्यास करतात, खेळतात आणि मोठी होतात.`,
    'home.alt': `उद्घाटनाच्या दिवशी फुलांच्या कमानीखाली ${HOME}च्या पायऱ्यांवर मुले, पालक आणि पाहुणे`,
    'home.cap': 'उद्घाटनाच्या दिवशी प्रवेशद्वारावर, ८ नोव्हेंबर २०२५',
    'home.c1': 'सुरक्षित व स्वच्छ निवास',
    'home.c1p': 'सुरक्षित व स्वच्छ निवासी व्यवस्था.',
    'home.c2': 'आहार व आवश्यक साहित्य',
    'home.c2p': 'पौष्टिक आहार, वस्त्र-प्रसाधन व आवश्यक साहित्य.',
    'home.c3': 'शाळा आणि अभ्यास',
    'home.c3p': 'शाळेत प्रवेश, शैक्षणिक सहाय्यक व पुस्तके.',
    'home.c4': 'आरोग्य व मार्गदर्शन',
    'home.c4p': 'आरोग्य तपासणी, मार्गदर्शन व सल्ला सेवा.',
    'home.c5': 'खेळ व संस्कार',
    'home.c5p': 'खेळ व संस्कार उपक्रम.',

    'adm.title': 'प्रवेश देणे सुरू आहे',
    'adm.lead': '५ वी पासून पुढील विद्यार्थी. मर्यादित जागा, आजच नोंदणी करा.',
    'adm.p': `प्रवेशासाठी ${LK} किंवा ${NK} यांना फोन करा, किंवा पिंगोरी येथे प्रत्यक्ष भेट द्या.`,

    'gal.title': 'वसतिगृहातील काही क्षण',
    'gal.c1': 'उद्घाटन सोहळा, ८ नोव्हेंबर २०२५',
    'gal.a1': `मोठ्या उपस्थितीत ${HOME}च्या उद्घाटनाची फीत कापताना पाहुणे`,
    'gal.c2': 'पहिल्या बॅचचे सहर्ष स्वागत, २०२६-२७',
    'gal.a2': 'पहिल्या बॅचच्या स्वागत फलकासमोर उभी असलेली पाच मुले',
    'gal.c3': 'बैलपोळा साजरा',
    'gal.a3': 'बैलपोळ्यासाठी सजवलेल्या बैलासोबत मुले आणि वडीलधारी मंडळी',
    'gal.c4': 'वारकऱ्यांसोबत पालखीत',
    'gal.a4': 'पालखीत पांढऱ्या टोप्या घातलेल्या वारकऱ्यांसोबत दप्तर घेतलेली मुले',
    'gal.alt1': 'आंबा आणि नारळाच्या झाडांच्या रांगेत दोन मुले नारळाचे रोप लावत आहेत',
    'gal.c6': `रात्रीच्या प्रकाशात ${HOME}`,
    'gal.a6': `रात्री दिव्यांनी उजळलेले ${HOME}, छतावर भगवा ध्वज`,
    'gal.consent': 'आम्ही फोटो फक्त संमतीनेच प्रसिद्ध करतो, आणि मुलांची पूर्ण नावे किंवा ओळख पटेल असा तपशील कधीही देत नाही.',

    'help.title': 'तुम्ही कशी मदत करू शकता',
    'help.lead': 'प्रत्येक प्रकारच्या मदतीमुळे हे वसतिगृह चालू राहते. तुमच्या सोयीचा मार्ग निवडा.',
    'help.c1': 'दरमहा देणगी',
    'help.c1p': 'दर महिन्याला थोडी रक्कम दिल्यास आम्हाला जेवण, शाळेची फी आणि काळजी यांचे आधीच नियोजन करता येते.',
    'help.c3': 'वस्तूरूपात मदत',
    'help.c3p': 'पुस्तके, कपडे, किराणा आणि शालेय साहित्य यांची मदत होते. आधी आम्हाला फोन करा, सध्या वसतिगृहाला काय हवे आहे ते आम्ही सांगू.',
    'help.c4': 'स्वयंसेवा किंवा भेट',
    'help.c4p': 'दर महिन्याच्या शेवटच्या रविवारी, सकाळी १० ते सायंकाळी ५ या वेळेत पिंगोरी येथे भेट देणाऱ्यांचे स्वागत आहे.',

    'don.title': 'एका मुलाला घर द्या',
    'don.lead': 'तुमची देणगी थेट मुलांच्या जेवण, शिक्षण आणि संगोपनासाठी वापरली जाते.',
    'don.bank': 'बँक हस्तांतरण',
    'don.accName': 'खातेदाराचे नाव',
    'don.accNo': 'खाते क्रमांक',
    'don.branch': 'बँक, शाखा',
    'don.branchPh': 'बँकेचे नाव, शाखा',
    'don.tax': 'आयकर कायद्याच्या कलम 80G अंतर्गत देणगीवर करसवलत मिळते. 80G क्र. AAFTJ3150MF20251 (तात्पुरती, कर निर्धारण वर्ष २०२६-२७ ते २०२८-२९). पावतीसाठी तुमचा PAN आणि भरण्याचा तपशील आम्हाला पाठवा.',

    'form.title': 'तुमची देणगी निवडा',
    'form.freq': 'किती वेळा',
    'form.monthly': 'दरमहा',
    'form.once': 'एकदाच',
    'form.amount': 'रक्कम',
    'form.other': 'किंवा रक्कम लिहा (₹)',
    'form.otherPh': 'उदा. 1500',
    'form.impact': todo('या रकमेतून वसतिगृहात काय होते'),
    'form.secure': 'ऑनलाइन भरण्याची सोय लवकरच सुरू होईल. तोपर्यंत कृपया बँक हस्तांतरणाने देणगी द्या.',

    'trust.lead': 'तुमचा प्रत्येक रुपया कुठे जातो हे तुम्हाला कळावे, म्हणून आम्ही आमच्या नोंदण्या आणि हिशेब प्रसिद्ध करतो.',
    'reg.no': 'सार्वजनिक न्यास क्र.',
    'reg.date': 'नोंदणी दिनांक',
    'reg.dateV': '१४ ऑक्टोबर २०२५',
    'reg.type': 'नोंदणी प्रकार',
    'reg.typePh': 'सार्वजनिक न्यास (कृपया खात्री करा)',
    'reg.numIf': 'क्रमांक, असल्यास',
    'reg.12a': '12A नोंदणी',
    'reg.80g': '80G मान्यता',
    'reg.csr': 'CSR-1 नोंदणी',
    'doc.reg': 'न्यास आणि संस्था नोंदणी प्रमाणपत्रे',
    'doc.annual': 'वार्षिक अहवाल',
    'doc.audit': 'लेखापरीक्षित हिशेब',
    'doc.year': 'वर्ष',

    'contact.title': 'भेट द्या किंवा संपर्क साधा',
    'contact.lead': 'देणगी, भेट किंवा प्रवेशाबद्दल चौकशी असो, आम्हाला तुमच्याशी बोलायला नक्की आवडेल.',
    'contact.addr': 'पत्ता',
    'contact.addrV': `${HOME}, गट नं. ४१९, आदर्श नगर, मु. पो. पिंगोरी, ता. पुरंदर, जि. पुणे, महाराष्ट्र ४१२३०५`,
    'contact.map': 'Google Maps वर पाहा',
    'contact.p1': LK,
    'contact.p2': NK,
    'contact.email': 'ईमेल',
    'contact.hours': 'भेटीची वेळ',
    'contact.hoursPh': 'दिवस आणि वेळ, आणि आधी फोन करावा का',
    'contact.mapTitle': `पिंगोरी येथील ${HOME} दाखवणारा नकाशा`,
    'contact.dir': 'मार्ग पाहा',

    'foot.about': `पिंगोरी, ता. पुरंदर, जि. पुणे येथे मुलांसाठी ${HOME} चालवणारी संस्था.`,
    'foot.explore': 'अधिक माहिती',
    'foot.adm': 'प्रवेश',
    'foot.reports': 'अहवाल आणि नोंदणी',
    'foot.legal': `${NAME}. रजि. नं. F-0065661 (PUN), नोंदणी दिनांक १४ ऑक्टोबर २०२५.`,
    'bar.text': `${HOME}तील मुलांना मदत करा`,

    'stat.2v': '५०',
    'gal.c7': 'स्वातंत्र्य दिन, १५ ऑगस्ट २०२६',
    'gal.a7': 'स्वातंत्र्य दिनी वसतिगृहासमोर संस्थापकांसोबत एकसारखे टी-शर्ट घातलेले विद्यार्थी',
    'gal.c8': 'वसतिगृहात अभ्यासाची वेळ',
    'gal.a8': 'जमिनीवर बसून लहान डेस्कवर वहीत लिहिणारे विद्यार्थी',
    'gal.c9': 'प्रार्थनेची वेळ',
    'gal.a9': 'देव्हाऱ्यासमोर चटईवर बसून प्रार्थना करणारे विद्यार्थी',
    'gal.c10': 'जेजुरी भेट',
    'gal.a10': 'संध्याकाळी जेजुरीच्या गडावर सौ. नंदा कदम आणि हसरे विद्यार्थी',
    'gal.c11': `${HOME}चे विद्यार्थी`,
    'gal.a11': 'संध्याकाळी एकमेकांच्या खांद्यावर हात ठेवून उभी असलेली सहा मुले',
    'gal.c12': 'पिंगोरी परिसरातील डोंगर',
    'gal.a12': 'ढगाळ आकाशाखाली इमारतीमागे हिरवेगार डोंगर',
    'news.title': 'बातम्या आणि व्हिडिओ',
    'news.c2': 'एनडीटीव्ही मराठी बातमीपत्र',
    'news.c3': 'आमच्या विद्यार्थ्यांचे लेझीम',
    'reg.typeV': 'सार्वजनिक न्यास आणि नोंदणीकृत संस्था',
    'reg.noNote': '१४ ऑक्टोबर २०२५, मुंबई सार्वजनिक विश्वस्तव्यवस्था अधिनियम, १९५०',
    'reg.soc': 'संस्था नोंदणी क्र.',
    'reg.socNote': '९ मे २०२५, संस्था नोंदणी अधिनियम, १८६०',
    'reg.prov': 'तात्पुरती, ६ डिसेंबर २०२५, कर निर्धारण वर्ष २०२६-२७ ते २०२८-२९',
    'reg.csrNote': '९ जानेवारी २०२६, कॉर्पोरेट व्यवहार मंत्रालय',
    'reg.request': 'या प्रमाणपत्रांच्या प्रती विनंतीवर उपलब्ध आहेत. <a href="mailto:jaiharifoundation@gmail.com">jaiharifoundation@gmail.com</a> वर लिहा.',
    'doc.12a': '12A तात्पुरत्या नोंदणीचा आदेश',
    'doc.80g': '80G तात्पुरत्या मान्यतेचा आदेश',
    'doc.csr': 'CSR-1 नोंदणी पत्र',
    'meta.title.donate': `देणगी द्या | ${NAME}`,
    'meta.desc.donate': `${HOME}तील मुलांच्या जेवण, शिक्षण आणि संगोपनासाठी देणगी द्या. बँक हस्तांतरण, 80G करसवलत.`,
    'don.branchV': 'बँक ऑफ महाराष्ट्र, वाल्हे शाखा',
    'don.more': 'देणगी देण्याचे सर्व मार्ग',
    'gal.c13': 'पिंगोरी येथील आंतरशालेय मॅरेथॉन स्पर्धा, १२ डिसेंबर २०२६',
    'gal.a13': 'वाघेश्वरी माध्यमिक विद्यालय, पिंगोरी येथील आंतरशालेय मॅरेथॉन स्पर्धेचे पोस्टर, धावपटू आणि विजेत्यांच्या यादीसह',
    'gal.c14': 'क्रीडाभारती पुणे: क्रीडाज्ञान परीक्षा बक्षीस वितरण',
    'gal.a14': 'क्रीडाभारती पुणे आयोजित क्रीडाज्ञान परीक्षा बक्षीस वितरण सोहळ्याचे पोस्टर, विद्यार्थी आणि शिक्षकांसह',
    'gal.c15': 'इयत्ता १० वीतील गुणवंतांसाठी जयहरि फाऊंडेशनचे करंडक',
    'gal.a15': 'इयत्ता १० वीतील पहिल्या तीन गुणवंतांसाठी जयहरि फाऊंडेशनचे तीन करंडक',
    'contact.hoursV': 'दर महिन्याचा शेवटचा रविवार, सकाळी १० ते सायंकाळी ५',
    // Used from main.js
    'menu.open': 'मेनू उघडा',
    'menu.close': 'मेनू बंद करा',
    'btn.monthly': 'दरमहा {amt} दान करा',
    'btn.once': '{amt} दान करा',
    'btn.plain': 'दान करा',
    'msg.min': 'कृपया ₹100 किंवा अधिक रक्कम निवडा किंवा लिहा.',
    'msg.soon': 'ऑनलाइन भरणा अजून सुरू झालेला नाही. सध्या कृपया या पानावरील बँक तपशील वापरा.',
  };

  // English strings used only by scripts (everything else is read from the HTML).
  const PAGE = document.documentElement.dataset.page;   // e.g. "donate" on donate.html
  const EN_SCRIPT = {
    'meta.title': document.title,
    'meta.desc': document.querySelector('meta[name="description"]')?.content || '',
    'menu.open': 'Open menu',
    'menu.close': 'Close menu',
    'btn.monthly': 'Donate {amt} a month',
    'btn.once': 'Donate {amt}',
    'btn.plain': 'Donate',
    'msg.min': 'Please choose or enter an amount of ₹100 or more.',
    'msg.soon': 'Online payment is not ready yet. Please use the bank details on this page for now.',
  };

  const KEY = 'jhf-lang';
  const els = [...document.querySelectorAll('[data-i18n]')];
  const attrEls = [...document.querySelectorAll('[data-i18n-attr]')];
  // Remember the English that's in the HTML so we can switch back.
  els.forEach((el) => { el.dataset.en = el.innerHTML; });
  attrEls.forEach((el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr] = pair.split(':');
      el.dataset['en' + attr.replace(/-./g, (m) => m[1].toUpperCase())] = el.getAttribute(attr) || '';
    });
  });

  let lang = 'en';
  const t = (key) => (lang === 'mr' ? MR[key] : EN_SCRIPT[key]) ?? EN_SCRIPT[key] ?? key;

  const apply = (next) => {
    lang = next === 'mr' ? 'mr' : 'en';
    document.documentElement.lang = lang;
    els.forEach((el) => {
      const mr = MR[el.dataset.i18n];
      el.innerHTML = lang === 'mr' && mr != null ? mr : el.dataset.en;
    });
    attrEls.forEach((el) => {
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':');
        const en = el.dataset['en' + attr.replace(/-./g, (m) => m[1].toUpperCase())];
        el.setAttribute(attr, lang === 'mr' && MR[key] != null ? MR[key] : en);
      });
    });
    const pageKey = (k) => (lang === 'mr' && PAGE && MR[k + '.' + PAGE] ? k + '.' + PAGE : k);
    document.title = t(pageKey('meta.title'));
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.content = t(pageKey('meta.desc'));
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    try { localStorage.setItem(KEY, lang); } catch (e) { /* storage blocked: ignore */ }
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  };

  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => apply(b.dataset.lang)));

  // Start in the saved language, else Marathi if the browser prefers it, else English.
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* ignore */ }
  const start = saved || ((navigator.language || '').toLowerCase().startsWith('mr') ? 'mr' : 'en');

  window.JHF = { t, apply, get lang() { return lang; } };
  apply(start);
})();
