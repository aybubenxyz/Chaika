const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)],
  main = $("main"),
  dlg = $("dialog"),
  H = A["322:2736"],
  B = A["322:3004"],
  G = A["322:3055"],
  D = A["348:3027"],
  pic = (f, alt = "", cls = "") =>
    '<img src="assets/' + f + '" alt="' + alt + '" class="' + cls + '">',
  icon = (f) => pic(f, "", "icon"),
  png = (id) => Object.values(A[id] || {}).filter((x) => x.endsWith(".png") || x.endsWith(".webp")),
  price = (n) => (n ? n.toLocaleString("ru-RU") + " ₽" : "Цена по запросу"),
  join = (a, f) => a.map(f).join(""),
  link = (r, t, c = "") =>
    '<a class="' + c + '" href="#' + r + '">' + t + "</a>",
  btn = (a, t, c = "") =>
    '<button data-do="' + a + '" class="' + c + '">' + t + "</button>",
  esc = (s) =>
    String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll('"', "&quot;");
const categories = [
    "Тарелки",
    "Чашки и кружки",
    "Стаканы",
    "Чайные и кофейные пары",
    "Сервизы и наборы",
    "Чайники",
    "Пиалы",
    "Салатники",
    "Молочники",
    "Блюдца",
    "Сахарницы",
    "Соусники",
  ],
  coll = [
    "Эос",
    "Сван",
    "Классик",
    "Лин",
    "Винтаж",
    "Нест",
    "Крафт",
    "Чайка",
    "Дюна",
    "1962",
    "Кои",
  ],
  ct = extra[5][0][2],
  cp = [
    "393d80dfd9de9dd1.webp",
    "22d7b1a14b9ce706.webp",
    "e0d6cd25aab29d1d.webp",
    "53c12bf1df089888.webp",
    "19c3177163bdac62.webp",
    "6b0a5c88e28fe43d.webp",
    "b07c61ed9a71e855.webp",
    "aae6823be445034f.webp",
    "1fd54c5cf4e70ae7.webp",
    "a8bf9c97aad5ee58.webp",
    "158af3ce0df77455.webp",
    "8f07fa545b107d27.webp",
    "1b6b431c6df5297a.webp",
  ],
  series = [1, 4, 7, 10, 13, 17, 20, 23, 26, 29, 33].map((k, i) => ({
    name: ct[k],
    text: ct[k + (i % 5 ? 2 : 1)],
    photo: cp[i === 0 ? 0 : i === 1 ? 2 : i + 2],
  })),
  cats = categories.slice(0, 5),
  nav = [
    "Каталог",
    "Коллекции",
    "Брендирование",
    "HoReCa",
    "О Чайке",
  ],
  urls = ["catalog", "collections", "branding", "horeca", "about"],
  filters = [
    "Тип предмета",
    "Цвет",
    "Коллекция",
    "Диаметр / размер",
    "Объём",
    "Количество персон",
    "Количество предметов",
  ],
  tones = {
    Белый: "#fff",
    Жёлтый: "#e5bc1c",
    Изумрудный: "#0f4c4a",
    Бордо: "#6b1424",
    Металлик: "#96999a",
    Коралловый: "#e08878",
    Бежевый: "#ede2c4",
    Оливковый: "#5e6b2c",
  };
P.forEach((p, i) => {
  p.category =
    categories[
      [5, 1, 1, 1, 3, 2, 0, 7, 6, 7, 3, 4, 4, 3, 8, 5, 10, 9][i] ??
        (i < 30 ? 0 : [10, 1, 5, 11, 8, 9, 1, 3][i - 30])
    ];
  p.collection =
    coll[[2, 0, 0, 0, 4, 7, 2, 10, 8, 5, 4, 1, 4, 9, 3, 3, 3, 3][i] ?? 1];
  let dim =
    Number(p.name.match(/ (\d+)[*/]/)?.[1]) ||
    [17, 10, 10, 10, 12, 10, 22, 18, 12, 24][i];
  let volume =
    Number(p.name.match(/ (\d{3})$/)?.[1]) ||
    [800, 300, 350, 200, 200, 300, 450, 800, 300, 800][i];
  p.values = [
    [p.category],
    p.colors.length
      ? p.colors.map(
          (c) => Object.keys(tones).find((k) => tones[k] === c) || "Белый",
        )
      : [i === 5 ? "Металлик" : "Белый"],
    [p.collection],
    dim
      ? [
          dim <= 15
            ? "До 15 см"
            : dim <= 20
              ? "15–20 см"
              : dim <= 25
                ? "21–25 см"
                : dim <= 30
                  ? "26–30 см"
                  : "Более 30 см",
        ]
      : [],
    volume ? [volume + " мл"] : [],
    [
      p.category === "Сервизы и наборы"
        ? "6 персон"
        : i === 8 || i === 9
          ? "4 персоны"
          : "1 персона",
    ],
    [
      i === 8 || i === 9
        ? "4 предмета"
        : p.category === "Чайные и кофейные пары"
          ? "2 предмета"
          : p.category === categories[4]
            ? "12 предметов"
            : "1 предмет",
    ],
  ];
  p.photos =
    i === 2
      ? [p.file, D.imgImgRCatMugs, D.imgImgRPairing]
      : i === 1
        ? [p.file, D.imgImgRCatMugs]
        : [p.file];
});
const loadLocal = (k, f) =>
  JSON.parse(localStorage.getItem("chaika-" + k) || JSON.stringify(f));
let cart = loadLocal("cart", {}),
  fav = loadLocal("fav", []),
  chosen = "Винтаж",
  page = 0,
  newest = false,
  sort = 0,
  tab = 0,
  applied = {},
  query = "",
  quantity = 1,
  vol = "",
  color = "",
  route = "",
  arg = "";
const count = () => Object.values(cart).reduce((a, b) => a + b, 0),
  save = () => {
    localStorage.setItem("chaika-cart", JSON.stringify(cart));
    localStorage.setItem("chaika-fav", JSON.stringify(fav));
    $("#count").textContent = count() || "";
    $("#likes").textContent = fav.length || "";
  };
const cat = (t) => "catalog/" + encodeURIComponent(t),
  col = (t) => "collection/" + encodeURIComponent(t),
  links = (arr, fn) => join(arr, (t) => link(fn(t), t));
function header() {
  $("header").innerHTML =
    '<div class="nav">' +
    btn("mobile", '<span aria-hidden="true"></span><em>Меню</em>', "burger") +
    link("", pic(H.imgGroup1, "Чайка", "logo")) +
    "<nav>" +
    join(
      nav,
      (n, i) => '<a data-nav="' + i + '" href="#' + urls[i] + '">' + n + "</a>",
    ) +
    '</nav><div class="actions">' +
    btn("search", icon("70d2ee20707edeb9.svg"), "search") +
    link(
      "favorites",
      icon("087f92228b606d04.svg") + '<span id="likes"></span>',
      "flex",
    ) +
    btn(
      "cart",
      icon("786c05bb3f19f193.svg") + '<span id="count"></span>',
      "flex",
    ) +
    '<a href="tel:+79615809640">+7 961 580 96 40</a></div></div>';
  save();
  $(".burger").setAttribute("aria-label", "Меню");
  $(".actions a").setAttribute("aria-label", "Избранное");
  $("[data-do=cart]").setAttribute("aria-label", "Корзина");
  $("[data-do=search]").setAttribute("aria-label", "Поиск");
  $("footer").innerHTML =
    '<div class="grid">' +
    link("", pic(A["329:2911"].imgDDDD, "Чайка")) +
    "<div>" +
    link("catalog", "Каталог") +
    join(cats, (t,i)=>link(cat(t),i===3?"Чайные пары":t)) +
    link("catalog", "Вся посуда") +
    "</div><div>" +
    link("collections", "Коллекции") +
    links(["Винтаж", "Сван", "Дюна", "Чайка"], col) +
    link("collections", "Все коллекции") +
    "</div><div>" +
    link("help", "Покупателям") +
    btn("account:login", "Личный кабинет", "signIn") +
    links(
      ["Доставка и оплата", "Возврат", "Уход за посудой", "FAQ"],
      () => "help",
    ) +
    "</div><div>" +
    link("business", "Для бизнеса") +
    link("horeca", "HoReCa") +
    link("branding", "Корпоративным клиентам") +
    "<br>" +
    link("about", "О Чайке") +
    link("contacts", "Контакты") +
    "</div><div>" +
    link("contacts", "Связаться") +
    '<a href="mailto:info@ffz-chaika.ru">info@ffz-chaika.ru</a><a href="tel:+79180726007">+7 918 072-60-07</a></div></div><div class="bar">© 2026 Чайка ' +
    link("privacy", "Политика обработки персональных данных") +
    link("privacy", "Политика конфиденциальности") +
    "<span>Дизайн сайта — Kata.Agency</span></div>";
}
const newColors = {
  сапфир: "#163981",
  ироко: "#834121",
  венге: "#43231e",
  залив: "#9abebe",
  алый: "#c32525",
  апельсин: "#fe742b",
  зеленый: "#246339",
  мелисса: "#a6d9bb",
  фламинго: "#db6a80",
  черный: "#111",
  винный: "#75213c",
  голубой: "#359ed9",
  терракотовый: "#bb4922",
  базальт: "#262528",
  мергель: "#ae4626",
  туф: "#72422a",
  кобальт: "#232585",
  безе: "#eee5d3",
  сирень: "#a38dc5",
  лагуна: "#007074",
  бальса: "#bb926b",
  терра: "#99412f",
};
const normalize = (s) => s.toLowerCase().replaceAll("ё", "е").trim();
for (const [k, v] of Object.entries(newColors))
  tones[k[0].toUpperCase() + k.slice(1)] = v;
function itemType(t) {
  if (t.startsWith("Тарелка")) return categories[0];
  return categories[
    [
      "Чашка",
      "Стакан",
      "Чайная пара",
      "Сервиз",
      "Чайник",
      "Пиала",
      "Салатник",
      "Молочник",
      "Блюдце",
      "Сахарница",
      "Соусник",
    ].findIndex((s) => t.startsWith(s)) + 1
  ];
}
const colorList = Object.keys(tones);
for (const [name, amount, url, file, collection] of factoryStock) {
  let p = P.find((q) => q.name === name && !q.source);
  if (!p) {
    p = { id: P.length, name };
    P.push(p);
  }
  const type = itemType(name),
    clr =
      colorList.find((v) =>
        normalize(name).split(/\s+/).includes(normalize(v)),
      ) || (collection === "Нест" ? "Чёрный" : "Белый");
  const dim = Number(
    name.match(/(\d+(?:[.,]\d+)?)(?:\*[\d.,]+)?\//)?.[1]?.replace(",", "."),
  );
  const ml =
    /^(Чайник|Чашка|Стакан|Молочник|Чайная пара|Сахарница)/.test(name) &&
    name.match(/\s(\d{2,3})(?:\s|$)/)?.[1];
  const pair = type === categories[3],
    kit = type === categories[4];
  const values = [
    [type],
    [clr],
    [collection],
    dim
      ? [
          dim <= 15
            ? "До 15 см"
            : dim <= 20
              ? "15–20 см"
              : dim <= 25
                ? "21–25 см"
                : dim <= 30
                  ? "25–30 см"
                  : "Более 30 см",
        ]
      : [],
    ml ? [ml + " мл"] : [],
    kit ? [] : ["1 персона"],
    kit ? [] : [pair ? "2 предмета" : "1 предмет"],
  ];
  Object.assign(p, {
    source: url,
    stockFile: file,
    price: amount,
    file: catalogImages[file] || file,
    collection,
    category: type,
    values,
    photos: [catalogImages[file] || file],
    colors: [],
    tag: p.id >= 14 && p.id <= 17 ? "Бестселлер" : "",
  });
}
const kitData = {
  "Сервиз Сван": "5 предметов",
  "Сервиз Винтаж": "9 предметов",
  "Сервиз 1962": "9 предметов",
  "Сервиз Лин": "4 предмета",
};
for (const p of P) {
  if (!kitData[p.name]) continue;
  p.values[6] = [kitData[p.name]];
  p.values[5] = [];
}
const snop = "Сноп Кубани";
P[0].collection = snop;
P[0].file = snopContent.pics[2];
P[0].photos = [P[0].file];
P[0].values[2] = [snop];
P[0].values[1] = ["Жёлтый"];
P[1].values[1] = ["Изумрудный"];
P[2].values[1] = ["Жёлтый"];
P[3].values[1] = ["Бордо"];
const eosMatch = [
  "Блюдце Эос 15/2,0",
  "Тарелка плоская Эос 19/2.0",
  "Тарелка глубокая Эос 15/6.0",
  "Чашка Эос 450",
];
const dunaMatch = [
  "Блюдце Дюна 14/1.5 зеленый кант",
  "Тарелка плоская Дюна 16/3.0",
  "Молочник Дюна 80",
  "Чайник Дюна 700",
];
const greenCup = P.find((p) => p.stockFile === "dyuna94.jpg");
const lilacCup = P.find((p) => p.stockFile === "eos27.jpg");
greenCup.photos = [greenCup.file, "care", "size", "range"];
for (const item of P) item.photos = [...new Set(item.photos.filter(Boolean))];
greenCup.tag = "Новинка";
greenCup.oldPrice = 828;
lilacCup.oldPrice = 1428;
const ordering = [
  "Чайник Винтаж большой",
  "Чашка Дюна 480 сапфир глянец",
  "Чашка Эос 450 сирень глянец",
  "Чашка Лин Кобальт",
  "Чайная пара Сван 200",
  "Чайник 1962",
  "Тарелка глубокая Кои 22/5",
  "Сахарница Лин",
  "Тарелка плоская Сван 17/2.0",
  "Молочник Винтаж",
  greenCup.name,
];
const rank = (p) => {
  const n = ordering.indexOf(p.name);
  return n < 0 ? 100 + p.id : n;
};
const sortedNames = [...coll, snop];
const inventory = P.filter(p => p.source);
const opts = filters.map((_, j) =>
  [...new Set(inventory.flatMap((p) => p.values[j]))].sort((a, b) =>
    a.localeCompare(b, "ru", { numeric: true }),
  ),
);
opts[2] = coll;
opts[3] = ["До 15 см", "15–20 см", "21–25 см", "25–30 см", "Более 30 см"];
const displayCount = (n) =>
  n +
  " " +
  (n % 100 >= 11 && n % 100 <= 14
    ? "изделий"
    : n % 10 === 1
      ? "изделие"
      : [2, 3, 4].includes(n % 10)
        ? "изделия"
        : "изделий");
const badgeIcons = {
  Бестселлер: "0e7fc2cae4744e0d.svg",
  Новинка: "label-new.svg",
  "Ручная роспись": "label-brush.svg",
  Эксклюзив: "label-gem.svg",
};
function cardLabel(p) {
  const label =
    p.tag ||
    kitData[p.name] ||
    (p.category === categories[3] ? "2 предмета" : "");
  if (!label) return "";
  const file = /^\d/.test(label) ? "f4979538486bb3f0.svg" : badgeIcons[label];
  if (!file) return "";
  return (
    '<span class="stamp' +
    (/^\d/.test(label) ? " pieces" : "") +
    '"><span class="badgeSymbol">' +
    pic(file) +
    '</span><span class="badgeText">' +
    esc(label) +
    "</span></span>"
  );
}
function card(p, image = null) {
  const photo = pic(typeof image === "string" ? image : p.file, p.name).replace(
    "<img",
    "<img loading='lazy' decoding='async'",
  );
  return `<article class="card">${link("product/" + p.id, photo + cardLabel(p), "gallery g" + p.id)}${link("product/" + p.id, p.name, "productName")}<div class="bar cost">${price(p.price)}</div>${buy(p)}</article>`;
}
function favoriteButton(p, cls = "btn heart") {
  const like = fav.includes(p.id);
  return `<button class="${cls}${like ? " liked" : ""}" data-do="fav:${p.id}" aria-pressed="${like}" aria-label="${like ? "Убрать из избранного" : "В избранное"}">${icon(like ? "0be609c670188286.svg" : "087f92228b606d04.svg")}</button>`;
}
function buy(p) {
  const add = p.price
    ? btn(
        "add:" + p.id,
        icon("a6bba9f230d27249.svg") + (cart[p.id] ? "В корзине" : "В корзину"),
        "btn dark",
      )
    : `<a class="btn" target="_blank" rel="noopener" href="${p.source}">К товару</a>`;
  return `<div class="flex buy" data-id="${p.id}">${add}${favoriteButton(p)}</div>`;
}

const descriptions = {
  1962: "Округлый чайник, чашки с тонкими ручками и широкие блюдца. Белый сервиз можно собрать по одному предмету или выбрать целиком.",
  Винтаж:
    "Идеально белый фарфор, округлая пластика, тонкий горизонтальный рельеф и необычные вытянутые ручки.",
  Эос: "К чашкам с мягко скруглёнными ручками можно подобрать тарелки и блюдца. В коллекции есть и стаканы от 90 до 400 мл.",
  Сван: "Белый фарфор, волнообразный край, мягкие изгибы и фигурные ручки.",
  Классик:
    "Белая посуда для повседневной сервировки. Круглые тарелки для каждого гостя дополняют вытянутые блюда для общего стола.",
  Лин: "Чайная коллекция с тонким вертикальным рельефом. Белый фарфор и четыре оттенка глазури для чашек и блюдец.",
  Нест: "Глубокие тарелки трёх размеров и соусник. Небольшие чаши подойдут для закусок, а в крупных удобно подать суп или салат.",
  Крафт:
    "Круглые и овальные тарелки для общей подачи и отдельных порций. В коллекцию входят соусник и молочники трёх объёмов.",
  Чайка:
    "Белый фарфор с цветными линиями по краю. Сочетайте тарелки с голубой, зелёной и терракотовой каймой или соберите комплект одного цвета.",
  Дюна: "Чашки от эспрессо до большого латте, блюдца с цветным кантом и тарелки разных форматов. В основе серии — мягко скруглённые формы.",
  Кои: "Широкие края и узкое основание придают чашам лёгкость. Плоские тарелки и глубокие чаши можно сочетать в одной сервировке.",
  "Сноп Кубани":
    "Чайник «Сноп» с рельефными гранями и полосами ручной росписи.",
};
for (const c of series) c.text = descriptions[c.name] || c.text;
function cover(v) {
  return v === "Винтаж"
    ? "498b0c30746935ed.webp"
    : v === snop
      ? snopContent.pics[0]
      : indexCovers[v]?.imgs[0] ||
        series.find((c) => c.name === v)?.photo ||
        P[0].file;
}
function setCards() {
  return cards(
    ["Сван", "Винтаж", "1962", "Лин"].map((t) =>
      P.find((p) => p.name === "Сервиз " + t),
    ), homePhotos.slice(11,15),
  );
}
function cards(list, images = []) {
  return '<div class="grid products">' + join(list, (item,i)=>card(item,images[i])) + "</div>";
}
function head(title, action = "", desc = "") {
  return (
    '<div class="bar sectionHead"><div><h2>' +
    title +
    "</h2>" +
    (desc ? "<small>" + desc + "</small>" : "") +
    "</div>" +
    action +
    "</div>"
  );
}
function home() {
  main.innerHTML =
    '<div class="hero"><div class="heroImage"><picture><source media="(orientation:portrait)" srcset="assets/ff-9e42c2e599a292a5-site.webp"><img fetchpriority="high" src="assets/ff-0f4db115b8e302a6-site.webp" alt="Белый чайный сервиз «Винтаж» на тёмно-фиолетовом фоне"></picture></div><h1>Современный<br>фарфор<br>с историей</h1><div class="bottom bar">' +
    link("catalog", "Перейти в каталог", "btn") +
    "<span>Производим на Кубани<br>с 1960 года.</span></div></div><section class=homeCatalog>" +
    head("Каталог", link("catalog", "Смотреть все", "more")) +
    '<div class="grid cats" style="--n:5">' +
    join(cats, (t, i) =>
      link(
        cat(t),
        '<span class="catImage">' + pic(homePhotos[i+1],t) + '</span>' +
          '<span class="more">' +
          t +
          "</span>",
      ),
    ) +
    '</div></section><section class="collect"></section><section class="sets">' +
    head("Готовые наборы", link("sets", "Все наборы", "more")) +
    setCards() +
    '</section><section class="lined best"></section><div class="factory" id="factory"><video muted loop playsinline preload="metadata" poster="assets/' +
    "63c222daaf116487.webp" +
    '" src="assets/factory.mp4"></video><div class="bar"><span class="display">Посуда, которую<br>мы производим сами</span><img class="factoryMark" src="assets/05a2531b3db39f8d.svg" alt="Чайка, 1960"></div><div class="bar bottom"><p>Полный цикл на собственном заводе в Краснодарском крае: формовка, обжиг, глазурь и декор.</p>' +
    link("about/history", "История «Чайки»", "btn") +
    '</div></div><section id="business">' +
    biz() +
    '</section><section class="lined">' +
    head("Подарки", link("gifts", "Все подарки", "more")) +
    '<div class="grid gifts" style="--n:3">' +
    join(["До 1 500 ₽", "До 5 000 ₽", "Эксклюзив Чайки"], (n, i) =>
      link(
        ["gifts/1500", "gifts/5000", col(snop)][i],
        framedPhoto(homePhotos[i + 15], n, "giftPhoto") + n,
      ),
    ) +
    "</div></section>";
  main.insertBefore($(".gifts").closest("section"), $(".factory"));
  feature();
  best();
  $(".sets").before($(".best"));
  observeFactory($(".factory video"));
}
// Шапка остаётся в потоке, поэтому переходы к разделам учитывают её высоту.
const siteHeader = $("header");
function measureHeader() {
  document.documentElement.style.setProperty("--header-height", siteHeader.getBoundingClientRect().height + "px");
}
new ResizeObserver(measureHeader).observe(siteHeader, {box:"border-box"});
let stopFactory = null;
function observeFactory(v) {
  let visible = false, manualPause = false;
  const sync = () => {
    if (!visible || manualPause || document.hidden || dlg.open) {
      v.pause();
      return;
    }
    v.play().catch(() => {}); // В режиме экономии остаётся ручной запуск.
  };
  const toggle = () => {
    manualPause = !v.paused;
    sync();
  };
  v.tabIndex = 0;
  v.muted = true;
  v.setAttribute("aria-label", "Видео о производстве. Воспроизвести или поставить на паузу");
  v.onclick = toggle;
  v.onkeydown = e => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      toggle();
    }
  };
  let observer;
  const measure = () => {
    observer?.disconnect();
    observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio > 0;
      sync();
    }, {rootMargin: "-" + siteHeader.offsetHeight + "px 0px 0px", threshold: .001});
    observer.observe(v);
  };
  const headerSize = new ResizeObserver(measure);
  headerSize.observe(siteHeader);
  const modal = new MutationObserver(sync);
  modal.observe(dlg, {attributes:true, attributeFilter:["open"]});
  document.addEventListener("visibilitychange", sync);
  stopFactory = () => {
    headerSize.disconnect();
    observer?.disconnect();
    modal.disconnect();
    document.removeEventListener("visibilitychange", sync);
    v.pause();
    stopFactory = null;
  };
}

const partners = [
  ["Calcio Pasta", "Зелёные чашки с логотипом ресторана."],
  ["Буше", "Белые чашки с контрастной красной глазурью внутри."],
  ["Мёве", "Белая тарелка с графичным чёрным акцентом."],
  ["Kanga", "Глубокая синяя глазурь и белая ручка."],
  ["БК", "Тёмная посуда для кофейной сервировки."],
  ["Чемпионат", "Стакан для кофейного чемпионата с белой деколью на зелёной глазури."],
];
function storyPhoto(index) {
  return index === 5 ? "champion-hd.webp" : homePhotos[21 + index];
}
function openStories(index) {
  const size = partners.length;
  const control = (label, cls, symbol) =>
    '<button type="button" class="' + cls + '" aria-label="' + label + '">' + symbol + '</button>';
  dlg.className = "stories";
  dlg.setAttribute("aria-label", "Проекты для бизнеса");
  dlg.innerHTML =
    control("Закрыть","storyClose","×") +
    '<div class="storyStage">' +
      control("Предыдущий проект","storyPrevious","‹") +
      '<div class="storyCard">' +
        '<div class="storyVisual"></div>' +
        '<div class="storyProgress" aria-hidden="true">' + join(partners,()=>"<i></i>") + '</div>' +
        '<div class="storyTop"><span></span>' + control("Пауза","storyPause","Ⅱ") + '</div>' +
        '<div class="storyBottom"><div aria-live="polite"><h2 class="display"></h2><p></p></div>' +
          link("branding/contact","Обсудить такой проект","storyCta") +
          control("Все кейсы","storyAll","Все кейсы") +
        '</div>' +
      '</div>' +
      control("Следующий проект","storyNext","›") +
    '</div>';
  const card = $(".storyCard"), pause = $(".storyPause");
  const stops = all(".storyProgress i");
  let timer, paused = matchMedia("(prefers-reduced-motion: reduce)").matches, startX;
  function sync() {
    if (!timer) return;
    if (paused || document.hidden) timer.pause();
    else timer.play();
    pause.textContent = paused ? "▶" : "Ⅱ";
    pause.setAttribute("aria-label", paused ? "Продолжить" : "Пауза");
  }
  function show(next) {
    if (next === size) return dlg.close();
    index = (next + size) % size;
    const [name, copy] = partners[index];
    timer?.cancel();
    card.dataset.partner = index;
    $(".storyVisual").innerHTML = pic(storyPhoto(index),name);
    $(".storyTop span").textContent = name + "　" + (index + 1) + " / " + size;
    $(".storyBottom h2").textContent = name;
    $(".storyBottom p").textContent = copy;
    for (const [pos, selector] of [[index-1, ".storyPrevious"], [index+1, ".storyNext"]]) {
      const arrow = $(selector);
      arrow.hidden = pos < 0 || pos >= size;
      arrow.style.setProperty("--adjacent", arrow.hidden ? "none" : "url(assets/" + storyPhoto(pos) + ")");
    }
    stops.forEach((s,i) => s.classList.toggle("seen", i < index));
    timer = stops[index].animate([{backgroundSize:"0% 100%"},{backgroundSize:"100% 100%"}],{duration:9000,fill:"forwards"});
    timer.onfinish = () => show(index+1);
    sync();
  }
  pause.onclick = () => { paused = !paused; sync(); };
  $(".storyPrevious").onclick = () => show(index-1);
  $(".storyNext").onclick = () => show(index+1);
  $(".storyClose").onclick = () => dlg.close();
  $(".storyAll").onclick = () => {
    dlg.close();
    $(".circles")?.scrollIntoView({block:"center"});
  };
  const events = new AbortController();
  const options = {signal:events.signal};
  document.addEventListener("visibilitychange",sync,options);
  dlg.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") show(index+1);
    else if (e.key === "ArrowLeft" && index) show(index-1);
    else if (e.key === " " && e.target === dlg) {e.preventDefault();pause.click()}
  },options);
  dlg.addEventListener("click", e => {
    if (e.target === dlg || e.target.matches(".storyStage")) dlg.close();
  },options);
  const visual = $(".storyVisual");
  visual.onpointerdown = e => { startX = e.clientX; visual.setPointerCapture(e.pointerId); };
  visual.onpointerup = e => {
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 32) show(Math.max(0, index - Math.sign(dx)));
    else show(e.clientX < visual.getBoundingClientRect().left + visual.offsetWidth * .4 ? Math.max(0,index-1) : index+1);
  };
  dlg.addEventListener("close", () => {
    timer?.cancel();
    events.abort();
    dlg.removeAttribute("aria-label");
  }, {once:true});
  dlg.showModal();
  show(index);
}

function framedPhoto(file, alt, cls = "zoomFrame") {
  return '<span class="' + cls + '">' + pic(file, alt) + "</span>";
}
function biz() {
  return (
    head("Для бизнеса") +
    '<div class="grid biz" style="--n:2">' +
    join(["HoReCa", "Брендированная посуда"], (t, i) =>
      link(
        i ? "branding" : "horeca",
        framedPhoto(i ? "aa9e443210e1c987.webp" : "92ba51f3b538deec.png", t) +
          "<h3>" +
          t +
          "</h3><p>" +
          (i
            ? "Декорирование и нанесение логотипа для корпоративных клиентов."
            : "Посуда для ресторанов и отелей: прочный фарфор, быстрый дозаказ.") +
          "</p>",
      ),
    ) +
    '</div><div class="grid circles" style="--n:6">' +
    join(
      partners,
      ([name], i) => link("branding", framedPhoto(storyPhoto(i), name) + name, "openStory")
        .replace("<a ", '<a aria-haspopup="dialog" data-story="' + i + '" '),
    ) +
    "</div>"
  );
}
function feature() {
  const to = col(chosen);
  const first = collectionGallery[chosen];
  const photos = chosen === "Винтаж" ? first.slice(0, 1) : first;
  $(".collect").innerHTML =
    '<div class="bar"><h2>Коллекции</h2><div class="tabs">' +
    join(sortedNames, (t) =>
      btn("select:" + t, t, t === chosen ? "active" : ""),
    ) +
    '</div></div><div class="feature"><div><span class="display">' +
    chosen +
    "</span><p>" +
    (matchMedia("(max-width: 960px)").matches ? indexCovers[chosen]?.desc || descriptions[chosen] : descriptions[chosen]) +
    "</p>" +
    link(
      to,
      "Смотреть коллекцию",
      "btn",
    ) +
    "</div>" +
    link(
      to,
      join(photos, (f) => pic(f, chosen)),
      "collectionPhoto",
    ) +
    "</div>";
  const strip = $(".collect .tabs"),
    selection = strip.querySelector(".active");
  if (selection)
    strip.scrollLeft = innerWidth <= 649 && chosen === "Винтаж" ? selection.offsetLeft - strip.firstElementChild.offsetLeft : Math.max(
      0,
      selection.getBoundingClientRect().left -
        strip.getBoundingClientRect().left -
        strip.clientWidth / 2 +
        selection.clientWidth / 2,
    );
}
function best() {
  let a = [...P.slice(14, 18), ...P.filter((p) => p.source && p.id > 17)].slice(
    0,
    24,
  );
  if (newest) a = [...inventory].sort((a,b) =>
    Number(b.tag === "Новинка") - Number(a.tag === "Новинка") || b.id - a.id
  ).slice(0,24);
  $(".best").innerHTML =
    '<div class="bar sectionHead"><div class="switch flex">' +
    btn("best", "Бестселлеры", newest ? "" : "active") +
    btn("new", "Новинки", newest ? "active" : "") +
    '</div><div class="flex">' +
    btn("prev", icon("9e7b1315e3e80879.svg")).replace(
      "<button",
      '<button aria-label="Назад"',
    ) +
    (page + 1) +
    " / 6" +
    btn("next", icon("c38ea687697022b4.svg")).replace(
      "<button",
      '<button aria-label="Вперёд"',
    ) +
    "</div></div>" +
    cards(a.slice(page * 4, page * 4 + 4), !newest && !page ? homePhotos.slice(7,11) : []);
}

const crumb = (t) =>
    '<div class="crumb">' + link("", "Главная") + "　/　" + t + "</div>",
  intro = (t) => crumb(t) + "<h1>" + t + "</h1>",
  tabs = ["Все", "Бестселлер", "Эксклюзив", "Со скидкой"],
  orders = [
    "по популярности",
    "по новизне",
    "по цене от низкой к высокой",
    "по цене от высокой к низкой",
    "Бестселлер",
    "Эксклюзив",
    "Со скидкой",
  ];

const skuMap = {
  n186781: "12.07.03.001",
  n186782: "12.08.04.001",
  n186783: "12.09.05.001",
  n186779: "12.05.01.001",
  n186780: "12.06.02.001",
  n188236: "12.11.07.001",
  n188235: "12.10.06.001",
  n182965: "08.02.01.001",
  n182966: "08.02.02.001",
  n182967: "08.05.22.001",
  n182969: "08.01.04.001",
  n182968: "08.01.03.001",
  n182972: "08.01.08.001",
  n182971: "08.01.06.001",
  n182970: "08.01.05.001",
  n182978: "08.05.19.001",
  n182979: "08.05.15.001",
  n182975: "08.05.17.001",
  n182974: "08.05.16.001",
  n182976: "08.05.18.001",
  n182981: "08.06.20.001",
  n182982: "08.06.21.001",
  n188185: "08.01.07.001",
  n188187: "08.03.09.001",
  n188205: "08.04.12.001",
  n188207: "08.04.13.001",
  n188204: "08.04.11.001",
  n188203: "08.04.10.001",
  n188206: "08.04.13.001",
  n192738: "20294",
  n192739: "20295",
  n192741: "20296",
  n193063: "08.05.18.025",
  n193062: "08.06.20.030",
  n193064: "08.05.19.032",
  n193061: "08.05.16.030",
  n182900: "05.03.04.834",
  n182896: "05.02.01.834",
  n182897: "05.02.02.834",
  n182899: "05.02.03.834",
  n182901: "04.01.05.833",
  n182902: "04.01.06.833",
  n182909: "04.02.01.833",
  n182908: "04.01.04.833",
  n182910: "04.02.02.833",
  n182911: "04.03.08.833",
  n182906: "04.01.03.833",
  n182905: "04.01.07.833",
  n182915: "04.08.10.833",
  n182916: "04.08.11.833",
  n182913: "04.08.09.833",
  n188295: "14.01.05.001",
  n188294: "14.02.04.001",
  n188291: "14.03.07.001",
  n188293: "14.02.03.001",
  n188292: "14.02.02.001",
  n188297: "14.01.06.001",
  n189100: "14.02.01.001",
  n182833: "01.01.15.001",
  n182834: "01.01.16.001",
  n182835: "01.01.17.001",
  n182840: "01.01.13.001",
  n182837: "01.01.12.001",
  n182839: "01.01.14.001",
  n182836: "01.01.18.001",
  n182842: "01.02.01.001",
  n182847: "01.02.06.001",
  n182848: "01.02.07.001",
  n182841: "01.02.11.001",
  n182850: "01.02.08.001",
  n182844: "01.02.02.001",
  n182845: "01.02.04.001",
  n182846: "01.02.05.001",
  n182851: "01.02.09.001",
  n182853: "01.03.19.001",
  n182852: "01.02.10.001",
  n185867: "01.02.03.001",
  n187150: "01.01.15.001.MC",
  n187156: "01.01.16.001.2C",
  n187149: "",
  n187155: "01.01.16.001.MC",
  n187157: "01.01.17.001.2C",
  n187153: "01.02.05.001.MC",
  n187151: "01.02.05.001.2C",
  n187159: "15568",
  n187152: "01.01.15.001.2C",
  n188225: "01.08.22.001",
  n188223: "01.08.21.001",
  n188405: "01.03.20.001",
  n192837: "15583",
  n187154: "",
  n182950: "09.02.01.001",
  n182956: "09.02.05.001",
  n182957: "09.01.07.001",
  n182961: "09.01.09.001",
  n182952: "09.02.02.001",
  n182954: "09.02.04.001",
  n185630: "09.01.06.001",
  n188209: "09.05.11.001",
  n188208: "09.04.10.001",
  n192191: "09.02.05.417",
  n192209: "09.02.05.416",
  n192212: "09.02.05.439",
  n192214: "09.02.01.416",
  n192215: "09.02.01.417",
  n192216: "09.02.01.439",
  n192217: "09.01.06.416",
  n192218: "09.01.06.417",
  n192219: "09.01.06.439",
  n192222: "09.01.08.416",
  n192223: "09.01.08.417",
  n192224: "09.01.08.439",
  n192225: "09.02.02.416",
  n192226: "09.02.02.417",
  n192227: "09.02.02.439",
  n192229: "09.02.03.416",
  n192340: "09.02.03.417",
  n192343: "09.02.03.439",
  n192346: "09.02.04.416",
  n192347: "09.02.04.417",
  n192350: "09.01.09.416",
  n192348: "09.02.04.439",
  n192352: "09.01.09.417",
  n192354: "09.01.09.439",
  n192357: "09.01.07.416",
  n192358: "09.01.07.417",
  n192359: "09.01.07.439",
  n182953: "09.02.03.001",
  n182959: "09.01.08.001",
  n191095: "02.05.43.028",
  n191096: "02.05.43.026",
  n191098: "02.05.43.007",
  n191099: "02.05.43.137",
  n191100: "02,06,44,202",
  n191101: "02.06.44.240",
  n191102: "02.06.44.203",
  n191103: "02.06.44.229",
  n191104: "02.06.44.221",
  n191105: "02.06.44.228",
  n191106: "02.06.44.226",
  n191107: "02.06.44.210",
  n191109: "02.06.44.207",
  n191110: "02.06.44.137",
  n191114: "02.06.44.217",
  n191118: "02.06.45.240",
  n191119: "02.06.45.202",
  n191120: "02.06.45.203",
  n191121: "02.06.45.229",
  n191122: "02.06.45.221",
  n191123: "02.06.45.210",
  n191124: "02.06.45.217",
  n191125: "02.06.45.137",
  n191126: "02.06.45.228",
  n191127: "02.06.45.226",
  n191128: "02.06.45.207",
  n191133: "02.06.45.214",
  n192641: "02.05.38.031",
  n192652: "02.05.39.031",
  n192731: "02.05.40.031",
  n192732: "02.05.41.031",
  n192733: "02.05.42.031",
  n192734: "02.05.43.031",
  n192735: "02.06.44.1231",
  n192736: "02.06.45.1231",
  n192737: "02.01.14.214",
  n190926: "02.05.40.021",
  n190927: "02.05.40.010",
  n190928: "02.05.40.017",
  n190929: "02.05.40.028",
  n190930: "02.05.40.026",
  n190931: "02.05.40.007",
  n190932: "02.05.40.137",
  n190933: "02.05.41.040",
  n190934: "02.05.41.002",
  n190935: "02.05.41.003",
  n190936: "02.05.41.029",
  n190937: "02.05.41.021",
  n190938: "02.05.41.010",
  n190939: "02.05.41.017",
  n190940: "02.05.41.028",
  n190941: "02.05.41.026",
  n190942: "02.05.41.007",
  n190943: "02.05.41.137",
  n190945: "02.05.42.040",
  n190947: "02.05.42.002",
  n191071: "02.05.42.003",
  n191078: "02.05.42.029",
  n191079: "02.05.42.021",
  n191080: "02.05.42.010",
  n191081: "02.05.42.017",
  n191082: "02.05.42.028",
  n191084: "02.05.42.026",
  n191085: "02.05.42.007",
  n191086: "02.05.42.137",
  n191087: "02.05.43.040",
  n191089: "02.05.43.002",
  n191090: "02.05.43.003",
  n191091: "02.05.43.029",
  n191092: "02.05.43.021",
  n191093: "02.05.43.010",
  n191094: "02.05.43.017",
  n186123: "02.06.45.350",
  n186119: "",
  n186120: "",
  n186121: "02.06.45.314",
  n186118: "",
  n186922: "",
  n187448: "",
  n188213: "02.02.23.001",
  n188220: "02.08.48.001",
  n188219: "02.07.47.001",
  n190893: "02.05.38.040",
  n190894: "02.05.38.002",
  n190895: "02.05.38.003",
  n190897: "02.05.38.029",
  n190898: "02.05.38.021",
  n190899: "02.05.38.010",
  n190901: "02.05.39.040",
  n190902: "02.05.39.002",
  n190903: "02.05.39.003",
  n190904: "02.05.39.029",
  n190905: "02.05.39.021",
  n190906: "02.05.39.010",
  n190907: "02.05.39.017",
  n190908: "02.05.39.028",
  n190909: "02.05.39.026",
  n190910: "02.05.39.007",
  n190915: "02.05.39.137",
  n190917: "02.05.38.017",
  n190918: "02.05.38.028",
  n190919: "02.05.38.026",
  n190920: "02.05.38.007",
  n190921: "02.05.38.137",
  n190922: "02.05.40.040",
  n190923: "02.05.40.002",
  n190924: "02.05.40.003",
  n190925: "02.05.40.029",
  n182793: "02.01.15.001",
  n182797: "02.02.01.001",
  n182794: "02.01.17.001",
  n182795: "02.01.19.001",
  n182801: "02.02.09.001",
  n182800: "02.02.07.001",
  n182799: "02.02.05.001",
  n182798: "02.02.03.001",
  n182802: "02.02.02.001",
  n182803: "02.02.04.001",
  n182809: "02.03.30.001",
  n182811: "02.03.31.001",
  n182806: "02.03.27.001",
  n182804: "02.02.06.001",
  n182805: "02.02.08.001",
  n182807: "02.03.28.001",
  n182808: "02.03.29.001",
  n182812: "02.01.24.001",
  n182813: "02.01.25.001",
  n182818: "02.04.33.001",
  n182819: "02.04.34.001",
  n182816: "02.01.26.001",
  n182820: "02.04.35.001",
  n182817: "02.04.32.001",
  n182822: "02.04.37.001",
  n182823: "02.05.38.001",
  n182821: "02.04.36.001",
  n182824: "02.05.39.001",
  n182825: "02.05.40.001",
  n182826: "02.05.41.001",
  n182827: "02.05.42.001",
  n182829: "02.06.44.001",
  n182828: "02.05.43.001",
  n182830: "02.06.45.001",
  n185864: "02.01.11.001",
  n186117: "",
  n182718: "02.01.10.001",
  n182786: "02.01.14.001",
  n182784: "02.01.13.001",
  n182789: "02.01.18.001",
  n182788: "02.01.16.001",
  n182791: "02.01.22.001",
  n182790: "02.01.20.001",
  n182792: "02.01.12.001",
  n182796: "02.01.21.001",
};
const fold = (s) =>
  normalize(s)
    .replace(/(\d)\s*мл/g, "$1")
    .replace(/[^а-яa-z0-9]+/g, " ")
    .trim();
const searchTerms = (s) =>
  fold(s)
    .split(" ")
    .filter(Boolean)
    .map((t) =>
      t
        .replace(
          /^(чашк|тарелк|кружк|блюдц|пара|чайник|сервиз|стакан|набор|салатник|пиал)(и|а|я|о|ы|ов|у|е)$/,
          "$1",
        )
        .replace(/^пар[ыа]$/, "пар")
        .replace(/^чайны[еяй]$/, "чайн")
        .replace(/^зелен(ая|ый|ые)$/, "зелен"),
    );
const termsById = new Map(
  inventory.map((p) => [
    p.id,
    fold(
      [
        p.name,
        p.collection,
        p.category,
        skuMap[p.source?.split("/").pop()] || "",
        ...p.values[1],
      ].join(" "),
    ),
  ]),
);
function findProducts(q) {
  const words = searchTerms(q);
  if (!words.length) return [];
  const selected = inventory.filter((p) =>
    words.every((w) => termsById.get(p.id).includes(w)),
  );
  const first = ["dyuna94.jpg", "dyuna43.jpg", "dyuna0.jpg", "dyuna4.jpg"];
  const priority = (p) =>
    fold(q) === "дюна" && first.includes(p.stockFile)
      ? first.indexOf(p.stockFile)
      : 10 + rank(p);
  return selected.sort((a, b) => priority(a) - priority(b));
}
const historyKey = "chaika-searches";
function remember(q) {
  if (!q) return;
  try {
    localStorage.setItem(
      historyKey,
      JSON.stringify(
        [
          q,
          ...loadLocal("searches", []).filter(
            (v) => normalize(v) !== normalize(q),
          ),
        ].slice(0, 3),
      ),
    );
  } catch {}
}
function openFinder() {
  if (dlg.open) dlg.close();
  dlg.className = "finder";
  dlg.innerHTML =
    '<div class="findWrap"><div class="findHead">' +
    link("", pic(H.imgGroup1, "Чайка", "findLogo")) +
    '<form id="searchform" role="search"><button aria-label="Найти">' +
    icon("70665c50cb85eaca.svg") +
    '</button><input type="search" maxlength="90" autocomplete="off" placeholder="Поиск по каталогу" aria-label="Поиск по каталогу" enterkeyhint="search"><button type="button" class="erase" aria-label="Очистить запрос">' +
    icon("47fea8ef933d5321.svg") +
    '</button></form><button data-do="close" aria-label="Закрыть поиск">' +
    icon("47fea8ef933d5321.svg") +
    '</button></div><div class="findBody"></div></div>';
  const input = dlg.querySelector("input"),
    area = dlg.querySelector(".findBody");
  dlg.setAttribute("aria-label", "Поиск по каталогу");
  dlg.addEventListener("close", () => dlg.removeAttribute("aria-label"), {once:true});
  const suggest = (s, recent = false) =>
    '<button data-term="' +
    esc(s) +
    '">' +
    (recent ? icon("72a6cb8c28a3d145.svg") : "") +
    esc(s) +
    "</button>";
  const searchLink = (q) => "search/" + encodeURIComponent(q);
  function paint() {
    const q = input.value.trim(),
      items = findProducts(q),
      past = loadLocal("searches", []);
    dlg.querySelector(".erase").hidden = !input.value;
    let left = "",
      right = "";
    if (!q || !items.length) {
      if (q)
        left =
          '<h2 class="display">Ничего не нашли</h2><p>Проверьте написание или попробуйте другой запрос.</p><button class="btn" data-term="">Новый поиск</button><hr>';
      else if (past.length)
        left =
          '<h3>Недавние запросы</h3><div class="findTerms">' +
          join(past, (s) => suggest(s, true)) +
          "</div><hr>";
      left +=
        "<h3>" +
        (q ? "Попробуйте" : "Популярные запросы") +
        '</h3><div class="findTerms">' +
        join(
          (q && matchMedia("(min-width:961px)").matches
            ? ["Дюна", "Винтаж", "Чашка Эос"]
            : ["Чайные пары", "Сервизы", "Винтаж", "Дюна"]).filter(
            (t) => q || !past.some((v) => fold(t) === fold(v)),
          ),
          (s) => suggest(s),
        ) + "</div>";
      right =
        '<div class="bar"><h2 class="display">Коллекции</h2>' +
        link("collections", "Все коллекции") +
        '</div><div class="findTiles">' +
        join(["Дюна", "Винтаж", "Сван"], (t, i) =>
          link(
            col(t),
            '<span class="findCover">' + pic(
              [
                "b7cb66125b623730.webp",
                "393d80dfd9de9dd1.webp",
                "f0d05746479be5a6.webp",
              ][i],
            ) +
              '</span><span class="display">' +
              t +
              "</span>",
          ),
        ) +
        "</div>";
    } else {
      const matches = items.slice(0, 4);
      area.classList.add("hasResults");
      area.innerHTML =
        '<div aria-live="polite"><h2>Результаты поиска по запросу «' +
        esc(q) +
        '»</h2><div class="findTiles">' +
        join(matches, (p) => {
          const color =
            p.stockFile === "dyuna4.jpg"
              ? "Жёлтый кант"
              : (p.values[1][0] || "").replace("Зеленый", "Зелёный");
          const name =
            p.stockFile === "dyuna4.jpg"
              ? "Блюдце Дюна, 10 см"
              : p.name
                  .replace(/ (зеленый|алый|сапфир) глянец$/i, "")
                  .replace(/^(Чашка Дюна) (\d+)$/, "$1, $2 мл");
          const swatch =
            p.stockFile === "dyuna4.jpg"
              ? "#ffc425"
              : tones[p.values[1][0]] || "#fff";
          const result = link(
            "product/" + p.id,
            '<span class="findPhoto">' + pic(p.file, esc(name)) + "</span>" +
              '<span class="findCaption"><span>' +
              esc(name) +
              "</span><small>" +
              esc(color) +
              '</small></span><span class="bar">' +
              price(p.price) +
              '<i class="color" style="background:' +
              swatch +
              '"></i></span>',
          );
          return "<article>" + result + favoriteButton(p, "findFav") + "</article>";
        }) +
        "</div>" +
        link(searchLink(q), "Смотреть все результаты", "btn showResults") +
        "</div>";
      return;
    }
    area.classList.remove("hasResults");
    area.innerHTML =
      "<aside>" + left + '</aside><div aria-live="polite">' + right + "</div>";
  }
  const useTerm = (v) => {
    input.value = v;
    paint();
    input.focus();
    dlg.scrollTop = 0;
  };
  area.onclick = (e) => {
    const b = e.target.closest("[data-term]");
    if (b) useTerm(b.dataset.term);
    else if (e.target.closest("a")) remember(input.value.trim());
  };
  dlg.querySelector(".erase").onclick = () => useTerm("");
  input.oninput = () => {
    paint();
    dlg.scrollTop = 0;
  };
  input.value = route === "search" ? query : "";
  paint();
  dlg.showModal();
  input.focus();
  input.select();
}
// В каталоге сохраняем и коллекцию, и точный вид изделия с разворота.
function fromCollection(name, encodedLabel) {
  let label;
  try { label = decodeURIComponent(encodedLabel); } catch { return {}; }
  const overview = editorial[name]?.overview;
  if (!overview?.t.slice(-overview.pics.length).includes(label) || !opts[2].includes(name)) return {};
  const kinds = {
    "Чашка":1, "Чашки":1, "Стаканы":2, "Чайная пара":3, "Сервиз":4,
    "Чайник":5, "Чайник большой":5, "Блюдца":9, "Сахарница":10,
  };
  const kind = categories[kinds[label] ?? 0];
  const result = {0:[kind], 2:[name]};
  if (label === "Чайник большой" || (kind === "Тарелки" && label !== kind)) result.variant = label;
  return result;
}
function isVariant(p, label) {
  if (label === "Чайник большой") return /большой/i.test(p.name);
  return groupFor(p) === label;
}

function matched(f) {
  const result = (query ? findProducts(query) : inventory).filter(
    (p) =>
      (!f.variant || isVariant(p, f.variant)) &&
      (!tab || p.tag === tabs[tab] || (tab === 3 && p.oldPrice)) &&
      (p.price
        ? p.price >= (f.min ?? 0) && p.price <= (f.max ?? 35000)
        : !f.min && (f.max ?? 35000) === 35000) &&
      filters.every(
        (_, j) => !f[j]?.length || p.values[j].some((v) => f[j].includes(v)),
      ),
  );
  return result.sort((a, b) =>
    sort >= 2 && sort <= 3
      ? !a.price - !b.price || (sort === 2 ? 1 : -1) * (a.price - b.price)
      : sort === 1
        ? Number(b.tag === "Новинка") - Number(a.tag === "Новинка") ||
          b.id - a.id
        : query
          ? 0
          : rank(a) - rank(b),
  );
}
function topFilters() {
  const min = applied.min ?? 0,
    max = applied.max ?? 35000;
  const sortOptions = join(orders, (label, i) => {
    if (i >= 4 && !inventory.some(p => p.tag === label || (label === "Со скидкой" && p.oldPrice))) return "";
    return `<option value="${i}"${sort === i ? " selected" : ""}>${label}</option>`;
  });
  return `<div class="bar toolbar">${btn("filterOpen", "Фильтр", "filterOpen")}<label><span>Сортировка:</span> <select id="sort">${sortOptions}</select></label></div>
 <div class="refine"><div class="prices"><div class="bar"><span>Цена</span><output></output></div><div class="track"><input aria-label="Минимальная цена" type="range" min="0" max="35000" step="10" value="${min}" name="min"><input aria-label="Максимальная цена" type="range" min="0" max="35000" step="10" value="${max}" name="max"></div></div>
 ${join([2, 0, 1, 3, 4, 5, 6], (j) => `<details class="facet" data-index="${j}"><summary>${filters[j]}</summary><div class="choices">${join(opts[j], (v) => `<label><input type="checkbox" value="${v}" ${applied[j]?.includes(v) ? "checked" : ""}>${v}</label>`)}<button type="button" class="under" data-close>Готово</button></div></details>`)}</div>
 <div class="flex chips"></div>`;
}
const pageSize = 10;
let firstItem = 0,
  shownItems = pageSize;
function cataloguePages(total) {
  if (total <= pageSize) return "";
  const end = Math.min(total, firstItem + shownItems);
  const current = Math.ceil(end / pageSize);
  const last = Math.ceil(total / pageSize);
  const visible = [
    ...new Set([
      1,
      current - 1,
      current,
      current + 1,
      current === 1 ? 3 : 0,
      last,
    ]),
  ]
    .filter((n) => n > 0 && n <= last)
    .sort((a, b) => a - b);
  const jump = (n, label, text) =>
    '<button data-do="goodsPage:' +
    n +
    '" aria-label="' +
    label +
    '"' +
    (n === current ? ' aria-current="page"' : "") +
    ">" +
    text +
    "</button>";
  return (
    '<div class="cataloguePages"><span>Показано ' +
    (firstItem ? firstItem + 1 + "–" : "") +
    end +
    " из " +
    total +
    "</span>" +
    (end < total
      ? btn("moreGoods", "Показать ещё", "btn dark moreGoods")
      : "") +
    '<nav aria-label="Страницы каталога">' +
    (current > 1
      ? jump(current - 1, "Предыдущая страница", icon("9e7b1315e3e80879.svg"))
      : "") +
    visible
      .map(
        (n, i) =>
          (i && n - visible[i - 1] > 1 ? "…" : "") +
          jump(n, "Страница " + n, n),
      )
      .join("") +
    (current < last
      ? jump(current + 1, "Следующая страница", icon("c38ea687697022b4.svg"))
      : "") +
    "</nav></div>"
  );
}
function refreshGoods(reset = true) {
  if (reset) {
    firstItem = 0;
    shownItems = pageSize;
  }
  const list = matched(applied),
    min = applied.min ?? 0,
    max = applied.max ?? 35000;
  const chips = filters.flatMap((_, j) =>
    (applied[j] || []).map((t) =>
      btn("remove:" + j + "|" + esc(t), esc(t) + " ×", "chip"),
    ),
  );
  if (min || max !== 35000)
    chips.unshift(
      btn("remove:price", price(min) + " – " + price(max) + " ×", "chip"),
    );
  if (applied.variant) chips.push(btn("remove:variant", esc(applied.variant) + " ×", "chip"));
  if (query) chips.unshift(btn("remove:query", esc(query) + " ×", "chip"));
  $(".chips").innerHTML =
    (tab ? btn("tab:0", tabs[tab] + " ×", "chip") : "") +
    chips.join("") +
    (chips.length || tab ? btn("clear", "Сбросить фильтры", "under") : "");
  $(".resultCount").textContent = displayCount(list.length);
  $(".prices output").textContent =
    min.toLocaleString("ru-RU") + " – " + price(max);
  const track = $(".track");
  track.style.setProperty("--a", min / 350 + "%");
  track.style.setProperty("--b", max / 350 + "%");
  all(".facet").forEach((d) =>
    d.classList.toggle("used", !!applied[d.dataset.index]?.length),
  );
  $(".goods").innerHTML = list.length
    ? catalogCards(list.slice(firstItem, firstItem + shownItems)) +
      cataloguePages(list.length)
    : '<div class="emptyResults"><h3>Товаров с такими параметрами нет</h3>' +
      btn("clear", "Сбросить фильтры", "btn") +
      "</div>";
}
function catalogCards(list) {
  if (
    firstItem ||
    route !== "catalog" ||
    tab ||
    sort ||
    Object.keys(applied).length ||
    list.length < 10
  )
    return cards(list);
  const banner = link(
    "sets",
    '<span class="display">Готовые<br>наборы</span><span>Чайные пары и сервизы для повседневной сервировки и особых случаев.</span><span class="btn">Смотреть <img src="assets/ee5fb98d22aed108.svg" alt=""></span>',
    "promoSets",
  );
  return (
    '<div class="grid products">' +
    join(list.slice(0, 4), card) +
    banner +
    join(list.slice(4), card) +
    "</div>"
  );
}
function listing() {
  main.innerHTML = `<div class="page catalogue${query ? " searched" : ""}">${crumb("Каталог")}<div class="listingTitle"><h1>${query ? "Результаты поиска по запросу «" + esc(query) + "»" : route === "gifts" ? "Подарки" : route === "sets" ? "Готовые наборы" : "Каталог"}</h1><span class="resultCount" aria-live="polite"></span></div>${topFilters()}<div class="goods"></div></div>`;
  $("#sort").onchange = (e) => {
    sort = Number(e.target.value);
    tab = Math.max(0, sort - 3);
    refreshGoods();
  };
  for (const el of all(".track input")) {
    el.oninput = () => {
      const low = el.name === "min";
      el.value = low
        ? Math.min(el.valueAsNumber, applied.max ?? 35000)
        : Math.max(el.valueAsNumber, applied.min ?? 0);
      applied[el.name] = el.valueAsNumber;
      refreshGoods();
    };
  }
  $(".track").onpointerdown = (e) => {
    if (e.target !== e.currentTarget) return;
    const r = e.currentTarget.getBoundingClientRect(),
      value = ((e.clientX - r.left) / r.width) * 35000;
    const el =
      all(".track input")[
        value < ((applied.min ?? 0) + (applied.max ?? 35000)) / 2 ? 0 : 1
      ];
    el.value = value;
    el.oninput();
  };
  all(".facet").forEach((d) => {
    d.ontoggle = () => {
      if (!d.open) return;
      all(".facet").forEach((x) => {
        if (x !== d) x.open = false;
      });
      const box = d.querySelector(".choices");
      box.style.left = "0px";
      const rect = box.getBoundingClientRect();
      box.style.left =
        Math.min(0, document.documentElement.clientWidth - rect.right - 18) +
        "px";
      box.style.maxHeight =
        Math.max(164, Math.min(360, innerHeight - rect.top - 16)) + "px";
    };
    d.onchange = () => {
      if (["0","2"].includes(d.dataset.index)) delete applied.variant;
      applied[d.dataset.index] = [...d.querySelectorAll("input:checked")].map(
        (x) => x.value,
      );
      refreshGoods();
    };
    d.querySelector("[data-close]").onclick = () => {
      d.open = false;
      d.querySelector("summary").focus();
    };
  });
  refreshGoods();
}
document.addEventListener("click", (e) =>
  all(".facet[open]").forEach((d) => {
    if (!d.contains(e.target)) d.open = false;
  }),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape")
    all(".facet[open]").forEach((d) => {
      d.open = false;
      d.querySelector("summary").focus();
    });
});

function panel(title, body, buttons = "", side = "") {
  if (dlg.open) dlg.close();
  dlg.className = side;
  dlg.innerHTML =
    '<div class="bar"><h2 tabindex="-1" autofocus>' +
    title +
    "</h2>" +
    btn("close", "×", "x") +
    '</div><div class="scroll">' +
    body +
    "</div>" +
    (buttons ? '<div class="panelFoot">' + buttons + "</div>" : "");
  dlg.querySelector(".x").setAttribute("aria-label", "Закрыть");
  dlg.showModal();
}
function siblings(p) {
  if (!p.source || !p.name.match(/^Чашка (Дюна|Эос) [0-9]+ /)) return [p];
  const prefix = p.name.split(" ").slice(0, 3).join(" ") + " ";
  return [
    p,
    ...P.filter(
      (q) =>
        q !== p &&
        q.source &&
        q.name.startsWith(prefix) &&
        q.values[1][0] !== "Белый",
    ),
  ];
}
function product(p) {
  if (!p) return goHome();
  quantity = 1;
  vol = p.name.match(/^(?:Чашка|Стакан) [^ ]+ (\d{2,3})(?: |$)/)?.[1];
  if (vol) vol += " мл";
  const dunaCup = p.name.startsWith("Чашка Дюна ") && vol;
  const title = dunaCup ? "Чашка Дюна, " + vol : p.name;
  const viewed = loadLocal("viewed", []).filter((id) => id !== p.id && P[id]);
  localStorage.setItem(
    "chaika-viewed",
    JSON.stringify([p.id, ...viewed].slice(0, 24)),
  );
  color = p.values[1][0].replace("Зеленый", "Зелёный");
  main.innerHTML =
    '<div class="page">' +
    crumb(
      link("catalog", "Каталог") +
        "　/　" +
        link(cat(p.category), p.category) +
        "　/　" +
        link(col(p.collection), p.collection),
    ) +
    '<div class="grid detail" style="--n:2"><div class="photos"><aside>' +
    join(p.photos.length > 1 ? p.photos : [], (f, i) =>
      btn("photo:" + i, media(p, i)).replace(
        "<button",
        '<button aria-label="Кадр ' + (i + 1) + '"',
      ),
    ) +
    '</aside><div class="large">' +
    pic(p.file, p.name) +
    '</div></div><div class="desc"><h2>' +
    title +
    '</h2><div class="cost">' +
    price(p.price) +
    (p.oldPrice ? "　<del>" + price(p.oldPrice) + "</del>" : "") +
    '</div><p class="inStock">В наличии</p><hr><p id="tone">Цвет: ' +
    color.toLowerCase() +
    '</p><div class="flex">' +
    (siblings(p).length > 1
      ? join(siblings(p), (q, i) =>
          link(
            "product/" + q.id,
            '<i class="color" style="background:' +
              tones[q.values[1][0]] +
              '"></i>',
            i ? "sw" : "sw chosen",
          ).replace("<a ", '<a aria-label="' + q.values[1][0] + '" '),
        )
      : join(p.values[1], (c, i) =>
          btn(
            "tone:" + c,
            '<i class="color" style="background:' + tones[c] + '"></i>',
            i ? "sw" : "sw chosen",
          ),
        )) +
    "</div>" +
    (vol
      ? '<p>Объём</p><div class="flex">' + volumeOptions(p, vol) + "</div>"
      : "") +
    '<div class="flex quantity"><div class="flex">' +
    btn("minus", "−") +
    '<span id="qty">1</span>' +
    btn("plus", "+") +
    "</div>" +
    buy(p).replace("В корзину", "Добавить в корзину") +
    "</div>" +
    (p === lilacCup
      ? '<div class="benefits eosCare"><span>Глянцевая глазурь сиреневого оттенка</span><span>' +
        pic("86c7934ac42bfa00.svg") +
        "Можно мыть в посудомоечной машине</span><span>" +
        pic("869801f3164fb808.svg") +
        "Можно разогревать в микроволновой печи</span></div>"
      : kitData[p.name]
        ? '<div class="benefits"><span>' +
          icon("f4979538486bb3f0.svg") +
          kitData[p.name] +
          "</span></div>"
        : dunaCup
          ? '<div class="benefits">' +
            join(
              [
                "1 предмет",
                "Глина высшего класса",
                "Можно мыть в посудомоечной машине",
                "Можно разогревать в микроволновой печи",
              ],
              (v, i) =>
                "<span>" +
                icon(
                  [
                    "d43ad03566fbcd6b.svg",
                    "7a27db4a1767ce29.svg",
                    "629afb6f360fe74d.svg",
                    "99d5ff54b025b806.svg",
                  ][i],
                ) +
                v +
                "</span>",
            ) +
            "</div>"
          : "") +
    join(
      [
        [
          "Описание",
          p === greenCup
            ? "Фарфоровая чашка с мягко скруглёнными стенками и широкой ручкой. Снаружи — тёмно-зелёная глазурь, внутри — белый фарфор."
            : dunaCup
              ? "Фарфоровая чашка из коллекции «Дюна» объёмом " +
                vol +
                ". Мягко скруглённые стенки, широкая ручка и белый фарфор внутри."
              : p === lilacCup
                ? "Фарфоровая чашка «Эос» объёмом 450 мл для чая, кофе с молоком или какао. Сиреневая глазурь снаружи и белая поверхность внутри. В комплект можно подобрать блюдце или тарелку из той же коллекции."
                : p.id === 2
                  ? "Округлая кружка из каолина. Толстые стенки держат тепло, глянцевая глазурь собственной разработки завода. Хорошо сочетается с тарелками и пиалами других коллекций."
                  : series.find((t) => t.name === p.collection)?.text || p.name,
        ],
        [
          "Характеристики",
          "Коллекция «" +
            p.collection +
            "». Фарфор. Производство — Краснодарский край.",
        ],
        [
          "Уход",
          p === lilacCup || dunaCup
            ? "Можно мыть в посудомоечной машине и разогревать в микроволновой печи."
            : "Информацию об уходе за конкретным изделием уточняйте у фабрики.",
        ],
        [
          "Доставка и оплата",
          "Условия можно уточнить по телефону +7 961 580 96 40.",
        ],
      ],
      ([t, v]) =>
        (t === "Описание" ? "<details open>" : "<details>") +
        "<summary>" +
        t +
        "</summary>" +
        v +
        "</details>",
    ) +
    "</div></div></div><section>" +
    head(
      "Соберите комплект",
      "",
      p === lilacCup || dunaCup
        ? "Предметы, которые сочетаются с этой чашкой"
        : "",
    ) +
    cards(
      dunaCup
        ? dunaMatch.map((n) => P.find((q) => q.name === n)).filter(Boolean)
        : p === lilacCup
          ? eosMatch.map((n) => P.find((q) => q.name === n)).filter(Boolean)
          : P.filter(
              (q) =>
                q.source &&
                q.collection === p.collection &&
                q.category !== p.category,
            ).slice(0, 4),
    ) +
    '</section><div class="split tint">' +
    pic(
      p.collection === "Дюна"
        ? "67dbd38f2d9ea1d2.webp"
        : p === lilacCup
          ? "cf4de231e22ca13b.png"
          : cover(p.collection),
      p.collection,
    ) +
    '<div><small>О коллекции</small><div class="display">Коллекция «' +
    p.collection +
    "»</div><p>" +
    (dunaCup ? "Чашки от эспрессо до большого латте, блюдца с цветным кантом и тарелки разных размеров." : p === lilacCup
      ? "Пиалы в мягких оттенках и тарелки с широкими полями — для лёгкой солнечной сервировки."
      : editorial[p.collection]?.t[1] || descriptions[p.collection] || "") +
    "</p>" +
    link(
      col(p.collection),
      "Подробнее о коллекции",
      "btn",
    ) +
    '</div></div><section class="suggested"></section>';
  const lead =
    p === lilacCup || dunaCup
      ? [
          "Чашка Лин туф",
          "Чашка Эос 150 лагуна глянец",
          "Чашка Винтаж",
          "Чашка Сван 300",
        ]
          .map((name) => P.find((q) => q.name === name))
          .filter(Boolean)
      : [];
  const related = [
    ...new Set([
      ...lead,
      ...inventory.filter((q) => q.category === p.category && q !== p),
    ]),
  ].slice(0, 16);
  let recent = false,
    pageIndex = 0;
  const host = $(".suggested");
  function paintRelated() {
    const list = recent ? viewed.map((id) => P[id]) : related;
    const pages = Math.ceil(list.length / 4);
    host.innerHTML =
      '<div class="bar sectionHead"><div class="switch flex">' +
      btn("related", "Вам также может понравиться", recent ? "" : "active") +
      btn("recent", "Недавно смотрели", recent ? "active" : "") +
      "</div>" +
      (pages > 1
        ? '<div class="flex">' +
          btn("prevRelated", icon("9e7b1315e3e80879.svg")).replace(
            "<button",
            '<button aria-label="Назад"',
          ) +
          (pageIndex + 1) +
          " / " +
          pages +
          btn("nextRelated", icon("c38ea687697022b4.svg")).replace(
            "<button",
            '<button aria-label="Вперёд"',
          ) +
          "</div>"
        : "") +
      "</div>" +
      (list.length
        ? cards(list.slice(pageIndex * 4, pageIndex * 4 + 4))
        : "<p>Здесь появятся другие просмотренные товары.</p>");
  }
  host.onclick = (e) => {
    const key = e.target.closest(".sectionHead button")?.dataset.do;
    if (!key) return;
    e.stopPropagation();
    if (key === "related" || key === "recent") {
      recent = key === "recent";
      pageIndex = 0;
    } else {
      const pages = Math.ceil((recent ? viewed : related).length / 4);
      pageIndex =
        (pageIndex + (key === "nextRelated" ? 1 : -1) + pages) % pages;
    }
    paintRelated();
  };
  paintRelated();
}

const total = () =>
    Object.entries(cart).reduce((s, [id, n]) => s + n * P[id].price, 0),
  money = () =>
    '<h3 class="bar">Итого <span>' + price(total()) + "</span></h3>";
function lines() {
  return count()
    ? join(Object.keys(cart), (id) => {
        const p = P[id];
        return (
          '<div class="line">' +
          link("product/" + id, pic(p.file)) +
          "<div>" +
          link("product/" + id, p.name) +
          '<div class="flex">' +
          btn("dec:" + id, "−") +
          cart[id] +
          btn("inc:" + id, "+") +
          btn("del:" + id, "Удалить", "muted") +
          "</div><h3>" +
          price(p.price * cart[id]) +
          "</h3></div></div>"
        );
      })
    : "<p>В корзине пока нет товаров</p>";
}
function basket() {
  panel(
    "Корзина",
    lines(),
    money() +
      (count()
        ? link("order", "Оформить заказ", "btn dark") +
          link("cart", "Перейти в корзину", "btn")
        : "") +
      btn("close", "Продолжить покупки"),
  );
}
function checkoutHeader(title, back, caption) {
  return (
    '<div class="checkout page"><div class="checkoutBack">' +
    link(back, icon("16f665f068b7efb6.svg") + caption) +
    "</div><h1>" +
    title +
    "</h1>"
  );
}
function checkoutSummary(confirm) {
  return (
    '<aside class="checkoutSummary"><h3>Ваш заказ</h3><div class="receipt">' +
    join(Object.entries(cart), ([id, amount]) => {
      const p = P[id];
      return (
        "<div>" +
        pic(p.file) +
        "<span>" +
        p.name +
        "<small>" +
        amount +
        " шт.</small></span><span>" +
        price(amount * p.price) +
        "</span></div>"
      );
    }) +
    "</div>" +
    money() +
    (confirm
      ? '<button type="submit" form="checkoutForm" class="btn dark">Подтвердить заказ</button>' +
        link("cart", "Изменить заказ", "btn")
      : link("order", "Оформить заказ", "btn dark")) +
    "</aside>"
  );
}
function cartPage() {
  main.innerHTML =
    checkoutHeader("Корзина", "catalog", "Вернуться в каталог") +
    (count()
      ? '<div class="checkoutGrid"><div>' +
        lines() +
        "</div>" +
        checkoutSummary(false) +
        "</div>"
      : "<h3>В корзине пока нет товаров</h3>" +
        link("catalog", "Перейти в каталог", "btn dark")) +
    "</div>";
}
function order() {
  if (!count()) return cartPage();
  main.innerHTML =
    checkoutHeader("Оформление заказа", "cart", "Вернуться в корзину") +
    btn("account:login", "Войти в личный кабинет", "under accountEntry") +
    `<div class="checkoutGrid"><form id="checkoutForm">
      <fieldset><legend>Контактные данные</legend><div class="paired">
        <input required autocomplete="name" aria-label="Имя и фамилия" placeholder="Имя и фамилия">
        <input required type="tel" autocomplete="tel" aria-label="Телефон" placeholder="Телефон">
      </div></fieldset>
      <fieldset><legend>Способ доставки</legend><div class="paired">
        <label><input type="radio" name="delivery" value="pickup" checked>Самовывоз</label>
        <label><input type="radio" name="delivery" value="courier">Курьером</label>
      </div>
      <div id="pickup"><p>Посёлок Дружный, ул. Молодёжная, 47</p>
        Перед поездкой уточните время выдачи по телефону <a href="tel:+79615809640">+7 961 580-96-40</a>.</div>
      <div class="paired" id="courier" hidden>
        <input required autocomplete="address-level2" placeholder="Город" aria-label="Город" disabled>
        <input required autocomplete="address-line1" placeholder="Улица" aria-label="Улица" disabled>
        <input required placeholder="Дом" aria-label="Дом" disabled>
        <input placeholder="Квартира или офис" aria-label="Квартира или офис" disabled>
      </div></fieldset>
      <fieldset><legend>Способ оплаты</legend><div class="paired">
        <label><input type="radio" name="payment" checked>Банковская карта</label>
        <label><input type="radio" name="payment">При получении</label>
      </div></fieldset>
      <small>Демонстрационный режим. Данные не отправляются, оплата не списывается.</small>
    </form>` +
    checkoutSummary(true) +
    "</div></div>";
  $("#checkoutForm").onchange = (e) => {
    if (e.target.name !== "delivery") return;
    const courier = e.target.value === "courier";
    $("#pickup").hidden = courier;
    $("#courier").hidden = !courier;
    all("#courier input").forEach((el) => (el.disabled = !courier));
  };
}
const showcaseData = {
  "out": [
    "67dbd38f2d9ea1d2.webp",
    "393d80dfd9de9dd1.webp",
    "e0d6cd25aab29d1d.webp",
    "showcase-3.webp",
    "ff-7b28f60eba9da29f-site.webp",
    "f17d69e06765509b.webp",
    "e1b39c05a4e8258e.webp",
    "41454373ab0a25e9.webp",
    "ff-f90d7eb05bf8085a-site.webp",
    "fe1cfe464ee5b6a0.webp",
    "showcase-10.webp",
    "1b6b431c6df5297a.webp"
  ],
  "groups": [
    [
      "Чайник Винтаж малый",
      "Чайная пара Винтаж",
      "Молочник Винтаж",
      "Сахарница Винтаж"
    ],
    [
      "Чайная пара Сван 200",
      "Чайник Сван 800",
      "Тарелка плоская Сван 27/3.0",
      "Молочник Сван 180"
    ],
    [
      "Чашка Эос 450",
      "Тарелка глубокая Эос 15/6.0",
      "Тарелка плоская Эос 19/2.0",
      "Чашка Эос 200"
    ],
    [
      "Тарелка плоская Классик 19/2.5",
      "Тарелка глубокая Классик 19/8.0",
      "Тарелка плоская Классик 11.5*28/2.0",
      "Тарелка глубокая Классик с ручкой  23*16/3.5"
    ],
    [
      "Чайник Лин",
      "Чайная пара Лин",
      "Молочник Лин",
      "Сахарница Лин"
    ],
    [
      "Тарелка глубокая Нест 15/5.0",
      "Соусник Нест 8/5.0",
      "Тарелка глубокая Нест 17/6.0",
      "Тарелка глубокая Нест 20/7.0"
    ],
    [
      "Тарелка глубокая Крафт 16/6.0",
      "Соусник Крафт 70/4.5",
      "Тарелка глубокая Крафт 19/6.0",
      "Молочник Крафт 330"
    ],
    [
      "Тарелка глубокая Чайка 14.5/4.3 белый глянец",
      "Чашка Чайка 300",
      "Тарелка плоская Чайка 17.5/2.5 белый глянец",
      "Стакан Чайка 300"
    ],
    [
      "Чашка Дюна 480 сапфир глянец",
      "Блюдце Дюна 10/1.5 сапфир кант",
      "Чашка Дюна 480 залив мат",
      "Блюдце Дюна 10/1.5 желтый кант"
    ],
    [
      "Тарелка глубокая Кои 22/5",
      "Соусник Кои 16/4",
      "Тарелка плоская Кои 15/2.5",
      "Тарелка плоская Кои 26/3.5"
    ],
    [
      "Чайник 1962",
      "Чайная пара 1962",
      "Молочник 1962",
      "Сахарница 1962"
    ]
  ]
};
function showcase() {
  const { out: imagery, groups } = showcaseData;
  main.innerHTML = `<div class="page collectionShowcase">
    ${crumb("Коллекции")}
    <div class="showcaseIntro">
      ${pic(imagery[0],"Сервировка «Дюна»")}
      <div><h1>Коллекции</h1><p>У каждой коллекции ФФЗ «Чайка» свой характер: от лаконичных форм и белого фарфора до выразительного рельефа, цвета и необычных деталей. Выбирайте посуду для повседневного стола и особых случаев, создавайте собственные сочетания из разных коллекций.</p></div>
    </div>
    <div class="showcaseNav" role="navigation" aria-label="К коллекции">${join(series,(c,i)=>btn("jump:"+i,c.name))}</div>
    ${join(series,({name},i)=>{
      const products = groups[i].map(title=>P.find(item=>item.name === title));
      const scene = pic(imagery[i+1],name).replace("<img",'<img loading="lazy" decoding="async"');
      return `<section class="displayShelf" id="shelf-${i}">
        ${link(col(name),scene,"shelfScene")}
        <div>
          <h2 class="display">${name}</h2><p>${indexCovers[name].desc}</p>
          ${link(col(name),"Смотреть коллекцию","btn")}
          ${cards(products)}
        </div>
      </section>`;
    })}
  </div>`;
}

function collections() {
  main.innerHTML =
    '<div class="page">' +
    crumb("Коллекции") +
    '<div class="split"><h1>Коллекции</h1><h3>У каждой коллекции ФФЗ «Чайка» свой характер: от лаконичных форм и белого фарфора до выразительного рельефа, цвета и необычных деталей. Выбирайте посуду для повседневного стола и особых случаев, создавайте собственные сочетания из разных коллекций.</h3></div><div class="tabs collectionTabs">' +
    links(sortedNames, col) +
    '</div><div class="grid allCols" style="--n:2">' +
    join(series, (t, i) =>
      link(
        col(t.name),
        '<div class="colpic">' +
          join(indexCovers[t.name].imgs, (f) => framedPhoto(f, t.name)) +
          "</div><div><h2>" +
          t.name +
          "</h2><p>" +
          indexCovers[t.name].desc +
          "</p>" +
          (i % 5 ? "" : '<span class="btn">Смотреть коллекцию</span>') +
          "</div>",
        i % 5 ? "" : "wide",
      ),
    ) +
    "</div></div>";
}

function collectionPicture(file, alt) {
  const box = cropFrames[file];
  const focus = (size, offset) => size > .999 ? 50 : Math.max(0, Math.min(100,100*offset/(1-size)));
  const attr = box ? ' style="--zoom:' + (1/Math.max(box[0],box[1])).toFixed(4) + ';--fx:' + focus(box[0],box[2]).toFixed(2) + '%;--fy:' + focus(box[1],box[3]).toFixed(2) + '%"' : "";
  return `<span class="collectionCrop"${attr}><img src="assets/${file}" loading="lazy" decoding="async" alt="${esc(alt)}"></span>`;
}

function snopCollection() {
  const { pics, desc, names } = snopContent;
  main.innerHTML = `<div class="page seriesPage sheaf">
    <div class="seriesHero">
      <div><h1>Сноп Кубани</h1><p>${desc}</p>${link("collections","Все коллекции","backToCollections")}</div>
      <div>${join(pics.slice(0,2), (f,i)=>collectionPicture(f, i ? "Чайная пара «Сноп Кубани»" : "Чайник «Сноп Кубани»"))}</div>
    </div>
    <div class="grid sheafModels">${join(names,(n,i)=>`<figure>${pic(pics[i+2],n)}<figcaption>${n}</figcaption></figure>`)}</div>
  </div>`;
}

function groupFor(p) {
  const { name, category, collection } = p;
  const type = categories.indexOf(category);
  if (collection === "Лин")
    return ({1:"Чашки",3:"Чайная пара",4:"Набор «Лин»",5:"Чайник",8:"Молочник",10:"Сахарница"})[type] || category;
  if (collection === "Винтаж")
    return type === 5 ? "Чайники" : [8,10].includes(type) ? "Молочник и сахарница" :
      [1,9].includes(type) ? "Чашка и блюдце" : "Чайная пара и сервиз";
  if (type === 0 && collection !== "Дюна") {
    const plates = /глубокая/i.test(name) ? "Глубокие тарелки" : "Плоские тарелки";
    return collection === "Чайка" ? plates + (/отводка/i.test(name) ? " с отводкой" : " без отводки") : plates;
  }
  if (collection === "Сван") return [3,4].includes(type) ? "Чайные пары и сервиз" : "Чайная посуда";
  if (type === 1) return "Чашки";
  if (type === 3 || type === 4) return "Наборы";
  return category;
}

function collection(name) {
  if (name === snop || name === "Снопы Кубани") return snopCollection();
  const c = series.find((t) => t.name === name);
  if (!c) return collections();
  const story = editorial[name];
  const order = collectionOrder[name];
  const rank = (p) => {
    const index = order.indexOf(p.name);
    return index < 0 ? order.length + p.id : index;
  };
  const grid = P.filter(p=>p.source && p.collection===name).sort((a,b)=>rank(a)-rank(b));
  const groups = new Set(grid.map(groupFor));
  const choices = ["Все", ...collectionFilters[name].filter(label=>groups.has(label))];
  main.innerHTML = `<div class="page seriesPage" data-series="${name}">
    <div class="seriesHero">
      <div><h1>${name}</h1><p>${story.t[1] || c.text}</p>${story.t[2] ? btn("browse",story.t[2],"btn") : ""}</div>
      <div>${join(story.pics, (f) => collectionPicture(f, name))}</div>
    </div>
    ${collectionStory(story, name)}
    <div class="collectionItems">
      <div class="listingTitle"><h2 class="display">Предметы коллекции</h2><span aria-live="polite"></span></div>
      <div class="tabs">${join(choices, v=>btn("group:"+v,v))}</div>
      <div class="items"></div>${btn("expandCollection","Смотреть ещё","btn expandCollection")}
    </div>
    <div class="related"><div class="bar"><h2 class="display">Другие коллекции</h2>${link("collections","Все коллекции")}</div>
      <div class="grid" style="--n:3">${join(suggestions[name], (v,i)=>link(col(v),framedPhoto(relatedPhotos[name][i],v)+v))}</div>
    </div>
  </div>`;
  let selected = grid, shown = 0;
  const more = $(".expandCollection");
  function expand() {
    $(".items .products").insertAdjacentHTML("beforeend",join(selected.slice(shown,shown+16),card));
    shown += 16;
    more.hidden = shown >= selected.length;
    access();
  }
  function choose(label) {
    all(".collectionItems .tabs button").forEach(el=>{
      const active = el.textContent === label;
      el.classList.toggle("active", active);
      el.setAttribute("aria-pressed", active);
    });
    selected = label === "Все" ? grid : grid.filter(p=>groupFor(p)===label);
    $(".listingTitle span").textContent = name + "　/　" + displayCount(selected.length);
    $(".items").innerHTML = cards([]);
    shown = 0;
    expand();
  }
  more.onclick = expand;
  all(".collectionItems .tabs button").forEach(el=>el.onclick = ()=>choose(el.textContent));
  all('.seriesPage [data-do="browse"]').forEach(el=>el.onclick = () => {
    choose("Все");
    $(".collectionItems").scrollIntoView({block:"start"});
  });
  choose("Все");
}

const contactLinks =
    '<a href="tel:+79615809640">+7 961 580 96 40</a><a href="tel:+79180726007">+7 918 072 60 07</a>',
  sales = '<a href="mailto:info@kubanfarfor.ru">info@kubanfarfor.ru</a>';
const factoryMap = "https://yandex.ru/maps/?text=%D0%9A%D1%80%D0%B0%D1%81%D0%BD%D0%BE%D0%B4%D0%B0%D1%80%D1%81%D0%BA%D0%B8%D0%B9%20%D0%BA%D1%80%D0%B0%D0%B9%2C%20%D0%91%D0%B5%D0%BB%D0%BE%D1%80%D0%B5%D1%87%D0%B5%D0%BD%D1%81%D0%BA%D0%B8%D0%B9%20%D1%80%D0%B0%D0%B9%D0%BE%D0%BD%2C%20%D0%BF%D0%BE%D1%81%D0%B5%D0%BB%D0%BE%D0%BA%20%D0%94%D1%80%D1%83%D0%B6%D0%BD%D1%8B%D0%B9%2C%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%20%D0%9C%D0%BE%D0%BB%D0%BE%D0%B4%D0%B5%D0%B6%D0%BD%D0%B0%D1%8F%2C%2047";
const outsideArrow = pic("a9a28977b8ea65a3.svg", "", "outsideArrow");

function contacts() {
  const topics = ["Вопрос по заказу", "Оптовые поставки", "Индивидуальное производство", "Другое"];
  main.innerHTML = `<div class="contactPage">
    <section class="addressRow">
      <div>
        <h1>Контакты</h1>
        <p>Свяжитесь с нами по вопросам приобретения посуды, оптовых поставок и индивидуальных заказов.</p>
        <div class="plantAddress">
          <h2>Адрес производства</h2>
          <p>Краснодарский край, Белореченский район, поселок Дружный, улица Молодежная, 47</p>
          <a href="${factoryMap}" target="_blank" rel="noopener">Посмотреть на карте ${outsideArrow}</a>
          <small>Перед поездкой рекомендуем связаться с нами, чтобы согласовать время посещения и уточнить въезд на территорию производства.</small>
        </div>
      </div>
      <div class="plantPicture">${pic("63c222daaf116487.webp", "Производство фарфора в посёлке Дружный")}</div>
    </section>
    <section class="directRow" aria-label="Связаться напрямую">
      <div><h2>Телефон</h2>
        <div class="directPhones"><a href="tel:+79615809640">+7 (961) 580-96-40</a><a href="tel:+79180726007">+7 (918) 072-60-07</a></div>
      </div>
      <div class="directLinks">
        <div><h2>Мессенджеры</h2><span>Написать в MAX</span></div>
        <div><h2>Электронная почта</h2><a href="mailto:info@kubanfarfor.ru">info@kubanfarfor.ru ${outsideArrow}</a></div>
      </div>
    </section>
    <section class="messageRow">
      <div><h2 class="display">Напишите нам</h2>
        <p>Поможем с выбором посуды, условиями поставок и индивидуальными заказами. Оставьте сообщение — свяжемся и решим запрос.</p>
        <div class="plantPicture">${pic("fe6a42207f5e4df5.webp", "Фарфоровые чашки в мастерской")}</div>
      </div>
      <form id="factoryMessage">
        <div class="messageFields">
          <label>Как к вам обращаться<input name="sender" required autocomplete="name" maxlength="100" placeholder="Ваше имя"></label>
          <label>Телефон или электронная почта<input name="reply" required maxlength="160" placeholder="Телефон или e-mail"></label>
        </div>
        <fieldset><legend>Тема обращения</legend>
          ${join(topics, (topic,i) => `<label><input type="radio" name="topic" value="${topic}" ${i ? "" : "checked"}>${topic}</label>`)}
        </fieldset>
        <label>Сообщение<textarea required name="message" maxlength="2500" placeholder="Расскажите о вашем запросе"></textarea></label>
        <label class="agreement"><input type="checkbox" required name="consent">Согласен на обработку персональных данных</label>
        <button type="submit" class="btn dark">Отправить</button>
      </form>
    </section></div>`;
  const form = $("#factoryMessage");
  const { sender, reply, message } = form.elements;
  function check() {
    const value = reply.value.trim();
    const valid = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value) ||
      (/^\+?[\d\s()–-]+$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, "")));
    reply.setCustomValidity(!value || valid ? "" : "Укажите телефон или адрес электронной почты");
    sender.setCustomValidity(sender.value && !sender.value.trim() ? "Укажите имя" : "");
    message.setCustomValidity(message.value && !message.value.trim() ? "Напишите сообщение" : "");
  }
  form.addEventListener("input", check);
  form.onsubmit = (event) => {
    event.preventDefault();
    event.stopPropagation();
    check();
    if (!form.reportValidity()) return;
    const topic = form.elements.topic.value;
    const body = message.value.trim() + "\n\n" + sender.value.trim() + "\n" + reply.value.trim();
    const url = "mailto:info@kubanfarfor.ru?subject=" + encodeURIComponent(topic) + "&body=" + encodeURIComponent(body);
    panel("Письмо подготовлено",
      "<p>Откройте черновик в почтовом приложении и отправьте его на info@kubanfarfor.ru. Сайт не отправляет сообщения автоматически.</p>",
      '<a class="btn dark" href="' + url + '">Открыть письмо</a>');
  };
}

function requestDetails() {
  return `<div class="requestDetails">
    <h2>Будем на связи</h2>
    <p>Заполните короткую заявку или свяжитесь напрямую — предложим подходящие формы, технологию нанесения и расчет по срокам и по стоимости.</p>
    <div><small>Адрес</small><a href="${factoryMap}" target="_blank" rel="noopener">Краснодарский край, Белореченский район, поселок Дружный, ул. Молодежная, 47</a></div>
    <div><small>Телефон</small><div class="contactNumbers">${contactLinks}</div></div>
    <div><small>Мессенджеры</small>Написать в MAX</div>
    <div><small>Отдел продаж / Индивидуальные заказы</small>${sales}</div>
  </div>`;
}

function forBusiness() {
  main.innerHTML =
    '<div class="editor overview">' +
    crumb("Для бизнеса") +
    '<div class="duo lead"><h1>Для бизнеса</h1><p>Фарфор для ресторанной сервировки, посуда с логотипом и авторские коллекции для брендов.</p></div><div class="duo routes">' +
    join(
      [
        [
          "Ресторанам и отелям",
          "Соберите сервировку под ваше меню. Напишите, какие предметы нужны для подачи и на сколько гостей рассчитан зал. Отдел продаж поможет подобрать посуду и уточнит наличие.",
          "Подобрать посуду",
          "horeca",
          B.imgImageHoReCa,
        ],
        [
          "Посуда с вашим декором",
          "Логотип на чашке, рисунок на тарелке или серия корпоративных подарков. Пришлите эскиз и укажите тираж, чтобы обсудить выбор формы и способ нанесения.",
          "Обсудить декор",
          "branding",
          B.imgImage1,
        ],
      ],
      ([title, desc, cta, url, img], i) =>
        link(
          url,
          pic(img, title) +
            "<small>0" +
            (i + 1) +
            " / Для бизнеса</small><h2>" +
            title +
            "</h2><p>" +
            desc +
            '</p><span class="more">' +
            cta +
            "</span>",
        ),
    ) +
    '</div><section><h2>Коллаборации</h2><div class="grid circles" style="--n:6">' +
    join(
      ["Calcio Pasta", "Буше", "Мёве", "Kanga", "Yankiss", "Чемпионат"],
      (t, i) =>
        link(
          "branding",
          pic(
            [
              "23672789248a21ad.webp",
              "4745ce4ef4b17094.png",
              "30cd807e52de9385.png",
              "7891b3a22b898de7.png",
              "52679a7f635d1b88.png",
              "d387385fa3cdd37f.png",
            ][i],
            t,
          ) + t,
        ),
    ) +
    '</div></section><section class="lined duo"><div><h2>Обсудить проект</h2><p>Укажите в письме предметы, количество, город доставки и желаемую дату получения.</p></div><div class="contactNumbers">' +
    sales +
    contactLinks.split("</a>")[0] +
    "</a></div></section></div>";
}
function about() {
  const t = [
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "Главная  /  О Чайке",
  "О Чайке",
  "Более шестидесяти лет ЧАЙКА сохраняет школу работы с фарфором и развивает её дальше — на современном производстве в Белореченском районе.",
  "Производство ЧАЙКИ",
  "Посёлок Дружный, Белореченский район",
  "",
  "1960",
  "3 марта — первая фарфоровая тарелка с клеймом «ЧАЙКА».",
  "Из архивов «ЧАЙКА», 1960-й год",
  "1955",
  "В Краснодаре начинается строительство нового фарфорового завода — первого в советской России.",
  "1959",
  "Главной художницей становится Людмила Павлова. Вокруг неё формируется команда, создавшая узнаваемый стиль ЧАЙКИ.",
  "1960",
  "3 марта завод выпускает первую фарфоровую тарелку. Эта дата становится официальной точкой отсчёта истории ЧАЙКИ.",
  "1968",
  "ЧАЙКА осваивает промышленное производство фаянса и объединяет на одной площадке две технологии — фарфор и фаянс.",
  "1970-е",
  "После реконструкции мощности завода удваиваются. К концу десятилетия здесь выпускают более 55 млн изделий в год.",
  "1980",
  "На заводе работают почти 3000 человек, а продукцию ЧАЙКИ поставляют по всему СССР и экспортируют за рубеж.",
  "1992",
  "Предприятие становится «Кубаньфарфором», сохраняя производство, специалистов и профессиональную школу ЧАЙКИ.",
  "2019",
  "Чтобы сохранить производство, завод переезжает из Краснодара в поселок Дружный Белореченского района.",
  "2020",
  "На новой площадке запускается первая очередь производства — «ЧАЙКА» продолжает работу уже в Белореченском районе.",
  "2023",
  "Начинается новый инвестиционный этап: восстановлен полный производственный цикл, обновляются технологии и оборудование.",
  "Сегодня",
  "ЧАЙКА соединяет опыт мастеров со стажем 30–40 лет, новое оборудование, современные коллекции и музей на заводе.",
  "",
  "Современное\nпроизводство —\nи ручной труд",
  "Сегодня на заводе «Чайка» работают 3D-принтеры, современные производственные линии и печи с программным управлением. Однако каждый предмет, как и раньше, проходит через десятки рук — от формовки и обработки до глазурования и контроля качества.",
  "60 лет истории",
  "Два взгляда на ЧАЙКУ:\nисторический завод\nи современное производство.",
  "Историческая ЧАЙКА",
  "1960",
  "Документальная хроника Краснодарского фарфоро-фаянсового завода",
  "ЧАЙКА сегодня",
  "Сегодня",
  "Современное производство в поселке Дружный Белореченского района",
  "",
  "Будем\nна связи",
  "ФФЗ «ЧАЙКА»",
  "Краснодарский край, Белореченский район, \nпоселок Дружный, ул. Молодежная, 47",
  "+7 961 580 96 40",
  "+7 918 072 60 07",
  "ОТДЕЛ ПРОДАЖ",
  "info@kubanfarfor.ru",
  "ИНДИВИДУАЛЬНЫЕ ЗАКАЗЫ",
  "info@kubanfarfor.ru"
],
    f = A["357:4063"];
  const movie = (i, img) =>
    '<span class="film">' + pic(img, "") +
    '<span class="playCircle" aria-hidden="true"><svg width="32" height="32" viewBox="0 0 32 32"><path fill="currentColor" d="M10 6 28 16 10 26Z"/></svg></span></span>' +
    '<span class="bar">' + t[i] + '</span><small>' + t[i+2] + '</small>';
  main.innerHTML =
    '<div class="editor about">' +
    crumb(t[10]) +
    '<div class="duo lead"><h1>' +
    t[10] +
    "</h1><p>" +
    t[11] +
    "</p></div>" +
    pic(f.img, t[12], "panorama") +
    '<div class="bar caption"><small>' +
    t[12] +
    "</small><small>" +
    t[13] +
    '</small></div><section id="history"><div class="central"><small>' +
    t[14] +
    "</small><h1>" +
    t[15] +
    "</h1><p>" +
    t[16] +
    '</p></div><div class="chronicle"><aside>' +
    pic(f.img1960, t[17]) +
    "<small>" +
    t[17] +
    "</small></aside><div>" +
    join(t.slice(18, 40), (s, i) =>
      i % 2
        ? ""
        : '<div class="event"><span class="display">' +
          s +
          "</span><span>" +
          t[i + 19] +
          "</span></div>",
    ) +
    '</div></div></section><section class="lined"><div class="central"><small>' +
    t[40] +
    '</small></div><div class="duo hands"><div><h2>' +
    t[41] +
    "</h2><p>" +
    t[42] +
    "</p></div>" +
    pic(f.img1, t[41]) +
    '</div></section><section class="lined"><div class="duo lead"><h2>' +
    t[43] +
    "</h2><p>" +
    t[44] +
    '</p></div><div class="duo films">' +
    btn("film:history", movie(45, f.img2)) +
    btn("film", movie(48, f.img)) +
    '</div></section><section id="contact" class="lined"><div class="central"><small>' +
    t[51] +
    '</small></div><div class="duo"><div><h2>' +
    t[52] +
    "</h2><small>" +
    t[53] +
    "</small></div><div><h3>" +
    t[54] +
    '</h3><div class="contactNumbers">' +
    contactLinks +
    '</div><div class="duo"><div><small>' +
    t[57] +
    "</small>" +
    sales +
    "</div><div><small>" +
    t[59] +
    "</small>" +
    sales +
    "</div></div></div></div></section></div>";
}
const businessContent = {
  "341:2494": {
    t: [
      "Брендированная",
      "посуда Чайка",
      "Прочный фарфор из каолина высшей категории с высокотемпературным и цветным декором или ручной росписью — для подарков, офисов и бренд-коллабораций.",
      "Оставить заявку",
      "Проконсультироваться",
    ],
    pics: ["aa9e443210e1c987.webp"],
  },
  "341:2510": {
    t: [
      "ПОДХОД И СЦЕНАРИИ",
      "Большинство корпоративных сувениров быстро исчезает со стола. С хорошим фарфором происходит обратное: чайной парой, кружкой или акцентной тарелкой пользуются каждый день — дома, в переговорной или на рабочем месте. На фабрике «Чайка» мы переносим айдентику компании на современные коллекции фарфора, соединяя 60-летнюю школу производства фарфора с современным дизайном.",
      "Для подарков, офисов и мерча",
      "Деловые подарки партнерам и клиентам",
      "Чайные пары, сервизы и подарочные наборы, которые несут очевидную эстетическую и материальную ценность.",
      "Офисы, переговорные и шоурумы",
      "Единая фирменная сервировка для встреч с клиентами, командных кофе-поинтов и приветственных наборов новым сотрудникам.",
      "Мерч и капсульные коллаборации",
      "Лимитированные серии для ритейла, брендов одежды, медиа и городских проектов.",
      "Памятные и юбилейные тиражи",
      "Именные изделия и подарочные выпуски к датам компании, конференциям и закрытым мероприятиям.",
      "Чайные и кофейные пары",
      "Кружки и стаканы",
      "Десертные и акцентные тарелки",
      "Чайники, молочники и сахарницы",
      "Подарочные наборы",
    ],
    pics: ["40d034ebb7ae824c.webp"],
  },
  "341:2546": {
    t: [
      "Три способа перенести",
      "бренд на фарфор",
      "Выбор технологии зависит от того, как предмет будет использоваться: станет ли он ежедневной офисной кружкой, яркой капсулой мерча или памятным подарком для ключевых партнеров. Все три вида нанесения мы выполняем на собственном заводе.",
      "Проконсультироваться",
      "01",
      "Высокотемпературная деколь",
      "Нанесение логотипов, монограмм, слоганов и аккуратной линейной графики на кружки, чайные пары, тарелки и подарочные наборы.",
      "Краска впекается в глазурь и выдерживает регулярное мытье в посудомоечной машине. Оптимально для офисов, переговорных, welcome-паков и подарков ежедневного использования.",
      "02",
      "Низкотемпературная деколь",
      "Полноцветные иллюстрации, сложные градиенты, точное воспроизведение ярких оттенков брендбука, событийный и сезонный мерч, акцентные тарелки.",
      "Передает сложную цветную графику с максимальной точностью палитры. Подходит для брендового мерча, капсульных коллекций и праздничных тиражей.",
      "03",
      "Ручная роспись",
      "Лимитированные VIP-подарки, авторские капсульные коллаборации с иллюстраторами и художниками, индивидуальные дарственные надписи и юбилейные серии.",
      "Создает штучный, живой объект с коллекционной ценностью для топ-партнеров, инвесторов и особых событий.",
    ],
    pics: [],
  },
  "341:2584": {
    t: [
      "Фарфор и знак, которые служат годами",
      "Уровень корпоративного подарка напрямую считывается как отношение компании к деталям. Для всей посуды «Чайка» используется только каолин высшей категории, а стенка отливается с комфортной, ощутимой толщиной — изделие приятно лежит в руке, устойчиво к сколам и не тускнеет.",
      "Благодаря обжигу в печах с программным управлением, технологии высокотемпературной деколи и контролю качества мастерами со стажем 30–40 лет логотип становится частью самой глазури. Он не облезает и не стирается после регулярной мойки — такой подарок не портит впечатление от бренда через полгода, а годами остается на столе.",
    ],
    pics: ["73b18269452a87c7.webp"],
  },
  "341:2592": {
    t: [
      "3–4 недели",
      "Корпоративные заказы редко ограничиваются одной поставкой: команда растёт, появляются новые партнёры, открываются офисы или возникает запрос на повторную волну подарков. Мы сохраняем спецификацию вашего тиража и выпускаем новые партии или дозаказы за 3–4 недели — с точным повторением формы и нанесения.",
      "Коллекции «Чайки»",
      "вместо типовой",
      "сувенирной кружки",
      "Чтобы брендированная посуда воспринималась как самостоятельный дизайнерский предмет, мы предлагаем начинать с готовых коллекций фабрики: строгий вертикальный рельеф «Лин» в белом, базальтовом или туфовом оттенке для делового минимализма, мягкие цвета «Эос» и округлые силуэты «1962» для теплой офисной атмосферы, тонкий рельеф «Винтаж» и пластика «Сван» для статусных чайных пар и сервизов.",
      "Смотреть все коллекции",
      "Лин",
      "Эос",
    ],
    pics: ["27492a4256432e25.webp", "fe1cfe464ee5b6a0.webp"],
  },
  "341:2614": {
    t: [
      "Как проходит заказ",
      "01",
      "Выбор предметов и тиража",
      "Подбираем изделия из 11 коллекций «Чайки» под сценарий и бюджет.",
      "02",
      "Макет и технология",
      "Согласуем расположение логотипа или иллюстрации и подходящий вид деколи или росписи.",
      "03",
      "Производство и контроль",
      "Выпускаем и обжигаем партию с проверкой каждого предмета.",
      "04",
      "Упаковка, доставка и дозаказ",
      "Надежно упаковываем и доставляем тираж, при необходимости повторяем партию.",
    ],
    pics: [],
  },
  "341:2639": {
    t: [
      "С нами работают",
      "Компании и бренды, которые доверили «Чайке» создание фирменной посуды, корпоративных подарков и коллабораций.",
      "Обсудить проект",
    ],
    pics: [],
  },
  "346:2588": {
    t: [
      "Посуда «Чайка»",
      "для ресторанов",
      "и отелей",
      "Красивая надолго. С дизайн-атрибутикой заведения. Быстро тиражируемая в случае дозаказа.",
      "Оставить заявку",
      "Проконсультироваться",
    ],
    pics: ["921b96eef54ab72e.webp", "dff179c2b994bb82.webp"],
  },
  "346:2604": {
    t: [
      "ПОДХОД И ФОРМАТЫ",
      "Более шестидесяти лет «Чайка» сохраняет школу работы с фарфором. Для нас важно, чтобы сервировка не только соответствовала характеру заведения, но и выдерживала ежедневную нагрузку. Мы объединяем современную и классическую форму коллекций с конструктивной прочностью, за счет увеличенной толщины стенок изделий.",
      "Сервировка под любой формат",
      "Рестораны и гастробары",
      "Выразительные формы для авторских подач, широкие поля, глубокие чаши и акцентные блюда.",
      "Кофейни и пекарни",
      "Эргономичные чашки, стаканы и чайные пары с толстыми стенками, которые дольше сохраняют температуру напитка.",
      "Отели",
      "Выносливая посуда для шведской линии, рум-сервиса и банкетов с быстрым пополнением боя.",
      "Сетевые проекты и кейтеринг",
      "Единый стандарт формы и цвета по всем точкам, стабильный оттенок белого и предсказуемый дозаказ.",
      "Чайные и кофейные пары",
      "Плоские и глубокие тарелки",
      "Овальные блюда",
      "Соусники",
      "Чаши и пиалы",
      "Чайники и молочники",
      "Индивидуальные изделия под вас",
    ],
    pics: ["aae6823be445034f.webp"],
  },
  "346:2644": {
    t: [
      "МАТЕРИАЛ И ПРОЧНОСТЬ",
      "Меньше сколов",
      "и списаний",
      "Тонкий фарфор проще и дешевле в серийном выпуске, но в ресторанной работе он быстро теряет край и уходит в бой. «Чайка» осознанно делает более толстый, плотный и прочный фарфор — и использует для него исключительно каолин высшей категории.",
      "Стабильный обжиг в печах с программным управлением и ручная проверка каждого предмета мастерами со стажем 30–40 лет дают ровную геометрию, чистый глянец и устойчивость к активной эксплуатации. Тарелки и чашки лучше переносят удары при штабелировании, выдерживают большое количество циклов использования и промышленной мойки и дольше удерживают тепло блюд и напитков.",
    ],
    pics: ["ef245352ac543afc.webp"],
  },
  "346:2653": {
    t: [
      "Три способа перенести",
      "бренд на фарфор",
      "Мы наносим фирменную символику и авторские декоры на собственном производстве и подбираем способ под сценарий работы каждого предмета — от базовых тарелок высокой проходимости до акцентных подач шеф-повара.",
      "Проконсультироваться",
      "01",
      "Высокотемпературная деколь",
      "Нанесение логотипа и монограммы на борт, зеркало или донышко. Фирменные канты и отводки. Сдержанные паттерны для базовых тарелок и чашек.",
      "Краска впекается в глазурь при высокой температуре. Покрытие не стирается в промышленной посудомоечной машине и не царапается приборами — оптимально для основного зала, завтраков и банкетов.",
      "02",
      "Низкотемпературная деколь",
      "Точное попадание в сложные и насыщенные цвета брендбука. Выразительная многоцветная графика. Декоративные подстановочные тарелки. Брендирование внешней стенки чашек и сезонные серии.",
      "Открывает широкую палитру оттенков и сложные иллюстрации, недоступные при высокотемпературном обжиге. Помогает сделать подачу заметной в кадре и усилить визуальную айдентику проекта.",
      "03",
      "Ручная роспись",
      "Авторские серии для сет-меню и шеф-подач. Акцентные элементы и живая графика по эскизу. Капсульные выпуски в коллаборации с художниками.",
      "Придает камерным и флагманским подачам тактильную уникальность ручной работы на прочной заводской основе, без хрупкости ремесленной керамики.",
    ],
    pics: [],
  },
  "346:2689": {
    t: [
      "Своя форма",
      "или готовая",
      "коллекция",
      "Собрать фирменную посуду для проекта можно двумя путями — в зависимости от сроков запуска, бюджета и тиража.",
      "Проконсультироваться",
      "Адаптация существующих",
      "коллекций «Чайки»",
      "В основе могут лежать любые из 12 линеек фабрики: волнообразный край «Свана», линейный рельеф «Винтажа», вертикаль «Лина», чистая геометрия «Классики», глубокие формы «Неста» или мягкие оттенки «Эоса». Подбираем состав изделий под меню и индивидуализируем его с помощью декоров и брендирования. Это быстрый способ получить узнаваемую сервировку без расходов на новую оснастку.",
      "Индивидуальный дизайн",
      "формы с нуля",
      "На современном производстве «Чайки» работают",
      "3D-принтеры и собственные модельные участки. Мы можем разработать и запустить в серию форму полностью под ваш проект. Создание одной производственной формы — затратный процесс, он также требует времени на моделирование и испытания. Такой вариант дольше и дороже адаптации, но оправдан при больших тиражах — например, для ресторанных сетей, гостиничных групп и крупных открытий.",
    ],
    pics: ["251fe4f3d9bf5eb1.webp", "9963f263cdbd5941.png"],
  },
  "346:2707": {
    t: [
      "ДОЗАКАЗ И КОЛЛЕКЦИИ",
      "3–4 недели",
      "стандартный срок выпуска и дозаказа",
      "В живом зале бой неизбежен, но ресторану не нужно замораживать бюджет в двойном запасе «на будущее» или месяцами ждать импортную поставку. Полный цикл производства «Чайка» позволяет в любой момент дозаказать нужное количество тарелок, чашек или блюд с тем же оттенком и утвержденным декором.",
    ],
    pics: [],
  },
  "346:2716": {
  "t": [
    "Коллекции, с которых удобно начать",
    "Смотреть все коллекции",
    "Классик",
    "Чистые линии, гладкие поверхности и широкий выбор размеров для универсальной ежедневной сервировки.",
    "Сван",
    "Белый фарфор с мягким волнообразным краем и фигурными ручками, который работает на выразительную подачу даже без рисунка.",
    "Лин",
    "Лаконичные силуэты с вертикальным рельефом и матовыми оттенками для кофеен и современных бистро.",
    "Нест",
    "Глубокие тарелки, чаши и соусники для пасты, бульонов, азиатской и авторской кухни.",
    "Чайка",
    "Привычные формы столовой посуды без сложного рельефа и декоративной пластики. Полностью белая или с цветной лентой и тонкой отводкой.",
    "Винтаж",
    "Тонкий линейный рельеф и вытянутые ручки для чайной карты и десертной подачи."
  ],
  "pics": [
    "ff-55e49b3124f07ec7-site.webp",
    "acd10140823cf507.webp",
    "1196ac1418cfb12e.webp",
    "ff-a3fd40551b4c85f2-site.webp",
    "ff-f7211afb9e072eb8-site.webp",
    "1c779f7c7fc1f6f4.webp"
  ]
},
  "346:2748": {
    t: [
      "Четыре шага от идеи до реализации",
      "01",
      "Подбор под задачу",
      "Согласуем формат заведения, посадку, перечень предметов и технологию декора.",
      "02",
      "Образцы и макет",
      "Передаем образцы для проверки на кухне и в мойке, готовим визуализацию нанесения.",
      "03",
      "Производство и контроль",
      "Формуем, декорируем и обжигаем тираж на заводе; каждое изделие проходит контроль качества.",
      "04",
      "Доставка и дозаказ",
      "Отправляем партию в надежной упаковке и сохраняем параметры заказа для быстрого пополнения за 3–4 недели.",
    ],
    pics: [],
  },
  "346:2773": {
    t: [
      "С нами работают",
      "Отели, рестораны, кофейни и гастрономические проекты, которые выбрали фарфор «Чайки» для своей подачи.",
      "Обсудить проект",
    ],
    pics: [],
  },
};
const brands = [
  [
    "833b662dd5e4a4d0.svg",
    "acde3c5cbca53565.svg",
    "79956860aba6e18f.svg",
    "eb514f49a84f11f5.svg",
    "02ac964e1335d70e.svg",
    "437921e707c62e16.svg",
    "1a737e253483af8d.svg",
    "f359bf43bd052ffb.svg",
    "d1ab96519e08bc1a.svg",
    "48ae4a636a47bf5d.svg",
  ],
  [
    "eb514f49a84f11f5.svg",
    "79956860aba6e18f.svg",
    "437921e707c62e16.svg",
    "d1ab96519e08bc1a.svg",
    "48ae4a636a47bf5d.svg",
    "833b662dd5e4a4d0.svg",
    "acde3c5cbca53565.svg",
    "02ac964e1335d70e.svg",
    "1a737e253483af8d.svg",
  ],
];
const typesArt = [
  [
    "34569393d7a7f1a7.svg",
    "a4e2480330a388af.svg",
    "3a28acd5ae463162.svg",
    "06584ba104306fd8.svg",
    "f60352007c6a063f.svg",
  ],
  ["horeca-cup.svg","horeca-plates.svg","horeca-platter.svg","horeca-sauce.svg","horeca-bowls.svg","horeca-teapot.svg","horeca-custom.svg"],
];
function business(k) {
  const consult = btn("contact", "Проконсультироваться", "btn"),
    allLink = link("collections", "Смотреть все коллекции", "btn");
  main.innerHTML =
    '<div class="editor b2b">' +
    join(extra[k], ([id, n, t], i) => {
      const section = businessContent[id];
      if (section) t = section.t;
      const photos = section?.pics || png(id),
        title = (s) => "<h2>" + s + "</h2>",
        p = (s) => "<p>" + s + "</p>",
        sm = (s) => "<small>" + s + "</small>",
        h = (s) => "<h3>" + s + "</h3>",
        duo = (l, r, c = "") =>
          '<div class="duo ' +
          c +
          '"><div>' +
          l +
          "</div><div>" +
          r +
          "</div></div>";
      if (!i)
        return duo(
          "<h1>" +
            t.slice(0, -3).join(" ") +
            "</h1>" +
            p(t.at(-3)) +
            '<div class="heroActions">' +
            btn("contact", t.at(-2), "btn dark") +
            btn("consult", t.at(-1), "btn") +
            "</div>",
          join(photos, (f) => pic(f, t[1])),
          k ? "businessHero horecaHero" : "businessHero",
        );
      let html = "",
        cl = "lined";
      if (t[0] === "Будем на связи")
        return (
          '<section id="contact" class="paper lined">' +
          duo(
            requestDetails(),
            "<form>" +
              h(t[10]) +
              join(
                [11, 13, 15, 17, 19, 22],
                (j) =>
                  "<label>" +
                  t[j] +
                  (j === 19
                    ? "<select><option value=''>Выберите срок</option><option>Горит — нужно вчера</option><option>Пара недель</option><option>Месяц–два</option><option>2 и более месяцев</option></select>"
                    : j === 22
                      ? '<textarea placeholder="' + t[23] + '"></textarea>'
                      : "<input " +
                        (j < 16 ? "required" : "") +
                        ' placeholder="' +
                        t[j + 1] +
                        '">') +
                  "</label>",
              ) +
              '<label class="attachment"><span class="btn">Прикрепить файл</span><span>Например, фото или логотип</span><input type="file"></label><button class="btn dark">Оставить заявку</button><small>Демо-форма без отправки данных</small></form>',
          ) +
          "</section>"
        );
      if (t[0] === "С нами работают")
        html =
          '<div class="partnerHead">' +
          title(t[0]) +
          p(t[1]) +
          btn("contact", "Обсудить проект", "btn") +
          '</div><div class="grid partners" style="--n:5">' +
          join(brands[k], (f) => pic(f)) +
          "</div>";
      else if (t[1] === "01")
        html =
          h(t[0]) +
          '<div class="grid steps">' +
          join(
            [1, 4, 7, 10],
            (i) =>
              '<div><span class="display">' +
              t[i] +
              "</span>" +
              h(t[i + 1]) +
              p(t[i + 2]) +
              "</div>",
          ) +
          "</div>";
      else if (["341:2546", "346:2653"].includes(id)) {
        cl += " methods";
        html = `<div class="columnNote">${title(t[0] + " " + t[1])}${p(t[2])}${consult}</div>
        <div>${join([4, 8, 12], (j) => `<article><span class="display">${t[j]}</span>${h(t[j + 1])}${p(t[j + 2])}${p(t[j + 3])}</article>`)}</div>`;
      } else if (id === "346:2716") {
        html = `<div class="bar bTitle">${title(t[0])}${allLink}</div><div class="grid examples" style="--n:3">
         ${join(photos, (f, j) => link(col(t[2 + j * 2]), framedPhoto(f, t[2 + j * 2]) + h(t[2 + j * 2]) + p(t[3 + j * 2])))}</div>`;
      } else if (i === 1)
        html =
          duo(sm(t[0]), p(t[1]), "statement") +
          duo(
            pic(photos[0]),
            title(t[2]) +
              join(
                [3, 5, 7, 9],
                (j) => "<article>" + h(t[j]) + p(t[j + 1]) + "</article>",
              ),
            "scenarios",
          ) +
          '<div class="range">' +
          join(
            t.slice(11).filter((s) => s.trim() !== "/"),
            (s, i) =>
              '<span><span class="typeIcon">' +
              pic(typesArt[k][i]) +
              "</span>" +
              s +
              "</span>",
          ) +
          "</div>";
      else if (id === "346:2644" || id === "341:2584") {
        cl += " durability" + (k ? "" : " decal");
        html = `<div class="columnNote"><div>${k ? sm(t[0]) : ""}${title(t.slice(k, -2).join(" "))}</div><div>${join(t.slice(-2), p)}</div></div><div class="durabilityPhoto">${pic(photos[0], t[k])}</div>`;
      } else if (id === "346:2689") {
        cl += " customForms";
        html = `<div class="columnNote">${title(t.slice(0, 3).join(" "))}${p(t[3])}${consult}</div>
          <div>${pic(photos[0], t[5])}${h(t[5] + " " + t[6])}${p(t[7])}</div>
          <div>${pic(photos[1], t[8])}${h(t[8] + " " + t[9])}${p(t.slice(10).join(" "))}</div>`;
      } else if (id === "346:2707" || id === "341:2592") {
        html = (k ? sm(t[0]) : "") + duo(
          title(t[k]) + (k ? p(t[2]) : ""),
          p(k ? t[3] : t[1]),
          "deliveryTime",
        );
        if (!k)
          html += `<div class="factorySeries"><div class="columnNote">${title(t.slice(2, 5).join(" "))}${p(t[5])}${allLink}</div>
          ${join(photos, (f, j) => link(col(t[7 + j]), pic(f, t[7 + j]) + p(t[7 + j])))}</div>`;
      }
      return '<section class="' + cl + '">' + html + "</section>";
    }) +
    "</div>";
}
dlg.addEventListener("close", () => {
  if (dlg.open) return;
  dlg.querySelector("video")?.pause();
  dlg.replaceChildren();
});
function goHome() {
  location.hash = "";
}
function measureGalleryTop() {
  const detail = main.querySelector(".grid.detail");
  if (!detail) return;
  const top = detail.getBoundingClientRect().top + window.scrollY;
  detail.style.setProperty("--gallery-top", Math.ceil(top) + "px");
}
// Высота навигации меняется при загрузке шрифта и переносе хлебных крошек.
const galleryOffset = new ResizeObserver(measureGalleryTop);
function render() {
  dlg.close();
  stopFactory?.();
  [route, arg = ""] = location.hash.slice(1).split("/");
  try {
    arg = decodeURIComponent(arg);
  } catch {
    arg = "";
  }
  if (route === "product" && arg === "2") arg = String(lilacCup.id);
  window.scrollTo(0, 0);

  document.body.classList.toggle(
    "isCheckout",
    route === "cart" || route === "order",
  );
  switch (route) {
    case "confirmation":
      main.innerHTML =
        '<section class="confirmed"><h1>Заказ оформлен</h1><p>Демонстрационный режим. Данные не отправлены, оплата не списана.</p>' +
        link("catalog", "Вернуться в каталог", "btn dark") +
        "</section>";
      break;
    case "business":
      forBusiness();
      break;
    case "branding":
    case "horeca":
      business(+(route === "horeca"));
      break;
    case "contacts":
      contacts();
      break;
    case "about":
      about();
      break;
    case "showcase":
      showcase();
      break;
    case "collections":
      collections();
      break;
    case "collection":
      collection(arg);
      break;
    case "cart":
      cartPage();
      break;
    case "order":
      order();
      break;
    case "sold-out":
      arg = String(greenCup.id);
      product(greenCup);
      $(".detail .inStock").textContent = "Нет в наличии";
      $(".inStock").classList.add("soldOut");
      $(".detail .quantity").replaceWith(
        Object.assign(document.createElement("button"), {
          className: "btn disabledBuy",
          textContent: "Добавить в корзину",
          disabled: true,
        }),
      );
      break;
    case "product":
      product(+arg === 2 ? lilacCup : P[+arg]);
      break;
    case "favorites":
      main.innerHTML =
        '<div class="page likedPage">' +
        crumb("Избранное") +
        '<div class="bar"><h1>Избранное</h1>' +
        (fav.length
          ? btn("clearFav", "Очистить всё", "under") +
            "</div>" +
            cards(fav.map((id) => P[id]))
          : '</div><div class="emptyResults"><h3>В избранном пока ничего нет</h3><p>Нажмите на сердечко на фото товара, чтобы сохранить его здесь.</p>' +
            link("catalog", "Перейти в каталог", "btn dark") +
            "</div>") +
        "</div>";
      break;
    case "sets":
      renderSets(["pairs", "sets"].includes(arg) ? arg : "");
      break;
    case "gifts":
      query = "";
      sort = 0;
      tab = 0;
      renderGifts(["1500", "5000"].includes(arg) ? arg : "");
      break;
    case "catalog":
    case "search":
      applied =
        route !== "catalog" ? {} : opts[0].includes(arg) ? { 0: [arg] } : fromCollection(arg, location.hash.split("/")[2]);
      query = route === "search" ? arg : "";
      tab = 0;
      sort = 0;
      listing();
      break;
    case "privacy":
    case "help":
      main.innerHTML =
        "<section>" +
        head(route === "help" ? "Покупателям" : "Конфиденциальность") +
        "<h3>" +
        (route === "help"
          ? "Доставка, оплата, возврат и уход"
          : "Демонстрационная версия сайта") +
        "</h3><p>" +
        (route === "help"
          ? "По вопросам заказа и ухода за изделиями свяжитесь с фабрикой."
          : "Корзина и избранное сохраняются в этом браузере. Данные форм не отправляются.") +
        '</p><a href="mailto:info@ffz-chaika.ru">info@ffz-chaika.ru</a></section>';
      break;
    default:
      home();
  }
  if (["history", "contact"].includes(arg) || route === "factory")
    document
      .getElementById(route === "factory" ? "factory" : arg)
      ?.scrollIntoView();
  const footerMail = $("footer a[href^='mailto:']");
  const email = route === "contacts" ? "info@kubanfarfor.ru" : "info@ffz-chaika.ru";
  footerMail.href = "mailto:" + email;
  footerMail.textContent = email;
  const heading = $("main .desc h2,main h1,main .checkoutHeader h2")
    ?.innerText.replace(/\s+/g, " ")
    .trim();
  document.title =
    route && heading
      ? heading + " — Чайка"
      : "Чайка — современный фарфор с историей";
  save();
  access();
  galleryOffset.disconnect();
  if (main.querySelector(".detail .large")) {
    measureGalleryTop();
    galleryOffset.observe($("header"), {box: "border-box"});
    galleryOffset.observe(main.querySelector(".crumb"), {box: "border-box"});
    detailPhoto(0);
  }
}
function access() {
  for (const b of all("[data-do]")) {
    let s = b.dataset.do;
    if (!b.innerText.trim() && !b.hasAttribute("aria-label"))
      b.setAttribute(
        "aria-label",
        s.startsWith("fav")
          ? "В избранное"
          : s.startsWith("photo")
            ? "Фото " + (+s.split(":")[1] + 1)
            : s === "search"
              ? "Поиск"
              : s,
      );
  }
}
function refreshFavorites() {
  if (route === "favorites" && !dlg.open) render();
}
function update() {
  save();
  if (route === "cart") return cartPage();
  if (route === "favorites") return render();
  all(".buy").forEach((n) => {
    n.outerHTML = n.closest(".detail")
      ? buy(P[+n.dataset.id]).replace("В корзину", "Добавить в корзину")
      : buy(P[+n.dataset.id]);
  });
  access();
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (a?.matches(".openStory")) {
    e.preventDefault();
    openStories(Number(a.dataset.story));
    return;
  }
  if (a) {
    dlg.close();
    if (a.hash === location.hash) render();
    return;
  }
  const b = e.target.closest("[data-do]");
  if (!b) return;
  const [action, s] = b.dataset.do.split(":"),
    i = +s;
  switch (action) {
    case "film": {
      const archive = s === "history";
      panel(
        archive ? "Историческая ЧАЙКА" : "ЧАЙКА сегодня",
        '<video controls autoplay playsinline src="assets/' + (archive ? "archive-factory" : "factory") + '.mp4"></video>',
        "",
        "movie",
      );
      break;
    }
    case "close":
      dlg.close();
      break;
    case "mobile":
      panel(
        "Меню",
        '<div class="mobileTree">' +
          join(nav, (n, j) => link(urls[j], n)) +
          "</div>" +
          link("contacts","Контакты","navlink") +
          link("favorites", "Избранное", "navlink") +
          link("cart", "Корзина", "navlink") +
          '<a href="tel:+79615809640" class="navlink">+7 961 580 96 40</a>',
        "",
        "left",
      );
      break;
    case "account":
      accountView(s);
      break;
    case "filterOpen":
      openFilters();
      break;
    case "clearFav":
      panel(
        "Очистить избранное?",
        "<p>Все товары будут удалены из избранного.</p>",
        btn("close", "Отмена", "btn") +
          btn("confirmClear", "Очистить", "btn dark"),
      );
      break;
    case "confirmClear":
      fav = [];
      update();
      break;
    case "search":
      openFinder();
      break;
    case "cart":
      basket();
      break;
    case "add":
      if (cart[i] && route !== "product") {
        basket();
        break;
      }
      cart[i] =
        (cart[i] || 0) + (route === "product" && +arg === i ? quantity : 1);
      update();
      basket();
      break;
    case "inc":
    case "dec":
    case "del":
      cart[i] += action === "inc" ? 1 : -1;
      if (cart[i] < 1 || action === "del") delete cart[i];
      update();
      if (dlg.open) basket();
      break;
    case "fav":
      fav = fav.includes(i) ? fav.filter((id) => id !== i) : [...fav, i];
      if (b.matches(".findFav")) {
        const updated = document.createElement("template");
        updated.innerHTML = favoriteButton(P[i], "findFav");
        const next = updated.content.firstElementChild;
        b.replaceWith(next);
        next.focus({preventScroll:true});
        if (route === "favorites") {
          save();
          dlg.addEventListener("close", refreshFavorites, {once:true});
          break;
        }
      }
      update();
      break;
    case "jump":
      $("#shelf-"+i)?.scrollIntoView({block:"start"});
      break;
    case "select":
      chosen = s;
      feature();
      $(".collect .active").scrollIntoView({
        block: "nearest",
        inline: "center",
      });
      break;
    case "prev":
    case "next":
      page = (page + (action === "prev" ? 5 : 1)) % 6;
      best();
      break;
    case "best":
    case "new":
      page = 0;
      newest = action === "new";
      best();
      break;
    case "consult":
      $("#contact .contactNumbers").scrollIntoView({
        block: "center",
        behavior: "smooth",
      });
      $("#contact .contactNumbers a")?.focus({ preventScroll: true });
      break;
    case "contact":
      $("#contact").scrollIntoView({ behavior: "smooth" });
      break;
    case "goodsPage":
      firstItem = (i - 1) * pageSize;
      shownItems = pageSize;
      refreshGoods(false);
      $(".goods").scrollIntoView({ block: "start" });
      break;
    case "moreGoods":
      shownItems += pageSize;
      refreshGoods(false);
      access();
      break;
    case "clear":
      applied = {};
      query = "";
      tab = 0;
      sort = sort >= 4 ? 0 : sort;
      listing();
      break;
    case "remove": {
      let [k, t] = s.split("|");
      if (["0","2","variant"].includes(k)) delete applied.variant;
      if (k === "variant") { listing(); break; }
      if (k === "price") {
        delete applied.min;
        delete applied.max;
      } else if (k === "query") query = "";
      else applied[k] = applied[k].filter((q) => q !== t);
      listing();
      break;
    }
    case "tab":
      tab = i;
      sort = 0;
      listing();
      break;
    case "photo":
      detailPhoto(i);
      break;
    case "tone":
      color = s;
      $("#tone").textContent = "Цвет: " + s;
      all(".sw").forEach((n) => n.classList.toggle("chosen", n === b));
      break;
    case "vol":
      vol = s;
      all('[data-do^="vol"]').forEach((n) =>
        n.classList.toggle("selected", n === b),
      );
      break;
    case "plus":
    case "minus":
      quantity = Math.max(1, quantity + (action === "plus" ? 1 : -1));
      $("#qty").textContent = quantity;
      break;
  }
});
function media(p, j) {
  const file = p.photos[j];
  const photo = pic(p.file, p.name);
  if (file === "care")
    return '<span class="mediaInfo care"><em>Чашка «Дюна»</em>' +
      '<span class="careCaption">Зелёный фарфор     /     180 мл</span>' +
      join([
        ["duna-clay.svg", "Глина высшего класса"],
        ["duna-dishwasher.svg", "Можно мыть в посудомоечной<br>машине"],
        ["duna-microwave.svg", "Можно разогревать в<br>микроволновой печи"],
      ], ([file, text]) => '<span class="careRow">' + icon(file) + '<span>' + text + '</span></span>') +
      '</span>';
  if (file === "size")
    return (
      '<span class="mediaInfo sizes"><em>Размеры</em>Чашка «Дюна»<span class="measure">' +
      photo +
      '<span>5,2 см</span><span>7,3 см</span></span><span class="dimensions"><span>Длина<em>5,2 см</em></span><span>Высота<em>7,3 см</em></span><span>Объём<em>180 мл</em></span></span></span>'
    );
  if (file === "range")
    return (
      '<span class="mediaInfo rangePhoto">' +
      pic(cover("Дюна"), "Дюна") +
      "Коллекция<em>Дюна</em><span>Мягкие скруглённые формы объединяют чашки, блюдца и тарелки. Сочетайте разные цвета фарфора в одной сервировке.</span></span>"
    );
  return pic(file, p.name);
}
function showPhoto(img, p, j) {
  const host = img.parentNode;
  host.querySelector(":scope > .mediaInfo")?.remove();
  host.dataset.index = j;
  if (["care", "range", "size"].includes(p.photos[j])) {
    host.insertAdjacentHTML("beforeend", media(p, j));
    return;
  }

  if (!img.src.endsWith("/" + p.photos[j]))
    img.src = "assets/" + p.photos[j];
}
dlg.onclick = (e) => {
  if (e.target !== dlg) return;
  const r = dlg.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
    dlg.close();
};
document.addEventListener("change", (e) => {
  if (e.target.matches(".attachment input")) {
    e.target.previousElementSibling.textContent =
      e.target.files[0]?.name || "Например, фото или логотип";
  }
});
document.addEventListener("submit", (e) => {
  e.preventDefault();
  if (e.target.id === "checkoutForm") {
    if (!count()) return cartPage();
    cart = {};
    save();
    location.hash = "confirmation";
    return;
  }
  if (e.target.id === "searchform") {
    const q = e.target.querySelector("input").value.trim();
    if (!q) return;
    remember(q);
    dlg.close();
    if (location.hash === "#search/" + encodeURIComponent(q)) render();
    else location.hash = "search/" + encodeURIComponent(q);
  } else
    panel(
      "Демонстрация",
      "Форма заполнена. Данные не отправлены. Для связи с фабрикой напишите на info@kubanfarfor.ru",
      btn("close", "Закрыть", "btn"),
    );
});

function detailPhoto(index) {
  const image = $(".large img"),
    product = Number(arg) === 2 ? lilacCup : P[Number(arg)];
  const size = product.photos.length;
  if (size < 2) return;
  const j = (index + size) % size;
  image.dataset.frame = j;
  showPhoto(image, product, j);
  all(".photos aside button").forEach((el, k) =>
    el.setAttribute("aria-pressed", String(j === k)),
  );
}
let gesture = null;
document.addEventListener(
  "touchstart",
  (e) => {
    const target = e.target.closest(".large");
    if (target?.matches(".large") && !$(".photos aside button")) {
      gesture = null;
      return;
    }
    gesture =
      target && e.touches.length === 1
        ? { target, x: e.touches[0].clientX, y: e.touches[0].clientY }
        : null;
  },
  { passive: true },
);
document.addEventListener("touchcancel", () => (gesture = null));
document.addEventListener(
  "touchend",
  (e) => {
    if (!gesture) return;
    const { target, x, y } = gesture;
    gesture = null;
    const dx = x - e.changedTouches[0].clientX,
      dy = y - e.changedTouches[0].clientY;
    if (Math.abs(dx) < 32 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (e.cancelable) e.preventDefault();
    const step = Math.sign(dx);

    if (target.matches(".large"))
      return detailPhoto(Number(target.firstChild.dataset.frame || 0) + step);
  },
  { passive: false },
);
window.addEventListener("resize", () => {
  if (
    dlg.open &&
    dlg.querySelector(".mobileTree") &&
    getComputedStyle($(".burger")).display === "none"
  )
    dlg.close();
});

function collectionStory({ intro, overview, stories }, name) {
  if (!intro) return "";
  const labels = overview.t.slice(-overview.pics.length);
  return (
    `<section class="storyIntro"><h2>${intro.t[0]}</h2><p>${intro.t.slice(1).join(" ")}</p></section>
  <section class="lookBook"><div class="bar"><h2 class="display">${overview.t[0]}</h2>${overview.t.length > 5 ? btn("browse", overview.t[1], "more") : ""}</div>
    <div class="grid">${join(overview.pics, (f, j) => `<a href="#catalog/${encodeURIComponent(name)}/${encodeURIComponent(labels[j])}"><figure>${collectionPicture(f, labels[j])}<figcaption>${labels[j]}</figcaption></figure></a>`)}</div>
  </section>` +
    join(
      stories,
      (
        { title, copy, captions, pics },
        i,
      ) => `<section class="collectionStory row${i}">
    <div><h2 class="display">${title}</h2><div>${join(copy, (t) => `<p>${t}</p>`)}</div></div>
    <div>${join(pics, (f, j) => `<figure>${collectionPicture(f, captions[j] || title)}${captions[j] ? `<figcaption>${captions[j]}</figcaption>` : ""}</figure>`)}</div></section>`,
    )
  );
}

function openFilters() {
  const controls = $("main .refine");
  const marker = document.createComment("Фильтры");
  controls.before(marker);
  panel(
    "Фильтр",
    "",
    btn("close", "Показать товары", "btn dark") +
      btn("resetSheet", "Сбросить фильтры", "under"),
    "filterSheet",
  );
  dlg.querySelector(".scroll").append(controls);
  const done = dlg.querySelector(".panelFoot button");
  const total = () =>
    (done.textContent = "Показать " + displayCount(matched(applied).length));
  total();
  controls.addEventListener("input", total);
  controls.addEventListener("change", total);
  dlg.querySelector('[data-do="resetSheet"]').onclick = () => {
    applied = {};
    tab = 0;
    if (sort >= 4) sort = 0;
    dlg.close();
    listing();
  };
  dlg.addEventListener(
    "close",
    () => {
      if (marker.isConnected) marker.replaceWith(controls);
      controls.removeEventListener("input", total);
      controls.removeEventListener("change", total);
      controls.querySelectorAll("details").forEach((d) => (d.open = false));
    },
    { once: true },
  );
}

function volumeOptions(p, label) {
  const volumes = new Map();
  for (const item of inventory) {
    const m = /^(Чашка|Стакан) (\S+) (\d{2,3})(?: |$)/.exec(item.name);
    if (!m || !p.name.startsWith(m[1] + " " + m[2] + " ")) continue;
    const value = +m[3];
    if (!volumes.has(value) || item.values[1][0] === p.values[1][0])
      volumes.set(value, item);
  }
  volumes.set(parseInt(label), p);
  return join(
    [...volumes.keys()].sort((a, b) => a - b),
    (v) =>
      link(
        "product/" + volumes.get(v).id,
        v + " мл",
        "btn" + (v === parseInt(label) ? " selected" : ""),
      ),
  );
}

function renderSets(mode) {
  const names = [
    "Чайная пара Винтаж",
    "Чайная пара Сван 200",
    "Чайная пара Сван 300",
    "Чайная пара Лин",
    "Чайная пара 1962",
    "Сервиз Сван",
    "Сервиз Винтаж",
    "Сервиз 1962",
    "Сервиз Лин",
  ];
  const list = names
    .map((n) => P.find((p) => p.name === n))
    .filter(
      (p) =>
        p &&
        (!mode || p.name.startsWith(mode === "pairs" ? "Чайная" : "Сервиз")),
    );
  main.innerHTML = `<div class="page assort">${crumb("Наборы")}<h1>Готовые наборы</h1><div class="tabs">${join(
    [
      ["", "Все"],
      ["pairs", "Чайные пары"],
      ["sets", "Сервизы"],
    ],
    ([k, v]) =>
      link("sets" + (k ? "/" + k : ""), v, k === mode ? "active" : ""),
  )}</div>${cards(list)}</div>`;
}
function renderGifts(mode) {
  const list = matched(mode ? { max: Number(mode) } : {});
  let shown = 10;
  main.innerHTML = `<div class="page assort">${crumb("Подарки")}<h1>Подарки</h1><div class="tabs">${join(
    [
      ["", "Все"],
      ["1500", "До 1 500 ₽"],
      ["5000", "До 5 000 ₽"],

    ],
    ([k, v]) =>
      link("gifts" + (k ? "/" + k : ""), v, k === mode ? "active" : ""),
  )}${link("sets", "Наборы")}</div><div class="goods"></div>${btn("giftMore", "Показать ещё", "btn dark giftMore")}</div>`;
  function paint() {
    const items = list.slice(0, shown);
    $(".goods").innerHTML =
      `<div class="grid products">${join(items.slice(0, 4), card)}${link("sets", '<span class="display">Подарочные<br>наборы</span><span class="btn">Смотреть</span>', "promoSets giftPromo")}${join(items.slice(4), card)}</div>`;
    $(".giftMore").hidden = shown >= list.length;
  }
  $(".giftMore").onclick = () => {
    shown += 10;
    paint();
  };
  paint();
}

function accountView(mode) {
  const signup = mode === "signup",
    reset = mode === "reset";
  if (mode === "sent")
    return panel(
      "Проверьте почту",
      "<p>Перейдите по ссылке в письме, чтобы задать новый пароль.</p><small>Демонстрационный режим. Письмо не отправлено.</small>",
      btn("account:login", "Вернуться ко входу", "btn"),
      "account",
    );
  const controls = reset
    ? ""
    : `<div class="tabs">${btn("account:login", "Войти", signup ? "" : "active")}${btn("account:signup", "Создать аккаунт", signup ? "active" : "")}</div>`;
  panel(
    reset ? "Забыли пароль?" : "Личный кабинет",
    `<p>${reset ? "Укажите почту, с которой вы регистрировались." : "Сохраните избранное и корзину, чтобы вернуться к покупкам с любого устройства."}</p>${controls}
    <form id="accountForm" autocomplete="off"><label>Электронная почта<input type="email" placeholder="name@example.com" required></label>
    ${reset ? "" : `<label>Пароль<input required type="password" minlength="${signup ? 8 : 1}" autocomplete="new-password" placeholder="${signup ? "Придумайте" : "Введите"} пароль"></label>${signup ? "<small>Используйте не менее 8 символов.</small>" : ""}`}
    ${signup ? "" : "<small>Демо. Используйте вымышленные данные. Они не сохраняются и не отправляются.</small>"}
    <button class="btn dark" type="submit">${reset ? "Отправить ссылку" : signup ? "Создать аккаунт" : "Войти"}</button></form>
    ${reset ? btn("account:login", "Вернуться ко входу", "under") : signup ? "" : btn("account:reset", "Забыли пароль?", "under")}`,
    "",
    "account",
  );
  $("#accountForm").onsubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (reset) return accountView("sent");
    panel(
      "Личный кабинет",
      "<p>Демонстрационный режим. Избранное и корзина доступны в этом браузере.</p>",
      link("favorites", "Избранное", "btn") +
        link("cart", "Корзина", "btn dark"),
      "account",
    );
  };
}

const indexCovers = {
  "1962": {
    "imgs": [
      "1b6b431c6df5297a.webp"
    ],
    "desc": "Белый фарфор и мягкие округлые силуэты для чаепития."
  },
  "Винтаж": {
    "imgs": [
      "393d80dfd9de9dd1.webp",
      "22d7b1a14b9ce706.webp"
    ],
    "desc": "Белый фарфор с тонким рельефом. У чашек и чайников округлые стенки и вытянутые ручки."
  },
  "Сван": {
    "imgs": [
      "e0d6cd25aab29d1d.webp",
      "53c12bf1df089888.webp"
    ],
    "desc": "Белый фарфор, волнообразный край, мягкие изгибы и фигурные ручки."
  },
  "Эос": {
    "imgs": [
      "ff-f82a6bc763c94020-site.webp"
    ],
    "desc": "Мягкие формы, широкие поля и цветные акценты."
  },
  "Классик": {
    "imgs": [
      "ff-55e49b3124f07ec7-site.webp"
    ],
    "desc": "Гладкий белый фарфор и разнообразие геометрических форм."
  },
  "Лин": {
    "imgs": [
      "8839402f9acb7c5a.webp"
    ],
    "desc": "Вертикальный рельеф, цилиндрические формы и ясная геометрия."
  },
  "Нест": {
    "imgs": [
      "955203002ee7dab4.webp",
      "e1b39c05a4e8258e.webp"
    ],
    "desc": "Глубокие тарелки и компактный соусник для выразительной подачи."
  },
  "Крафт": {
    "imgs": [
      "41454373ab0a25e9.webp",
      "10cc327da98818eb.webp"
    ],
    "desc": "Плоские и глубокие тарелки, соусник и молочники для сервировки."
  },
  "Чайка": {
    "imgs": [
      "a8bf9c97aad5ee58.webp"
    ],
    "desc": "Белые тарелки с голубой, зелёной или терракотовой каймой."
  },
  "Дюна": {
    "imgs": [
      "67dbd38f2d9ea1d2.webp"
    ],
    "desc": "Чашки для эспрессо и латте, блюдца с цветным кантом и тарелки."
  },
  "Кои": {
    "imgs": [
      "ff-aed399ab458300c4-site.webp",
      "ff-165331f69b77a637-site.webp"
    ],
    "desc": "Раскрытые силуэты, белый глянец и глубокие формы для подачи."
  }
};
const editorial = {
  "1962": {
    "pics": [
      "ff-de27bae3a2c53ee1-site.webp",
      "ff-8b3fca34cdb95f40-site.webp"
    ],
    "t": [
      "1962",
      "Чайная коллекция с мягкими округлыми объемами, плавно изогнутыми ручками и небольшими крышками с фигурными навершиями. Чайник, сахарница и молочник повторяют общую пластику и дополняются чашками с блюдцами. Предметы «1962» доступны по отдельности или в составе готового сервиза."
    ],
    "stories": []
  },
  "Винтаж": {
    "pics": [
      "ff-30e59194da59b6a2.webp"
    ],
    "t": [
      "Винтаж",
      "Идеально белый фарфор, округлая пластика, тонкий горизонтальный рельеф и необычные вытянутые ручки.",
      "Смотреть посуду"
    ],
    "intro": {
      "pics": [],
      "t": [
        "О коллекции",
        "Чайная коллекция, построенная на сочетании мягких округлых форм и тонкого рельефа. Параллельные линии проходят по поверхности предметов и особенно эффектно читаются на белом глянцевом фарфоре — свет подчеркивает их ритм и объем."
      ]
    },
    "overview": {
      "pics": [
        "ff-4c132c1b1563fb2d-site.webp",
        "ff-17c0d840bb805eba-site.webp",
        "ff-262a722c456703f5-site.webp",
        "ff-ceacdba7062b7c1b-site.webp"
      ],
      "t": [
        "Посуда «Винтаж»",
        "Чайная пара",
        "Чайник большой",
        "Сахарница",
        "Блюдца"
      ]
    },
    "stories": [
      {
        "title": "Мягкая\nгеометрия\nи линейный ритм",
        "copy": [
          "В основе коллекции — округлые формы с мягкими переходами. Тонкие параллельные полосы повторяются на всех предметах и делают их силуэты более выразительными."
        ],
        "captions": [],
        "pics": [
          "ff-13abda5f781c3083-site.webp"
        ]
      },
      {
        "title": "Деталь, которая\nзадаёт форму",
        "copy": [
          "Одна из ключевых деталей коллекции — вытянутая ручка. У чайника она симметрично продолжается с двух сторон корпуса, формируя характерный силуэт."
        ],
        "captions": [],
        "pics": [
          "ff-f3f0f7b8cdff1968-site.webp"
        ]
      },
      {
        "title": "Белый —\nчасть дизайна",
        "copy": [
          "«Винтаж» выпускается только в белом цвете. Без цветного декора хорошо видны пропорции предметов, тонкий рельеф и блики на глазури."
        ],
        "captions": [],
        "pics": [
          "ff-8f7f37581160b1b2-site.webp"
        ]
      },
      {
        "title": "От одной пары\nдо полного сервиза",
        "copy": [
          "«Винтаж» задуман именно как чайная коллекция. Чашку и блюдце можно собрать в отдельную пару или дополнить чайниками двух размеров, сахарницей и молочником — предметы повторяют общую форму и характерный линейный рельеф."
        ],
        "captions": [
          "Чайная пара «Винтаж»",
          "Чайный сервиз «Винтаж»"
        ],
        "pics": [
          "ff-7b3aa34e9e199217-site.webp",
          "ff-c05750890392bc27-site.webp"
        ]
      }
    ]
  },
  "Сван": {
    "pics": [
      "08cbd1a3664a24ce.webp"
    ],
    "t": [
      "Сван",
      "Белый фарфор, волнообразный край, мягкие изгибы и фигурные ручки.",
      "Смотреть посуду"
    ],
    "intro": {
      "pics": [],
      "t": [
        "О коллекции",
        "В «Сване» декоративность заложена в самой форме. Край тарелок и глубоких чаш образует плавный волнообразный контур, а фигурные ручки продолжают эту пластику в чайной группе. На белом глянцевом фарфоре рисунок создают силуэт, свет и тени."
      ]
    },
    "overview": {
      "pics": [
        "ff-51f1116e1e269ee6-site.webp",
        "ff-a62380f167205023-site.webp",
        "ff-8b19a03ea37c9ae6-site.webp",
        "ff-3e3a232ca129e620-site.webp"
      ],
      "t": [
        "Посуда «Сван»",
        "Смотреть всю коллекцию",
        "Чайная пара",
        "Чайник",
        "Глубокие тарелки",
        "Плоские тарелки"
      ]
    },
    "stories": [
      {
        "title": "Волна по краю",
        "copy": [
          "У тарелок «Сван» нет строгой ровной окружности: край плавно поднимается и опускается, образуя повторяющийся волнообразный ритм. На больших диаметрах и овальных блюдах эта линия становится особенно заметной и определяет силуэт предмета."
        ],
        "captions": [],
        "pics": [
          "ff-53583eb8234c802f-site.webp"
        ]
      },
      {
        "title": "Форма работает\nбез декора",
        "copy": [
          "Белый глянцевый фарфор оставляет внимание на самой пластике предметов: перепадах края, глубине чаш, изгибах ручек и переходах между плоскостями. При боковом свете эти особенности становятся заметнее за счёт бликов и мягких теней."
        ],
        "captions": [],
        "pics": [
          "ff-1356b29d48109362-site.webp"
        ]
      },
      {
        "title": "Ручка как\nпродолжение\nформы",
        "copy": [
          "В чайной группе ручки сделаны заметной частью силуэта. Их плавный изгиб продолжается за пределами корпуса и поддерживает ту же линию, что появляется в краях тарелок и чаш."
        ],
        "captions": [],
        "pics": [
          "ff-4e38475ff3dae2e1-site.webp"
        ]
      },
      {
        "title": "От одной тарелки\nдо полной сервировки",
        "copy": [
          "«Сван» включает плоские и глубокие тарелки нескольких размеров, овальные блюда, соусник и полную чайную группу — чашки двух объёмов, блюдце, чайник, молочник и сахарницу. Коллекцию можно собирать постепенно или использовать как единый набор для полной сервировки стола."
        ],
        "captions": [
          "Тарелки и чаши «Сван»",
          "Чайный набор «Сван»"
        ],
        "pics": [
          "ff-157898c1381f140c-site.webp",
          "swan-tea-olive.webp"
        ]
      }
    ]
  },
  "Лин": {
    "pics": [
      "f17d69e06765509b.webp",
      "ff-f482aad7aec9c445-site.webp"
    ],
    "t": [
      "Лин",
      "Прямые силуэты, вертикальный рельеф и палитра, построенная на белом и мягких минеральных оттенках.",
      "Смотреть посуду"
    ],
    "intro": {
      "pics": [],
      "t": [
        "О коллекции",
        "Главная деталь «Лин» — частый вертикальный рельеф. Узкие линии подчеркивают вертикальную пропорцию и особенно заметны на простых, почти цилиндрических формах. В белом фарфоре рисунок проявляется через свет и тень, в цветных вариантах — становится более графичным."
      ]
    },
    "overview": {
      "pics": [
        "ff-35e526f04605d755-site.webp",
        "ff-687dda0b13516556-site.webp",
        "ff-e4e4a4525b0cd081-site.webp",
        "ff-cd3d25f1046b8e2e-site.webp"
      ],
      "t": [
        "Коллекция «Лин»",
        "Смотреть всю коллекцию",
        "Чашка",
        "Чайная пара",
        "Чайник",
        "Сервиз"
      ]
    },
    "stories": [
      {
        "title": "Простая геометрия",
        "copy": [
          "У предметов «Лин» нет сложного силуэта или отдельного орнамента. Прямые стенки, простой контур и повторяющийся рельеф работают вместе: форма остается сдержанной, а фактура становится ее главным декоративным элементом."
        ],
        "captions": [],
        "pics": [
          "ff-14ce3f774b8eaf7e-site.webp"
        ]
      },
      {
        "title": "Рельеф и цвет",
        "copy": [
          "В белой версии коллекции декор создается самой поверхностью фарфора. Боковой свет задерживается на выступах и делает вертикальные полосы заметнее — без дополнительного цвета или рисунка.\nПомимо белого, посуда «Лин» выпускается в оттенках «Базальт», «Мергель» и «Туф». В конце 2026 года палитру «Лин» дополнили четырьмя нежными пастельными оттенками: пудрово-розовый, сливочно-желтый, серо-голубой и персиково-бежевый.\nОсобое место в палитре занимает «Базальт» — самый яркий и дорогой вариант «Лин»."
        ],
        "captions": [],
        "pics": [
          "ff-f77dcd1140ee4b20-site.webp"
        ]
      },
      {
        "title": "Чайная система",
        "copy": [
          "«Лин» спроектирована как законченная чайная коллекция: чашку и блюдце дополняют чайник, сахарница и молочник. Все предметы объединяет один принцип формы и вертикального рельефа."
        ],
        "captions": [],
        "pics": [
          "ff-575cd9c2fcfea38a-site.webp"
        ]
      }
    ]
  },
  "Чайка": {
    "pics": [
      "ff-f90d7eb05bf8085a-site.webp",
      "ff-b0d529f89747eb3b-site.webp"
    ],
    "t": [
      "Чайка",
      "Белый фарфор, простые круглые формы — без декора или с цветной линией по краю.",
      "Смотреть посуду"
    ],
    "intro": {
      "pics": [],
      "t": [
        "О коллекции",
        "В основе «Чайки» — привычные формы столовой посуды без сложного рельефа и декоративной пластики. Главный акцент приходится на край: цветная лента и тонкая отводка очерчивают форму тарелки и оставляют центральную часть белой."
      ]
    },
    "overview": {
      "pics": [
        "ff-322ed21fb0534fe9-site.webp",
        "ff-d7acc60cd4b0cca5-site.webp",
        "ff-83ec35b311a20ae4-site.webp",
        "ff-ceda07c6732aef0d-site.webp"
      ],
      "t": [
        "Коллекция «Чайка»",
        "Смотреть всю коллекцию",
        "Плоские тарелки без отводки",
        "Плоские тарелки с отводкой",
        "Глубокие тарелки без отводки",
        "Глубокие тарелки с отводкой"
      ]
    },
    "stories": [
      {
        "title": "Цвет по контуру",
        "copy": [
          "Цветная лента проходит вдоль края, рядом с ней — более тонкая линия отводки. На белом фарфоре этот двойной контур хорошо читается даже на расстоянии."
        ],
        "captions": [],
        "pics": [
          "ff-5565347e1ae19174-site.webp"
        ]
      },
      {
        "title": "Три природных оттенка",
        "copy": [
          "Один и тот же декор выполнен в голубом, зелёном и терракотовом. Формы и пропорции остаются одинаковыми, меняется только цвет — предметы можно собирать в одном оттенке или сочетать между собой тарелки с отводкой разных цветов."
        ],
        "captions": [],
        "pics": [
          "ff-b0f1b6e56bb7ca75-site.webp"
        ]
      },
      {
        "title": "«Чайка» в белом",
        "copy": [
          "Те же формы выпускаются и без цветной ленты — в белом глянцевом фарфоре. Это позволяет соединять декорированные предметы с полностью белыми и регулировать количество цвета в сервировке."
        ],
        "captions": [],
        "pics": [
          "ff-a4939a40f9895304-site.webp"
        ]
      }
    ]
  },
  "Дюна": {
    "pics": [
      "b7cb66125b623730.webp",
      "fe1cfe464ee5b6a0.webp"
    ],
    "t": [
      "Дюна",
      "Гладкие округлые объёмы, прямоугольные ручки и большая палитра — от безе до кобальтовых и древесных оттенков.",
      "Смотреть посуду"
    ],
    "intro": {
      "pics": [],
      "t": [
        "О коллекции",
        "Дизайн «Дюна» строится на контрасте двух типов линий. Корпуса чашек и чайных предметов мягкие и округлые, а ручки — почти прямоугольные, с закруглёнными углами."
      ]
    },
    "overview": {
      "pics": [
        "edab49ae6a08e80e.webp",
        "0609a93b10b63b15.webp",
        "ff-18b5874dc38379a2-site.webp",
        "397c896d679eeef0.webp"
      ],
      "t": [
        "Коллекция «Дюна»",
        "Смотреть всю коллекцию",
        "Чашки",
        "Стаканы",
        "Блюдца",
        "Тарелки"
      ]
    },
    "stories": [
      {
        "title": "Мягкая форма, строгая ручка",
        "copy": [
          "Корпус чашки построен на плавной округлой линии. Контрастный элемент дизайна — открытая ручка с почти прямоугольным контуром. Эта деталь повторяется и на крупных предметах коллекции и делает силуэт узнаваемым."
        ],
        "captions": [],
        "pics": [
          "ada27e983df55921.webp"
        ]
      },
      {
        "title": "Цвет как часть формы",
        "copy": [
          "Чашка может быть окрашена целиком, а на белом блюдце тот же оттенок появляется только тонким кантом по краю. Так одна палитра работает двумя способами — как цвет поверхности и как небольшая графическая деталь."
        ],
        "captions": [],
        "pics": [
          "ff-0dc5e5b6abb5a9c3.jpg"
        ]
      },
      {
        "title": "От 70 до 480 мл",
        "copy": [
          "Одна чашка существует в шести объёмах: 70, 180, 230, 280, 380 и 480 мл. От маленькой кофейной чашки до большой — пропорции меняются вместе с объёмом, но общий силуэт коллекции сохраняется."
        ],
        "captions": [],
        "pics": [
          "edba11a3218ed745.webp"
        ]
      },
      {
        "title": "Глянец и матовая поверхность",
        "copy": [
          "Большинство изделий в коллекции имеет глянцевую поверхность, но в коллекции есть и матовые исполнения — например, оттенок «залив»."
        ],
        "captions": [],
        "pics": [
          "ff-0cc75485c41bae63-site.webp"
        ]
      }
    ]
  },
  "Эос": {
    "pics": [
      "ff-ddf8afdf54b185ef-site.webp",
      "ff-43870d21327220e9-site.webp"
    ],
    "t": [
      "Эос",
      "К чашкам с мягко скруглёнными ручками можно подобрать тарелки и блюдца. В коллекции есть и стаканы от 90 до 400 мл."
    ],
    "stories": []
  },
  "Классик": {
    "pics": [
      "ff-7b28f60eba9da29f-site.webp",
      "ff-073740731d96b518-site.webp"
    ],
    "t": [
      "Классик",
      "Белая посуда для повседневной сервировки. Круглые тарелки для каждого гостя дополняют вытянутые блюда для общего стола."
    ],
    "stories": []
  },
  "Нест": {
    "pics": [
      "955203002ee7dab4.webp",
      "e1b39c05a4e8258e.webp"
    ],
    "t": [
      "Нест",
      "Глубокие тарелки трёх размеров и соусник. Небольшие чаши подойдут для закусок, а в крупных удобно подать суп или салат."
    ],
    "stories": []
  },
  "Крафт": {
    "pics": [
      "41454373ab0a25e9.webp",
      "ff-c98298c79043a963-site.webp"
    ],
    "t": [
      "Крафт",
      "Спокойная геометрия и фактурная поверхность с мелкими вкраплениями, напоминающая натуральный камень. Помимо круглых тарелок и глубоких чаш, в коллекции есть посуда вытянутой формы для подачи закусок и небольших блюд. В оттенке «Перец» зернистая текстура становится главным визуальным акцентом."
    ],
    "stories": []
  },
  "Кои": {
    "pics": [
      "ff-72624c2718447f72-site.webp",
      "ff-e90bf4fa024c3964-site.webp"
    ],
    "t": [
      "Кои",
      "Коллекцию отличают глубокие чаши, расширяющиеся от узкого основания к широкому скругленному краю. Белый фарфор без декоративного рисунка подчеркивает пропорции и плавные переходы форм плоских и глубоких тарелок, боулов и соусников разных размеров."
    ],
    "stories": []
  }
};
window.onhashchange = render;
header();
measureHeader();
render();
