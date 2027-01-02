(() => {
  const languages = {
    "en": {
      "name": "English",
      "title": "Speeds and Feeds Calculator — Installed",
      "installed": "installed",
      "steps": "Open your calculator",
      "label": "Language",
      "auto": "Automatic",
      "pin": "Click the puzzle piece. Then click the little pin next to the calculator in the list:",
      "missing": "If the icon is missing, click the puzzle piece. Then click the little pin next to the calculator in the list:",
      "open": "Click the calculator icon in Chrome’s toolbar:",
      "pinTitle": "The puzzle piece opens Chrome’s Extensions menu. The pin beside Speeds and Feeds Calculator keeps its icon on the toolbar.",
      "openTitle": "The pinned calculator icon is in Chrome's top right toolbar, just to the left of the puzzle piece.",
      "hint": "No pin? Click ⋮ next to the calculator and choose “Pin to toolbar”."
    },
    "de": {
      "name": "Deutsch",
      "title": "Schnittdatenrechner — Installiert",
      "installed": "installiert",
      "steps": "Rechner öffnen",
      "label": "Sprache",
      "auto": "Browsersprache",
      "pin": "Klicken Sie auf das Puzzleteil und dann auf die kleine Stecknadel neben dem Rechner in der Liste:",
      "missing": "Falls das Symbol fehlt, klicken Sie auf das Puzzleteil und dann auf die kleine Stecknadel neben dem Rechner in der Liste:",
      "open": "Klicken Sie auf das Rechnersymbol in der Chrome-Symbolleiste:",
      "pinTitle": "Das Puzzleteil öffnet das Erweiterungsmenü von Chrome. Die Stecknadel neben dem Schnittdatenrechner hält sein Symbol in der Symbolleiste.",
      "openTitle": "Das angeheftete Rechnersymbol befindet sich oben rechts in der Chrome-Symbolleiste, direkt links neben dem Puzzleteil.",
      "hint": "Keine Stecknadel? Klicken Sie neben dem Rechner auf ⋮ und wählen Sie „An Symbolleiste anpinnen“."
    },
    "es": {
      "name": "Español",
      "title": "Calculadora de velocidades y avances — Instalada",
      "installed": "instalada",
      "steps": "Abra su calculadora",
      "label": "Idioma",
      "auto": "Idioma del navegador",
      "pin": "Haga clic en la pieza de rompecabezas. Luego, en la chincheta junto a la calculadora en la lista:",
      "missing": "Si no ve el icono, haga clic en la pieza de rompecabezas. Luego, en la chincheta junto a la calculadora en la lista:",
      "open": "Haga clic en el icono de la calculadora en la barra de herramientas de Chrome:",
      "pinTitle": "La pieza de rompecabezas abre el menú Extensiones de Chrome. La chincheta junto a Calculadora de velocidades y avances mantiene su icono en la barra de herramientas.",
      "openTitle": "El icono fijado de la calculadora está en la barra superior derecha de Chrome, justo a la izquierda de la pieza de rompecabezas.",
      "hint": "¿No ve la chincheta? Haga clic en ⋮ junto a la calculadora y seleccione «Fijar en la barra de herramientas»."
    },
    "fr": {
      "name": "Français",
      "title": "Calculateur de vitesses et avances — Installé",
      "installed": "installé",
      "steps": "Ouvrez votre calculateur",
      "label": "Langue",
      "auto": "Langue du navigateur",
      "pin": "Cliquez sur la pièce de puzzle, puis sur la petite épingle à côté du calculateur dans la liste :",
      "missing": "Si l’icône est absente, cliquez sur la pièce de puzzle, puis sur la petite épingle à côté du calculateur dans la liste :",
      "open": "Cliquez sur l’icône du calculateur dans la barre d’outils de Chrome :",
      "pinTitle": "La pièce de puzzle ouvre le menu Extensions de Chrome. L’épingle à côté du Calculateur de vitesses et avances maintient son icône dans la barre d’outils.",
      "openTitle": "L’icône épinglée du calculateur se trouve en haut à droite de Chrome, juste à gauche de la pièce de puzzle.",
      "hint": "Pas d’épingle ? Cliquez sur ⋮ à côté du calculateur, puis sur « Épingler à la barre d’outils »."
    },
    "id": {
      "name": "Bahasa Indonesia",
      "title": "Kalkulator Kecepatan Potong dan Pemakanan sudah terpasang",
      "installed": "sudah terpasang",
      "steps": "Cara membuka kalkulator",
      "label": "Bahasa",
      "auto": "Ikuti bahasa browser",
      "pin": "Klik ikon kepingan puzzle. Lalu, di daftar ekstensi, klik ikon pin kecil di samping kalkulator:",
      "missing": "Jika ikon kalkulator belum muncul, klik ikon kepingan puzzle. Lalu klik ikon pin kecil di samping kalkulator pada daftar ekstensi:",
      "open": "Klik ikon kalkulator di toolbar Chrome:",
      "pinTitle": "Ikon kepingan puzzle membuka menu Ekstensi Chrome. Pin di samping kalkulator menyematkan ikonnya ke toolbar.",
      "openTitle": "Ikon kalkulator yang disematkan ada di toolbar kanan atas Chrome, tepat di sebelah kiri ikon kepingan puzzle.",
      "hint": "Tidak ada ikon pin? Klik ⋮ di samping kalkulator, lalu pilih “Sematkan ke toolbar”."
    },
    "it": {
      "name": "Italiano",
      "title": "Calcolatore di velocità e avanzamenti — Installato",
      "installed": "installato",
      "steps": "Apri il calcolatore",
      "label": "Lingua",
      "auto": "Lingua del browser",
      "pin": "Fai clic sul pezzo di puzzle. Poi fai clic sulla puntina accanto al calcolatore nell'elenco:",
      "missing": "Se manca l'icona, fai clic sul pezzo di puzzle. Poi fai clic sulla puntina accanto al calcolatore nell'elenco:",
      "open": "Fai clic sull'icona del calcolatore nella barra degli strumenti di Chrome:",
      "pinTitle": "Il pezzo di puzzle apre il menu Estensioni di Chrome. La puntina accanto a Calcolatore di velocità e avanzamenti mantiene l'icona sulla barra degli strumenti.",
      "openTitle": "L'icona fissata del calcolatore si trova nella barra in alto a destra di Chrome, subito a sinistra del pezzo di puzzle.",
      "hint": "Non vedi la puntina? Fai clic su ⋮ accanto al calcolatore e scegli “Fissa nella barra degli strumenti”."
    },
    "ja": {
      "name": "日本語",
      "title": "切削速度計算をインストールしました",
      "installed": "をインストールしました",
      "steps": "計算ツールを開く",
      "label": "言語",
      "auto": "自動",
      "pin": "パズルのアイコンをクリックし、一覧で計算ツールの横にあるピンをクリックします：",
      "missing": "アイコンが見当たらない場合は、パズルのアイコンをクリックし、一覧で計算ツールの横にあるピンをクリックします：",
      "open": "Chrome のツールバーで計算ツールのアイコンをクリックします：",
      "pinTitle": "パズルのアイコンで Chrome の拡張機能メニューを開きます。計算ツールの横のピンをクリックすると、ツールバーにアイコンが固定されます。",
      "openTitle": "固定したアイコンは Chrome 画面右上のツールバーにあります。パズルのアイコンのすぐ左です。",
      "hint": "ピンがない場合は、計算ツールの横の ⋮ から「ツールバーに固定」を選びます。"
    },
    "pt": {
      "name": "Português (Brasil)",
      "title": "Calculadora de velocidades e avanços — Instalada",
      "installed": "instalada",
      "steps": "Abra sua calculadora",
      "label": "Idioma",
      "auto": "Idioma do navegador",
      "pin": "Clique na peça de quebra-cabeça. Depois, clique no pequeno alfinete ao lado da calculadora na lista:",
      "missing": "Se o ícone não aparecer, clique na peça de quebra-cabeça. Depois, clique no pequeno alfinete ao lado da calculadora na lista:",
      "open": "Clique no ícone da calculadora na barra de ferramentas do Chrome:",
      "pinTitle": "A peça de quebra-cabeça abre o menu de extensões do Chrome. O alfinete ao lado da Calculadora de velocidades e avanços mantém seu ícone na barra de ferramentas.",
      "openTitle": "O ícone fixado da calculadora fica na barra de ferramentas no canto superior direito do Chrome, à esquerda da peça de quebra-cabeça.",
      "hint": "Não vê o alfinete? Clique em ⋮ ao lado da calculadora e selecione “Fixar na barra de ferramentas”."
    },
    "pt-PT": {
      "name": "Português (Portugal)",
      "title": "Calculadora de velocidades e avanços — Instalada",
      "installed": "instalada",
      "steps": "Abra a calculadora",
      "label": "Idioma",
      "auto": "Idioma do navegador",
      "pin": "Clique na peça de puzzle. Depois, clique no pequeno alfinete ao lado da calculadora na lista:",
      "missing": "Se o ícone não aparecer, clique na peça de puzzle. Depois, clique no pequeno alfinete ao lado da calculadora na lista:",
      "open": "Clique no ícone da calculadora na barra de ferramentas do Chrome:",
      "pinTitle": "A peça de puzzle abre o menu de extensões do Chrome. O alfinete ao lado da Calculadora de velocidades e avanços mantém o respetivo ícone na barra de ferramentas.",
      "openTitle": "O ícone afixado da calculadora encontra-se na barra de ferramentas, no canto superior direito do Chrome, à esquerda da peça de puzzle.",
      "hint": "Não vê o alfinete? Clique em ⋮ junto à calculadora e selecione «Fixar na barra de ferramentas»."
    },
    "ru": {
      "name": "Русский",
      "title": "Калькулятор режимов резания установлен",
      "installed": "установлен",
      "steps": "Как открыть калькулятор",
      "label": "Язык",
      "auto": "Как в браузере",
      "pin": "Нажмите на значок пазла. Затем в списке расширений нажмите на булавку рядом с калькулятором:",
      "missing": "Если значка нет, нажмите на значок пазла. Затем в списке расширений нажмите на булавку рядом с калькулятором:",
      "open": "Нажмите на значок калькулятора на панели инструментов Chrome:",
      "pinTitle": "Значок пазла открывает меню расширений Chrome. Булавка рядом с калькулятором режимов резания закрепляет его значок на панели инструментов.",
      "openTitle": "Закреплённый значок калькулятора находится вверху справа на панели Chrome, слева от значка пазла.",
      "hint": "Нет булавки? Нажмите ⋮ рядом с калькулятором и выберите «Закрепить на панели инструментов»."
    },
    "ar": {
      "name": "العربية",
      "title": "حاسبة سرعات القطع والتغذية — تم التثبيت",
      "installed": "تم التثبيت",
      "steps": "افتح الحاسبة",
      "label": "اللغة",
      "auto": "حسب لغة المتصفح",
      "pin": "انقر على رمز قطعة الأحجية، ثم على الدبوس الصغير بجانب الحاسبة في القائمة:",
      "missing": "إذا لم يظهر الرمز، فانقر على رمز قطعة الأحجية، ثم على الدبوس الصغير بجانب الحاسبة في القائمة:",
      "open": "انقر على رمز الحاسبة في شريط أدوات Chrome:",
      "pinTitle": "يفتح رمز قطعة الأحجية قائمة إضافات Chrome. يُبقي الدبوس بجانب حاسبة سرعات القطع والتغذية رمزها في شريط الأدوات.",
      "openTitle": "يظهر رمز الحاسبة المثبت في أعلى يمين Chrome، إلى يسار رمز قطعة الأحجية مباشرة.",
      "hint": "لا يظهر الدبوس؟ انقر على ⋮ بجانب الحاسبة، ثم اختر «تثبيت في شريط الأدوات»."
    }
  };

  const key = "speedfeedcalc.language";
  const valid = code => code === "auto" || Object.hasOwn(languages, code);
  const locale = code => code === "pt" ? "pt-BR" : code;
  const resolve = tag => {
    const name = tag.toLowerCase().replaceAll("_", "-");
    const base = name.split("-")[0];
    return name === "pt-pt" ? "pt-PT" : Object.hasOwn(languages, base) ? base : "en";
  };
  window.setupLanguage = id => {
    const selector = document.querySelector("#language");
    const productName = document.querySelector("h1").firstChild;
    const originalProductName = productName.textContent;
    let automatic = resolve(navigator.language || "en");
    let choice = "auto";
    let revision = 0;
    try {
      const saved = localStorage.getItem(key);
      if (valid(saved)) choice = saved;
    } catch {}
    selector.replaceChildren();
    for (const [code, text] of Object.entries(languages)) {
      const option = new Option(text.name, code);
      option.lang = locale(code);
      selector.add(option);
    }
    const followBrowser = new Option("", "auto");
    selector.add(followBrowser, 1);
    function paint() {
      const code = choice === "auto" ? automatic : choice;
      const text = languages[code];
      document.documentElement.lang = locale(code);
      document.documentElement.dir = code === "ar" ? "rtl" : "ltr";
      document.title = text.title;
      selector.value = choice;
      selector.setAttribute("aria-label", text.label);
      selector.title = text.label + " · " + text.name;
      followBrowser.text = text.auto + " (" + languages[automatic].name + ")";
      followBrowser.lang = locale(code);
      const put = (target, value) => { document.querySelector(target).textContent = value; };
      put("#language-code", code.slice(0, 2).toUpperCase());
      productName.textContent = code === "ja" ? "切削速度計算" : originalProductName;
      put("#status", text.installed);
      document.querySelector(".steps").setAttribute("aria-label", text.steps);
      put(".known-copy", text.pin);
      put(".unknown-copy", text.missing);
      const [before, after] = text.hint.split("⋮");
      const dots = document.createElement("strong");
      dots.textContent = "⋮";
      document.querySelector("#pin-hint").replaceChildren(before, dots, after);
      put("#open-instruction span:last-child", text.open);
      put("#pin-image-title", text.pinTitle);
      put("#open-image-title", text.openTitle);
    }
    // A direct visitor may have no extension. Never block the instructions on
    // pairing, and never let a late response undo a more recent selection.
    async function sync(value) {
      if (!id || !globalThis.chrome?.runtime?.sendMessage) return;
      const request = ++revision;
      try {
        const answer = await chrome.runtime.sendMessage(id, {
          type: "speeds-and-feeds:language:v1", ...(value && { choice: value })
        });
        if (request !== revision || !valid(answer?.choice) || !Object.hasOwn(languages, answer.automatic)) return;
        if (choice === answer.choice && automatic === answer.automatic) return;
        automatic = answer.automatic;
        choice = answer.choice;
        paint();
      } catch {}
    }
    selector.addEventListener("change", () => {
      choice = selector.value;
      paint();
      try { localStorage.setItem(key, choice); } catch {}
      void sync(choice);
    });
    paint();
    void sync();
    return () => { void sync(); };
  };
})();
