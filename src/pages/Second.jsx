import { useEffect, useState } from "react";
import { useFadeIn } from "../hooks/useAnimations";

export default function Season2({ navigate }) {
  useFadeIn();
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [activeArc, setActiveArc] = useState("all");

  const arcs = [
    { key: "all",      label: "Все арки" },
    { key: "castle",   label: "Замок Утгард" },
    { key: "uprising", label: "Возвращение Шиганшины" },
    { key: "armored",  label: "Предатели среди нас" },
    { key: "serum",    label: "Битва за Эрена" },
  ];

  const arcColors = {
    castle:   "#1a6b4a",
    uprising: "#8e44ad",
    armored:  "#c0392b",
    serum:    "#d4ac0d",
  };
  const arcNames = {
    castle:   "Замок Утгард",
    uprising: "Тайна стен",
    armored:  "Предатели среди нас",
    serum:    "Битва за Эрена",
  };

  const episodes = [
    {
      num: 26, arc: "castle", imdb: 9.2, key_moment: false,
      title: "Звероподобный титан",
      img: "https://i.ibb.co/fY8CVq66/image.png", manga: "Гл. 34–35",
      synopsis: "После событий с Женской особью Разведкорпус обнаруживает титана внутри стены. Ханджи пытается получить ответы от пастора Ника, но безуспешно. Тем временем разведчик Майк Захариус замечает необычное нашествие титанов внутри Стены Роза. Во время боя появляется загадочный Звероподобный титан, который умеет говорить и проявляет человеческий интеллект. Он убивает Майка и забирает его устройство пространственного маневрирования. Разведчики понимают, что столкнулись с новым и крайне опасным врагом."
    },
    {
      num: 27, arc: "castle", imdb: 8.5, key_moment: false,
      title: "Я дома",
      img: "https://i.ibb.co/SwD0zKss/image.png", manga: "Гл. 35–36",
      synopsis: "Саша вспоминает своё прошлое и отношения с отцом. Она прибывает в деревню, где почти все жители уже уничтожены титанами. Рискуя жизнью, Саша спасает маленькую девочку от титана. В это же время Конни добирается до своей родной деревни Рагако и обнаруживает её полностью пустой. На крыше собственного дома он видит странного титана, который не может двигаться и будто пытается что-то сказать ему."
    },
    {
      num: 28, arc: "castle", imdb: 8.6, key_moment: true, key_label: "Замок Утгард · Ночная атака Титанов",
      title: "На юго-запад",
      img: "https://i.ibb.co/2YpbdJwB/image.png", manga: "Гл. 37–38",
      synopsis: "На юго-запад"
    },
    {
      num: 29, arc: "castle", imdb: 9.1, key_moment: true, key_label: "Юмир трансформируется · Зубастый Титан раскрыт",
      title: "Солдат",
      img: "https://i.ibb.co/VYpWwsvR/image.png", manga: "Гл. 38–39",
      synopsis: "Титаны начинают штурм замка Утгард. Солдаты отчаянно защищаются, но постепенно теряют позиции. Во время боя Райнер замечает странные способности Имир. Когда ситуация становится безнадёжной, Имир неожиданно превращается в титана и вступает в бой, раскрывая свою главную тайну."
    },
    {
      num: 30, arc: "castle", imdb: 9.1, key_moment: false,
      title: "История",
      img: "https://i.ibb.co/svmc6CZT/image.png", manga: "Гл. 39–40",
      synopsis: "Раскрывается прошлое Имир и Кристы Ленц. Мы узнаём, что настоящее имя Кристы — Хистория Рейсс. Имир рассказывает о своей тяжёлой судьбе и причинах, по которым она так привязалась к Хистории. В настоящем времени Имир героически сражается против титанов, защищая друзей."
    },
    {
      num: 31, arc: "uprising", imdb: 9.8, key_moment: false, key_label: "ШОКИРУЮЩЕЕ ПРИЗНАНИЕ...",
      title: "Воин",
      img: "https://i.ibb.co/hJCX3Zp6/image.png", manga: "Гл. 40–41",
      synopsis: "Один из самых шокирующих эпизодов всего аниме. На стене Райнер внезапно признаётся Эрену, что именно он является Бронированным титаном, а Бертольд — Колоссальным титаном. Сначала Эрен не верит ему, но вскоре оба действительно превращаются в титанов. Райнер и Бертольд похищают Эрена и Имир. Мир героев буквально переворачивается."
    },
    {
      num: 32, arc: "armored", imdb: 9.6, key_moment: true, key_label: "Эрен против Бронированного Титана · Первая большая битва",
      title: "Ближний бой",
      img: "https://i.ibb.co/GQmwqJdL/image.png", manga: "Гл. 42",
      synopsis: "Эрен вступает в жестокую схватку с Райнером. Используя приёмы рукопашного боя, которым его обучала Энни, он получает преимущество над Бронированным титаном. Однако Бертольд помогает Райнеру, и в итоге Эрен оказывается захваченным."
    },
    {
      num: 33, arc: "armored", imdb: 8.4, key_moment: true,  key_label: "Погоня Разведкорпуса · Раскол личности Райнера",
      title: "Преследователи",
      img: "https://i.ibb.co/4wgTFZty/image.png", manga: "Гл. 42–43",
      synopsis: "Разведкорпус начинает погоню за Райнером и Бертольдом. Эрен приходит в сознание и пытается понять мотивы своих бывших друзей. Выясняется, что Райнер страдает от серьёзного психологического раскола личности из-за двойной жизни внутри стен."
    },
    {
      num: 34, arc: "armored", imdb: 8.6, key_moment: false,
      title: "Раскрытие",
      img: "https://i.ibb.co/xKHYdRMK/image.png", manga: "Гл. 43–44",
      synopsis: "Во время пути через Лес гигантских деревьев Эрен требует от Райнера и Бертольда объяснений. Те рассказывают лишь часть правды. Имир начинает понимать, что за пределами стен существует гораздо более сложный мир, чем она предполагала. Тем временем Разведкорпус всё ближе подбирается к похитителям."
    },
    {
      num: 35, arc: "serum", imdb: 9, key_moment: true, key_label:  "Прошлое Имир · Выбор между Хисторией и свободой",
      title: "Дети",
      img: "https://i.ibb.co/JRw300sK/image.png", manga: "Гл. 44–45",
      synopsis: "Показывается прошлое Имир и её связь с Хисторией. Имир решает добровольно сотрудничать с Райнером и Бертольдом, но только при условии, что Хистория будет в безопасности. Разведчики наконец находят след похитителей и начинают решающую операцию по спасению Эрена."
    },
    {
      num: 36, arc: "serum", imdb: 9.6, key_moment: false, key_label: "Эрвин ведёт атаку · Потеря руки",
      title: "Атака",
      img: "https://i.ibb.co/WW9m0ngM/image.png", manga: "Гл. 45–46",
      synopsis: "Эрвин Смит организует безумную атаку на титанов ради спасения Эрена. Во время операции он теряет руку, но продолжает командовать. Эрен освобождён, однако на пути появляется тот самый титан, который много лет назад съел его мать. Прошлое снова настигает главного героя."
    },
    {
      num: 37, arc: "serum", imdb: 9.7, key_moment: true, key_label: "Координата пробуждается · Эрен управляет Титанами",
      title: "Крик",
      img: "https://i.ibb.co/wHmZzR3/image.png", manga: "Гл. 46–47",
      synopsis: "Финал сезона. После гибели Ханнеса Эрен приходит в отчаяние. В этот момент у него неожиданно пробуждается загадочная способность — «Координата». По его приказу титаны начинают атаковать другого титана и затем устремляются за Райнером и Бертольдом. Разведчики понимают, что сила Эрена гораздо важнее, чем они думали. Также раскрывается страшная правда: жители деревни Рагако были превращены в титанов. Сезон заканчивается намёком на ещё более грандиозные тайны мира за стенами."
    },
    
  ];

  const visibleEps = activeArc === "all" ? episodes : episodes.filter(e => e.arc === activeArc);

  const banners = [
   {
  label: "Признание Райнера · Серия 31 · «Воин»",
  img: "https://i.ibb.co/4R1bT6j3/image.png",
  desc: "Шесть слов, изменивших весь сюжет. Райнер спокойно признаётся Эрену, что он — Бронированный Титан, а Бертольд — Колоссальный. Без пафоса, без злодейского монолога, почти как человек, уставший нести свою ношу. Один из самых шокирующих поворотов в истории аниме."
},
{
  label: "Трансформация Имир · Челюстной Титан · Серия 29",
  img: "https://i.ibb.co/3mKHxssq/image.png",
  desc: "В осаждённом замке Утгард Имир раскрывает свою главную тайну. Чтобы спасти Кристу и остальных, она превращается в Титана прямо на глазах у товарищей. Это момент, когда зрители впервые понимают, насколько далеко Имир готова зайти ради человека, которого любит."
},
{
  label: "Первое появление Звероподобного Титана · Серия 26",
  img: "https://i.ibb.co/y2jDNcS/image.png",
  desc: "Гигантская обезьяноподобная фигура появляется среди титанов и мгновенно нарушает все известные правила. Он разговаривает, проявляет интеллект и с пугающим интересом наблюдает за людьми. С этого момента становится ясно: человечество столкнулось с угрозой совершенно нового уровня."
},
{
  label: "Координата · Эрен управляет Титанами · Серия 37 · «Крик»",
  img: "https://i.ibb.co/Fk23pGGV/image.png",
  desc: "После гибели Ханнеса Эрен в отчаянии наносит удар Титану-улыбке. Неожиданно окружающие титаны подчиняются его воле и атакуют врага. Никто не понимает, что произошло, включая самого Эрена. Так впервые раскрывается сила Координаты — способность управлять титанами."
},
{
  label: "Микаса и шарф · Серия 37 · «Крик» · IMDb 9.7",
  img: "https://i.ibb.co/C5Jkt0pV/image.png",
  desc: "Один из самых эмоциональных моментов сезона. После потери Ханнеса Микаса благодарит Эрена за то, что много лет назад он подарил ей дом и смысл жить. Воспоминание о красном шарфе связывает их прошлое и настоящее, превращая простую вещь в символ всей их истории."
}
  ];

  const arcDetails = [
    {
      key: "castle", ep: "26–30", color: "#1a6b4a", title: "Замок Утгард", tagline: "Ночь, которая всё изменила",
      img: "https://i.ibb.co/V0j2yFBt/image.png",
      full: "Второй сезон начинается без паузы — прямо с последствий финала первого. Трост спасён, Энни в кристалле, но вопросов больше, чем ответов. 104-й корпус разослан патрулировать стены. Конни Шпрингер возвращается в родную деревню — и обнаруживает, что жители исчезли, а вместо них — Чистые Титаны.",
      full2: "Замок Утгард. Отряд Хандзи укрывается внутри. Впервые в серии Титаны атакуют ночью — это нарушает всё, что было известно об их поведении. Осада нарастает. Ресурсы иссякают. И тогда Юмир принимает решение.",
      full3: "Трансформация Юмир в Замке Утгард — один из самых эмоционально точных моментов сезона. Не миссия, не приказ — просто Криста была бы мертва иначе. Это открытие меняет всё: теперь в отряде ещё один Носитель, и он действовал из любви.",
      key_scenes: [
        "Исчезновение жителей деревни Конни — Серия 26",
        "Ночная атака на Замок Утгард — Серия 28",
        "Трансформация Юмир — Серия 29",
        "История Хистории Рейсс — Серия 30",
      ]
    },
    {
      key: "uprising", ep: "31", color: "#8e44ad", title: "Тайна Стен", tagline: "Прошлое не исчезает — оно ждёт",
      img: "https://i.ibb.co/S771s8dX/image.png",
      full: "Один эпизод — флэшбек в тренировочный лагерь. Энни учит Эрена приёмам рукопашного боя. Берольт и Райнер смотрят. Три человека, которые уже несут в себе тайну — и тренируются с теми, кого будут предавать.",
      full2: "Эта короткая арка — не экшн. Это диссонанс. Наблюдать за тем, как они смеются, тренируются, заботятся — зная теперь, кем они окажутся. Именно здесь рождается трагедия Сезона 2: предатели были людьми.",
      full3: "Исаяма намеренно поставил эти флэшбеки перед признанием — чтобы максимизировать эмоциональный удар. Сначала ты вспоминаешь их живыми. Потом слышишь признание.",
      key_scenes: [
        "Флэшбек: Энни тренирует Эрена — Серия 31",
        "Берольт и Райнер в тренировочном лагере — двойственность личности",
        "Диалог Армина с Берольтом — последний момент до правды",
      ]
    },
    {
      key: "armored", ep: "32–34", color: "#c0392b", title: "Предатели среди нас", tagline: "Я — Бронированный Титан",
      img: "https://i.ibb.co/HL9Px23b/image.png",
      full: "31-я серия — один из высших рейтинговых эпизодов в истории аниме на IMDb. Райнер произносит признание буднично, стоя на крыше рядом с Эреном. Не как злодей — как человек, которому надоело притворяться. Эта апатия ужаснее любой ярости.",
      full2: "Немедленная трансформация. Бронированный против Атакующего. Колоссальный против всего. Эрен проигрывает — его берут в плен. Разведкорпус начинает погоню. Первая битва Титанов-носителей, где обе стороны — бывшие товарищи.",
     
      key_scenes: [
        "Признание Райнера и Берольта — Серия 31 · IMDb 9.5",
        "Первый бой Атакующего vs Бронированного — Серия 32",
        "Погоня Разведкорпуса через лес — Серия 33",
        
      ]
    },
    {
      key: "serum", ep: "35-37", color: "#d4ac0d", title: "Битва за Эрена", tagline: "Координата пробуждается",
      img: "https://i.ibb.co/F4841JW1/image.png",
      
      full2: "Бертольт забирает Кристу и Имир. Юмир уходит по своей воле — её выбор непонятен до конца сезона. Ханнес встречает Титана, убившего Карлу — и погибает. Эрен в ярости бьёт Чистого — и внезапно все Чистые поворачиваются к Бронированному.",
      full3: "Координата — способность управлять Чистыми Титанами — проявляется впервые. Райнер и Бертольт в панике отступают: если враг освоит Координату — их миссия провалена.",
      key_scenes: [
        "Первое появление Звероподобного Титана — Серия 26 · Зик Йегер",
        "Эрен применяет бросок Энни — Серия 32",
        "Гибель Ханнеса — Серия 37",
        "Первое проявление Координаты — Серия 37",
        "Шарф Микасы · Финал — Серия 37 · IMDb 9.6",
      ]
    },
  ];

  const chars = [
    { name: "Эрен Йегер",       img: "https://i.ibb.co/pBM8qn4F/Eren-Jaeger-29-character-image-29.webp",          role: "Носитель Атакующего Титана · Координата",            status: "жив",           alive: true },
    { name: "Микаса Аккерман",  img: "https://i.ibb.co/k2s09z7j/Mikasa-Ackermann-29-character-image-29.webp",    role: "Клан Аккерман · Лучший солдат",                     status: "жива",          alive: true },
    { name: "Армин Арлерт",     img: "https://i.ibb.co/JW5bMxhw/Armin-Arlelt-29-character-image-29.webp",         role: "Стратег · первым вычислил Бронированного",          status: "жив",           alive: true },
    { name: "Леви Аккерман",    img: "https://i.ibb.co/gCJqNZn/thumb-1920-375291.jpg",                            role: "Капитан · атака на суставы Бронированного",         status: "жив",           alive: true },
    { name: "Хандзи Зоэ",       img: "https://i.ibb.co/HLp3LZp3/b5-RZTKj-400x400.jpg",            role: "Учёный · разработала взрывное оружие",              status: "жива",          alive: true },
    { name: "Эрвин Смит",       img: "https://i.ibb.co/4Rv4X5F2/i-thought-erwin-was-armoured-titan-v0-gvfqfoi088vc1.webp", role: "Командор · стратегическое преследование",  status: "жив",           alive: true },
    { name: "Конни Шпрингер",   img: "https://i.ibb.co/Vpx4R6jg/image.png",                          role: "Разведчик · деревня Конни, исчезновение жителей",   status: "жив",           alive: true },
    { name: "Хистория Рейсс",   img: "https://i.ibb.co/qL02SQpn/738b4710b912c8fcc3ceb61cc7588545d688d53f8b95-16-9.webp", role: "Настоящие имя раскрыто · будущий королева",      status: "жива",          alive: true },
    { name: "Имир",             img: "https://i.ibb.co/DHGrWGJb/f439350fccde19b3745a5d8014b67407.jpg",            role: "Зубастый Титан · ушла с Берольтом добровольно",     status: "захвачена",     alive: true },
    { name: "Райнер Браун",     img: "https://i.ibb.co/zTFrsw55/Reiner-Braun.webp",                               role: "Бронированный Титан · Воин Марлии · предал",        status: "отступил",      alive: true },
    { name: "Берольт Гувер",    img: "https://i.ibb.co/fV6NDKTm/Bertholdt-Hoover-29-character-image-29.webp",    role: "Колоссальный Титан · Воин Марлии · предал",         status: "отступил",      alive: true },
    { name: "Зик Йегер",        img: "https://i.ibb.co/N2hyx1B4/Zeke-Jaeger-29-character-image.webp",             role: "Звероподобный Титан · первое появление",            status: "отступил",      alive: true },
    { name: "Саша Браус",       img: "https://i.ibb.co/mVLV5vNv/Keith-gives-Sasha-s-assessment.webp",            role: "Разведчик · лук и стрелы в бою с Титанами",         status: "жива",          alive: true },
    { name: "Жан Кирштайн",     img: "https://i.ibb.co/3YY9W01y/image.png",         role: "Разведчик · первая миссия в открытом поле",         status: "жив",           alive: true },
  ];

  const dead = [
    { name: "Ханнес",         img: "https://i.ibb.co/992Fhhhc/Hannes-29-character-image.webp",       how: "Съеден Чистым Титаном — тем самым, что убил Карлу · Серия 39", who: "Офицер гарнизона · друг семьи Йегер · смерть запустила Координату" },
    { name: "Гергер",        img: "https://i.ibb.co/n8kCRZ2m/image.png",               how: "Погиб при обороне Замка Утгард · Серия 28",                     who: "Опытный разведчик · защищал стены замка до конца" },
    { name: "Нанаба",        img: "https://i.ibb.co/SDrqKRBR/image.png",               how: "Погибла при обороне Замка Утгард · Серия 28",                   who: "Разведчик · гибель открыла масштаб угрозы ночных Титанов" },
    
    { name: "Мик Закариас",  img: "https://i.ibb.co/5x8VSzZv/image.png",               how: "Его убили обычные чистые титаны по приказу Звероподобного Титана · Серия 26",                  who: "Мик Закариас был вторым по силе солдатом человечества после Леви Аккермана" },
  ];

  return (
    <>
      <div className="noise-overlay" />
      <div className="blood-splatter top-left" />

      {/* HERO */}
      <section style={{ position: "relative", overflow: "hidden", minHeight: "80vh", display: "flex", alignItems: "center", background: "#050505" }}>
        <img
          src="https://i.ibb.co/LDJkwCnZ/image.png"
          alt="Season 2"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.75 }}
          onError={e => { e.target.style.display = "none"; }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(5,5,5,0.98) 0%, rgba(5,5,5,0.4) 40%)" }} />
        <div className="container" style={{ position: "relative", zIndex: 1, paddingTop: "100px", paddingBottom: "60px" }}>
          <p className="breadcrumb" style={{ marginBottom: "16px" }}>
            <a onClick={() => navigate("home")}>Главная</a> › Сезоны › Сезон 2
          </p>
          <div style={{ maxWidth: "640px" }}>
            <div style={{ display: "inline-block", background: "rgba(192,57,43,0.2)", border: "1px solid rgba(192,57,43,0.5)", color: "var(--red)", fontFamily: "var(--font-display)", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", padding: "6px 14px", marginBottom: "20px" }}>
              Wit Studio · 2017 · 12 серий
            </div>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.2rem,5vw,4rem)", color: "var(--text)", lineHeight: 1.05, marginBottom: "12px" }}>
              СЕЗОН 2<br /><span style={{ color: "var(--red)", fontSize: "0.65em" }}>Shingeki no Kyojin</span>
            </h1>
            <p style={{ fontSize: "1.05rem", color: "var(--text-dim)", lineHeight: 1.8, marginBottom: "28px" }}>
              Самый короткий — и самый плотный сезон серии. <strong>12 серий без единой лишней.</strong> Предатели раскрыты. Координата пробудилась. Мир за стенами больше не кажется спасением.
            </p>
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
              {[["IMDb", "9.1/10"], ["MyAnimeList", "8.85/10"], ["Rotten Tomatoes", "100%"], ["Серий", "12"], ["Томов манги", "9–13"], ["Студия", "Wit Studio"]].map(([l, v]) => (
                <div key={l} style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 900, color: "var(--red)", lineHeight: 1 }}>{v}</div>
                  <div style={{ fontSize: "0.65rem", color: "var(--text-dim)", letterSpacing: "0.08em", textTransform: "uppercase", marginTop: "4px", fontFamily: "var(--font-display)" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="char-content" style={{ paddingTop: "60px" }}>
        <div className="container">
          <div className="char-main">

            {/* 01 ОБЗОР */}
            <div className="article-section fade-in-up">
              <h2><span>01</span>Что это такое и почему это стало прорывом</h2>
              <p>Второй сезон вышел <strong>1 апреля 2017 года</strong> — спустя почти четыре года после первого. Ожидание накопилось. Взрыв был соответствующим. Всего 12 серий — но по плотности событий на минуту экранного времени сезон 2 превосходит большинство полных сезонов. Охватывает <em>главы 34–50</em> манги.</p>
              <div className="mil-upm-specs" style={{ marginTop: "20px" }}>
                {[
                  { icon: "📅", label: "Дата выхода",      desc: "1 апр. — 17 июня 2017. Трансляция MBS, TBS. Международно — Crunchyroll и Funimation. Каждая серия выходила в горячих обсуждениях." },
                  { icon: "🎬", label: "12 серий вместо 25", desc: "Решение Wit Studio выпустить короткий сезон высочайшего качества. Критики поначалу сомневались. После финала — никаких сомнений." },
                  { icon: "🎵", label: "«Shinzou wo Sasageyo»", desc: "Открывающая тема сезона 2 стала не менее культовой, чем «Guren no Yumiya». Слова о жертве сердца в контексте предательства Райнера звучат иначе." },
                  { icon: "📚", label: "Манга: томы 9–13",   desc: "Арки Замка Утгард и Битвы за Эрена — главы 34–50. Адаптация максимально точная, с минимальными изменениями порядка." },
                ].map(s => (
                  <div className="mil-spec-card" key={s.label}>
                    <span className="mil-spec-icon">{s.icon}</span>
                    <span className="mil-spec-label">{s.label}</span>
                    <p>{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="article-section fade-in-up">
  <h2>
    <span>02</span>Второй сезон
  </h2>

  <p>
    <strong>Второй сезон «Атаки титанов»</strong> продолжает события сразу после
    битвы с Женской особью титана. Разведкорпус узнаёт шокирующую правду —
    внутри стен скрываются титаны. Это открытие становится началом новых
    загадок, ведь никто не понимает, кто построил стены и почему в них
    находятся огромные существа. Одновременно человечество сталкивается с новой
    угрозой, когда появляются титаны внутри
    <strong> Стены Роза </strong>, хотя никаких разрушений в стенах обнаружено не
    было.
  </p>

  <p>
    Разведкорпус под командованием
    <strong> Эрвина Смита </strong>,
    <strong> Ханджи Зоэ </strong> и
    <strong> Леви Аккермана </strong>
    отправляется на поиски причины вторжения. Солдаты разделяются на несколько
    отрядов, чтобы проверить деревни и найти место прорыва. Однако чем дальше
    они продвигаются, тем больше понимают, что происходящее невозможно
    объяснить обычными законами.
  </p>

  <p>
    В это же время впервые появляется загадочный
    <strong> Звероподобный титан </strong>. Он отличается от остальных тем, что
    умеет говорить, мыслить и даже управлять обычными титанами. Его появление
    показывает, что среди титанов существуют гораздо более опасные и разумные
    противники, чем предполагалось раньше.
  </p>

  <p>
    Одной из центральных линий сезона становится история
    <strong> Имир </strong> и
    <strong> Хистории Рейсс </strong>. Во время нападения титанов на замок
    <strong> Утгард </strong> Имир раскрывает свою тайну и превращается в титана,
    чтобы защитить своих друзей. Благодаря этому зрители впервые понимают, что
    людей, способных превращаться в титанов, гораздо больше, чем считалось
    ранее.
  </p>

  <p>
    Самым неожиданным моментом сезона становится признание
    <strong> Райнера Брауна </strong>. Практически без предупреждения он сообщает
    Эрену, что именно он является
    <strong> Бронированным титаном </strong>, а
    <strong> Бертольд Гувер </strong> — тем самым
    <strong> Колоссальным титаном </strong>, который разрушил стены в самом
    начале истории. Это откровение считается одним из самых известных сюжетных
    поворотов во всём аниме.
  </p>

  <p>
    После раскрытия своей личности Райнер и Бертольд похищают
    <strong> Эрена Йегера </strong>, надеясь вернуть его вместе с силой
    титана. Разведкорпус немедленно начинает операцию по спасению своего
    товарища. Между солдатами и воинами разворачивается масштабное сражение,
    во время которого каждый герой вынужден сделать тяжёлый выбор.
  </p>

  <p>
    Важную роль в этих событиях играет
    <strong> Имир </strong>, которая принимает решение добровольно уйти вместе с
    Райнером и Бертольдом, чтобы дать Хистории шанс жить свободной жизнью.
    Их отношения становятся одной из самых эмоциональных линий второго сезона,
    а сама Имир окончательно раскрывает свой характер и мотивы.
  </p>

  <p>
    Во время финальной битвы появляется
    <strong> Улыбающийся титан </strong>, убивший мать Эрена много лет назад.
    В отчаянной ситуации Эрен неожиданно пробуждает загадочную способность,
    позволяющую управлять другими титанами. Именно эта сила помогает
    Разведкорпусу спастись и заставляет Райнера с Бертольдом понять, что Эрен
    обладает куда более важной силой, чем они ожидали.
  </p>

  <p>
    Финал сезона оставляет множество новых вопросов. Зрители узнают, что
    титаны могут быть людьми, появляются намёки на существование внешнего
    мира, а личность Звероподобного титана остаётся загадкой. История выходит
    далеко за пределы простой борьбы за выживание и постепенно превращается в
    масштабную тайну о происхождении титанов и истинной истории человечества.
  </p>

  <p>
    <strong>Второй сезон</strong> значительно расширяет вселенную «Атаки
    титанов», раскрывает личности главных противников, отвечает на некоторые
    вопросы первого сезона и одновременно создаёт ещё больше загадок. Именно он
    становится важным мостом между событиями первых серий и грандиозными
    открытиями, которые ждут героев в третьем сезоне. 
  </p>
</div>

            {/* 02 КЛЮЧЕВЫЕ БАННЕРЫ */}
            <div className="article-section fade-in-up">
              <h2><span>03</span>Ключевые сцены сезона</h2>
              {banners.map((b, i) => (
                <div key={i} className="article-img-banner">
                  <img
                    src={b.img} alt={b.label}
                    style={{ width: "100%", height: "400px", objectFit: "cover", display: "block", filter: "brightness(0.8)" }}
                    onError={e => { e.target.onerror = null; e.target.src = `https://placehold.co/800x360/0a0a0a/c0392b?text=Scene+${i + 1}`; }}
                  />
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent, rgba(0,0,0,0.92))", padding: "50px 28px 24px" }}>
                    <p style={{ fontFamily: "var(--font-display)", fontSize: "0.62rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--red)", marginBottom: "8px" }}>{b.label}</p>
                    <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.88)", lineHeight: 1.7, margin: 0, maxWidth: "680px" }}>{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* 03 АРКИ */}
            <div className="article-section fade-in-up">
              <h2><span>04</span>Сюжетные арки: полный разбор</h2>
              {arcDetails.map(arc => (
                <div key={arc.key} style={{ marginBottom: "3rem" }}>
                  <div style={{ position: "relative", overflow: "hidden", marginBottom: "1.2rem" }}>
                    <img
                      src={arc.img} alt={arc.title}
                      style={{ width: "100%", height: "360px", objectFit: "cover", display: "block", filter: "brightness(0.35)" }}
                      onError={e => { e.target.onerror = null; e.target.src = `https://placehold.co/800x260/0a0a0a/c0392b?text=${encodeURIComponent(arc.title)}`; }}
                    />
                    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "30px 24px 20px", background: "linear-gradient(transparent, rgba(0,0,0,0.82))" }}>
                      <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "6px", flexWrap: "wrap" }}>
                        <span style={{ background: arc.color, color: "#fff", fontFamily: "var(--font-display)", fontSize: "0.55rem", letterSpacing: "0.14em", textTransform: "uppercase", padding: "3px 10px" }}>Серии {arc.ep}</span>
                        <span style={{ fontFamily: "var(--font-display)", fontSize: "0.6rem", color: "rgba(255,255,255,0.5)", letterSpacing: "0.1em" }}>{arc.tagline}</span>
                      </div>
                      <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", color: "#fff", margin: 0 }}>{arc.title}</h3>
                    </div>
                  </div>
                  <div style={{ borderLeft: `3px solid ${arc.color}`, paddingLeft: "1.2rem", marginBottom: "1rem" }}>
                    <p style={{ fontSize: "0.88rem", lineHeight: 1.8, color: "var(--text-dim)", margin: "0 0 0.8rem" }}>{arc.full}</p>
                    <p style={{ fontSize: "0.88rem", lineHeight: 1.8, color: "var(--text-dim)", margin: "0 0 0.8rem" }}>{arc.full2}</p>
                    <p style={{ fontSize: "0.88rem", lineHeight: 1.8, color: "var(--text-dim)", margin: 0 }}>{arc.full3}</p>
                  </div>
                  <div style={{ background: "rgba(255,255,255,0.025)", border: `1px solid ${arc.color}25`, padding: "1rem 1.2rem" }}>
                    <p style={{ fontFamily: "var(--font-display)", fontSize: "0.62rem", letterSpacing: "0.14em", textTransform: "uppercase", color: arc.color, marginBottom: "0.8rem" }}>🔑 Ключевые моменты арки</p>
                    {arc.key_scenes.map((ks, i) => (
                      <div key={i} style={{ display: "flex", gap: "8px", marginBottom: "6px", alignItems: "flex-start" }}>
                        <span style={{ color: arc.color, fontSize: "0.6rem", flexShrink: 0, marginTop: "5px" }}>◆</span>
                        <p style={{ fontSize: "0.82rem", color: "var(--text-dim)", lineHeight: 1.6, margin: 0 }}>{ks}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* 04 ВСЕ 15 ЭПИЗОДОВ */}
            <div className="article-section fade-in-up">
              <h2><span>05</span>Все 12 серий: синопсис и рейтинги</h2>

              {/* Фильтр */}
              <div style={{ display: "flex", gap: "2px", marginBottom: "20px", flexWrap: "wrap" }}>
                {arcs.map(a => (
                  <button key={a.key} onClick={() => setActiveArc(a.key)} style={{
                    fontFamily: "var(--font-display)", fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase",
                    padding: "8px 16px", border: "1px solid",
                    borderColor: activeArc === a.key ? "var(--red)" : "var(--border2)",
                    background: activeArc === a.key ? "rgba(192,57,43,0.15)" : "transparent",
                    color: activeArc === a.key ? "var(--red)" : "var(--text-dim)",
                    cursor: "pointer", transition: "all 0.2s",
                  }}>{a.label}</button>
                ))}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
                {visibleEps.map(ep => (
                  <div key={ep.num} style={{
                    background: "var(--bg2)", border: "1px solid var(--border)",
                    borderLeft: `2px solid ${ep.key_moment ? "var(--red)" : arcColors[ep.arc]}`,
                    overflow: "hidden",
                  }}>
                    <div className="article-img-banner">
                      <img
                        src={ep.img} alt={ep.title}
                        style={{ width: "100%", height: "410px", minHeight: "10px", objectFit: "cover", display: "block", filter: "brightness(0.7)" }}
                        onError={e => { e.target.onerror = null; e.target.src = `https://placehold.co/120x90/0a0a0a/333?text=${ep.num}`; }}
                      />
                      <div style={{ padding: "22px 16px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                        <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "10px", flexWrap: "wrap" }}>
                          <span style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 900, color: arcColors[ep.arc], lineHeight: 1, minWidth: "28px" }}>
                            {String(ep.num).padStart(2, "0")}
                          </span>
                          <span style={{ background: arcColors[ep.arc], color: "#fff", fontFamily: "var(--font-display)", fontSize: "0.5rem", letterSpacing: "0.1em", textTransform: "uppercase", padding: "2px 6px" }}>
                            {arcNames[ep.arc]}
                          </span>
                          <span style={{ background: "rgba(245,197,24,0.12)", border: "1px solid rgba(245,197,24,0.3)", color: "#f5c518", fontFamily: "var(--font-display)", fontSize: "0.58rem", padding: "2px 7px" }}>
                            ⭐ {ep.imdb}
                          </span>
                          <span style={{ fontSize: "0.58rem", color: "var(--text-faint)", fontFamily: "var(--font-display)" }}>{ep.manga}</span>
                          {ep.key_moment && (
                            <span style={{ background: "rgba(192,57,43,0.25)", border: "1px solid rgba(192,57,43,0.5)", color: "#ff7070", fontFamily: "var(--font-display)", fontSize: "0.52rem", padding: "2px 8px", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                              🔑 {ep.key_label}
                            </span>
                          )}
                        </div>
                        <strong style={{ fontFamily: "var(--font-display)", fontSize: "0.82rem", color: "var(--text)", display: "block", marginBottom: "5px", lineHeight: 1.3 }}>{ep.title}</strong>
                        <p style={{ fontSize: "0.78rem", color: "var(--text-dim)", lineHeight: 1.65, margin: 0 }}>{ep.synopsis}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 05 ПЕРСОНАЖИ */}
            <div className="article-section fade-in-up">
              <h2><span>06</span>Главные персонажи второго сезона</h2>
              <p>Все ключевые участники событий — в их статусе на конец второго сезона.</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: "8px", marginTop: "16px" }}>
                {chars.map(c => (
                  <div key={c.name} style={{ background: "var(--bg2)", border: "1px solid var(--border)", overflow: "hidden" }}>
                    <img
                      src={c.img} alt={c.name}
                      style={{ width: "100%", height: "160px", objectFit: "cover", objectPosition: "top", display: "block" }}
                      onError={e => { e.target.onerror = null; e.target.src = `https://placehold.co/140x160/0a0a0a/555?text=${c.name[0]}`; }}
                    />
                    <div style={{ padding: "8px 10px" }}>
                      <p style={{ fontFamily: "var(--font-display)", fontSize: "0.72rem", fontWeight: 700, color: "var(--text)", margin: "0 0 3px", lineHeight: 1.2 }}>{c.name}</p>
                      <p style={{ fontSize: "0.66rem", color: "var(--text-faint)", lineHeight: 1.4, margin: "0 0 5px" }}>{c.role}</p>
                      <span style={{
                        fontFamily: "var(--font-display)", fontSize: "0.55rem", letterSpacing: "0.1em", textTransform: "uppercase",
                        color: c.status === "жив" || c.status === "жива" ? "#27ae60" : c.status === "захвачена" ? "#e67e22" : "#c0392b",
                        background: c.status === "жив" || c.status === "жива" ? "rgba(39,174,96,0.15)" : c.status === "захвачена" ? "rgba(230,126,34,0.15)" : "rgba(192,57,43,0.15)",
                        border: `1px solid ${c.status === "жив" || c.status === "жива" ? "rgba(39,174,96,0.3)" : c.status === "захвачена" ? "rgba(230,126,34,0.3)" : "rgba(192,57,43,0.3)"}`,
                        padding: "1px 6px",
                      }}>
                        {c.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 06 ПОГИБШИЕ */}
            <div className="article-section fade-in-up">
              <h2><span>07</span>Погибшие во втором сезоне</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "2px", marginBottom: "24px" }}>
                {[
                  { num: "~200+", label: "Солдат в преследовании", sub: "Убиты Звероподобным Титаном и Бронированным" },
                  { num: "~100+", label: "Жителей деревни Конни",   sub: "Превращены в Чистых Титанов — тела не найдены" },
                  { num: "4",     label: "Именных персонажей",       sub: "Ханнес, Гельгар, Наннаба, Мобlit" },
                ].map(s => (
                  <div key={s.num} style={{ background: "var(--bg2)", border: "1px solid var(--border)", padding: "18px", textAlign: "center" }}>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 900, color: "var(--red)", lineHeight: 1 }}>{s.num}</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--text)", marginTop: "6px", fontFamily: "var(--font-display)" }}>{s.label}</div>
                    <div style={{ fontSize: "0.65rem", color: "var(--text-faint)", marginTop: "4px" }}>{s.sub}</div>
                  </div>
                ))}
              </div>
              <p style={{ color: "var(--text-dim)", fontSize: "0.88rem", lineHeight: 1.8, marginBottom: "20px" }}>
                <strong>Гибель Ханнеса</strong> — самая эмоционально тяжёлая потеря сезона. Он выжил там, где должен был погибнуть в Серии 2 первого сезона. Его смерть именно от того же Титана, который убил Карлу — сознательное решение Исаямы замкнуть этот круг.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(170px,1fr))", gap: "8px" }}>
                {dead.map(d => (
                  <div key={d.name} style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderTop: "3px solid #8b0000", overflow: "hidden" }}>
                    <div style={{ position: "relative" }}>
                      <img
                        src={d.img} alt={d.name}
                        style={{ width: "100%", height: "140px", objectFit: "cover", objectPosition: "top", display: "block", filter: "grayscale(60%) brightness(0.7)" }}
                        onError={e => { e.target.onerror = null; e.target.src = `https://placehold.co/170x140/0a0a0a/555?text=${d.name[0]}`; }}
                      />
                      <div style={{ position: "absolute", top: "6px", right: "6px", background: "rgba(139,0,0,0.85)", color: "#fff", fontFamily: "var(--font-display)", fontSize: "0.5rem", letterSpacing: "0.1em", textTransform: "uppercase", padding: "2px 6px" }}>
                        ПОГИБ
                      </div>
                    </div>
                    <div style={{ padding: "8px 10px" }}>
                      <p style={{ fontFamily: "var(--font-display)", fontSize: "0.72rem", fontWeight: 700, color: "var(--text)", margin: "0 0 4px", lineHeight: 1.2 }}>{d.name}</p>
                      <p style={{ fontSize: "0.63rem", color: "rgba(192,57,43,0.8)", lineHeight: 1.4, margin: "0 0 4px" }}>{d.how}</p>
                      <p style={{ fontSize: "0.62rem", color: "var(--text-faint)", lineHeight: 1.4, margin: 0 }}>{d.who}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 07 РЕАКЦИЯ */}
            <div className="article-section fade-in-up">
              <h2><span>08</span>Реакция фанатов и критиков</h2>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2px", marginBottom: "20px" }}>
                {[
                  {
                    label: "За что хвалили", color: "#27ae60", items: [
                      "Признание Райнера — лучшая сцена раскрытия в истории аниме по версии MAL",
                      "12 серий без единого проходного эпизода — максимальная плотность",
                      "Rotten Tomatoes: 100% — первый аниме-сезон с таким рейтингом на платформе",
                      "Финал — Серия 40 — 9.6 на IMDb, один из высших рейтингов для аниме",
                      "Характеризация Райнера и Берольта: предатели как трагедия, а не злодейство",
                    ]
                  },
                  {
                    label: "За что критиковали", color: "#c0392b", items: [
                      "Всего 12 серий — фанаты ожидали больше после четырёхлетнего перерыва",
                      "История Юмир раскрыта не полностью — многие вопросы остались",
                      "Темп первых 3 серий показался медленным после финала С1",
                      "Координата — слишком внезапно для тех, кто не читал мангу",
                      "Финал опять открытый — ещё одно долгое ожидание сезона 3",
                    ]
                  },
                ].map(col => (
                  <div key={col.label} style={{ background: "var(--bg2)", padding: "18px 20px", borderTop: `3px solid ${col.color}` }}>
                    <p style={{ fontFamily: "var(--font-display)", fontSize: "0.65rem", letterSpacing: "0.14em", textTransform: "uppercase", color: col.color, marginBottom: "12px" }}>{col.label}</p>
                    {col.items.map((item, i) => (
                      <div key={i} style={{ display: "flex", gap: "8px", marginBottom: "8px", alignItems: "flex-start" }}>
                        <span style={{ color: col.color, fontSize: "0.6rem", flexShrink: 0, marginTop: "4px" }}>◆</span>
                        <p style={{ fontSize: "0.8rem", color: "var(--text-dim)", lineHeight: 1.6, margin: 0 }}>{item}</p>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* 08 ИСАЯМА */}
            <div className="article-section fade-in-up">
              <h2><span>09</span>Исаяма об адаптации</h2>
              <div className="mil-members-list">
                {[
                  { name: "«Признание Райнера — самая сложная сцена для написания»", desc: "«Я долго думал, как именно это должно звучать. Если он говорит это как злодей — вся трагедия исчезает. Он должен говорить это как уставший человек. Wit Studio поняли это идеально»." },
                  { name: "Гибель Ханнеса: замкнуть круг", desc: "«Когда Ханнес выжил в Серии 2, я уже знал, как он умрёт. Тот же Титан, та же сцена — но теперь Ханнес сражается. Это важно: он не сбежал во второй раз. Он попытался»." },
                  { name: "Координата: «Я боялся, что это выглядит как deus ex machina»", desc: "«Координата должна появиться вовремя — не слишком рано, не слишком поздно. И зритель должен понять: это не магия, это биология. Wit дали правильный визуальный акцент»." },
                  { name: "«12 серий — правильное решение»", desc: "«Я бы предпочёл 25. Но Wit Studio выбрали качество вместо количества. Оглядываясь назад — они были правы»." },
                ].map(f => (
                  <div className="mil-member-row" key={f.name}>
                    <div className="mil-member-head"><span className="mil-member-name">{f.name}</span></div>
                    <p className="mil-member-desc">{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 09 ФАКТЫ */}
            <div className="article-section fade-in-up">
              <h2><span>10</span>Факты о втором сезоне</h2>
              <div className="mil-upm-specs">
                {[
                  { icon: "📈", label: "Рекорд Crunchyroll",      desc: "Серия 31 (признание Райнера) установила новый рекорд единовременных просмотров на Crunchyroll — побив рекорды первого сезона." },
                  { icon: "🌍", label: "100% на Rotten Tomatoes", desc: "Первый аниме-сезон, получивший 100% на RT от критиков. Сезон 1 имел 95%." },
                  { icon: "🎙️", label: "Реакция-видео: феномен",   desc: "Признание Райнера в Серии 32 породило лавину reaction videos. Суммарно эти видео набрали сотни миллионов просмотров." },
                  { icon: "🏆", label: "9.6 на IMDb · Серия 40",   desc: "Финал второго сезона — один из высших рейтингов аниме-эпизодов в истории платформы." },
                  { icon: "🎬", label: "Без анимационных отступлений", desc: "Wit Studio не использовали анимационные флэшбеки для экономии бюджета — каждый кадр новый. Редкость для 12-серийного сезона." },
                  { icon: "📊", label: "Продажи Blu-ray · рекорд",  desc: "Blu-ray второго сезона стал самым продаваемым аниме Blu-ray в Японии в первую неделю продаж в 2017 году." },
                ].map(s => (
                  <div className="mil-spec-card" key={s.label}>
                    <span className="mil-spec-icon">{s.icon}</span>
                    <span className="mil-spec-label">{s.label}</span>
                    <p>{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="char-nav fade-in-up">
              <a onClick={() => navigate("home")}>Главная</a>
              <a onClick={() => navigate("eren")}>Эрен Йегер</a>
              <a onClick={() => navigate("levi")}>Леви</a>
              <a onClick={() => navigate("manga")}>Манга</a>
            </div>
          </div>

          {/* SIDEBAR */}
          <aside className="char-sidebar">
            <div className="sidebar-card fade-in-up delay-2">
              <h3>Сезон 2 · Данные</h3>
              {[
                ["Дата выхода", "1 апр. 2017"],
                ["Студия",      "Wit Studio"],
                ["Режиссёр",    "Тэцуро Арки"],
                ["Серий",       "12"],
                ["Манга",       "Гл. 34–50"],
                ["Томов манги", "9–13"],
                ["IMDb",        "9.0/10"],
                ["MAL",         "8.85/10"],
                ["RT",          "100%"]
              ].map(([l, v]) => (
                <div className="sidebar-stat" key={l}><span className="s-label">{l}</span><span className="s-val">{v}</span></div>
              ))}
            </div>
            <div className="sidebar-card fade-in-up delay-2">
              <h3>Топ серий IMDb</h3>
              {[
                ["Серия 37", "9.7 · Финал · Шарф Микасы"],
                ["Серия 31", " 9.8 · Признание Райнера"],
                ["Серия 32", "9.6 · Эрен vs Бронированный"],
                ["Серия 26", "9.2 · Звероподобный Титан"],
                ["Серия 33", "9.6 · Первый бой Титанов"],
                ["Серия 37", "9.7 · Координата · Ханнес"],
                ["Серия 29", "9.1 · Замок Утгард · Юмир"],
                ["Серия 33", "8.4 · Погоня за Эреном"],
              ].map(([l, v]) => (
                <div className="sidebar-stat" key={l}><span className="s-label">{l}</span><span className="s-val" style={{ fontSize: "0.7rem" }}>{v}</span></div>
              ))}
            </div>
            <div className="sidebar-card fade-in-up delay-3">
              <h3>Потери сезона</h3>
              {[
                ["Ханнес",       "Офицер гарнизона"],
                ["Гергер",      "Разведчик · Утгард"],
                ["Нанаба",      "Разведчик · Утгард"],
                ["Мик Закариас",      "Разведчик · Звероподобного Титана"],
                
                ["Деревня Конни","~100 жителей"],
                ["Солдаты",      "150+ в погоне"],
              ].map(([l, v]) => (
                <div className="sidebar-stat" key={l}><span className="s-label">{l}</span><span className="s-val" style={{ fontSize: "0.7rem" }}>{v}</span></div>
              ))}
            </div>
            <div className="sidebar-card fade-in-up delay-3">
              <h3>Навигация</h3>
              {[
                ["eren",     "→ Эрен Йегер"],
                ["levi",     "→ Леви Аккерман"],
                ["mikasa",   "→ Микаса"],
                ["military", "→ Военные силы"],
                ["home",     "← Главная"],
              ].map(([p, l]) => (
                <div className="sidebar-stat" key={p}>
                  <a onClick={() => navigate(p)} style={{ color: "var(--red-light)", textDecoration: "none", fontSize: ".85rem", cursor: "pointer" }}>{l}</a>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* FOOTER QUOTE */}
      <div style={{ background: "var(--bg2)", borderTop: "1px solid var(--border2)", padding: "56px 0", textAlign: "center" }}>
        <div className="container">
          <p style={{ fontFamily: "var(--font-display)", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--red)", marginBottom: "20px" }}>
            Райнер Браун · На стене · Серия 31
          </p>
          <blockquote style={{ fontSize: "clamp(1.1rem,2.5vw,1.65rem)", fontStyle: "italic", fontWeight: 300, color: "var(--text)", lineHeight: 1.8, maxWidth: "800px", margin: "0 auto 24px", position: "relative" }}>
            <span style={{ position: "absolute", top: "-20px", left: "-8px", fontSize: "6rem", color: "var(--red-dark)", opacity: 0.18, lineHeight: 1, fontFamily: "Georgia,serif" }}>"</span>
            Послушай, Эрен. Я — Бронированный Титан.
            <strong style={{ color: "var(--red)", fontStyle: "normal" }}> А он — Колоссальный.</strong>
          </blockquote>
          <p style={{ fontFamily: "var(--font-display)", fontSize: "0.75rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--red)" }}>
            — Райнер Браун · Слова, изменившие всё
          </p>
        </div>
      </div>

      <footer className="site-footer">
        <div className="container">
          <p>⚔ Attack on Titan Wiki · Фан-проект · Shingeki no Kyojin © Hajime Isayama</p>
        </div>
      </footer>
    </>
  );
}