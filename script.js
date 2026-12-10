const products = [
  {
    id: "turk-kahvesi",
    name: "Türk kahvesi",
    category: "icecek",
    label: "KAHVE",
    description: "Cezvede pişen, bol köpüklü geleneksel kahve.",
    price: 165,
    image: "images/turk-kahvesi.png",
    alt: "Desenli fincanda Türk kahvesi",
    featured: true,
    tags: []
  },
  {
    id: "matcha-latte",
    name: "Matcha latte",
    category: "icecek",
    label: "KAHVE",
    description: "Öğütülmüş yeşil çay ve ipeksi süt.",
    price: 145,
    image: "images/matcha-latte.jpg",
    alt: "Yeşil renkli matcha içeceği",
    featured: true,
    tags: []
  },
  {
    id: "ice-americano",
    name: "Ice americano",
    category: "icecek",
    label: "KAHVE",
    description: "Espresso, soğuk su ve buz.",
    price: 165,
    image: "images/ice-americano-v2.png",
    alt: "Buzlu Americano, cam bardakta buzla sunulmuş",
    tags: []
  },
  {
    id: "americano",
    name: "Americano",
    category: "icecek",
    label: "KAHVE",
    description: "Espresso ve sıcak su; sade içim.",
    price: 165,
    image: "images/americano.png",
    alt: "Cam bardakta sade Americano",
    tags: []
  },
  {
    id: "homemade-lemonade",
    name: "Lemonade",
    category: "icecek",
    label: "İÇECEK",
    description: "Ev yapımı limonata; limon ve taze nane.",
    price: 115,
    image: "images/lemonade.png",
    alt: "Limon ve nane dilimleriyle soğuk limonata",
    featured: true,
    tags: []
  },
  {
    id: "ice-latte",
    name: "Ice latte",
    category: "icecek",
    label: "KAHVE",
    description: "Espresso ve soğuk süt, buzla servis edilir.",
    price: 345,
    image: "images/ice-latte.png",
    alt: "Buzlu sütlü latte",
    tags: []
  },
  {
    id: "yesil-cay",
    name: "Yeşil çay",
    category: "icecek",
    label: "ÇAY",
    description: "Hafif içimli, sade yeşil çay.",
    price: 155,
    image: "images/yesil-cay.png",
    alt: "Fincanda yeşil çay",
    tags: []
  },
  {
    id: "cay",
    name: "Çay",
    category: "icecek",
    label: "ÇAY",
    description: "Taze demlenmiş, geleneksel siyah çay.",
    price: 135,
    image: "images/cay.png",
    alt: "Cam bardakta demlenmiş siyah çay",
    tags: []
  },
  {
    id: "nane-limon",
    name: "Nane limon",
    category: "icecek",
    label: "BİTKİ ÇAYI",
    description: "Nane ve limonla demlenen sıcak içecek.",
    price: 155,
    image: "images/nane-limon.png",
    alt: "Nane yaprakları ve limon dilimiyle bitki çayı",
    tags: []
  },
  {
    id: "ananasli-yesil-cay",
    name: "Ananaslı yeşil çay",
    category: "icecek",
    label: "ÇAY",
    description: "Yeşil çay ve ananasın meyvemsi buluşması.",
    price: 155,
    image: "images/ananasli-yesil-cay.png",
    alt: "Ananas parçalarıyla demlenmiş yeşil çay",
    tags: []
  },
  {
    id: "dr-zeda",
    name: "DR.ZEDA",
    category: "icecek",
    label: "İMZA İÇECEK",
    description: "Kavun, nane, limon, kuzu kulağı ve şeftali.",
    price: 200,
    image: "images/dr-zeda.png",
    alt: "Buzlu, altın sarısı DR.ZEDA içeceği",
    tags: []
  },
  {
    id: "yasemin-cayi",
    name: "Yasemin çayı",
    category: "icecek",
    label: "ÇAY",
    description: "Yasemin kokulu, yumuşak içimli çay.",
    price: 155,
    image: "images/yasemin-cayi.png",
    alt: "Şeffaf demlikte yasemin çayı",
    tags: []
  },
  {
    id: "pumpkin-spice-latte",
    name: "Pumpkin spice latte",
    category: "icecek",
    label: "KAHVE",
    description: "Espresso, süt ve baharatlı balkabağı aroması.",
    price: 300,
    image: "images/pumpkin-spice-latte.png",
    alt: "Baharatlı sütlü pumpkin spice latte",
    tags: []
  },
  {
    id: "ice-pumpkin-spice-latte",
    name: "Ice pumpkin spice latte",
    category: "icecek",
    label: "KAHVE",
    description: "Buzla soğutulmuş pumpkin spice latte.",
    price: 350,
    image: "images/ice-pumpkin-spice-latte.png",
    alt: "Buzlu baharatlı latte",
    tags: []
  },
  {
    id: "filtre-kahve",
    name: "Filtre kahve",
    category: "icecek",
    label: "KAHVE",
    description: "Taze demlenmiş, yumuşak içimli kahve.",
    price: 145,
    image: "images/filtre-kahve.png",
    alt: "Seramik fincanda filtre kahve",
    tags: []
  },
  {
    id: "detox-red",
    name: "DETOX RED",
    category: "icecek",
    label: "İÇECEK",
    description: "Kırmızı pancar, havuç, elma ve limon.",
    price: 250,
    image: "images/detox-red.png",
    alt: "Cam bardakta kırmızı Detox Red içeceği",
    tags: []
  },
  {
    id: "brownie",
    name: "Brownie",
    category: "tatli",
    label: "TATLI",
    description: "Yoğun çikolatalı, yumuşak dokulu brownie.",
    price: 400,
    image: "images/brownie.png",
    alt: "Çikolatalı ZEDA brownie dilimi",
    featured: true,
    tags: ["chocolate", "rich", "moist", "individual", "share"]
  },
  {
    id: "san-sebastian",
    name: "San Sebastian",
    category: "tatli",
    label: "TATLI",
    description: "Üzeri karamelize, içi kremsi cheesecake.",
    price: 485,
    image: "images/san-sebastian.png",
    alt: "Karamelize üst katmanlı San Sebastian cheesecake",
    tags: ["creamy", "classic", "rich", "share"]
  },
  {
    id: "pistachio-chocolate-tart",
    name: "Pistachio chocolate tart",
    category: "tatli",
    label: "TATLI",
    description: "Çıtır tart tabanı, Antep fıstığı ve çikolata.",
    price: 500,
    image: "images/pistachio-chocolate-tart.png",
    alt: "Çikolatalı ve Antep fıstıklı tartlar",
    tags: ["chocolate", "rich", "crispy", "share"]
  },
  {
    id: "alman-pastasi",
    name: "Alman pastası",
    category: "tatli",
    label: "TATLI",
    description: "Yumuşak kek ve hafif pastacı kreması.",
    price: 500,
    image: "images/alman-pastasi.png",
    alt: "Pudra şekerli ve kremalı Alman pastaları",
    tags: ["classic", "creamy", "moist", "share"]
  },
  {
    id: "antep-fistikli-ekler",
    name: "Antep fıstıklı ekler",
    category: "tatli",
    label: "TATLI",
    description: "Kremalı ekler, Antep fıstığı dokunuşuyla.",
    price: 350,
    image: "images/antep-fistikli-ekler.png",
    alt: "Üzeri Antep fıstığı parçalarıyla kaplı ZEDA ekleri",
    tags: ["classic", "creamy", "individual"]
  },
  {
    id: "limonlu-cheesecake",
    name: "Limonlu cheesecake",
    category: "tatli",
    label: "TATLI",
    description: "Ferah limon ve kremsi peynir dolgusu.",
    price: 460,
    image: "images/limonlu-cheesecake.png",
    alt: "Limon soslu cheesecake dilimleri",
    tags: ["fruit", "fresh", "creamy", "light", "share"]
  },
  {
    id: "mini-termos",
    name: "Mini boy termos",
    category: "aksesuar",
    label: "TERMOS",
    description: "Kompakt boyutuyla gün boyu yanında.",
    price: 1600,
    image: "images/mini-termos.png",
    alt: "ZEDA logolu beyaz mini termos",
    featured: false,
    tags: []
  },
  {
    id: "termos",
    name: "Gün boyu termos",
    category: "aksesuar",
    label: "TERMOS",
    description: "Gün boyu sıcak ya da soğuk içecekler için.",
    price: 2000,
    image: "images/termos.png",
    alt: "Bordo renkli, ZEDA logolu termos ve yeşil kapağı",
    featured: false,
    tags: []
  }
];

const money = new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 0 });

function createProductCard(product) {
  const article = document.createElement("article");
  article.className = "product-card";

  const imageWrap = document.createElement("button");
  imageWrap.className = "product-image";
  imageWrap.type = "button";
  imageWrap.setAttribute("aria-label", `Yakından incele: ${product.name}`);
  const image = document.createElement("img");
  image.src = product.image;
  image.alt = product.alt;
  image.loading = "lazy";
  imageWrap.append(image);

  const tag = document.createElement("span");
  tag.className = "product-tag";
  tag.textContent = product.label;
  imageWrap.append(tag);

  const info = document.createElement("div");
  info.className = "product-info";
  const title = document.createElement("h3");
  title.textContent = product.name;
  const description = document.createElement("p");
  description.textContent = product.description;
  const bottom = document.createElement("div");
  bottom.className = "product-bottom";
  const price = document.createElement("span");
  price.textContent = money.format(product.price);
  const note = document.createElement("span");
  note.textContent = product.category === "aksesuar" ? "ZEDA'dan" : "Bir tane?";
  bottom.append(price, note);
  info.append(title, description, bottom);
  article.append(imageWrap, info);
  return article;
}

function setupProductZoom() {
  const dialog = document.createElement("dialog");
  dialog.className = "product-zoom";
  dialog.setAttribute("aria-label", "Ürün görseli");

  const closeButton = document.createElement("button");
  closeButton.className = "product-zoom-close";
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", "Görseli kapat");
  closeButton.textContent = "×";

  const image = document.createElement("img");
  image.className = "product-zoom-image";
  const caption = document.createElement("p");
  caption.className = "product-zoom-caption";
  dialog.append(closeButton, image, caption);
  document.body.append(dialog);

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  document.addEventListener("click", (event) => {
    const trigger = event.target instanceof Element ? event.target.closest(".product-image") : null;
    if (!(trigger instanceof HTMLButtonElement)) return;
    const productImage = trigger.querySelector("img");
    const productCard = trigger.closest(".product-card");
    const productName = productCard?.querySelector(".product-info h3")?.textContent;
    const productPrice = productCard?.querySelector(".product-bottom > span:first-child")?.textContent;
    if (!productImage || !productName || !productPrice) return;

    image.src = productImage.currentSrc || productImage.src;
    image.alt = productImage.alt;
    caption.textContent = `${productName} · ${productPrice}`;
    dialog.showModal();
  });
}

function renderProducts(container, items) {
  container.replaceChildren();
  if (items.length === 0) {
    const empty = document.createElement("p");
    empty.className = "product-empty";
    const title = document.createElement("strong");
    title.textContent = "Bu aramada bir şey bulamadık.";
    empty.append(title, document.createTextNode("Başka bir kelime deneyebilir misin?"));
    container.append(empty);
    return;
  }
  items.forEach((product) => container.append(createProductCard(product)));
}

function setupMenu() {
  const container = document.querySelector('[data-product-list="all"]');
  if (!container) return;
  let activeCategory = "all";
  const search = document.querySelector("#product-search");
  const resultNote = document.querySelector("[data-results-note]");

  function applyFilters() {
    const term = search.value.trim().toLocaleLowerCase("tr");
    const filtered = products.filter((product) => {
      const matchesCategory = activeCategory === "all" || product.category === activeCategory;
      const searchable = `${product.name} ${product.description} ${product.label}`.toLocaleLowerCase("tr");
      return matchesCategory && searchable.includes(term);
    });
    renderProducts(container, filtered);
    resultNote.textContent = `${filtered.length} ürün gösteriliyor`;
  }

  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((tab) => tab.classList.toggle("is-active", tab === button));
      applyFilters();
    });
  });
  search.addEventListener("input", applyFilters);
  applyFilters();
}

function setupQuiz() {
  const quiz = document.querySelector("[data-quiz]");
  if (!quiz) return;
  const form = quiz.querySelector(".quiz-form");
  const steps = [...quiz.querySelectorAll("[data-step]")];
  const progressLabel = quiz.querySelector("[data-progress-label]");
  const progressBar = quiz.querySelector("[data-progress-bar]");
  const message = quiz.querySelector("[data-quiz-message]");
  const nextButton = quiz.querySelector("[data-quiz-next]");
  const backButton = quiz.querySelector("[data-quiz-back]");
  const submitButton = quiz.querySelector("[data-quiz-submit]");
  const result = quiz.querySelector("[data-quiz-result]");
  const resetButton = quiz.querySelector("[data-quiz-reset]");
  let currentStep = 0;

  function showStep(index) {
    if (index < 0 || index >= steps.length) return;
    currentStep = index;
    steps.forEach((step, stepIndex) => step.classList.toggle("is-active", stepIndex === index));
    progressLabel.textContent = `${index + 1} / ${steps.length}`;
    progressBar.style.width = `${((index + 1) / steps.length) * 100}%`;
    nextButton.hidden = index === steps.length - 1;
    submitButton.hidden = index !== steps.length - 1;
    backButton.hidden = index === 0;
    message.textContent = "";
    quiz.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function hasAnswer(index) {
    return Boolean(steps[index]?.querySelector('input[type="radio"]:checked'));
  }

  form.addEventListener("change", () => {
    message.textContent = "";
  });
  nextButton.addEventListener("click", () => {
    if (!hasAnswer(currentStep)) {
      message.textContent = "Devam etmek için bu soruya bir cevap seç.";
      return;
    }
    showStep(currentStep + 1);
  });
  backButton.addEventListener("click", () => showStep(Math.max(0, currentStep - 1)));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const unansweredIndex = steps.findIndex((step, index) => !hasAnswer(index));
    if (unansweredIndex !== -1) {
      showStep(unansweredIndex);
      message.textContent = "Eşleşmeni görmek için bu soruyu da cevapla.";
      steps[unansweredIndex].querySelector('input[type="radio"]').focus();
      return;
    }
    const answers = Object.fromEntries(new FormData(form).entries());
    const preferences = {
      mood: {
        cikolata: ["chocolate", "rich"],
        hafif: ["light", "creamy"],
        meyve: ["fruit", "fresh"],
        klasik: ["classic"]
      },
      coffee: {
        sert: ["rich", "chocolate"],
        sutlu: ["creamy"],
        buzlu: ["fresh", "fruit"],
        "fark-etmez": []
      },
      texture: {
        kremali: ["creamy"],
        gevrek: ["crispy"],
        nemli: ["moist"],
        hafif: ["light"]
      },
      time: {
        kisa: ["individual", "crispy"],
        uzun: ["rich", "creamy"],
        paylas: ["share"],
        kendime: ["classic", "individual"]
      }
    };
    const preferredTags = Object.entries(answers).flatMap(([question, answer]) => preferences[question]?.[answer] || []);
    const rankedRecommendations = products
      .filter((product) => product.category === "tatli")
      .map((product) => ({
        product,
        score: product.tags.reduce((total, tag) => total + (preferredTags.includes(tag) ? 1 : 0), 0)
      }))
      .sort((first, second) => second.score - first.score || first.product.name.localeCompare(second.product.name, "tr"))
      .slice(0, 2);
    const recommendations = rankedRecommendations.map(({ product }) => product);
    const topScore = rankedRecommendations[0].score;
    const hasSharedDessert = answers.time === "paylas";

    form.hidden = true;
    result.hidden = false;
    resetButton.hidden = false;
    const title = document.createElement("h2");
    title.textContent = "Sana göre küçük bir mutluluk.";
    const intro = document.createElement("p");
    intro.textContent = hasSharedDessert
      ? "Paylaşma modunu da hesaba kattık; kahvene yakışacak iki tatlı fikri."
      : "Tercihlerine göre kahvenin yanına yakışabilecek iki tatlı fikri.";
    const eyebrow = document.createElement("p");
    eyebrow.className = "eyebrow";
    eyebrow.textContent = "EŞLEŞMEN HAZIR";
    const reason = document.createElement("p");
    reason.className = "match-reason";
    reason.textContent = `Damak tadına uyan ${topScore} özellik üzerinden seçtik. İkinci öneri de farklı bir lezzet ararsan diye.`;
    const recommendationsWrap = document.createElement("div");
    recommendationsWrap.className = "result-products";
    rankedRecommendations.forEach(({ product, score }, index) => {
      const card = createProductCard(product);
      const scoreLabel = document.createElement("span");
      scoreLabel.className = "match-score";
      scoreLabel.textContent = index === 0 ? `${score} uyum noktası` : "Alternatif öneri";
      card.querySelector(".product-bottom").append(scoreLabel);
      recommendationsWrap.append(card);
    });
    const menuLink = document.createElement("a");
    menuLink.className = "text-link";
    menuLink.href = "menu.html";
    menuLink.textContent = "Menüde daha fazlası →";
    result.replaceChildren(eyebrow, title, intro, reason, recommendationsWrap, menuLink);
  });

  resetButton.addEventListener("click", () => {
    form.reset();
    form.hidden = false;
    result.hidden = true;
    resetButton.hidden = true;
    showStep(0);
  });
}

function setupContactForm() {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;
  const message = form.querySelector("[data-contact-message]");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    message.classList.remove("is-success");
    const data = new FormData(form);
    const name = data.get("name").trim();
    const email = data.get("email").trim();
    const note = data.get("message").trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (name.length < 2) {
      message.textContent = "Adını en az 2 karakter olacak şekilde yaz.";
      form.elements.name.focus();
      return;
    }
    if (!validEmail) {
      message.textContent = "Geçerli bir e-posta adresi yazmalısın.";
      form.elements.email.focus();
      return;
    }
    if (note.length < 10) {
      message.textContent = "Mesajını en az 10 karakterle biraz daha açar mısın?";
      form.elements.message.focus();
      return;
    }

    try {
      const savedMessages = JSON.parse(localStorage.getItem("zeda-messages") || "[]");
      if (!Array.isArray(savedMessages)) throw new TypeError("Kaydedilmiş mesaj verisi geçersiz.");
      savedMessages.push({
        name,
        email,
        topic: data.get("topic"),
        message: note,
        date: new Date().toISOString()
      });
      localStorage.setItem("zeda-messages", JSON.stringify(savedMessages));
      message.textContent = `Teşekkürler ${name}, mesajın bu tarayıcıya kaydedildi.`;
      message.classList.add("is-success");
      form.reset();
    } catch (error) {
      console.error("İletişim mesajı kaydedilemedi:", error);
      message.textContent = "Mesaj şu an kaydedilemedi. Tarayıcı depolama alanını kontrol edip tekrar dene.";
    }
  });
}

function setupMobileNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".site-nav");
  if (!toggle || !navigation) return;
  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Menüyü aç" : "Menüyü kapat");
    navigation.classList.toggle("is-open", !isOpen);
  });
}

function init() {
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });
  setupMobileNavigation();
  setupProductZoom();
  setupMenu();
  setupQuiz();
  setupContactForm();

  const featuredContainer = document.querySelector('[data-product-list="featured"]');
  if (featuredContainer) {
    renderProducts(featuredContainer, products.filter((product) => product.featured));
  }
}

document.addEventListener("DOMContentLoaded", init);
