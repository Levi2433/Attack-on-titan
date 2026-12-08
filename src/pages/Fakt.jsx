import { useEffect } from "react";
import { useFadeIn } from "../hooks/useAnimations";

const ph = (color, text) => `https://placehold.co/800x300/${color}?text=${text}`;

const IMG = {
  main:    "https://i.ibb.co/n8BQzZys/image.png",
  levi:    "https://i.ibb.co/35914HCm/image.png",
  mikasa:  "https://i.ibb.co/LXKvbFyF/image.png",
  floch:   "https://i.ibb.co/QjbqjXt5/image.png",
  ackerman: "https://i.ibb.co/GffRhNvK/image.png",
  isayama: "https://i.ibb.co/5h0ZX9sm/image.png",
  reject:  "https://i.ibb.co/qMdxhx45/image.png",
  friends: "https://i.ibb.co/215wPwZq/image.png",
  inspire: "https://i.ibb.co/Fk8dN92h/image.png",
  ymir:    "https://i.ibb.co/KpHpm7k2/image.png",
  eren:    "https://i.ibb.co/d4fRzWwx/image.png",
  mikasaEnd: "https://i.ibb.co/d4ffQX6W/image.png",
  bonus1:  "https://i.ibb.co/kvJ4gFR/image.png",
  bonus2:  "https://i.ibb.co/vCPM9rLJ/image.png",
  wit:     "https://i.ibb.co/k60dZZYS/image.png",
};

const fallback = (e, c, t) => { e.target.onerror = null; e.target.src = ph(c, t); };

function Banner({ src, alt, caption }) {
  return (
    <div className="article-img-banner">
      <img
        src={src}
        onError={(e) => fallback(e, "0a1a0a/c0392b", "Attack+on+Titan")}
        alt={alt}
      />
      <div className="article-img-caption">{caption}</div>
    </div>
  );
}

const subTitle = {
  color: "var(--text)",
  fontFamily: "var(--font-display)",
  fontSize: "1rem",
  margin: "28px 0 14px",
  letterSpacing: "0.06em",
};

export default function Facts({ navigate }) {
  useFadeIn();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <div className="noise-overlay" />
      <div className="blood-splatter top-left" />

      {/* ── HEADER ── */}
      <section className="char-page-header">
        <div className="container">
          <div className="char-portrait fade-in-up">
            <img
              src={IMG.main}
              onError={(e) => fallback(e, "0a1a0a/c0392b", "Факты")}
              alt="Малоизвестные факты об Атаке Титанов"
            />
            <p className="portrait-caption">Факты, о которых знают единицы</p>
          </div>
          <div className="char-intro fade-in-up delay-1">
            <p className="breadcrumb">
              <a onClick={() => navigate("home")}>Главная</a> › Мир › Интересные факты
            </p>
            <h1>Интересные факты</h1>
            <p className="char-subtitle">Персонажи · Аккерманы · Исаяма · Эрен · Wit Studio</p>
            <p className="char-lead">
              «Атака Титанов» — история, где каждая деталь что-то значит. Здесь собраны факты, которые легко пропустить при просмотре: от роста Леви и судьбы Флоха до того, как мангу Исаямы отвергали редакции и почему Микаса сделала свой главный выбор.
            </p>
            <table className="char-meta-table">
              <tbody>
                <tr><td>Фактов на странице</td><td>15</td></tr>
                <tr><td>Автор оригинала</td><td>Хадзиме Исаяма</td></tr>
                <tr><td>Издатель манги</td><td>Kodansha (Bessatsu Shōnen Magazine)</td></tr>
                <tr><td>Студии аниме</td><td>Wit Studio (1–3 сезоны), MAPPA (финал)</td></tr>
                <tr><td>Тираж манги</td><td>100+ млн экземпляров (на конец 2019 г.)</td></tr>
                <tr><td>Предупреждение</td><td>Страница содержит спойлеры</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="char-content">
        <div className="container">
          <div className="char-main">

            {/* ── 01 ЛЕВИ ── */}
            <div className="article-section fade-in-up">
              <h2><span>01</span>Леви: «сильнейший» ростом 160 см</h2>
              <Banner src={IMG.levi} alt="Леви Аккерман" caption="Леви Аккерман · Официальный рост — 160 см" />
              <p>
                Самый сильный солдат человечества — один из самых невысоких персонажей серии. По официальным данным, <strong>рост Леви — 160 см, вес — 65 кг</strong>, а день рождения — <strong>25 декабря</strong>. Именно небольшой рост и плотное сложение делают его идеальным пользователем УПМ: меньше веса — выше манёвренность.
              </p>
              <p>
                Контраст между внешностью и боевой мощью стал одной из причин его культовости: Леви не нужны гигантские габариты, чтобы <em>превосходить Титана в бою один на один</em>.
              </p>
              <div className="mil-upm-specs">
                <div className="mil-spec-card">
                  <span className="mil-spec-icon">📏</span>
                  <span className="mil-spec-label">Рост</span>
                  <p>160 см — меньше, чем у большинства бойцов Разведкорпуса.</p>
                </div>
                <div className="mil-spec-card">
                  <span className="mil-spec-icon">⚖</span>
                  <span className="mil-spec-label">Вес</span>
                  <p>65 кг — почти вся масса это мышцы.</p>
                </div>
                <div className="mil-spec-card">
                  <span className="mil-spec-icon">🎂</span>
                  <span className="mil-spec-label">День рождения</span>
                  <p>25 декабря.</p>
                </div>
              </div>
            </div>

            {/* ── 02 МИКАСА ── */}
            <div className="article-section fade-in-up">
              <h2><span>02</span>Микаса — первая в истории 104-го выпуска</h2>
              <Banner src={IMG.mikasa} alt="Микаса Аккерман" caption="Микаса Аккерман · Лучший выпускник 104-го набора" />
              <p>
                Микаса закончила академию <strong>первой</strong>, а <strong>Райнер Браун — вторым</strong>. Для сюжета это не просто строчка в рейтинге: Райнер был воином Марли, обученным именно для такой миссии, но даже он оказался позади девушки, которая получила свой уровень благодаря крови Аккерманов.
              </p>
              <p>
                Её способности воспринимаются в мире серии как нечто исключительное — Кейт Шадис и другие инструкторы выделяли её среди всех кадетов. Но по-настоящему показательно другое: <em>при таком таланте её главная мотивация — не слава и не карьера, а один-единственный человек</em>.
              </p>
            </div>

            {/* ── 03 ФЛОХ ── */}
            <div className="article-section fade-in-up">
              <h2><span>03</span>Кто убил Флоха Фортера?</h2>
              <Banner src={IMG.floch} alt="Флох Фортер" caption="Флох Фортер · Лидер йегеристов" />
              <p>
                Флох — единственный выживший новобранец после смертельной атаки Эрвина на Звероподобного Титана и позже лидер йегеристов. Погиб он <strong>от пули Габи Браун</strong>: когда Флох пытался прострелить летающую лодку союзников, Габи выстрелила в него первой, и его снаряд ушёл мимо цели.
              </p>
              <p>
                Но это ещё не конец. Тяжело раненный, Флох <strong>зацепился за лодку и добрался с ней до Одихи</strong>. Там он втащил себя в ангар и перед Хандзи и Жаном, уже умирая, просил не уезжать: он умолял не сорвать Грохот, веря, что только так остров Парадиз останется жив.
              </p>
              <p>
                Парадокс Флоха в том, что человек, начавший как признанный трус, умер как фанатик, готовый отдать всё ради тех, кого считал своими.
              </p>
            </div>

            {/* ── 04 АККЕРМАНЫ ── */}
            <div className="article-section fade-in-up">
              <h2><span>04</span>Аккерманы — клан, созданный для войны</h2>
              <Banner src={IMG.ackerman} alt="Клан Аккерманов" caption="Аккерманы · Побочный продукт экспериментов над Титанами" />
              <p>
                <strong>Аккерманы</strong> — потомки людей, на которых отразились последствия экспериментов над силой Титанов. Они сильны физически без превращения в Титана, а в момент смертельной опасности у них <em>«пробуждается» сила</em>, сравнимая с возможностями Титана.
              </p>
              <div className="mil-members-list">
                {[
                  { name: "Пробуждение", title: "Боевая сила на пределе", desc: "В критический момент, чаще всего ради защиты дорогого человека, Аккерман получает резкий скачок силы и реакции." },
                  { name: "Головная боль", title: "Сигнал пробуждения", desc: "Микасу мучили приступы головной боли в моменты, когда Эрену угрожала опасность — внешнее проявление её родовой силы." },
                  { name: "Иммунитет", title: "Защита от Основателя", desc: "Аккерманы, как и потомки Азумабито, не подчиняются изменению памяти и контролю Основателя." },
                  { name: "Преследование", title: "Тайна клана", desc: "Королевская власть уничтожала и прятала Аккерманов, поэтому в стенах о них почти никто не знал. Кенни и Леви росли в тени этой истории." },
                  { name: "Кровь Азумабито", title: "Мать Микасы", desc: "Мать Микасы была из клана Азумабито — выходцев с Востока. Отсюда и фамилия Аккерман, и её сходство с женщинами этого рода." },
                ].map((m) => (
                  <div className="mil-member-row" key={m.name}>
                    <div className="mil-member-head">
                      <span className="mil-member-name">{m.name}</span>
                      <span className="mil-member-title">{m.title}</span>
                    </div>
                    <p className="mil-member-desc">{m.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ── 05 ИСАЯМА ── */}
            <div className="article-section fade-in-up">
              <h2><span>05</span>Исаяма: откуда он родом и как родилась идея Титанов</h2>
              <Banner src={IMG.isayama} alt="Хадзиме Исаяма" caption="Хадзиме Исаяма · Родился 29 августа 1986 года" />
              <p>
                <strong>Хадзиме Исаяма</strong> родился в <strong>Оояма, префектура Оита</strong> (юго-запад Японии, сегодня — часть города Хита). Именно этот сельский край стал фоном для его детства: небольшие городки на краю большого мира, стены, из-за которых не выбраться — такой мотив пронизывает всю серию.
              </p>
              <p>
                Идея Титанов пришла к нему после переезда в Токио. По его собственным словам в телепередаче, он увидел в интернет-кафе пьяного клиента, пугающе неспособного к нормальному общению. Мысль о существе, которое выглядит как человек, но с которым невозможно договориться, стала зерном образа Титана.
              </p>
              <p>
                В 2006 году девятнадцатилетний Исаяма создал 65-страничный ваншот «Человечество против Титанов» — прототип будущей серии.
              </p>
            </div>

            {/* ── 06 ОТКАЗЫ ── */}
            <div className="article-section fade-in-up">
              <h2><span>06</span>«Слишком уродливый рисунок»: как мангу отвергали</h2>
              <Banner src={IMG.reject} alt="Отказ редакций" caption="Редакции отвергали манго Исаямы из-за грубого стиля" />
              <p>
                Почти все редакторы, которым Исаяма показывал работу, были недовольны его <strong>«грубым» и неотёсанным стилем рисунка</strong>. Сначала он предложил ваншот в <strong>Weekly Shonen Jump</strong> издательства Shueisha, где его отвергли и посоветовали принести «настоящий Jump-проект».
              </p>
              <p>
                После этого он отправил работу на конкурс <strong>Magazine Grand Prix</strong> издательства Kodansha и получил награду <em>«Fine Work»</em>. Так серия попала в Kodansha, а с 2009 года стала выходить в ежемесячнике <strong>Bessatsu Shōnen Magazine</strong>.
              </p>
              <p>
                Сам Исаяма в интервью объяснял свою позицию так: у каждого человека свой почерк, и лучше запомниться даже «плохим» рисунком, чем раствориться среди одинаковых. Эта философия окупилась: «Атака Титанов» стала одной из самых продаваемых манг в мире.
              </p>
            </div>

            {/* ── 07 МАНГАКИ ── */}
            <div className="article-section fade-in-up">
              <h2><span>07</span>Мангаки вокруг Исаямы</h2>
              <Banner src={IMG.friends} alt="Мангаки" caption="Юсукэ Номура · Кэнтаро Миура · Blue Lock" />
              <p>
                Мангу Исаямы любят не только читатели, но и коллеги по цеху. Связей с другими авторами множество:
              </p>
              <div className="mil-battles-list">
                {[
                  { season: "Blue Lock", battle: "Юсукэ Номура", result: "Художник Blue Lock начинал карьеру ассистентом Исаямы. Позже Исаяма нарисовал для Blue Lock поздравительный арт с Исаги в своём стиле — а Номура и Исаяма сделали совместный кроссовер.", casualties: "Старая дружба превратилась в творческую традицию." },
                  { season: "Берсерк", battle: "Кэнтаро Миура", result: "Автор «Берсерка» входит в число главных графических влияний Исаямы. Особенно ему запомнились маски — в частности, маска Грифита — и их эстетика.", casualties: "Влияние прослеживается в мрачной атмосфере серии." },
                  { season: "Другие мастера", battle: "Список влияний", result: "Среди своих графических ориентиров Исаяма называл Хидэки Араи, Дзёрджи Морикаву, Кодзи Сэо, Рёдзи Минагаву, Цутому Нихэя и Макото Юкимуру.", casualties: "Каждый оставил след в динамике его кадров." },
                ].map((b, i) => (
                  <div className="mil-battle-card" key={i}>
                    <span className="mil-battle-season">{b.season}</span>
                    <div className="mil-battle-body">
                      <p className="mil-battle-name">{b.battle}</p>
                      <p className="mil-battle-result">{b.result}</p>
                      <p className="mil-battle-cas"><em>Итог:</em> {b.casualties}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ── 08 ВДОХНОВЕНИЕ ── */}
            <div className="article-section fade-in-up">
              <h2><span>08</span>Мгла, Берсерк и другие источники вдохновения</h2>
              <Banner src={IMG.inspire} alt="Источники вдохновения" caption="Мгла · Берсерк · Gamera · Muv-Luv Alternative" />
              <p>
                Исаяма не раз называл источники, из которых вырос мир «Атаки Титанов»:
              </p>
              <ul>
                <li><strong>«Мгла» (The Mist)</strong> — фильм ужасов о людях, запертых в замкнутом пространстве, за пределами которого находится необъяснимая угроза. Мотив безысходности и неведомой опасности за стеной хорошо узнаётся в серии.</li>
                <li><strong>«Берсерк» Кэнтаро Миуры</strong> — тёмная атмосфера, жестокость мира и эстетика масок.</li>
                <li><strong>«Гамера» (Gyaos)</strong> — сцены, где людей поедают заживо, он называл прямым вдохновением.</li>
                <li><strong>Muv-Luv Alternative</strong> — визуальная новелла 2006 года, которую Исаяма упоминал среди своих влияний.</li>
                <li><strong>Европейские саги и «Игра престолов»</strong> — масштаб, политика и мрачный реализм.</li>
              </ul>
            </div>

            {/* ── 09 ИМИР И МИКАСА ── */}
            <div className="article-section fade-in-up">
              <h2><span>09</span>Имир Фриц и Микаса: зеркало двух выборов</h2>
              <Banner src={IMG.ymir} alt="Имир и Микаса" caption="Имир Фриц · Микаса Аккерман · Две любви, два выбора" />
              <p>
                Имир Фриц — первая обладательница силы Титана — была рабыней и любила своего хозяина, короля Фрица, настолько, что на протяжении 2000 лет подчинялась ему даже после его смерти. Её любовь была не выбором, а цепью.
              </p>
              <p>
                Микаса — её зеркальное отражение. Она тоже любила одного человека всю жизнь, и у неё тоже была причина подчиниться судьбе. Но в решающий момент она <strong>сделала свободный выбор</strong>: остановить Эрена, даже ценой собственной боли.
              </p>
              <p>
                Увидев это в Путях, Имир поняла, что любовь может быть не только подчинением. Выбор Микасы <em>освободил Имир от вековой привязанности к королю</em>: когда Микаса убила Эрена-Основателя, Имир получила возможность отпустить свою цепь, и сила Титанов исчезла из мира.
              </p>
              <p>
                Именно поэтому Микаса выбрала спасти мир, а не остаться рядом с Эреном: её решение стало ответом, которого Имир ждала две тысячи лет.
              </p>
            </div>

            {/* ── 10 ЭРЕН ── */}
            <div className="article-section fade-in-up">
              <h2><span>10</span>Эрен: он мог стереть весь мир — и не сделал этого</h2>
              <Banner src={IMG.eren} alt="Эрен Йегер" caption="Эрен Йегер · Атакующий и Основатель" />
              <p>
                Обладая Основателем и Грохотом, Эрен был способен уничтожить <strong>всё живое</strong> за пределами Парадиза. Но он остановился: по его собственным словам, он убил около <strong>80% человечества</strong> — оставив остальных живыми.
              </p>
              <p>
                Позже, в разговоре с Арминым в Путях, выяснилось главное: Эрен <em>хотел, чтобы его остановили</em>. Ему нужно было, чтобы друзья стали «героями, победившими злодея», — и Парадиз получил шанс на жизнь. Он взял на себя роль чудовища, зная, что именно это даст друзьям силу.
              </p>
              <p>
                Эрен страдал: он видел будущее, понимал, чем всё кончится, и всё равно пошёл по этому пути. Главная трагедия серии в том, что человек, одержимый свободой, сам стал самым несвободным — рабом собственной цели.
              </p>
            </div>

            {/* ── 11 ФИНАЛ МИКАСЫ ── */}
            <div className="article-section fade-in-up">
              <h2><span>11</span>Микаса любила Эрена до конца жизни</h2>
              <Banner src={IMG.mikasaEnd} alt="Микаса у могилы Эрена" caption="Микаса · Могила Эрена под деревом на холме" />
              <p>
                Последний факт — и самый тихий. После смерти Эрена Микаса прожила долгую жизнь, но <strong>так и не перестала его любить</strong>. Она приходила к его могиле под одиноким деревом на холме и разговаривала с ним, пока не состарилась.
              </p>
              <p>
                Красный шарф — подарок Эрена, который в детстве она получила от него, — сопровождал её всю жизнь. В финальной сцене птица укрывается шарфом, словно принимая её эстафету. Любовь, не нуждавшаяся в ответе, осталась с ней до самого конца.
              </p>
            </div>

            {/* ── БОНУС ── */}
            <div className="article-section fade-in-up">
              <h2><span>★</span>Бонус: ещё три факта</h2>

              <h3 style={subTitle}>Леви обошёл главных героев в фанатском опросе</h3>
              <Banner src={IMG.bonus1} alt="Леви в опросе" caption="Леви — самый популярный персонаж по опросу Bessatsu Friend" />
              <p>
                В опросе журнала Bessatsu Friend самым любимым персонажем стал не Эрен и не Микаса, а <strong>Леви</strong>. Сам Исаяма объяснял это активностью поклонниц, а мы добавим — харизмой самого капитана.
              </p>

              <h3 style={subTitle}>Идея Титана родилась в интернет-кафе</h3>
              <Banner src={IMG.bonus2} alt="Идея Титанов" caption="Интернет-кафе · Токио · Начало идеи" />
              <p>
                Образ существа, похожего на человека, но не способного к диалогу, родился из случайной встречи в интернет-кафе. Эта же мысль легла в основу страха перед Титанами: самый жуткий враг — тот, с которым нельзя договориться.
              </p>

              <h3 style={subTitle}>Сто миллионов проданных томов</h3>
              <p>
                К декабрю 2019 года тираж «Атаки Титанов» достиг <strong>100 млн экземпляров</strong>. Для автора, чьи работы поначалу отвергали за «грубый рисунок», это достойный ответ.
              </p>
            </div>

            {/* ── WIT STUDIO ── */}
            <div className="article-section fade-in-up">
              <h2><span>★</span>Как аниматоры Wit Studio мучились на 3 сезоне</h2>
              <Banner src={IMG.wit} alt="Wit Studio" caption="Wit Studio · Три сезона «Атаки Титанов»" />
              <p>
                <strong>Wit Studio</strong> сделала три сезона аниме, но цена оказалась огромной. Сооснователь студии признавал, что первый сезон дался тяжело, а персонал «сильно страдал». К третьему сезону ситуация не улучшилась: над каждым эпизодом работали по несколько режиссёров анимации и десятки ключевых аниматоров, потому что иначе дедлайны не выдерживались.
              </p>
              <p>
                Позднее обсуждалось, что в маленькой студии (по данным 2016 года — около 34 сотрудников) просто не хватало людей, а сроки навязывал производственный комитет. После 3 сезона Wit не продолжила работу над серией, и финальный сезон передали MAPPA.
              </p>
              <p>
                Исаяма публично поблагодарил режиссёра Тэцуро Араки, Wit Studio и «корпус аниматоров» (так он называл аниматоров), даже нарисовав для них благодарственную иллюстрацию. Для людей, которые рисовали Титанов днём и ночью, это значило очень много.
              </p>
            </div>

            <div className="char-nav fade-in-up">
              <a onClick={() => navigate("home")}>Главная</a>
              <a onClick={() => navigate("military")}>Военные силы</a>
              <a onClick={() => navigate("walls")}>Три Стены</a>
              <a onClick={() => navigate("series")}>Серии аниме</a>
            </div>
          </div>

          {/* ── SIDEBAR ── */}
          <aside className="char-sidebar">
            <div className="sidebar-card fade-in-up delay-2">
              <h3>Леви — данные</h3>
              {[["Рост", "160 см"], ["Вес", "65 кг"], ["День рождения", "25 декабря"]].map(([l, v]) => (
                <div className="sidebar-stat" key={l}><span className="s-label">{l}</span><span className="s-val">{v}</span></div>
              ))}
            </div>
            <div className="sidebar-card fade-in-up delay-2">
              <h3>Хадзиме Исаяма</h3>
              {[["Родился", "29.08.1986"], ["Родина", "Оояма, Оита"], ["Дебютный ваншот", "2006, 65 стр."], ["Старт манги", "2009"], ["Издатель", "Kodansha"]].map(([l, v]) => (
                <div className="sidebar-stat" key={l}><span className="s-label">{l}</span><span className="s-val">{v}</span></div>
              ))}
            </div>
            <div className="sidebar-card fade-in-up delay-2">
              <h3>Влияния</h3>
              {[["Фильм", "Мгла"], ["Манга", "Берсерк"], ["Кайдзю", "Гамера (Gyaos)"], ["Новелла", "Muv-Luv Alt."]].map(([l, v]) => (
                <div className="sidebar-stat" key={l}><span className="s-label">{l}</span><span className="s-val">{v}</span></div>
              ))}
            </div>
            <div className="sidebar-card fade-in-up delay-3">
              <h3>Студии аниме</h3>
              {[["Сезоны 1–3", "Wit Studio"], ["Финал", "MAPPA"], ["Режиссёр (S1–3)", "Тэцуро Араки"]].map(([l, v]) => (
                <div className="sidebar-stat" key={l}><span className="s-label">{l}</span><span className="s-val">{v}</span></div>
              ))}
            </div>
            <div className="sidebar-card fade-in-up delay-3">
              <h3>Навигация</h3>
              <div className="sidebar-stat"><a onClick={() => navigate("military")} style={{ color: "var(--red-light)", textDecoration: "none", fontSize: ".85rem", cursor: "pointer" }}>Военные силы</a></div>
              <div className="sidebar-stat"><a onClick={() => navigate("walls")} style={{ color: "var(--red-light)", textDecoration: "none", fontSize: ".85rem", cursor: "pointer" }}>Три Стены</a></div>
              <div className="sidebar-stat"><a onClick={() => navigate("series")} style={{ color: "var(--red-light)", textDecoration: "none", fontSize: ".85rem", cursor: "pointer" }}>Серии аниме</a></div>
              <div className="sidebar-stat"><a onClick={() => navigate("home")} style={{ color: "var(--red-light)", textDecoration: "none", fontSize: ".85rem", cursor: "pointer" }}>Главная</a></div>
            </div>
          </aside>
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