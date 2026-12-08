import { useState, useEffect } from "react";
import { useFadeIn } from "../hooks/useAnimations";

// src  — Google Drive (…/preview) или YouTube embed (https://www.youtube.com/embed/ID).
//        Если пусто, в окне показывается «Видео скоро появится».
// views — только подтверждённые данные. Если null, строка с просмотрами не показывается.
//        Актуальные цифры лучше проверить на официальных видео YouTube.
const openings = [
  {
    season: 1,
    num: "Сезон 1 · Опенинг 1",
    title: "Guren no Yumiya — «Алый лук и стрела»",
    artist: "Linked Horizon",
    author: "Автор и вокал: Revo (Linked Horizon)",
    year: "2013",
    views: null,
    eps: "Серии 1–13",
    img: "https://i.ibb.co/4nSKBWc1/image.png",
    src: "https://www.youtube.com/embed/8OkpRK2_gVs?si=xJ7IDn7LVattX2uD",
    desc: "Легендарный первый опенинг, с которого началась слава аниме. Мощный оркестровый рок с хором и немецкими вокальными вставками звучит как гимн человечества, загнанного за стены. Сингл вышел 10 июля 2013 года и дебютировал на первом месте в Billboard Japan Hot 100, а позже получил двойную платину RIAJ. Песня исполнялась на новогоднем шоу Kōhaku Uta Gassen на NHK и вышла далеко за пределы аниме-аудитории.",
  },
  {
    season: 1,
    num: "Сезон 1 · Опенинг 2",
    title: "Jiyuu no Tsubasa — «Крылья свободы»",
    artist: "Linked Horizon",
    author: "Автор и вокал: Revo (Linked Horizon)",
    year: "2013",
    views: null,
    eps: "Серии 14–25",
    img: "https://i.ibb.co/7dG6Kw12/image.png",
    src: "https://www.youtube.com/embed/PbWFpzi8C94?si=V3A2E9pdp6HnDyhP",
    desc: "Второй опенинг первого сезона, более светлый и величественный. В нём слышно стремление к свободе, символом которой стали «Крылья свободы» Разведкорпуса. Песня вышла на одном сингле с Guren no Yumiya — «Jiyuu e no Shingeki» (10 июля 2013 года). Хор и струнные создают ощущение эпического похода.",
  },
  {
    season: 2,
    num: "Сезон 2 · Опенинг",
    title: "Shinzou wo Sasageyo! — «Посвятите сердца!»",
    artist: "Linked Horizon",
    author: "Автор и вокал: Revo (Linked Horizon)",
    year: "2017",
    views: "211 млн просмотров на YouTube",
    eps: "Серии 26–37",
    img: "https://i.ibb.co/7dj4Y9hs/image.png",
    src: "https://www.youtube.com/embed/CID-sYQNCew?si=X9fFgYKqy2sAGW3C",
    desc: "Пожалуй, самый узнаваемый опенинг всей франшизы. Название — боевой клич и салют Разведкорпуса: правая рука к сердцу. Трек быстрый, агрессивный и торжественный одновременно, с церковным хором и маршевым ритмом. Видео набрало 100 млн просмотров ещё в декабре 2020 года, а песня преодолела отметку в 100 млн прослушиваний на Spotify.",
  },
  {
    season: 3,
    num: "Сезон 3 · Часть 1 · Опенинг",
    title: "Red Swan — «Красный лебедь»",
    artist: "Yoshiki feat. HYDE",
    author: "Композитор: Yoshiki (X Japan) · Вокал: HYDE",
    year: "2018",
    views: null,
    eps: "Серии 38–49",
    img: "https://i.ibb.co/MD9RSPnX/image.png",
    src: "https://www.youtube.com/embed/swwUoExDIng?si=4o6wiOs2iA1yLArG",
    desc: "Совместная работа Йосики (X Japan) и Хайдо (L'Arc-en-Ciel). Мрачная, трагичная баллада с мощным фортепиано и надрывным вокалом идеально подходит сезону предательств и политических интриг. Резкий контраст с прежними маршевыми опенингами: здесь больше боли и обречённости.",
  },
  {
    season: 3,
    num: "Сезон 3 · Часть 2 · Опенинг",
    title: "Shoukei to Shikabane no Michi — «Путь почестей и мёртвых тел»",
    artist: "Linked Horizon",
    author: "Автор и вокал: Revo (Linked Horizon)",
    year: "2019",
    views: null,
    eps: "Серии 50–59",
    img: "https://i.ibb.co/nq3XxfNN/image.png",
    src: "https://www.youtube.com/embed/jhYg5NrN-r8?si=Ifh3Fz7PMoyytkdD",
    desc: "Возвращение Linked Horizon в кульминации третьего сезона. Грандиозная композиция с оркестром и хором сопровождает финальные сражения: битву за Шиганшину и раскрытие правды в подвале Эрена. Трек звучит как реквием по павшим и торжественный марш победителей одновременно.",
  },
  {
    season: 4,
    num: "Сезон 4 · Часть 1 · Опенинг",
    title: "My War — «Моя война»",
    artist: "Shinsei Kamattechan",
    author: "Исполнитель: Shinsei Kamattechan",
    year: "2020",
    views: null,
    eps: "Серии 60–75",
    img: "https://i.ibb.co/0yV3qBbY/image.png",
    src: "https://www.youtube.com/embed/VK8PKIiAbrM?si=8GrnjgmXvKiSySVV",
    desc: "Опенинг Final Season, которую выпустила студия MAPPA. Резкий, нервный рок с хриплым вокалом отражает смену перспективы: теперь мы видим войну глазами Марлии. Визуал опенинга — разрушенные города и солдаты на фронте — задаёт мрачный и безысходный тон финального сезона.",
  },
  {
    season: 4,
    num: "Сезон 4 · Часть 2 · Опенинг",
    title: "The Rumbling — «Дрожь земли»",
    artist: "SiM",
    author: "Исполнитель: SiM (вокал — MAH)",
    year: "2022",
    views: "80+ млн просмотров клипа на YouTube",
    eps: "Серии 76–87",
    img: "https://i.ibb.co/tw7fLWt3/image.png",
    src: "https://www.youtube.com/embed/2S4qGKmzBJE?si=PBmWkM_R32ndGP-B",
    desc: "Тяжёлый, агрессивный трек группы SiM, посвящённый Гулу Земли — шествию Колоссальных Титанов. Песня целиком написана на английском языке. Релиз состоялся 7 февраля 2022 года, трек занял первое место в американском Billboard Hard Rock Chart, а к концу 2022 года опенинг стал самым просматриваемым аниме-опенингом на YouTube.",
  },
  {
    season: 4,
    num: "Сезон 4 · Финальные главы · Опенинг",
    title: "Saigo no Kyojin — «Последний Титан»",
    artist: "Linked Horizon",
    author: "Автор и вокал: Revo (Linked Horizon)",
    year: "2023",
    views: null,
    eps: "Серии 88 и далее",
    img: "https://i.ibb.co/V0hSK5YY/image.png",
    src: "https://www.youtube.com/embed/d6qCbdXqsOs?si=EkZBu_hWCnoEEe2P",
    desc: "Восьмой и последний опенинг аниме, заменивший The Rumbling с 88-й серии. Linked Horizon, подарившие сериалу три главных опенинга, возвращаются в финальных главах истории. Торжественное, трагичное звучание подводит итог пути Эрена и всей франшизы.",
  },
];

const filters = [
  { key: 0, label: "Все" },
  { key: 1, label: "Сезон 1" },
  { key: 2, label: "Сезон 2" },
  { key: 3, label: "Сезон 3" },
  { key: 4, label: "Сезон 4" },
];

export default function Soundtrack({ navigate }) {
  useFadeIn();
  const [activeOp, setActiveOp] = useState(null);
  const [filter, setFilter] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    document.body.style.overflow = activeOp !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeOp]);

  const visible = openings
    .map((op, i) => ({ ...op, idx: i }))
    .filter((op) => filter === 0 || op.season === filter);

  const current = activeOp !== null ? openings[activeOp] : null;

  return (
    <>
      <div className="noise-overlay" />
      <div className="blood-splatter top-left" />

      {current && (
        <div className="ep-modal-overlay" onClick={() => setActiveOp(null)}>
          <div className="ep-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="ep-modal-close"
              onClick={() => setActiveOp(null)}
            >
              ✕
            </button>
            <div className="ep-modal-video">
              {current.src ? (
                <>
                  {/* <iframe
                  src={current.src}
                  title={current.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                /> */}

                  <iframe
                    width="560"
                    height="315"
                    src={current.src}
                    title={current.title}
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allowfullscreen
                  ></iframe>
                </>
              ) : (
                <p className="ep-modal-desc">Видео скоро появится</p>
              )}
            </div>
            <div className="ep-modal-info">
              <span className="ep-num">
                {current.num} · {current.eps}
              </span>
              <h2 className="ep-modal-title">{current.title}</h2>
              <span className="ep-num">
                {current.author} · {current.year}
              </span>
              {current.views && (
                <span className="ep-num">▶ {current.views}</span>
              )}
              <p className="ep-modal-desc">{current.desc}</p>
            </div>
          </div>
        </div>
      )}

      <div className="episodes-page container">
        <div className="episodes-header fade-in-up">
          <p className="breadcrumb">
            <a onClick={() => navigate("home")}>Главная</a> › Саундтреки
          </p>
          <span className="ep-season-tag">Опенинги · 4 сезона · 8 треков</span>
          <h1>Опенинги Attack on Titan</h1>
          <p className="ep-synopsis">
            Музыка в «Атаке титанов» — это отдельный персонаж. Каждый опенинг
            задаёт тон своего сезона: от военных маршей Linked Horizon до
            мрачного рока финальной части. Выбирайте сезон, открывайте трек и
            слушайте прямо на сайте.
          </p>
        </div>

        <div className="season-nav fade-in-up">
          {filters.map((f) => (
            <a
              key={f.key}
              className={filter === f.key ? "active" : ""}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </a>
          ))}
        </div>

        <div className="ep-cards-grid" style={{ marginTop: "40px" }}>
          {visible.map((op) => (
            <div
              key={op.idx}
              className="ep-card fade-in-up"
              onClick={() => setActiveOp(op.idx)}
            >
              <div className="ep-card-thumb">
                <img
                  src={op.img}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://placehold.co/480x270/1a0808/c0392b?text=${encodeURIComponent(op.artist)}`;
                  }}
                  alt={op.title}
                />
                <div className="ep-card-hover">
                  <span className="ep-card-play">▶ Слушать</span>
                </div>
              </div>
              <div className="ep-card-body">
                <span className="ep-num">{op.num}</span>
                <p className="ep-card-title">{op.title}</p>
                <p className="ep-card-desc">
                  {op.artist} · {op.year} · {op.eps}
                  {op.views ? ` · ${op.views}` : ""}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="season-nav fade-in-up" style={{ marginTop: "48px" }}>
          <a onClick={() => navigate("home")}>Главная</a>
          <a onClick={() => navigate("series")}>Все сезоны</a>
        </div>
      </div>

      <footer className="site-footer" style={{ marginTop: "60px" }}>
        <div className="container">
          <p>
            ⚔ Attack on Titan Wiki · Фан-проект · Shingeki no Kyojin © Hajime
            Isayama
          </p>
        </div>
      </footer>
    </>
  );
}
