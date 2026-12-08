import { useEffect } from "react";
import { useFadeIn } from "../hooks/useAnimations";

export default function Eldians({ navigate }) {
  useFadeIn();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const timeline = [
    {
      year: "~2000 лет назад",
      title: "Имир Фриц — первая эльдийка",
      color: "#8e44ad",
      img: "https://i.ibb.co/DHGrWGJb/f439350fccde19b3745a5d8014b67407.jpg",
      desc: "Рабыня без имени и без права голоса. Освободив случайно загадочное существо из ямы со светящимися корнями (Источник всех Титанов), Имир получила нечеловеческую силу — Силу Титана. Она стала первым человеком, способным превращаться в гигантское существо. Король Фриц, её хозяин, использовал эту силу для завоеваний — так родилась Эльдийская Империя."
    },
    {
      year: "~1850–2000 лет назад",
      title: "Эльдийская Империя — эпоха завоеваний",
      color: "#c0392b",
      img: "https://i.ibb.co/N2hyx1B4/Zeke-Jaeger-29-character-image.webp",
      desc: "После смерти Имир её сила раскололась на Девять Титанов и унаследовалась через потомков. Эльдийцы создали величайшую империю в истории мира, покоряя другие народы силой Титанов. Армии Чистых Титанов сжигали города, уничтожали государства. Эльдийцы правили почти всем известным миром на протяжении столетий, наводя ужас на каждый соседний народ."
    },
    {
      year: "~145 лет назад",
      title: "Война Великих Титанов и раскол",
      color: "#d4ac0d",
      img: "https://i.ibb.co/4Rv4X5F2/i-thought-erwin-was-armoured-titan-v0-gvfqfoi088vc1.webp",
      desc: "Внутренние конфликты за обладание Девятью Титанами привели к гражданским войнам внутри самой Эльдийской Империи. Один из таких конфликтов — легендарная Война Великих Титанов — почти полностью уничтожила государство изнутри. Этим воспользовалась Марлия — бывшая колония эльдийцев, угнетаемая столетиями. Марлийцы восстали и нанесли империи сокрушительное поражение."
    },
    {
      year: "~100 лет назад",
      title: "Король Фриц и Великая Стена",
      color: "#27ae60",
      img: "https://i.ibb.co/zTFrsw55/Reiner-Braun.webp",
      desc: "Король Карл Фриц, последний правитель ослабевшей империи, принял решение, которое определило всё дальнейшее: вместо продолжения войны он увёл оставшихся эльдийцев на остров Парадиз, использовал Силу Колоссальных Титанов для создания трёх гигантских стен и объявил Клятву Миролюбия — добровольный отказ от насилия и забвение собственной истории через стирание памяти населению."
    },
    {
      year: "После раскола",
      title: "Марлия и новый мировой порядок",
      color: "#2c3e50",
      img: "https://i.ibb.co/N2hyx1B4/Zeke-Jaeger-29-character-image.webp",
      desc: "Марлия, бывшие рабы эльдийской империи, заняла доминирующее положение в мире, переняв технологию использования Девяти Титанов через захваченных эльдийцев-«Воинов». Началась эпоха глобальной пропаганды: эльдийцев по всему миру стали изображать как «дьяволов острова», виновных во всех бедах человечества — независимо от личной вины конкретного человека."
    },
  ];

  const whyHated = [
    {
      name: "Историческая память о завоеваниях",
      color: "#c0392b",
      desc: "Эльдийская Империя на протяжении почти двух тысячелетий покоряла соседние народы силой Чистых Титанов — выжигала города, уничтожала культуры, обращала целые государства в рабство. Эта историческая травма передавалась поколениями и легла в основу глобальной ненависти, пережившей падение самой империи на тысячи лет."
    },
    {
      name: "Пропаганда Марлии",
      color: "#8e44ad",
      desc: "После победы над империей Марлия систематически распространяла нарратив об эльдийцах как о «дьяволах острова» — нечеловеческой угрозе, а не побеждённом народе. Школьные учебники, государственная пропаганда, публичные казни эльдийцев на «парадах» — всё было направлено на закрепление коллективной вины целого народа за грехи правителей прошлого."
    },
    {
      name: "Гетто и сегрегация",
      color: "#27ae60",
      desc: "Эльдийцы, оставшиеся за пределами Парадиза, принудительно живут в специальных районах — Либерио — отделённых от остального населения Марлии стенами и колючей проволокой. Им запрещено владеть собственностью, занимать государственные должности, передвигаться свободно. Единственный путь к относительной свободе — стать Воином, унаследовав Титана ценой собственной жизни через 13 лет."
    },
    {
      name: "Сила, которую невозможно скрыть",
      color: "#d4ac0d",
      desc: "Способность эльдийцев превращаться в Чистых или Девять Титанов делает их объективно опасными в глазах остального мира — и эта опасность реальна, а не выдумана. Ни один другой народ не обладает подобной силой. Страх перед потенциальной угрозой подпитывает ненависть сильнее, чем просто историческая память."
    },
  ];

  const nineTitans = [
    { name: "Титан Основателя", holder: "Карл Фриц → Род Рейсс → Грища Йегер → Эрен Йегер", color: "#ffd700", img: "https://i.ibb.co/pBM8qn4F/Eren-Jaeger-29-character-image-29.webp", power: "Управление всеми Чистыми Титанами и памятью эльдийцев. Полная мощь раскрывается только через королевскую кровь Фрицев." },
    { name: "Атакующий Титан", holder: "Эрен Крюгер → Грища Йегер → Эрен Йегер", color: "#c0392b", img: "https://i.ibb.co/pBM8qn4F/Eren-Jaeger-29-character-image-29.webp", power: "Единственный Титан, способный видеть будущие воспоминания своих следующих Носителей — связь через время." },
    { name: "Женский Титан", holder: "Энни Леонхарт", color: "#8e44ad", img: "https://i.ibb.co/HDB3XD6Y/35e70a6893a30c7ea2b68d73a42fbd61.jpg", power: "Высочайшая скорость и боевые навыки среди Девяти. Может затвердевать кожу, создавая броню или кристаллы." },
    { name: "Бронированный Титан", holder: "Райнер Браун", color: "#27ae60", img: "https://i.ibb.co/zTFrsw55/Reiner-Braun.webp", power: "Полная броня из затвердевшей кожи. Практически неуязвим к стандартному оружию людей." },
    { name: "Колоссальный Титан", holder: "Берольт Хувер → Армин Арлерт", color: "#e67e22", img: "https://i.ibb.co/JW5bMxhw/Armin-Arlelt-29-character-image-29.webp", power: "Крупнейший из Девяти. Взрыв пара при трансформации уничтожает всё в радиусе. Использован для строительства стен." },
    { name: "Звероподобный Титан", holder: "Зик Йегер", color: "#34495e", img: "https://i.ibb.co/N2hyx1B4/Zeke-Jaeger-29-character-image.webp", power: "Уникальная способность управлять Чистыми Титанами через крик, превращать людей в Чистых через контакт со спинномозговой жидкостью." },
    { name: "Зубастый Титан", holder: "Юмир (кадет) → Порко Гэлльярд", color: "#1abc9c", img: "https://i.ibb.co/DHGrWGJb/f439350fccde19b3745a5d8014b67407.jpg", power: "Высокая скорость регенерации и подвижность. Часто используется как разведывательный или диверсионный Титан." },
    { name: "Телеговый Титан", holder: "Пик Финджер", color: "#9b59b6", img: "https://i.ibb.co/N2hyx1B4/Zeke-Jaeger-29-character-image.webp", power: "Четвероногая форма, способная нести тяжёлые грузы и развивать высокую скорость передвижения по пересечённой местности." },
    { name: "Челюстной Титан", holder: "Маркуша Тайбур → Фалько Гриз", color: "#16a085", img: "https://i.ibb.co/zTFrsw55/Reiner-Braun.webp", power: "Наименьший из Девяти, но обладает исключительной скоростью реакции и силой челюстей — способен прогрызать практически любой материал." },
  ];

  const keyEldians = [
    {
      name: "Имир Фриц",
      role: "Прародительница всех эльдийцев · Источник Силы Титанов",
      color: "#8e44ad",
      img: "https://i.ibb.co/DHGrWGJb/f439350fccde19b3745a5d8014b67407.jpg",
      desc: "Безымянная рабыня, ставшая первым человеком на земле, обладающим Силой Титана. Её преданность королю Фрицу, продолжавшаяся даже после смерти — 2000 лет служения в Пути, измерении, соединяющем всех Носителей — стала ключом к пониманию всей мифологии серии. Её освобождение через любовь Мика­сы Аккерман к Эрену в финале — центральная метафора всего произведения: разорванный цикл рабской преданности."
    },
    {
      name: "Карл Фриц (король)",
      role: "Последний монарх Эльдийской Империи · основатель Парадиза",
      color: "#d4ac0d",
      img: "https://i.ibb.co/4Rv4X5F2/i-thought-erwin-was-armoured-titan-v0-gvfqfoi088vc1.webp",
      desc: "Король, принявший Клятву Миролюбия после военного поражения от Марлии. Его решение увести народ на остров и стереть историческую память — попытка остановить цикл насилия, которая ценой стала добровольным забвением целого народа о собственном прошлом. Потомки Фрица — Род Рейсс — стали тайными правителями Парадиза на протяжении ста лет."
    },
    {
      name: "Грища Йегер",
      role: "Отец Эрена и Зика · бывший революционер · Носитель Атакующего",
      color: "#c0392b",
      img: "https://i.ibb.co/pBM8qn4F/Eren-Jaeger-29-character-image-29.webp",
      desc: "Эльдиец из гетто Либерио, член подпольной организации «Эльдийцы-реставраторы», боровшейся за права своего народа в Марлии. Преданный собственным сыном Зиком, он был брошен за стены как Чистый Титан — но получил Силу Атакующего Титана и выжил, построив новую жизнь на Парадизе под чужим именем."
    },
    {
      name: "Зик Йегер",
      role: "Сводный брат Эрена · Носитель Звероподобного Титана",
      color: "#34495e",
      img: "https://i.ibb.co/N2hyx1B4/Zeke-Jaeger-29-character-image.webp",
      desc: "Сын Гриши и Дины Фриц, воспитанный как тайный агент эльдийских реставраторов — и предавший родителей властям Марлии в детстве. Его Эвтаназийный план — остановить деторождение эльдийцев навсегда — представлял собой попытку прервать цикл страданий собственного народа единственным известным ему способом."
    },
    {
      name: "Хистория Рейсс",
      role: "Единственная выжившая из законного королевского рода Рейсс",
      color: "#f43f5e",
      img: "https://i.ibb.co/qL02SQpn/738b4710b912c8fcc3ceb61cc7588545d688d53f8b95-16-9.webp",
      desc: "Незаконнорождённая дочь Рода Рейсса, хранителя Силы Основателя. После уничтожения семьи Гришей коронована как законная королева Парадиза. Единственный персонаж из правящего рода, который использует доступ к власти не ради контроля, а ради реальных реформ — фермы, больницы, помощь сиротам."
    },
    {
      name: "Райнер, Берольт, Энни, Зик",
      role: "Воины Марлии — эльдийцы, выросшие вне Парадиза",
      color: "#27ae60",
      img: "https://i.ibb.co/zTFrsw55/Reiner-Braun.webp",
      desc: "Дети из гетто Либерио, с раннего детства обученные как «Воины» — носители Девяти Титанов, отправленные шпионить и в конечном счёте уничтожить Парадиз изнутри. Их трагедия в том, что они выросли, искренне веря в правоту Марлии, и были вынуждены предать тех, с кем тренировались годами — а затем расплачивались за это виной всю оставшуюся жизнь."
    },
  ];

  return (
    <>
      <div className="noise-overlay" />
      <div className="blood-splatter top-left" />

      {/* HEADER */}
      <section className="char-page-header">
        <div className="container">
          <div className="char-portrait fade-in-up">
            <img
              src="https://i.ibb.co/DHGrWGJb/f439350fccde19b3745a5d8014b67407.jpg"
              onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x500/0a0a0a/8e44ad?text=Eldians"; }}
              alt="Эльдийцы"
            />
            <p className="portrait-caption">Эльдийцы · Народ Имир Фриц · Носители Силы Титанов · «Дьяволы острова»</p>
          </div>
          <div className="char-intro fade-in-up delay-1">
            <p className="breadcrumb">
              <a onClick={() => navigate("home")}>Главная</a> › Лор › Эльдийцы
            </p>
            <h1>Эльдийцы</h1>
            <p className="char-subtitle">Народ Имир · Сила Титанов · История завоеваний · Изгои современного мира</p>
            <p className="char-lead">
              <strong>Эльдийцы</strong> — народ, единственный во всём мире способный превращаться в Титанов. Две тысячи лет назад они построили величайшую империю в истории, покорив десятки народов. Сегодня их считают <em>«дьяволами острова»</em> — проклятым народом, виновным во всех бедах человечества. Это история о том, как победители и побеждённые меняются местами, а ненависть переживает того, кто её заслужил.
            </p>
            <table className="char-meta-table">
              <tbody>
                <tr><td>Прародительница</td><td>Имир Фриц · ~2000 лет назад</td></tr>
                <tr><td>Уникальная сила</td><td>Способность превращаться в Титанов</td></tr>
                <tr><td>Пик могущества</td><td>Эльдийская Империя · мировое господство</td></tr>
                <tr><td>Падение</td><td>Восстание Марлии · ~145 лет назад</td></tr>
                <tr><td>Современный статус</td><td>Парадиз (изоляция) и гетто Либерио (Марлия)</td></tr>
                <tr><td>Глобальный образ</td><td>«Дьяволы острова» · объект геноцида и сегрегации</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="char-content">
        <div className="container">
          <div className="char-main">

            {/* 00 — ИМИР */}
            <div className="article-section fade-in-up" style={{ borderTop: "3px solid #8e44ad", paddingTop: "2rem", marginBottom: "0.5rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
                <div style={{ background: "#8e44ad", color: "#fff", padding: "0.3rem 1rem", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "var(--font-display)" }}>Исток</div>
                <h2 style={{ margin: 0, borderBottom: "none" }}>Имир Фриц: первая эльдийка</h2>
              </div>
            </div>

            <div className="article-section fade-in-up">
              <div className="article-img-banner">
                <img
                  src="https://i.ibb.co/DHGrWGJb/f439350fccde19b3745a5d8014b67407.jpg"
                  onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/800x300/0a0a0a/8e44ad?text=Имир+Фриц"; }}
                  alt="Имир Фриц"
                />
                <div className="article-img-caption">Имир Фриц — рабыня, ставшая источником Силы всех Титанов</div>
              </div>
              <p>
                Почти <strong>2000 лет назад</strong> безымянная рабыня по имени Имир жила в землях древнего народа, позже названного эльдийцами. Преследуемая за побег, она случайно провалилась в загадочную яму со светящимся деревом — Источником Силы Титанов. Существо, обитавшее там, слилось с её телом, дав ей способность превращаться в гигантского монстра.
              </p>
              <p>
                Король Фриц, её хозяин, быстро понял ценность этой силы. Имир, воспитанная в рабской покорности с рождения, продолжала служить ему до самой смерти — рожала ему детей, сражалась его врагов, выполняла любой приказ без вопросов. После её гибели Сила Титана раскололась на <strong>Девять отдельных Титанов</strong>, унаследованных через её потомков — так началась история эльдийского народа как обладателей величайшей военной силы в мире.
              </p>
            </div>

            {/* 01 — ИСТОРИЯ: ТАЙМЛАЙН */}
            <div className="article-section fade-in-up">
              <h2><span>01</span>История эльдийцев: от империи к изгнанию</h2>
              <p>
                Путь эльдийцев — это история о том, как абсолютная власть превращается в абсолютное падение, а затем — в вечное клеймо вины.
              </p>

              {timeline.map((t, idx) => (
                <div key={t.title} style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: "1.8rem", alignItems: "start", marginBottom: idx === timeline.length - 1 ? 0 : "3rem", borderBottom: idx === timeline.length - 1 ? "none" : "1px solid rgba(255,255,255,0.06)", paddingBottom: idx === timeline.length - 1 ? 0 : "2.5rem" }}>
                  <div style={{ position: "relative", overflow: "hidden", borderRadius: "8px", border: `1px solid ${t.color}40` }}>
                    <img
                      src={t.img}
                      alt={t.title}
                      onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/220x300/0d0d0d/888?text=${encodeURIComponent(t.title)}`; }}
                      style={{ width: "100%", height: "290px", objectFit: "cover", objectPosition: "top", display: "block" }}
                    />
                    <div style={{ position: "absolute", top: 0, left: 0, background: t.color, color: "#fff", padding: "4px 12px", fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.08em" }}>{t.year}</div>
                  </div>
                  <div>
                    <div style={{ borderLeft: `4px solid ${t.color}`, paddingLeft: "1rem", marginBottom: "1rem" }}>
                      <h3 style={{ color: t.color, fontFamily: "var(--font-display)", fontSize: "1.05rem", margin: 0, letterSpacing: "0.04em" }}>{t.title}</h3>
                    </div>
                    <p style={{ fontSize: "0.88rem", lineHeight: 1.8, color: "var(--text-muted, #ccc)" }}>{t.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* 02 — ПОЧЕМУ НЕНАВИДЯТ */}
            <div className="article-section fade-in-up">
              <h2><span>02</span>Почему мир ненавидит эльдийцев</h2>
              <p>
                Ненависть к эльдийцам — не иррациональная случайность, а результат конкретной исторической травмы, активно поддерживаемой пропагандой на протяжении более ста лет.
              </p>
              <div className="mil-members-list">
                {whyHated.map((w) => (
                  <div className="mil-member-row" key={w.name}>
                    <div className="mil-member-head"><span className="mil-member-name" style={{ color: w.color }}>{w.name}</span></div>
                    <p className="mil-member-desc">{w.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 03 — ДЕВЯТЬ ТИТАНОВ */}
            <div className="article-section fade-in-up">
              <h2><span>03</span>Девять Титанов: наследие Имир</h2>
              <p>
                После смерти Имир Сила Титана раскололась на девять уникальных форм, каждая со своими способностями. Они переходят от Носителя к Носителю через поедание — либо в момент смерти прежнего владельца, либо насильно.
              </p>

              {nineTitans.map((t, idx) => (
                <div key={t.name} style={{ marginBottom: idx === nineTitans.length - 1 ? 0 : "2.5rem", borderBottom: idx === nineTitans.length - 1 ? "none" : "1px solid rgba(255,255,255,0.06)", paddingBottom: idx === nineTitans.length - 1 ? 0 : "2rem" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: "1.2rem", alignItems: "start" }}>
                    <div style={{ position: "relative", overflow: "hidden", borderRadius: "6px", border: `1px solid ${t.color}30` }}>
                      <img
                        src={t.img}
                        alt={t.name}
                        onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/160x210/0d0d0d/888?text=${encodeURIComponent(t.name)}`; }}
                        style={{ width: "100%", height: "210px", objectFit: "cover", objectPosition: "top", display: "block" }}
                      />
                    </div>
                    <div>
                      <div style={{ borderLeft: `4px solid ${t.color}`, paddingLeft: "1rem", marginBottom: "0.6rem" }}>
                        <h3 style={{ color: t.color, fontFamily: "var(--font-display)", fontSize: "1rem", margin: 0, letterSpacing: "0.04em" }}>{t.name}</h3>
                        <span style={{ fontSize: "0.72rem", color: "var(--text-dim, #888)" }}>{t.holder}</span>
                      </div>
                      <p style={{ fontSize: "0.85rem", lineHeight: 1.7, color: "var(--text-muted, #ccc)" }}>{t.power}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 04 — КЛЮЧЕВЫЕ ЭЛЬДИЙЦЫ */}
            <div className="article-section fade-in-up">
              <h2><span>04</span>Ключевые эльдийцы франшизы</h2>
              <p>
                От первой рабыни до детей-солдат XXI века — путь эльдийцев через персонажей, определивших ход всей истории.
              </p>

              {keyEldians.map((c, idx) => (
                <div key={c.name} style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: "1.8rem", alignItems: "start", marginBottom: idx === keyEldians.length - 1 ? 0 : "3rem", borderBottom: idx === keyEldians.length - 1 ? "none" : "1px solid rgba(255,255,255,0.06)", paddingBottom: idx === keyEldians.length - 1 ? 0 : "2.5rem" }}>
                  <div style={{ position: "relative", overflow: "hidden", borderRadius: "8px", border: `1px solid ${c.color}40` }}>
                    <img
                      src={c.img}
                      alt={c.name}
                      onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/220x300/0d0d0d/888?text=${encodeURIComponent(c.name)}`; }}
                      style={{ width: "100%", height: "290px", objectFit: "cover", objectPosition: "top", display: "block" }}
                    />
                  </div>
                  <div>
                    <div style={{ borderLeft: `4px solid ${c.color}`, paddingLeft: "1rem", marginBottom: "1rem" }}>
                      <h3 style={{ color: c.color, fontFamily: "var(--font-display)", fontSize: "1.05rem", margin: 0, letterSpacing: "0.04em" }}>{c.name}</h3>
                      <span style={{ fontSize: "0.72rem", color: "var(--text-dim, #888)", letterSpacing: "0.04em" }}>{c.role}</span>
                    </div>
                    <p style={{ fontSize: "0.88rem", lineHeight: 1.8, color: "var(--text-muted, #ccc)" }}>{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* 05 — ФАКТЫ */}
            <div className="article-section fade-in-up">
              <h2><span>05</span>Факты об эльдийцах</h2>
              <div className="mil-upm-specs">
                {[
                  { icon: "🌳", label: "Источник Силы", desc: "Происхождение самой первой Силы Титана — загадочного существа в светящейся яме — так и не объяснено полностью даже в финале манги. Намеренная недосказанность Исаямы." },
                  { icon: "👑", label: "Королевская кровь", desc: "Полная мощь Титана Основателя — стирание памяти и управление Чистыми — доступна только при наличии королевской крови рода Фриц. Без неё способности серьёзно ограничены." },
                  { icon: "⏳", label: "13 лет жизни", desc: "Любой Носитель одного из Девяти Титанов, не являющийся Основателем, умирает спустя 13 лет после получения силы — фундаментальное проклятие, нависающее над каждым Воином." },
                  { icon: "🏚", label: "Гетто Либерио", desc: "Эльдийцы в Марлии живут в строго отведённых районах, лишены гражданских прав, обязаны носить отличительные повязки. Система сегрегации действует десятилетиями." },
                  { icon: "🔥", label: "Эвтаназийный план", desc: "Зик Йегер разработал план массовой стерилизации всех эльдийцев через распространение спинномозговой жидкости — желая прервать цикл страданий через прекращение деторождения." },
                  { icon: "🌊", label: "Цикл насилия", desc: "Центральная тема серии: жертвы со временем становятся палачами, и наоборот. Эльдийцы — некогда поработители — становятся порабощёнными, и история угрожает повториться вновь." },
                ].map((s) => (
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
              <a onClick={() => navigate("titans")}>Девять Прародителей</a>
              <a onClick={() => navigate("eren")}>Эрен Йегер</a>
              <a onClick={() => navigate("military")}>Военные силы</a>
              <a onClick={() => navigate("ackerman")}>Клан Аккерман</a>
            </div>
          </div>

          {/* SIDEBAR */}
          <aside className="char-sidebar">
            <div className="sidebar-card fade-in-up delay-2">
              <h3>Ключевые факты</h3>
              {[
                ["Прародительница", "Имир Фриц"],
                ["Возраст истории", "~2000 лет"],
                ["Пик могущества", "Эльдийская Империя"],
                ["Падение", "~145 лет назад"],
                ["Носителей Титанов", "9 (Девять Прародителей)"],
                ["Текущий дом", "Парадиз / Либерио"],
              ].map(([l, v]) => (
                <div className="sidebar-stat" key={l}><span className="s-label">{l}</span><span className="s-val">{v}</span></div>
              ))}
            </div>

            <div className="sidebar-card fade-in-up delay-2">
              <h3>Девять Титанов</h3>
              {[
                ["Основатель", "Эрен Йегер"],
                ["Атакующий", "Эрен Йегер"],
                ["Женский", "Энни Леонхарт"],
                ["Бронированный", "Райнер Браун"],
                ["Колоссальный", "Армин Арлерт"],
                ["Звероподобный", "Зик Йегер"],
                ["Зубастый", "Порко Гэлльярд"],
                ["Телеговый", "Пик Финджер"],
                ["Челюстной", "Фалько Гриз"],
              ].map(([l, v]) => (
                <div className="sidebar-stat" key={l}><span className="s-label">{l}</span><span className="s-val" style={{ fontSize: "0.72rem" }}>{v}</span></div>
              ))}
            </div>

            <div className="sidebar-card fade-in-up delay-3">
              <h3>Причины ненависти</h3>
              {[
                ["История", "Века завоеваний"],
                ["Пропаганда", "«Дьяволы острова»"],
                ["Сегрегация", "Гетто Либерио"],
                ["Объективная сила", "Угроза Титанов"],
              ].map(([l, v]) => (
                <div className="sidebar-stat" key={l}><span className="s-label">{l}</span><span className="s-val">{v}</span></div>
              ))}
            </div>

            <div className="sidebar-card fade-in-up delay-3">
              <h3>Навигация</h3>
              {[
                ["titans", "→ Девять Прародителей"],
                ["eren", "→ Эрен Йегер"],
                ["military", "→ Военные силы"],
                ["ackerman", "→ Клан Аккерман"],
                ["manga", "→ Манга vs Аниме"],
                ["home", "← Главная"],
              ].map(([p, l]) => (
                <div className="sidebar-stat" key={p}>
                  <a onClick={() => navigate(p)} style={{ color: "var(--red-light)", textDecoration: "none", fontSize: ".85rem", cursor: "pointer" }}>{l}</a>
                </div>
              ))}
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