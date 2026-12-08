import { useState, useEffect } from "react";
import { useFadeIn, useBarAnimation } from "../hooks/useAnimations";

export default function Yelena({ navigate }) {
  useFadeIn();
  useBarAnimation();
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [portrait, setPortrait] = useState("anime");

  const portraits = {
    anime: {
      src: "https://i.ibb.co/whMjg8dy/image.png",
      caption: "Елена — аниме-версия",
    },
    manga: {
      src: "https://i.ibb.co/PvGpdRcj/image.png",
      caption: "Елена — оригинал манги Исаямы",
    },
  };

  return (
    <>
      <div className="noise-overlay" />
      <div className="blood-splatter top-left" />

      {/* ══ HEADER ══ */}
      <section className="char-page-header">
        <div className="container">
          <div className="char-portrait fade-in-up">
            <img
              src={portraits[portrait].src}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://placehold.co/400x500/0a0a0a/c0392b?text=Yelena";
              }}
              alt="Елена"
            />
            <p className="portrait-caption">{portraits[portrait].caption}</p>
            <div className="portrait-buttons">
              <button
                className={`portrait-btn ${portrait === "anime" ? "active-anime" : ""}`}
                onClick={() => setPortrait("anime")}
              >🎬 АНИМЕ</button>
              <button
                className={`portrait-btn ${portrait === "manga" ? "active-manga" : ""}`}
                onClick={() => setPortrait("manga")}
              >📖 МАНГА</button>
            </div>
          </div>

          <div className="char-intro fade-in-up delay-1">
            <p className="breadcrumb">
              <a onClick={() => navigate("home")}>Главная</a> ›{" "}
              <a onClick={() => navigate("home")}>Персонажи</a> › Елена
            </p>
            <h1>Елена</h1>
            <p className="char-subtitle">Марлейский офицер · Апостол Зика · Архитектор катастрофы</p>
            <p className="char-lead">
              <strong>Елена</strong> — одна из самых опасных и противоречивых фигур в «Атаке Титанов».
              Она не воин и не политик в классическом смысле. Она <em>идеолог, проповедница, архитектор 
              апокалипсиса</em>. <strong>Женщина, которая предала свою нацию, подчинила себе целый остров 
              и почти уничтожила человечество</strong> — всё во имя одной <em>утопической идеи</em>.
            </p>
            <table className="char-meta-table">
              <tbody>
                <tr><td>Статус</td><td>Погибла (казнена)</td></tr>
                <tr><td>Возраст</td><td>~35 лет</td></tr>
                <tr><td>Звание</td><td>Офицер марлейской армии</td></tr>
                <tr><td>Должность</td><td>Стратег Воинов · Советник Зика</td></tr>
                <tr><td>Национальность</td><td>Марлея</td></tr>
                <tr><td>Идеология</td><td>План euthanasia Зика</td></tr>
                <tr><td>Основная черта</td><td>Фанатизм, переходящий в мессианство</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="char-content">
        <div className="container">
          <div className="char-main">

            {/* 01 — БИОГРАФИЯ */}
            <div className="article-section fade-in-up">
              <h2><span>01</span>Биография: от офицера к апостолу</h2>
              <p>
                <strong>Елена — офицер марлейской армии</strong> высокого ранга, 
                <em> специалист по стратегии</em> и <strong>наставница Воинов</strong>. 
                Её карьера была безупречна, её лояльность казалась незыблемой. Но в какой-то момент 
                <em> её вера в систему Марлеи рухнула</em>.
              </p>
              <p>
                Встреча с <strong>Зеком Йегером</strong> изменила её навсегда. Когда она впервые услышала 
                его теорию о <em>«зикизме»</em> и плане <strong>euthanasia</strong> — добровольном отказе 
                от размножения, ведущем к вымиранию всего эльдийского рода — <strong>её жизнь получила 
                новый смысл</strong>. Она не просто поверила в идею. Она <em>обожествила</em> Зика.
              </p>
              <p>
                <em>«Я увидела в нём спасителя»</em> — эти слова, произнесённые ею позже, содержат суть 
                её трансформации. <strong>Елена превратилась из офицера в мессианку</strong>, апостола идеи, 
                которая обещала <em>избавить мир от страданий путём его конца</em>.
              </p>
              <p>
                Она начала работать на Зика, <strong>предав Марлею и её интересы</strong>. Когда стало ясно, 
                что Зик планирует использовать Эрена Йегера для активации <em>плана euthanasia</em>, Елена 
                согласилась на всё. <strong>Она помогла Зику проникнуть на Парадиз. Она помогла ему 
                манипулировать лидерами Парадиза</strong>.
              </p>
            </div>

            {/* 02 — ЛИЧНОСТЬ */}
            <div className="article-section fade-in-up">
              <h2><span>02</span>Личность: фанатизм как святость</h2>
              <p>
                <strong>Елена — не обычный персонаж</strong>. Её психология уникальна. Внешне она 
                <em> спокойна, интеллигентна, методична</em>. Её манеры — учтивые, она говорит мягко, 
                <strong>часто улыбается</strong>. Но под этой маской скрывается <em>фанатизм экстремального 
                уровня</em>.
              </p>
              <p>
                У Елены есть чёткая черта в психике: она <strong>нуждается в абсолютной уверенности, 
                в смысле жизни, который даёт ей принадлежность к чему-то большему</strong>. Марлея 
                перестала быть для неё этим. Но <strong>Зик и его план</strong> — они стали 
                <em>её верой, её религией, её богом</em>.
              </p>
              <p>
                Это делает её <em>чрезвычайно опасной</em>. Она не наслаждается жестокостью, как многие 
                военные. Она совершает <strong>ужасные поступки с улыбкой на лице</strong>, потому что верит, 
                что <em>совершает святую работу</em>. Её фанатизм <strong>облачён в интеллигентность</strong>.
              </p>
              <p>
                <strong>Елена неспособна видеть противоречия</strong> в своей идеологии. Когда её спрашивают, 
                как план <strong>euthanasia</strong> спасает людей, если это означает их смерть, она видит 
                только <em>логику и красоту идеи</em>. Для неё <strong>смерть всей цивилизации — это акт 
                милосердия</strong>.
              </p>
            </div>

            {/* 03 — ОТНОШЕНИЕ К ЗИКУ */}
            <div className="article-section fade-in-up">
              <h2><span>03</span>Культ личности: обожествление Зика</h2>

              <div className="article-img-banner">
                <img
                  src="https://i.ibb.co/GvjjVqpv/image.png"
                  onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/800x320/0a0a0a/c0392b?text=Yelena+Zeke"; }}
                  alt="Елена и Зик"
                />
                <div className="article-img-caption">
                  «Ты — совершенство. Твой план — спасение.» — Елена поклоняется Зику
                </div>
              </div>

              <p>
                Отношение Елены к Зику выходит за рамки преданности. Это <strong>религиозное 
                поклонение</strong>. Когда она смотрит на него, она видит не просто человека, не просто 
                Главного Титана Зверя. Она видит <em>мессию, спасителя, существо, превосходящее людей</em>.
              </p>
              <p>
                <strong>Её фанатизм проявляется в самых мелких деталях</strong>. Она говорит о Зике с 
                <em> благоговением</em>, её голос меняется, когда она упоминает его план. <strong>Для неё 
                его слова — закон, его идеи — истина</strong>. Она не видит в нём человека, который может 
                ошибаться, просить помощи, страдать.
              </p>
              <p>
                Это одна из причин, почему её предательство Марлеи оказалось столь полным. <strong>Елена не 
                просто предала государство</strong>. Она <em>отказалась от земли, от люде, от всего</em> — 
                ради служения <strong>Зику и его видению</strong>.
              </p>
              <p>
                Интересно, что Зик, похоже, понимал, насколько опасна её преданность. Он использовал её, но 
                <em> никогда полностью ей не доверял</em>. <strong>Он видел в ней инструмент, а не 
                партнёра</strong>. Елена же была убеждена, что они работают <em>вместе ради святого дела</em>.
              </p>
            </div>

            {/* 04 — ПРЕДАТЕЛЬСТВО МАРЛЕИ */}
            <div className="article-section fade-in-up">
              <h2><span>04</span>Предательство: от офицера к врагу</h2>
              <p>
                <strong>Елена предала Марлею</strong> — не в момент какого-то критического события, а 
                <em> медленно, систематически, с холодным расчётом</em>. Она была офицером высокого ранга, 
                близкой к командованию. Она <strong>знала планы, знала секреты, имела доступ к информации</strong>.
              </p>
              <p>
                И она <em>всё отдала Зику</em>. Она помогла ему <strong>проникнуть на Парадиз</strong>, она 
                подготовила условия для активации его плана. Но <strong>её предательство было не политическим — 
                оно было философским</strong>. Она не служила другому государству. Она служила <em>идее, 
                которую считала спасением</em>.
              </p>
              <p>
                В глазах Марлеи она была <strong>врагом номер один</strong>. Но для <em>Елены</em> она сделала 
                <strong>неизбежный выбор</strong>. <em>«Марлея была тюрьмой»</em> — вот как она, вероятно, 
                думала о своей родине.
              </p>
              <p>
                Что делает это предательство ещё более интересным: <strong>Елена не была угнетена 
                Марлеей</strong>. Она была офицером, имела привилегии, уважение. Но <strong>интеллектуально 
                она не смогла больше жить в системе лжи</strong>. Или так ей казалось.
              </p>
            </div>

            {/* 05 — МАНИПУЛЯЦИЯ ПАРАДИЗОМ */}
            <div className="article-section fade-in-up">
              <h2><span>05</span>Стратег манипуляции: завоевание Парадиза идеей</h2>
              <p>
                <strong>Елена — одна из немногих антагонистов серии, который завоевал остров не мечом, а 
                словом</strong>. Когда она прибыла на Парадиз с Зиком, она <em>представилась как союзница</em>. 
                Её интеллигентность, её учтивость, её способность говорить по-эльдийски со слегка иностранным 
                акцентом — всё это создавало впечатление <strong>надёжного союзника</strong>.
              </p>
              <p>
                На самом деле <strong>она была идеальным инструментом манипуляции</strong>. Она 
                <em> понимала военную культуру Парадиза</em>, знала, как говорить с офицерами, что их интересует. 
                Она <strong>завоевала доверие командования</strong> через демонстрацию компетентности и 
                интеллигентности.
              </p>
              <p>
                Её <strong>истинная цель</strong> была совсем иной. Она работала на активацию <em>плана 
                euthanasia</em> Зика. Она <strong>убеждала лидеров Парадиза в необходимости сотрудничества с 
                Зиком</strong>, представляя его не как врага, а как <em>спасителя</em>.
              </p>
              <p>
                <strong>Елена использовала идеологию против стратегии</strong>. Пока Пиксис, Ханджи, другие 
                командиры думали в терминах войны, стратегии, выживания, Елена говорила о <em>смысле, мире, 
                спасении от бесконечного цикла войны</em>. И многие верили ей.
              </p>

              <div className="mil-members-list" style={{ marginTop: "1.5rem" }}>
                {[
                  {
                    name: "Философская манипуляция",
                    desc: "<strong>Елена не угрожала силой</strong> — она предлагала <em>идеологическое решение</em>. Её аргументы были привлекательны: план, который заканчивает войну, избавляет мир от страданий, даёт мир. <strong>Люди хотели верить</strong>.",
                  },
                  {
                    name: "Внедрение сторонников",
                    desc: "<strong>Она воспитала сторонников внутри Парадиза</strong> — люди вроде Флоха, которые были готовы служить идеям Зика. Её пропаганда была столь эффективна, что часть населения действительно <em>поверила в план euthanasia</em>.",
                  },
                  {
                    name: "Эксплуатация уязвимости",
                    desc: "Елена знала, что <strong>Парадиз уставший от войны</strong>. Она эксплуатировала это <em>истощение, отчаяние, желание мира</em>. Для многих её слова были словами <strong>последней надежды</strong>.",
                  },
                ].map((f) => (
                  <div className="mil-member-row" key={f.name}>
                    <div className="mil-member-head"><span className="mil-member-name">{f.name}</span></div>
                    <p className="mil-member-desc" dangerouslySetInnerHTML={{ __html: f.desc }} />
                  </div>
                ))}
              </div>
            </div>

            {/* 06 — ПЛАН EUTHANASIA И ФИЛОСОФИЯ */}
            <div className="article-section fade-in-up">
              <h2><span>06</span>План euthanasia: жестокость философии</h2>
              <p>
                <strong>План euthanasia Зика</strong> — это концепция <em>добровольного вымирания 
                эльдийского рода</em>. Основная идея: если эльдийцы перестанут размножаться, то через 
                <strong> несколько поколений раса исчезнет</strong>. Это остановит войны, потому что 
                <em> не будет больше «врага эльдийцев»</em>.
              </p>
              <p>
                <strong>Елена воспринимает этот план как спасение</strong>. Для неё это не геноцид — это 
                <em> милосердие</em>. Она верит, что <strong>мир, свободный от войны, заслуживает существования 
                даже без эльдийцев</strong>. Она даже готова <em>пожертвовать собой</em> ради этого плана.
              </p>
              <p>
                Это раскрывает главный недостаток философии Елены: <strong>она деперсонализирует людей</strong>. 
                Для неё люди — это не личности, а части системы. <em>Отдельный человек не важен</em>, важна 
                <strong> идея спасения</strong>.
              </p>
              <p>
                Когда людей спрашивают, согласны ли они добровольно отказаться от размножения, чтобы спасить мир, 
                многие видят в этом <strong>логику</strong>. Но <strong>Елена и Зик вынуждают людей к этому выбору</strong> 
                манипуляцией и угрозами. Их <em>«добровольный» план</em> оказывается <strong>принудительной 
                идеологией</strong>.
              </p>
            </div>

            {/* 07 — РОЛЬ В СЮЖЕТЕ */}
            <div className="article-section fade-in-up">
              <h2><span>07</span>Роль в сюжете: архитектор падения</h2>

              <div className="article-img-banner">
                <img
                  src="https://i.ibb.co/Kj1wPB5N/image.png"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://placehold.co/800x360/0a0a0a/c0392b?text=Yelena+propaganda";
                  }}
                  alt="Елена пропагандирует"
                  style={{ width: "100%", maxHeight: "380px", objectFit: "cover", objectPosition: "top" }}
                />
                <div className="article-img-caption">
                  Сезон 4 · Елена убеждает руководство Парадиза в плане Зика
                </div>
              </div>

              <p>
                <strong>Елена появляется в 4-м сезоне и кардинально меняет динамику</strong>. Она не приходит 
                как враг с армией. Она приходит с <em>идеей</em>. И эта идея оказывается более опасной, чем 
                <strong> любое военное вторжение</strong>.
              </p>
              <p>
                Её главное достижение — <strong>подчинение воли Парадиза воле Зика</strong>. Она убеждает 
                <em> командование, солдат, правительство</em> в том, что <strong>сотрудничество с Зиком — это 
                путь к спасению</strong>. Флох и Йегеристы становятся её инструментом — люди, готовые 
                <strong> распространять идеологию Зика</strong>.
              </p>
              <p>
                Это приводит к <strong>фактической оккупации острова идеологией без военного захвата</strong>. 
                Люди добровольно служат плану, потому что <em>Елена и Зик убедили их в его справедливости</em>.
              </p>
              <p>
                Но <strong>Елена недооценила силу личных чувств и привязанностей</strong>. Когда Парадиз начинает 
                восставать против плана, когда Микаса и остальные выбирают <em>спасение Эрена, а не спасение 
                мира через его смерть</em>, Елена обнаруживает, что <strong>её философия разбивается о скалу 
                человеческой любви</strong>.
              </p>
            </div>

            {/* 08 — КЛЮЧЕВЫЕ МОМЕНТЫ */}
            <div className="article-section fade-in-up">
              <h2><span>08</span>Главные поступки в истории</h2>
              <div className="mil-battles-list">
                {[
                  {
                    season: "Предыстория",
                    battle: "Встреча с Зиком",
                    result: "<strong>Елена встречает Зика и слышит его идеи</strong>. <em>Её жизнь получает новый смысл.</em> Она <strong>полностью подчиняет себя его видению</strong>, готовая пожертвовать всем.",
                  },
                  {
                    season: "Сезон 4",
                    battle: "Прибытие на Парадиз",
                    result: "<strong>Елена и Зик прибывают на остров</strong> якобы как союзники против Марлеи. На самом деле это <em>начало идеологического завоевания</em>. <strong>Её интеллигентность завоевывает доверие командования</strong>.",
                  },
                  {
                    season: "Сезон 4",
                    battle: "Распространение идеологии",
                    result: "<strong>Елена проводит встречи и презентации плана euthanasia</strong>. Она <em>убеждает лидеров и солдат</em> в справедливости плана Зика. <strong>Флох и другие становятся её мессионерами</strong>.",
                  },
                  {
                    season: "Сезон 4",
                    battle: "Манипуляция Эреном",
                    result: "<strong>Елена работает с Зиком над активацией силы Основоположного Титана</strong> через Эрена. Она видит в этом <em>не уничтожение, а спасение</em>.",
                  },
                  {
                    season: "Сезон 4 Финал",
                    battle: "Осознание и гибель",
                    result: "Когда её план начинает рушиться, <strong>Елена столкнулась с реальностью</strong>. Её <em>идеология не способна устоять перед человеческой волей</em>. Она <strong>казнена</strong> как враг Парадиза.",
                  },
                ].map((b, i) => (
                  <div className="mil-battle-card" key={i}>
                    <span className="mil-battle-season">{b.season}</span>
                    <div className="mil-battle-body">
                      <p className="mil-battle-name">{b.battle}</p>
                      <p className="mil-battle-result" dangerouslySetInnerHTML={{ __html: b.result }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 09 — ХАРАКТЕР И ПСИХОЛОГИЯ */}
            <div className="article-section fade-in-up">
              <h2><span>09</span>Психология: фанатик с чистой совестью</h2>

              <div className="mil-upm-specs">
                {[
                  {
                    icon: "🧠",
                    label: "Интеллектуальная честность",
                    desc: "<strong>Елена искренне верит в план euthanasia</strong>. Это не лицемерие — это <em>логический вывод из её философии</em>. Для неё <strong>логика и этика совпадают</strong>.",
                  },
                  {
                    icon: "💔",
                    label: "Отсутствие сомнений",
                    desc: "<strong>Елена не испытывает внутреннего конфликта</strong>. Она полностью посвящена своему делу. Это делает её <em>более опасной, чем сомневающихся врагов</em>.",
                  },
                  {
                    icon: "🎭",
                    label: "Маска человечности",
                    desc: "<strong>Она улыбается и говорит мягко</strong>, даже когда обсуждает планы уничтожения целой цивилизации. Её <em>интеллигентность скрывает экстремизм</em>.",
                  },
                  {
                    icon: "⛓️",
                    label: "Зависимость от авторитета",
                    desc: "<strong>Елена нуждается в фигуре, которой можно служить</strong>. Марлея больше не подходила. <em>Зик стал её новой верой</em>, её смыслом.",
                  },
                  {
                    icon: "🔥",
                    label: "Готовность к жертве",
                    desc: "<strong>Елена готова пожертвовать собой ради идеи</strong>. Это не показуха — это <em>глубокая преданность</em>. Она будет мученицей для своего дела.",
                  },
                  {
                    icon: "👁️",
                    label: "Слепота к противоречиям",
                    desc: "<strong>Елена не видит логических противоречий в плане</strong>. Она видит только <em>красоту идеи</em>, а не последствия.",
                  },
                ].map((s) => (
                  <div className="mil-spec-card" key={s.label}>
                    <span className="mil-spec-icon">{s.icon}</span>
                    <span className="mil-spec-label">{s.label}</span>
                    <p dangerouslySetInnerHTML={{ __html: s.desc }} />
                  </div>
                ))}
              </div>
            </div>

            {/* 10 — КОНЕЦ ЕЛЕНЫ */}
            <div className="article-section fade-in-up">
              <h2><span>10</span>Конец: фанатик до последнего дыхания</h2>
              <p>
                Когда план начинает рушиться, <strong>Елена не сломалась</strong>. Она не пыталась спастись, 
                не просила помощи, не отреклась от своих убеждений. Вместо этого <strong>она оставалась верна 
                Зику до конца</strong>.
              </p>
              <p>
                Её <strong>казнь</strong> была не поражением, а <em>завершением её дуги</em>. Она <strong>погибла 
                как мученица своей веры</strong> — совершенно убеждённая в том, что делала правильное, даже если 
                мир думал иначе.
              </p>
              <p>
                <strong>Последние сцены Елены</strong> показывают человека, который <em>никогда не усомнился 
                в своей правоте</em>. Для неё её смерть — это не трагедия, это <strong>цена служения 
                великой идее</strong>.
              </p>
              <p>
                Это делает её одновременно <em>трагичной и ужасающей фигурой</em>. Трагичной, потому что 
                она искренне верила, что спасает мир. Ужасающей, потому что <strong>эта вера была готовностью 
                уничтожить цивилизацию</strong>.
              </p>

              <div style={{ background: "rgba(192,57,43,0.07)", border: "1px solid rgba(192,57,43,0.2)", borderLeft: "3px solid var(--red)", padding: "22px 26px", marginTop: "2rem" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--red)", marginBottom: "12px" }}>◆ Вера без сомнений</div>
                <blockquote style={{ fontStyle: "italic", fontSize: "1.05rem", color: "var(--text)", lineHeight: 1.85, margin: "0 0 12px", paddingLeft: "16px", borderLeft: "2px solid rgba(255,255,255,0.15)" }}>
                  «Ты совершенен. Твой план совершенен. И я буду служить тебе
                  <strong style={{ fontStyle: "normal" }}> до последнего дыхания.</strong>»
                </blockquote>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "0.68rem", color: "var(--text-dim)", letterSpacing: "0.1em" }}>— Елена · Последние слова</div>
              </div>
            </div>

            {/* 11 — ИСАЯМА О ЕЛЕНЕ */}
            <div className="article-section fade-in-up">
              <h2><span>11</span>Исаяма о Елене</h2>

              <div className="mil-members-list">
                {[
                  {
                    name: "Персонаж философской угрозы",
                    desc: "<strong>Исаяма создал Елену как персонажа, который представляет опасность не через силу, а через идею</strong>. Она <em>более опасна, чем военный враг</em>, потому что её оружие — <strong>слова и философия</strong>.",
                  },
                  {
                    name: "Комментарий на идеологический фанатизм",
                    desc: "Елена — это <strong>критика всякого фанатизма</strong>, неважно, прогрессивного или консервативного. Исаяма показывает, как <em>хорошие идеи в руках фанатика становятся оружием</em>.",
                  },
                  {
                    name: "Трагедия искренности",
                    desc: "<strong>Исаяма подчеркнул, что Елена искренна</strong>. Она не врёт себе. Это делает её <em>более трагичной и более опасной одновременно</em>.",
                  },
                  {
                    name: "Противовес Эрену",
                    desc: "<strong>Если Эрен — воплощение воли и действия</strong>, то <em>Елена — воплощение идеи и веры</em>. Они противостоят друг другу на уровне философии.",
                  },
                ].map((f) => (
                  <div className="mil-member-row" key={f.name}>
                    <div className="mil-member-head"><span className="mil-member-name">{f.name}</span></div>
                    <p className="mil-member-desc" dangerouslySetInnerHTML={{ __html: f.desc }} />
                  </div>
                ))}
              </div>
            </div>

            {/* 12 — ИНТЕРЕСНЫЕ ФАКТЫ */}
            <div className="article-section fade-in-up">
              <h2><span>12</span>Интересные факты</h2>

              <div className="mil-members-list">
                {[
                  {
                    name: "Имя и его значение",
                    desc: "<strong>Имя «Yelena» (Елена) на иностранном языке в мире AoT</strong> подчеркивает её иностранное происхождение. Это <em>визуальный признак её принадлежности к другой культуре</em>.",
                  },
                  {
                    name: "Голос в аниме",
                    desc: "<strong>Елену озвучивает опытная актриса</strong>, чей голос передаёт <em>сочетание интеллигентности и фанатизма</em>. Её произношение немного иностранное, что подчёркивает её статус иностранки.",
                  },
                  {
                    name: "Визуальный дизайн",
                    desc: "<strong>Елена выглядит элегантно и интеллигентно</strong> — <em>совершенно иначе, чем большинство военных персонажей</em>. Это <strong>часть её тактики манипуляции</strong>.",
                  },
                  {
                    name: "Языки и образование",
                    desc: "<strong>Елена говорит на нескольких языках</strong>, включая <em>язык Парадиза</em>. Это показывает её <strong>высокий уровень образования и подготовки</strong>.",
                  },
                  {
                    name: "Единственная женщина-офицер высокого ранга",
                    desc: "<strong>В иерархии Марлейской армии</strong> Елена занимает <em>редкую позицию женщины-офицера высокого звания</em>. Это подчёркивает её <strong>редкий талант и способности</strong>.",
                  },
                  {
                    name: "Психологический тип",
                    desc: "<strong>Елена — архетипический истинный верующий</strong>. Психологи могли бы описать её как <em>человека с высоким уровнем потребности в смысле и принадлежности</em>.",
                  },
                ].map((f) => (
                  <div className="mil-member-row" key={f.name}>
                    <div className="mil-member-head"><span className="mil-member-name">{f.name}</span></div>
                    <p className="mil-member-desc" dangerouslySetInnerHTML={{ __html: f.desc }} />
                  </div>
                ))}
              </div>
            </div>

            {/* 13 — ПОПУЛЯРНОСТЬ */}
            <div className="article-section fade-in-up">
              <h2><span>13</span>Популярность и восприятие</h2>

              <div className="mil-upm-specs">
                {[
                  { icon: "📊", label: "Фан-опросы", desc: "<strong>Елена часто упоминается в опросах о «самых опасных антагонистах»</strong>. Её <em>популярность растёт</em> с каждым пересмотром, потому что люди начинают понимать её философию." },
                  { icon: "💭", label: "Интерпретации", desc: "<strong>В фан-сообществе идут жаркие споры</strong> о том, прав ли план euthanasia с философической точки зрения. <em>Елена рассчитана на дебаты</em>." },
                  { icon: "🎭", label: "Актёрское исполнение", desc: "<strong>Озвучка Елены высоко оценивается фанатами</strong>. Её <em>спокойствие и интеллигентность</em> делают антагониста более убедительным." },
                  { icon: "⚖️", label: "Моральная амбивалентность", desc: "<strong>Елена — персонаж, который заставляет зрителей думать</strong>. Её <em>искренность вызывает сложные чувства</em> — отвращение и понимание одновременно." },
                ].map((s) => (
                  <div className="mil-spec-card" key={s.label}>
                    <span className="mil-spec-icon">{s.icon}</span>
                    <span className="mil-spec-label">{s.label}</span>
                    <p dangerouslySetInnerHTML={{ __html: s.desc }} />
                  </div>
                ))}
              </div>
            </div>

            <div className="char-nav fade-in-up">
              <a onClick={() => navigate("zeke")}>← Зик Йегер</a>
              <a onClick={() => navigate("home")}>Все персонажи</a>
              <a onClick={() => navigate("floch")}>Флох Форстер →</a>
            </div>
          </div>

          {/* ── SIDEBAR ── */}
          <aside className="char-sidebar">
            <div className="sidebar-card fade-in-up delay-2">
              <h3>Характеристики</h3>
              {[
                ["Интеллект", 94],
                ["Манипуляция", 96],
                ["Убедительность", 95],
                ["Стратегия", 89],
                ["Фанатизм", 100],
                ["Боевые навыки", 60],
              ].map(([l, v]) => (
                <div className="strength-bar" key={l}>
                  <div className="s-label">
                    <span>{l}</span>
                    <span>{v}</span>
                  </div>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      data-width={`${v}%`}
                      style={{ width: `${v}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="sidebar-card fade-in-up delay-3">
              <h3>Данные</h3>
              {[
                ["Статус", "Казнена"],
                ["Нация", "Марлея"],
                ["Звание", "Офицер"],
                ["Возраст", "~35 лет"],
                ["Дебют (аниме)", "Сезон 4, серия 1"],
                ["Сейю", "Юки Такаока"],
              ].map(([l, v]) => (
                <div className="sidebar-stat" key={l}>
                  <span className="s-label">{l}</span>
                  <span className="s-val">{v}</span>
                </div>
              ))}
            </div>

            <div className="sidebar-card fade-in-up delay-3">
              <h3>Ключевые решения</h3>
              {[
                ["Пред.", "Встреча с Зиком"],
                ["Пред.", "Предательство Марлеи"],
                ["С4", "Прибытие на Парадиз"],
                ["С4", "Пропаганда плана"],
                ["С4", "Служение Зику"],
                ["С4", "Смерть за идею"],
              ].map(([s, l]) => (
                <div className="sidebar-stat" key={l}>
                  <span className="s-label" style={{ color: s === "С4" ? "var(--red)" : "var(--text-dim)" }}>{s}</span>
                  <span className="s-val">{l}</span>
                </div>
              ))}
            </div>

            <div className="sidebar-card fade-in-up delay-3">
              <h3>Навигация</h3>
              {[
                ["zeke",    "→ Зик Йегер"],
                ["floch",   "→ Флох Форстер"],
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
      <div style={{
        background: "var(--bg2)", borderTop: "1px solid var(--border2)",
        padding: "56px 0", textAlign: "center",
      }}>
        <div className="container">
          <p style={{ fontFamily: "var(--font-display)", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--red)", marginBottom: "20px" }}>
            Елена · Апостол · Фанатик · Идеолог
          </p>
          <blockquote style={{ fontSize: "clamp(1rem, 2.2vw, 1.45rem)", fontStyle: "italic", fontWeight: 300, color: "var(--text)", lineHeight: 1.9, maxWidth: "780px", margin: "0 auto 24px", position: "relative" }}>
            <span style={{ position: "absolute", top: "-20px", left: "-8px", fontSize: "6rem", color: "var(--red-dark)", opacity: 0.15, lineHeight: 1, fontFamily: "Georgia, serif" }}>"</span>
            Если мой план уничтожит человечество, это не злое дело.
            <strong style={{ color: "var(--red)", fontStyle: "normal" }}> Это спасение через милосердие.</strong>
          </blockquote>
          <p style={{ fontFamily: "var(--font-display)", fontSize: "0.72rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--red)", marginBottom: "6px" }}>
            — Елена · Служительница плана
          </p>
          <p style={{ fontFamily: "var(--font-display)", fontSize: "0.62rem", color: "var(--text-faint)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            Женщина, которая верила в конец как в спасение. Которая предала мир ради его уничтожения.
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