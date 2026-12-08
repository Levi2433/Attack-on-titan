import { useState, useEffect } from "react";
import { useFadeIn, useWallParallax } from "../hooks/useAnimations";


// ── Rasm importlari ──────────────────────────────────────────
import attackVideo from "../assets/img/video/attack.mp4";
import erenImg      from "../assets/img/Eren_Jaeger_29_character_image.webp";
import mikasaImg    from "../assets/img/Mikasa_Ackermann_29_character_image.webp";
import arminImg     from "../assets/img/Armin_Arlelt_29_character_image_29.webp";
import leviImg      from "../assets/img/Levi_Ackermann_29_character_image_29.webp";
import erwinImg     from "../assets/img/Erwin_Smith_29_character_image.webp";
import hangeImg     from "../assets/img/xangi.webp";
import jeanImg      from "../assets/img/jean.webp";
import sashaImg     from "../assets/img/sasha.webp";
import connieImg    from "../assets/img/ed0539e509cba1abbf0201fadcb77449.jpg";
import rainerImg    from "../assets/img/reiner.webp";
import bertholdImg  from "../assets/img/berthol2.jpg";
import annieImg     from "../assets/img/enni.webp";
import zikImg       from "../assets/img/zik2.webp";
import pikImg       from "../assets/img/Pieck_Finger_29_character_image.webp";
import porkoImg     from "../assets/img/Porco_Galliard_29_character_image.webp";
import imirFritzImg from "../assets/img/Ymir_Fritz_29_character_image.webp";
import imirImg      from "../assets/img/Ymir_29_character_image.webp";
import hammerImg    from "../assets/img/titan2.jpg";
import flock        from '../assets/img/Floch_Forster_29_character_image_291.webp'
import historiaimg    from "../assets/img/Historia_Reiss.webp";
import grishaImg    from "../assets/img/Grisha_Jaeger_29_character_image_29.webp" 
import kennyImg    from "../assets/img/Kenny_Ackermann_29_character_image_29.webp" 
import falkoImg    from "../assets/img/Falco_Grice_29_character_image_29.webp" 
import gabiImg     from "../assets/img/Gabi_Braun_29_character_image_2.webp"
import karlaImg     from "../assets/img/Carla_Jaeger_29_character_image_29.webp"
import piksisImg    from "../assets/img/piksis.jpg"
import fritzImg     from "../assets/img/Fritz_29_character_image_29.webp"
import KitImg     from "../assets/img/Keith_Sadies_29_character_image_29.webp"
import TeoImg   from "../assets/img/teo.webp"
import YelenaImg   from "../assets/img/yelena.png"
import WillyImg from "../assets/img/willy.jpg"

 

const characters = [
  { href: "eren",     img: erenImg,      name: "Эрен Йегер",        role: "Разведкорпус · Носитель Атакующего Титана",                          tags: ["survey", "shifter", "paradis"] },
  { href: "mikasa",   img: mikasaImg,    name: "Микаса Аккерман",   role: "Разведкорпус · Лучший солдат выпуска",                               tags: ["survey", "akkerman", "paradis"] },
  { href: "armin",    img: arminImg,     name: "Армин Арлерт",      role: "Разведкорпус · Стратег",                                             tags: ["survey", "commander", "shifter","paradis"] },
  { href: "levi",     img: leviImg,      name: "Леви Аккерман",     role: "Разведкорпус · Капитан",                                             tags: ["survey", "akkerman","paradis"] },
  { href: "erwin",    img: erwinImg,     name: "Эрвин Смит",        role: "Разведкорпус · Командующий",                                         tags: ["survey", "commander","paradis"] },
  { href: "hange",    img: hangeImg,     name: "Хандзи Зоэ",        role: "Разведкорпус · Исследователь / Командующий",                         tags: ["survey", "commander","paradis"] },
  { href: "jean",     img: jeanImg,      name: "Жан Кирштейн",      role: "Разведкорпус · Умный опытный солдат",                                tags: ["survey", "paradis"] },
  { href: "sasha",    img: sashaImg,     name: "Саша Браус",        role: "Разведкорпус · 104-й выпуск · «Картофельная девочка»",               tags: ["survey","paradis"] },
  { href: "connie",   img: connieImg,    name: "Конни Шпрингер",    role: "Разведкорпус · 104-й выпуск · Солдат из Рагако",                     tags: ["survey","paradis"] },
  { href: "rainer",   img: rainerImg,    name: "Райнер Браун",      role: "Воин Марлии · Носитель Бронированного Титана · 104-й выпуск",        tags: ["survey", "marley", "shifter"] },
  { href: "berthold", img: bertholdImg,  name: "Бертольдт Гувер",   role: "Воин Марлии · Носитель Колоссального Титана · 104-й выпуск",        tags: ["survey", "marley", "shifter"] },
  { href: "annie",    img: annieImg,     name: "Анни Леонхарт",     role: "Военная полиция / Воин Марлии · Носительница Женского Титана",       tags: ["marley", "shifter"] },
  { href: "zik",      img: zikImg,       name: "Зик Йегер",         role: "Воин Марлии · Звероподобный Титан",                                  tags: ["marley", "commander", "shifter"] },
  { href: "pik",      img: pikImg,       name: "Пик Фингер",        role: "Воин Марлии · Повозочный Титан",                                     tags: ["marley", "shifter"] },
  { href: "porko",    img: porkoImg,     name: "Порко Гальярд",     role: "Воин Марлии · Носитель Зубастого Титана",                            tags: ["marley", "shifter"] },
  { href: "imir",     img: imirFritzImg, name: "Имир Фриц",         role: "Основательница рода · Мать Титанов · Пленница Путей",                tags: [ "shifter"] },
  { href: "imer",     img: imirImg,      name: "Имир",              role: "Имир — Кадет 104-го корпуса · Зубастый Титан",                       tags: ["survey", "paradis", "shifter"] },
  { href: "hummer",   img: hammerImg,    name: "Титан Молот Войны", role: "Оружие семьи Тайбер · Мастер структурного созидания",                tags: [ "marley", "shifter"] },
  { href: "flock",     img: flock,      name: "Флок",     role: "Разведкорпус · Солдат",                                             tags: ["survey","paradis"] },
  { href: "historia",     img: historiaimg,      name: "Хистория",        role: "Разведкорпус · Королева",                          tags: ["survey","paradis"] },
  { href: "grisha",     img: grishaImg,      name: "Гриша Йегер",        role: "Отец Эрена · Носитель Атакующего Титана",                          tags: ["shifter"] },
  { href: "kenny",     img: kennyImg,      name: "Кенни Аккерман",        role: "Отец Эрена · Носитель Атакующего Титана",                     tags: [   "akkerman","paradis"]     },
  { href: "falko",     img: falkoImg,      name: "Фалько",        role: "Марли · Носитель Зубастого Титана",                          tags: ["marley", "shifter"] },
  { href: "gabi",     img: gabiImg,      name: "Габи",        role: "Кандидат-Воин → Воин Марлии",                          tags: ["marley" ] },
  { href: "karla",     img: karlaImg,      name: "Карла",        role: "Мать Эрена · Жена Гриши · Женщина, смерть которой изменила мир",                          tags: ["paradis" ] },
  { href: "piksis",     img: piksisImg,      name: "Пиксис",        role: "Командующий Южным Гарнизоном · Стена Мария · Кавалер ордена воинской доблести",                          tags: ["paradis" ,"commander" ], },
  { href: "fritz",     img: fritzImg,      name: "Карл Фриц",        role: "145-й Король Эльдии · Титан Основатель · Архитектор Парадиз",                          tags: ["paradis", "shifter"  ], },
  { href: "kit",     img: KitImg,      name: "Кит Шадис",        role: "Директор Военной академии · Бывший командующий Разведкорпуса",                          tags: ["paradis", "commander"  ], },
  { href: "magat",     img: TeoImg,      name: "Тео Магат",        role: "Генерал Марлейской армии · Командующий боевых операций",                          tags: ["paradis", "commander"  ], },
  { href: "yelena",     img: YelenaImg,      name: "Елена",        role: "Марлейский офицер · Апостол Зика · Архитектор катастрофы",                          tags: ["marley" ] },
  { href: "willy",     img: WillyImg,      name: "Вилли Тайбер",        role: "Война-господин Марлеи · Наследник Империи Тайбер · Человек, который возжигал войну",                          tags: ["marley" ] },
];

const filters = [
  { label: "Все",          value: "all" },
  { label: "Разведкорпус", value: "survey" },
  { label: "Командиры",    value: "commander" },
  { label: "Титаны",       value: "shifter" },
  { label: "Марли",        value: "marley" },
  { label: "Акерманы",        value: "akkerman" },
  { label: "Парадиз",          value: "paradis" },
];

export default function Home({ navigate }) {
  const [activeFilter, setActiveFilter] = useState("all");
  useFadeIn();
  useWallParallax();

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const visible = characters.filter(
    (c) => activeFilter === "all" || c.tags.includes(activeFilter)
  );

  return (
    <>
      <div className="noise-overlay" />
      <div className="blood-splatter top-left" />
      <div className="blood-splatter bottom-right" />

      {/* ── HERO ─────────────────────────────────────────────── */}
     <section className="hero">
  {/* Background Video */}
  <video
  className="hero-video"
  src={attackVideo}
  autoPlay
  loop
  playsInline
  
/>

  {/* Dark Overlay */}
  <div className="hero-overlay"></div>

  {/* Hero Content */}
  <div className="hero-content">
    <p className="hero-pre fade-in-up delay-1">
      Shingeki no Kyojin
    </p>

    <h1 className="hero-title fade-in-up delay-2">
      <span className="title-main">ATTACK</span>
      <span className="title-sub">ON TITAN</span>
    </h1>

    <div className="hero-divider fade-in-up delay-3">
      <span />
        <span className="diamond">◆</span>
        <span />
      </div>

      <p className="hero-tagline fade-in-up delay-4">
        Вики-энциклопедия
      </p>
    </div>

  <div className="scroll-hint">↓</div>
</section>

      {/* ── ABOUT ────────────────────────────────────────────── */}
      <section className="about-section">
        <div className="container">
          <div className="section-header">
            <span className="section-num">01</span>
            <h2>О произведении</h2>
            <div className="section-line" />
          </div>
          <div className="about-grid">
            <div className="about-text fade-in-up">
              <p>
                <strong>«Атака на титанов»</strong> (<em>進撃の巨人, Shingeki no Kyojin</em>) — манга Хадзимэ Исаяма, публиковавшаяся с 2009 по 2021 год. Аниме-адаптация студии Wit Studio (впоследствии MAPPA) стала одной из самых обсуждаемых в истории жанра.
              </p>
              <p>
                Действие разворачивается в мире, где человечество укрылось за гигантскими стенами — <strong>Марией</strong>, <strong>Розой</strong> и <strong>Шиной</strong> — спасаясь от Титанов: огромных гуманоидных существ, пожирающих людей. Когда в стену Марию врывается Колоссальный Титан, молодой Эрен Йегер клянётся уничтожить всех Титанов до единого.
              </p>
              <p>
                История охватывает темы <em>свободы, цикла ненависти, политики власти</em> и морального выбора, превращаясь из истории выживания в масштабную трагедию.
              </p>
            </div>
            <div className="about-stats fade-in-up delay-2">
              {[
                { num: "139", label: "Глав манги" },
                { num: "4",   label: "Сезона аниме" },
                { num: "89",  label: "Серий аниме" },
                { num: "2009",label: "Год выхода" },
              ].map((s) => (
                <div className="stat-card" key={s.label}>
                  <span className="stat-num">{s.num}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>  
      </section>

      {/* ── QUICK NAV ────────────────────────────────────────── */}
      <section className="about-section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="filter-bar fade-in-up">
            <button className="filter-btn" onClick={() => navigate("series")}> Серии аниме</button>
            <button className="filter-btn" onClick={() => navigate("walls")}> Три Стены</button>
            <button className="filter-btn" onClick={() => navigate("military")}> Военные силы</button>
          </div>
        </div>
      </section>

      {/* ── CHARACTERS ───────────────────────────────────────── */}
      <section className="characters-section">
        <div className="container">
          <div className="section-header">
            <span className="section-num">02</span>
            <h2>Персонажи</h2>
            <div className="section-line" />
          </div>
          <div className="filter-bar fade-in-up">
            {filters.map((f) => (
              <button
                key={f.value}
                className={`filter-btn${activeFilter === f.value ? " active" : ""}`}
                onClick={() => setActiveFilter(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <p className="char-counter">
            Показано: {visible.length} из {characters.length} персонажей
          </p>
        </div>

        <div className="cards-grid">
          {visible.map((c, i) => (
            <div
              key={c.href}
              className="char-card fade-in-up visible"
              style={{ transitionDelay: `${(i % 6) * 0.08}s` }}
              onClick={() => navigate(c.href)}
            >
              <div className="card-image-wrap">
                <img
                  src={c.img}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://placehold.co/400x500/1a0a0a/c0392b?text=${encodeURIComponent(c.name)}`;
                  }}
                  alt={c.name}
                  loading="lazy"
                />
                <div className="card-overlay">
                  <span className="card-cta">Подробнее →</span>
                </div>
              </div>
              <div className="card-body">
                <h3 className="card-name">{c.name}</h3>
                <p className="card-role">{c.role}</p>
              </div>
              <div className="card-glow" />
            </div>
          ))}
        </div>
      </section>

      {/* ── QUOTE ────────────────────────────────────────────── */}
      <section className="quote-section">
        <div className="container">
          <blockquote className="big-quote fade-in-up">
            <p>«Если ты потеряешь волю к борьбе — ты уже мёртв.»</p>
            <cite>— Эрвин Смит</cite>
          </blockquote>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <p>⚔ Attack on Titan Wiki · Фан-проект · Shingeki no Kyojin © Hajime Isayama</p>
        </div>
      </footer>
    </>
  );
}