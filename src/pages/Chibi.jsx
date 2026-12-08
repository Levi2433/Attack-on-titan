import { useEffect, useState } from "react";
import { useFadeIn } from "../hooks/useAnimations";

export default function Chibi({ navigate }) {
  useFadeIn();
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [activeTab, setActiveTab] = useState("s1");

  const seasons = {
    s1: {
      label: "Сезон 1",
      year: "2013",
      episodes: 9,
      color: "#e67e22",
      emoji: "🍖",
      subtitle: "«Sashas Potato — The Series»",
      imdb: "7.3/10",
      synopsis: "Первый сезон знакомит с chibi-версией мира: <strong>гигантские головастые персонажи</strong>, несерьёзные диалоги и абсурдные интерпретации ключевых сцен. Эрен орёт на всё вокруг. Саша ест. Армин паникует. Всё как в оригинале — только без смертей и с большей долей абсурда.",
      episodes_list: [
        { num: "01", title: "Начало — и сразу картошка", desc: "Саша крадёт картошку у инструктора на плацу. Весь отряд в недоумении. Это задаёт тон всей серии." },
        { num: "02", title: "Эрен снова кричит", desc: "Эрен произносит монолог о свободе. Армин пытается вставить слово. Микаса наблюдает молча." },
        { num: "03", title: "Леви убирает казармы", desc: "Леви наводит порядок в казармах с предельной серьёзностью. Это его основное занятие в этой вселенной." },
        { num: "04", title: "Армин разрабатывает план", desc: "Армин составляет стратегию. Все слушают. Никто не понял до конца. Тем не менее всё получилось." },
        { num: "05", title: "Энни проводит тренировку", desc: "Энни показывает приёмы. Жан немедленно падает. Конни тоже. Саша при этом продолжает есть." },
        { num: "06", title: "Микаса справляется со всем", desc: "Возникает проблема. Микаса её решает. Молча. Без объяснений. Это её метод." },
        { num: "07", title: "Жан и Эрен: очередной спор", desc: "Они спорят о чём-то важном. Выясняется, что спорили о том, чья очередь убирать." },
        { num: "08", title: "Конни находит Титана в деревне", desc: "Конни возвращается в Рагако. Находит Титана на месте своего дома. Это не смешно — пока он не спрашивает его об ужине." },
        { num: "09", title: "Финал: пикник с Титанами", desc: "Отряд устраивает пикник. Несколько Чистых Титанов тоже подходят. Их кормят. Они уходят. Леви убирает." },
      ],
    },
    s2: {
      label: "Сезон 2",
      year: "2014",
      episodes: 13,
      color: "#c0392b",
      emoji: "⚔️",
      subtitle: "«Levi Cleans Again»",
      imdb: "7.5/10",
      synopsis: "Второй сезон добавляет новых персонажей и углубляет (в меру) сюжет. Появляются <strong>Райнер и Берольт в образе старшеклассников-Титанов</strong>. Эрвин Смит проводит брифинги. Хандзи экспериментирует. Саша открывает тайный ресторан.",
      episodes_list: [
        { num: "01", title: "Хандзи и новый Титан по имени Пупсик", desc: "Хандзи называет захваченного Титана ласковым именем. Леви выражает несогласие молчанием." },
        { num: "02", title: "Брифинг Эрвина Смита", desc: "Эрвин занимает всю доску схемами. Вывод занимает одно слово: «Вперёд». Все смотрели в окно." },
        { num: "03", title: "Тайный ресторан Саши", desc: "Саша обнаруживает заброшенное помещение в казармах. Открывает нелегальное заведение. Меню составлено из того, что удалось найти." },
        { num: "04", title: "Армин снова оказывается прав", desc: "Армин объясняет план. Все удивлены, что это сработало. Армин тоже удивлён." },
        { num: "05", title: "Микаса теряет шарф", desc: "Эрен случайно теряет шарф Микасы. Весь отряд ищет его двадцать минут. Это приоритет выше боевой задачи." },
        { num: "06", title: "Жан и его лошадь", desc: "Жан беседует с лошадью о жизненных целях. Лошадь не отвечает, но Жан находит это полезным." },
        { num: "07", title: "Конни задаёт философский вопрос", desc: "Конни спрашивает что-то глубокое о природе Титанов. Никто не отвечает. Он сам придумывает ответ." },
        { num: "08", title: "Райнер и Берольт приходят в школу", desc: "Два новых ученика-Титана появляются в классе. Все настороженно. Они просят записать домашнее задание." },
        { num: "09", title: "Хандзи проводит эксперимент", desc: "Эксперимент с Чистым Титаном. Что-то взрывается. Хандзи в восторге. Леви немедленно начинает убирать." },
        { num: "10", title: "Эрен трансформируется ради варенья", desc: "Эрен превращается в Атакующего Титана, чтобы достать банку варенья с верхней полки. Это занимает три минуты экранного времени." },
        { num: "11", title: "Криста и Ива", desc: "Криста помогает всем. Ива наблюдает. Обе едят бутерброды. Всё в порядке." },
        { num: "12", title: "Саша и полевая стратегия", desc: "Саша составляет план добычи еды на выезде. Технически это план первоклассного стратега. Цель — еда." },
        { num: "13", title: "Финал: казармы сверкают", desc: "Леви завершает уборку. Казармы безупречны. Это его личная победа в этом сезоне." },
      ],
    },
    s3: {
      label: "Сезон 3",
      year: "2016",
      episodes: 12,
      color: "#8e44ad",
      emoji: "👑",
      subtitle: "«Historia's Reluctant Crown»",
      imdb: "7.6/10",
      synopsis: "Третий сезон вводит <strong>политические интриги</strong>: Хистория становится королевой против своей воли, Эрвин строит планы с каменным лицом, а Хандзи исследует новые виды Титанов. Сезон добавляет больше сюжетной глубины, сохраняя комедийный тон.",
      episodes_list: [
        { num: "01", title: "Хистория и корона", desc: "Хистории вручают слишком большую корону. Она не просила. Это занимает весь первый эпизод." },
        { num: "02", title: "Эрвин объясняет план", desc: "Схема занимает всю доску. Никто не понял полностью. Всё равно выполнили точно." },
        { num: "03", title: "Леви против беспорядка Военной полиции", desc: "Леви сталкивается с Военной полицией. Его главная претензия — они неопрятны." },
        { num: "04", title: "Армин думает о бутерброде", desc: "Все принимают серьёзное выражение лица Армина за стратегическое мышление. Он думал о еде." },
        { num: "05", title: "Хандзи называет нового Титана Профессором", desc: "Профессор не возражает. Леви возражает за обоих." },
        { num: "06", title: "Поиски подвала", desc: "Подвал ближе, чем все думали. Внутри — дневники отца Эрена и засохшая провизия." },
        { num: "07", title: "Саша и меню для коронации", desc: "Саша узнаёт о коронации Хистории. Немедленно начинает составлять меню. Это занимает восемь минут экранного времени." },
        { num: "08", title: "Жан временно командует", desc: "Жан становится временным командиром. Все подчиняются. Жан в замешательстве." },
        { num: "09", title: "Шарф снова пропал", desc: "Традиция продолжается. Эрен виноват. Поиски идут." },
        { num: "10", title: "Конни и внешний мир", desc: "Конни узнаёт, что за стенами есть целый мир. Это его потрясает. Первая реакция — голод." },
        { num: "11", title: "Хандзи на официальном совещании", desc: "Хандзи рассказывает о Титанах подробнее, чем предполагалось. Все засыпают кроме неё." },
        { num: "12", title: "Корону подогнали по размеру", desc: "Корону переделали под Хисторию. Она всё ещё не рада, но носит. Саша подаёт торт." },
      ],
    },
  };

  const characters = [
    {
      name: "Эрен Йегер",
      emoji: "😤",
      color: "#c0392b",
      img: "https://i.ibb.co/7tPzcZxk/Eren-Jaeger-29-character-image.webp",
      role_anime: "Центральный персонаж. Носитель трёх Прародителей. Его путь — от импульсивного подростка до человека, запустившего Грохот Земли. Один из наиболее неоднозначных героев в истории жанра.",
      role_chibi: "Его основная черта — пафос и громкость — доведена до логического предела. Трансформируется по незначительным поводам. Декларирует свободу при каждом удобном случае.",
      diff: "В оригинале Эрен несёт тяжесть необратимых решений. В chibi та же энергия направлена в бытовые ситуации — это работает как мягкая пародия на его характер без разрушения образа.",
      moments: ["Произносит монолог о свободе перед завтраком", "Трансформируется, чтобы достать предмет с верхней полки", "Объясняет всем необходимость борьбы — пока Саша ест его порцию"],
      relation: "С Микасой — она всегда рядом, всегда защищает, шарф всегда при ней. С Армином — тот говорит разумные вещи, Эрен действует по-своему.",
    },
    {
      name: "Микаса Аккерман",
      emoji: "🧣",
      color: "#f43f5e",
      img: "https://i.ibb.co/fYGC1SCf/Mikasa-Ackermann-29-character-image.webp",
      role_anime: "Лучший боец поколения. Клан Аккерман. Её привязанность к Эрену — центральная эмоциональная линия всей истории.",
      role_chibi: "Она молчалива, всегда рядом с Эреном, готова решить любую проблему без объяснений. Шарф — постоянный элемент образа.",
      diff: "В оригинале за молчанием Микасы стоит сложная внутренняя жизнь. В chibi та же молчаливость и преданность показаны с лёгкой иронией — но без насмешки над персонажем.",
      moments: ["Устраняет угрозу, не отрывая взгляда от Эрена", "Три эпизода ищет потерянный шарф", "Смотрит на Эрена. Просто смотрит. Долго."],
      relation: "С Эреном — постоянная забота и близость. С Армином — молчаливое взаимопонимание. Они трое вместе с первого до последнего эпизода.",
    },
    {
      name: "Армин Арлерт",
      emoji: "😰",
      color: "#e67e22",
      img: "https://i.ibb.co/PGCMDLy1/b90964a69f6e3418fd0adf36b1001d40.jpg",
      role_anime: "Стратегический гений. Его сила — в способности анализировать и понимать людей. Становится 15-м командующим Разведчиков.",
      role_chibi: "Умнейший в команде — и именно поэтому единственный, кто понимает масштаб проблем. Его планы работают, даже когда их игнорируют.",
      diff: "В оригинале Армин несёт груз вины выжившего. В chibi та же тревожность переведена в комедийный регистр без потери сути.",
      moments: ["Разрабатывает план — команда действует иначе — план всё равно срабатывает", "Случайно решает ситуацию, оступившись", "Объясняет стратегию — Эрен уже ушёл действовать"],
      relation: "С Эреном и Микасой — трио с детства, каждый дополняет остальных. С Хандзи — единственные двое, кто читает книги.",
    },
    {
      name: "Леви Аккерман",
      emoji: "🧹",
      color: "#38bdf8",
      img: "https://i.ibb.co/Q7mm7HSD/Levi-Junior-High-Anime-character-image.webp",
      role_anime: "Капитан Разведчиков. Сильнейший боец человечества. Немногословен, точен, несёт тяжелейшие потери на протяжении всей истории.",
      role_chibi: "Все черты характера Леви сохранены — добавлена одна абсурдная деталь: чистота для него важнее всего остального. УПМ используется в том числе для уборки труднодоступных мест.",
      diff: "В оригинале за педантизмом Леви стоит детство в подземном городе. В chibi эта черта гиперболизирована, но не высмеяна — она узнаваема и органична.",
      moments: ["Дезинфицирует казармы в три ночи", "После боя первая мысль — о следах на полу", "Победил Титана, подобрал лезвия, убрал место боя"],
      relation: "С Хандзи — терпит её энтузиазм, она терпит его требования к порядку. С новобранцами — строго, но справедливо.",
    },
    {
      name: "Саша Браус",
      emoji: "🍖",
      color: "#27ae60",
      img: "https://i.ibb.co/r2n3s90F/Sasha-Braus-29-character-image.webp",
      role_anime: "Искусный разведчик и лучник из деревни охотников. Её любовь к еде связана с происхождением. Трагически погибает в 4-м сезоне.",
      role_chibi: "Одна из центральных фигур всей серии. Её черта — любовь к еде — доведена до абсурда, но без утраты симпатии к персонажу.",
      diff: "Chibi показывает только одну грань Саши, но делает это так последовательно, что персонаж запоминается сильнее, чем в коротких комедийных форматах обычно.",
      moments: ["Крадёт картошку на плацу и предлагает половину инструктору", "Находит еду в руинах, пока остальные сражаются", "Её тактический маршрут всегда проходит через кухню"],
      relation: "С Конни — лучшие друзья, регулярно совместно попадают в неловкие ситуации. С Жаном — он часто страдает от её аппетита.",
    },
    {
      name: "Эрвин Смит",
      emoji: "📋",
      color: "#bdc3c7",
      img: "https://i.ibb.co/p60M5KhM/Erwin-Smith-29-character-image.webp",
      role_anime: "13-й командующий Разведчиков. Стратег, ведущий людей вперёд ценой огромных жертв. Погибает в битве за Шиганшин.",
      role_chibi: "Здесь Эрвин присутствует как фигура с непоколебимым авторитетом. Его брифинги занимают всю доску, но финальный вывод умещается в одно слово.",
      diff: "В оригинале за каждым решением Эрвина стоит моральная цена. В chibi та же безупречная серьёзность на фоне абсурда вокруг создаёт точный комедийный контраст.",
      moments: ["Проводит тридцатиминутный брифинг. Итог: «Вперёд»", "Рисует сложнейшую схему. Все смотрели в окно", "Единственный, кто не удивлён ни одному событию"],
      relation: "С Леви — абсолютное взаимное доверие. С отрядом — командование через авторитет, не через страх.",
    },
    {
      name: "Райнер Браун",
      emoji: "🛡️",
      color: "#7f8c8d",
      img: "https://i.ibb.co/QFWFKNzt/Reiner-Braun-29-character-image.webp",
      role_anime: "Бронированный Титан. Воин Марлии. Его психологическая дуга — одна из самых сложных в серии: диссоциация личности, вина, желание умереть и невозможность умереть.",
      role_chibi: "Появляется как ученик-Титан в старших классах. Добросовестен, немного растерян, старается следовать правилам. Его сложность здесь сглажена, но узнаваемость сохранена.",
      diff: "В chibi Райнер лишён трагического измерения — он просто серьёзный ученик. Это позволяет аудитории взаимодействовать с персонажем без тяжести его канонной арки.",
      moments: ["Записывает домашнее задание с идеальной аккуратностью", "Пытается объяснить Берольту правила заведения", "Серьёзно относится к любому заданию, неважно насколько оно нелепо"],
      relation: "С Берольтом — они вместе, как всегда. В chibi их дружба сохранена, но освобождена от трагического контекста.",
    },
    {
      name: "Берольт Гувер",
      emoji: "💨",
      color: "#e67e22",
      img: "https://i.ibb.co/6c0vWyZn/Bertolt-Hoover-29-character-image.webp",
      role_anime: "Колоссальный Титан. Воин Марлии. Тихий, замкнутый, следовавший за Райнером. Погиб в Шиганшине.",
      role_chibi: "Тихий ученик-Титан, который старается быть незаметным. Всегда рядом с Райнером. Его характерная черта — молчаливость — сохранена.",
      diff: "В оригинале молчание Берольта — это вытесненная вина. В chibi та же тихость просто делает его симпатичным фоновым персонажем без трагического груза.",
      moments: ["Стоит рядом с Райнером и кивает", "Единственный, кто точно выполнил инструкцию", "Забыл представиться в первый день"],
      relation: "С Райнером — неразлучны. С остальными — вежлив, немногословен, незаметен.",
    },
    {
      name: "Жан Кирштайн",
      emoji: "🐴",
      color: "#d4ac0d",
      img: "https://i.ibb.co/bjvPCdmr/Jean-Kirschtein-29-character-image.webp",
      role_anime: "Прагматичный реалист. Его путь — от человека, думающего о личной безопасности, до настоящего лидера.",
      role_chibi: "Продолжает высказывать разумные возражения в ситуациях, где их никто не слушает. В критический момент всегда оказывается на нужном месте.",
      diff: "В оригинале за недовольством Жана стоит реальный рост. В chibi его скептицизм — постоянный, но не мешает делу.",
      moments: ["Спорит с Эреном о расписании дежурств", "Беседует с лошадью о смысле жизни", "Случайно становится командиром и справляется"],
      relation: "С Эреном — постоянные споры, взаимное раздражение и уважение. С Конни и Сашей — одна компания.",
    },
    {
      name: "Хандзи Зоэ",
      emoji: "🔬",
      color: "#8e44ad",
      img: "https://i.ibb.co/XPDVzvr/523-5232069-attack-on-titan-chibi-hanji-zoe-by-botimaker.png",
      role_anime: "Блестящий учёный и стратег. Командующий в финальных сезонах. Сочетает глубокий интеллект с экстравагантностью.",
      role_chibi: "Энтузиазм Хандзи сохранён полностью. Называет Титанов ласковыми именами. Эксперименты всегда заканчиваются неожиданно.",
      diff: "В оригинале Хандзи несёт реальную ответственность. В chibi та же энергия существует в безопасном контексте, где последствия всегда поправимы.",
      moments: ["Кормит Чистого Титана конфетами ради эксперимента", "Читает трёхчасовую лекцию — аудитория засыпает", "Взрыв в лаборатории. Она в восторге. Леви убирает."],
      relation: "С Леви — они полные противоположности, что создаёт постоянный комедийный контраст. С Армином — единственные, кто читает дополнительную литературу.",
    },
    {
      name: "Энни Леонхарт",
      emoji: "🧊",
      color: "#a0b4c8",
      img: "https://i.ibb.co/9khrdP9s/3fef1324add9d43f3c918080fe82e3f6.jpg",
      role_anime: "Женский Титан. Воин Марлии. Холодная, дисциплинированная. Её трагедия — одна из центральных в первых сезонах.",
      role_chibi: "Сохраняет спокойствие и серьёзность в любых обстоятельствах. Её невозмутимость на фоне всеобщего хаоса работает как точный комедийный приём.",
      diff: "В оригинале за холодностью Энни стоит сложная история. В chibi та же черта используется как контраст — и это честный способ работы с персонажем.",
      moments: ["Смотрит на всеобщее веселье с одним выражением лица", "Кладёт Жана на землю одним движением, не меняя интонации", "Единственная, кто правильно выполнил задание с первого раза"],
      relation: "С отрядом — дистанция. Но в chibi нет предательства, поэтому взаимодействие нейтральное, временами неожиданно тёплое.",
    },
  ];

  const foodMoments = [
    {
      title: "Саша и украденная картошка",
      emoji: "🥔",
      desc: "Инцидент с картошкой на плацу — <strong>первая и главная легенда</strong> всего chibi-сериала. Саша обнаружила картошку в кармане, начала есть прямо перед инструктором Кейтом, и когда тот потребовал объяснений — протянула ему половину. Это был единственно правильный ответ.",
    },
    {
      title: "Тайный ресторан Саши в казармах",
      emoji: "🍽️",
      desc: "Саша обнаружила заброшенное помещение и открыла <strong>нелегальное заведение</strong>. Меню составлялось исходя из доступных продуктов. Клиенты — весь 104-й отряд. Леви узнал последним и немедленно сделал его самым чистым помещением в здании.",
    },
    {
      title: "Хандзи и эксперимент с конфетами",
      emoji: "🍬",
      desc: "Хандзи решила проверить реакцию Титана на еду. <strong>Принесла конфеты.</strong> Эксперимент занял двадцать минут. Леви наблюдал. Результаты засекречены.",
    },
    {
      title: "Эрен и варенье с верхней полки",
      emoji: "🫙",
      desc: "Эрен трансформируется в Атакующего Титана, чтобы достать банку варенья. <strong>Это занимает три минуты экранного времени.</strong> Армин составил предварительный план. Микаса наблюдала с шарфом. Леви убрал осколки.",
    },
    {
      title: "Титаны на пикнике",
      emoji: "🧺",
      desc: "В финале первого сезона устроили пикник. <strong>Несколько Чистых Титанов тоже подошли.</strong> Их угостили — они ушли. Этот момент стал одним из самых цитируемых в фандоме.",
    },
    {
      title: "Расследование об обеде Жана",
      emoji: "🍱",
      desc: "Жан обнаружил, что кто-то съел его обед. <strong>Расследование заняло целый эпизод.</strong> Подозреваемые: Саша (очевидно). Виновник официально не установлен.",
    },
  ];

  const facts = [
    {
      title: "Рейтинги и признание",
      desc: "Аниме «Shingeki! Kyojin Chuugakkou» имеет рейтинг <strong>7.4/10 на MyAnimeList</strong> — высокий показатель для спин-оффа. На IMDb отдельные эпизоды оцениваются в 7.3–7.6/10. Критики отмечают, что серия работает как самостоятельный продукт, а не только как дополнение к основной истории.",
    },
    {
      title: "Почему это появилось",
      desc: "«Chibi театр» появился как официальный способ снизить эмоциональное напряжение от основной серии. Продюсеры аниме прямо говорили: «Зрители нуждаются в передышке. Это она». Выход сопровождался пиком популярности основного аниме в 2013–2015 годах.",
    },
    {
      title: "Отдельная манга-вселенная",
      desc: "Chibi основан на манге <strong>«Shingeki! Kyojin Chuugakkou»</strong>, 4 тома, автор — Сан-дзю Рюкоку. Это самостоятельная вселенная: люди — школьники, Титаны — старшеклассники, которые воруют обеды. Исаяма одобрил проект и публично поддержал его.",
    },
    {
      title: "Оригинальные сэйю",
      desc: "Все ключевые актёры озвучки вернулись: Юки Касе (Эрен), Юи Исикава (Микаса), Марина Иноуэ (Армин), Хироси Камия (Леви). По их словам в интервью, работа над chibi была заметно легче эмоционально, чем над основной серией.",
    },
    {
      title: "Мерч превзошёл основной сериал",
      desc: "Мерч chibi-серии в 2015–2016 годах по продажам небольших фигурок и брелоков <strong>опередил мерч основного аниме</strong>. Chibi-Леви с метлой стал одним из самых продаваемых аниме-брелоков года в Японии.",
    },
    {
      title: "Реакция фандома",
      desc: "После напряжённых событий третьего сезона основного аниме chibi-контент стал для фандома <strong>«безопасным пространством»</strong> — местом, где любимые персонажи живы и просто занимаются бытовыми делами. Это не снижает ценность оригинала, а дополняет его.",
    },
  ];

  const s = seasons[activeTab];

  return (
    <>
      <div className="noise-overlay" />

      {/* HERO */}
      <section style={{
        minHeight: "55vh", display: "flex", alignItems: "center",
        background: "linear-gradient(135deg, #0d0d0d 0%, #1a0a1a 40%, #0a0d1a 100%)",
        borderBottom: "1px solid var(--border)", padding: "80px 0 60px",
        position: "relative", overflow: "hidden",
      }}>
        {["#c0392b22","#27ae6022","#3498db22","#e67e2222"].map((c, i) => (
          <div key={i} style={{
            position: "absolute", width: `${180+i*60}px`, height: `${180+i*60}px`,
            borderRadius: "50%", background: c,
            top: `${10+i*15}%`, left: `${5+i*22}%`,
            filter: "blur(40px)", pointerEvents: "none",
          }} />
        ))}

        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <p className="breadcrumb" style={{ marginBottom: "20px" }}>
            <a onClick={() => navigate("home")}>Главная</a> › Chibi-сериал
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "40px", alignItems: "center" }}>
            <div>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                background: "rgba(192,57,43,0.12)", border: "1px solid rgba(192,57,43,0.35)",
                color: "var(--red)", fontFamily: "var(--font-display)",
                fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase",
                padding: "6px 14px", marginBottom: "20px",
              }}>🎭 Официальный Спин-офф · 2015</div>

              <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 5vw, 3.2rem)", color: "var(--text)", lineHeight: 1.1, marginBottom: "12px" }}>
                ⚔ AoT <span style={{ color: "#e67e22" }}>Chibi</span> Театр<br />
                <span style={{ fontSize: "0.55em", color: "var(--text-dim)", letterSpacing: "0.06em" }}>進撃！巨人中学校</span>
              </h1>

              <p style={{ fontSize: "1rem", color: "var(--text-dim)", lineHeight: 1.8, marginBottom: "28px", maxWidth: "560px" }}>
                Официальный спин-офф, где <strong>все выживают, Леви поддерживает порядок, Саша ест</strong>,
                а Титаны ходят в ту же школу, что и главные герои. Единственная версия AoT,
                которую можно смотреть без подготовки к эмоциональным потерям.
              </p>

              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                {[
                  { emoji: "⭐", label: "MAL Rating", val: "7.4/10" },
                  { emoji: "📺", label: "Эпизодов", val: "34+" },
                  { emoji: "📚", label: "Манга томов", val: "4" },
                  { emoji: "🧹", label: "Леви убрал", val: "всё" },
                ].map((stat) => (
                  <div key={stat.label} style={{
                    background: "rgba(255,255,255,0.04)", border: "1px solid var(--border)",
                    padding: "12px 18px", textAlign: "center",
                  }}>
                    <div style={{ fontSize: "1.5rem" }}>{stat.emoji}</div>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 900, color: "var(--text)" }}>{stat.val}</div>
                    <div style={{ fontSize: "0.65rem", color: "var(--text-dim)", letterSpacing: "0.08em", textTransform: "uppercase" }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ fontSize: "4rem", lineHeight: 1.4, textAlign: "center" }}>
              <div>😤🧣😰</div>
              <div>🧹🍖🐴</div>
              <div>🔬🧊👑</div>
              <div>📋🛡️💨</div>
            </div>
          </div>
        </div>
      </section>

      <section className="char-content" style={{ paddingTop: "60px" }}>
        <div className="container">
          <div className="char-main">

            {/* 00 */}
            <div className="article-section fade-in-up">
              <h2><span>00</span>Что такое AoT Chibi</h2>

              <p>
                <strong>«Shingeki! Kyojin Chuugakkou»</strong> — официальная манга-пародия,
                где все персонажи «Атаки на Титанов» учатся в средней школе. Люди — обычные
                школьники. Титаны — старшеклассники, которые систематически воруют обеды.
                Эрен ненавидит Титанов — потому что один из них съел его завтрак. Логика выстроена.
              </p>
              <p>
                Манга создана <strong>Сан-дзю Рюкоку</strong> с одобрения Исаямы.
                Аниме-адаптация 2015 года произведена Production IG.
                <strong> Все оригинальные сэйю вернулись</strong>, чтобы озвучить своих персонажей
                в принципиально иных обстоятельствах. По словам актёров, работа над chibi
                была заметно легче эмоционально.
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", margin: "1.5rem 0" }}>
                {[
                  { emoji: "📖", title: "Манга", desc: "4 тома. Автор — Сан-дзю Рюкоку. Одобрено Исаямой." },
                  { emoji: "📺", title: "Аниме", desc: "12 эпизодов, 2015. Production IG. Все оригинальные сэйю." },
                  { emoji: "🎭", title: "Chibi-театр", desc: "Короткие сегменты с DVD/Blu-ray основного аниме." },
                ].map((card) => (
                  <div key={card.title} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)", padding: "16px", textAlign: "center" }}>
                    <div style={{ fontSize: "2rem", marginBottom: "8px" }}>{card.emoji}</div>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: "0.8rem", fontWeight: 700, color: "var(--text)", marginBottom: "6px" }}>{card.title}</div>
                    <p style={{ fontSize: "0.78rem", color: "var(--text-dim)", lineHeight: 1.6, margin: 0 }}>{card.desc}</p>
                  </div>
                ))}
              </div>

              {/* Рейтинги по платформам */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "2px", marginTop: "20px" }}>
                {[
                  { platform: "MyAnimeList", rating: "7.4", label: "из 10", color: "#3498db" },
                  { platform: "IMDb (ср.)", rating: "7.4", label: "из 10", color: "#f5c518" },
                  { platform: "AniList", rating: "73%", label: "одобрение", color: "#27ae60" },
                ].map((r) => (
                  <div key={r.platform} style={{ background: "var(--bg2)", border: "1px solid var(--border)", padding: "18px", textAlign: "center" }}>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 900, color: r.color, lineHeight: 1 }}>{r.rating}</div>
                    <div style={{ fontSize: "0.7rem", color: "var(--text-dim)", marginTop: "4px" }}>{r.label}</div>
                    <div style={{ fontSize: "0.65rem", color: "var(--text-faint)", letterSpacing: "0.1em", fontFamily: "var(--font-display)", textTransform: "uppercase", marginTop: "6px" }}>{r.platform}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* 01 — СЕЗОНЫ */}
            <div className="article-section fade-in-up">
              <h2><span>01</span>Сезоны и эпизоды</h2>

              <div style={{ display: "flex", gap: "2px", marginBottom: "24px", flexWrap: "wrap" }}>
                {Object.entries(seasons).map(([key, val]) => (
                  <button key={key} onClick={() => setActiveTab(key)} style={{
                    fontFamily: "var(--font-display)", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase",
                    padding: "10px 20px", border: "1px solid",
                    borderColor: activeTab === key ? val.color : "var(--border2)",
                    background: activeTab === key ? `${val.color}22` : "transparent",
                    color: activeTab === key ? val.color : "var(--text-dim)",
                    cursor: "pointer", transition: "all 0.2s", display: "flex", gap: "6px", alignItems: "center",
                  }}>{val.emoji} {val.label} · {val.imdb}</button>
                ))}
              </div>

              <div style={{ background: "var(--bg2)", border: `1px solid ${s.color}40`, borderTop: `3px solid ${s.color}`, padding: "24px", marginBottom: "24px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px", flexWrap: "wrap", gap: "8px" }}>
                  <div>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: s.color, marginBottom: "4px" }}>
                      {s.label} · {s.year} · {s.episodes} эпизодов · IMDb {s.imdb}
                    </div>
                    <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", color: "var(--text)", margin: 0 }}>{s.subtitle}</h3>
                  </div>
                  <span style={{ fontSize: "3rem" }}>{s.emoji}</span>
                </div>
                <p style={{ fontSize: "0.88rem", color: "var(--text-dim)", lineHeight: 1.8, margin: 0 }} dangerouslySetInnerHTML={{ __html: s.synopsis }} />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                {s.episodes_list.map((ep) => (
                  <div key={ep.num} style={{
                    background: "var(--bg2)", border: "1px solid var(--border)",
                    borderLeft: `3px solid ${s.color}`, padding: "14px 16px",
                  }}>
                    <div style={{ display: "flex", gap: "10px", alignItems: "baseline", marginBottom: "6px" }}>
                      <span style={{ fontFamily: "var(--font-display)", fontSize: "0.65rem", color: s.color, letterSpacing: "0.1em", flexShrink: 0 }}>#{ep.num}</span>
                      <strong style={{ fontSize: "0.85rem", color: "var(--text)", lineHeight: 1.3 }}>{ep.title}</strong>
                    </div>
                    <p style={{ fontSize: "0.78rem", color: "var(--text-dim)", lineHeight: 1.65, margin: 0 }}>{ep.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 02 — ПЕРСОНАЖИ */}
            <div className="article-section fade-in-up">
              <h2><span>02</span>Персонажи: оригинал и chibi</h2>
              <p>
                В chibi каждый персонаж — это <strong>одна ключевая черта, поданная в новом контексте</strong>.
                Это работает, потому что оригинальные образы достаточно глубоки, чтобы оставаться
                узнаваемыми даже в упрощённой версии.
              </p>

              {characters.map((c) => (
                <div key={c.name} style={{ marginBottom: "2.5rem" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "110px 1fr", gap: "20px", alignItems: "start", marginBottom: "1rem" }}>
                    <div style={{ position: "relative" }}>
                      <img
                        src={c.img} alt={c.name}
                        style={{ width: "100%", height: "150px", objectFit: "cover", objectPosition: "top", display: "block", border: `2px solid ${c.color}50` }}
                        onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/110x150/0d0d0d/888?text=${c.emoji}`; }}
                      />
                      <div style={{ position: "absolute", top: "6px", right: "6px", fontSize: "1.4rem" }}>{c.emoji}</div>
                    </div>
                    <div>
                      <div style={{ borderLeft: `4px solid ${c.color}`, paddingLeft: "12px", marginBottom: "10px" }}>
                        <h3 style={{ color: c.color, fontFamily: "var(--font-display)", fontSize: "1rem", margin: "0 0 4px", letterSpacing: "0.06em" }}>{c.name}</h3>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
                        {[
                          { label: "В аниме", text: c.role_anime, col: "#27ae60" },
                          { label: "В chibi", text: c.role_chibi, col: c.color },
                        ].map((col) => (
                          <div key={col.label} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)", padding: "10px 12px", borderTop: `2px solid ${col.col}` }}>
                            <div style={{ fontSize: "0.6rem", color: col.col, letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "var(--font-display)", marginBottom: "4px" }}>{col.label}</div>
                            <p style={{ fontSize: "0.78rem", color: "var(--text-dim)", lineHeight: 1.6, margin: 0 }}>{col.text}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)", borderLeft: `3px solid ${c.color}`, padding: "12px 16px", marginBottom: "8px" }}>
                    <div style={{ fontSize: "0.62rem", color: c.color, letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "var(--font-display)", marginBottom: "6px" }}>Ключевое отличие</div>
                    <p style={{ fontSize: "0.83rem", color: "var(--text-dim)", lineHeight: 1.7, margin: "0 0 8px" }}>{c.diff}</p>
                    <div style={{ fontSize: "0.72rem", color: "var(--text-faint)", fontStyle: "italic", borderTop: "1px solid var(--border)", paddingTop: "8px" }}>
                      <strong style={{ color: "var(--text-dim)", fontStyle: "normal" }}>Отношения: </strong>{c.relation}
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                    {c.moments.map((m, i) => (
                      <div key={i} style={{
                        background: `${c.color}10`, border: `1px solid ${c.color}25`,
                        padding: "5px 12px", fontSize: "0.75rem", color: "var(--text-dim", lineHeight: 1.5,
                      }}>◆ {m}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* 03 — КУЛЬТОВЫЕ МОМЕНТЫ */}
            <div className="article-section fade-in-up">
              <h2><span>03</span>Культовые сцены сериала</h2>

              {foodMoments.map((m, i) => (
                <div key={i} style={{
                  background: "var(--bg2)", border: "1px solid var(--border)",
                  borderLeft: `4px solid ${["#e67e22","#27ae60","#8e44ad","#c0392b","#f5c518","#3498db"][i%6]}`,
                  padding: "20px 22px", marginBottom: "12px",
                }}>
                  <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                    <span style={{ fontSize: "2rem", flexShrink: 0 }}>{m.emoji}</span>
                    <div>
                      <strong style={{ fontFamily: "var(--font-display)", fontSize: "0.92rem", color: "var(--text)", display: "block", marginBottom: "8px" }}>{m.title}</strong>
                      <p style={{ fontSize: "0.84rem", color: "var(--text-dim)", lineHeight: 1.8, margin: 0 }} dangerouslySetInnerHTML={{ __html: m.desc }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 04 — ФАКТЫ */}
            <div className="article-section fade-in-up">
              <h2><span>04</span>Рейтинги, Исаяма и фандом</h2>
              <div className="mil-members-list">
                {facts.map((f) => (
                  <div className="mil-member-row" key={f.title}>
                    <div className="mil-member-head"><span className="mil-member-name">{f.title}</span></div>
                    <p className="mil-member-desc" dangerouslySetInnerHTML={{ __html: f.desc }} />
                  </div>
                ))}
              </div>
            </div>

            {/* 05 — СУТЬ */}
            <div className="article-section fade-in-up">
              <h2><span>05</span>Почему это работает</h2>
              <div className="mil-upm-specs">
                {[
                  { icon: "😌", label: "Отдых от основного", desc: "В chibi никто не умирает. После тяжёлого оригинала это воспринимается как передышка — не побег от истории, а её лёгкая сторона." },
                  { icon: "🎯", label: "Точная карикатура", desc: "Каждый chibi-образ — это одна черта оригинального персонажа, доведённая до предела. Это работает, потому что черты выбраны верно." },
                  { icon: "🌏", label: "Точка входа", desc: "Многие зрители узнали об AoT через chibi-гифки и мемы. Это стало органичным способом расширения аудитории." },
                  { icon: "🧸", label: "Мерч-феномен", desc: "Chibi-мерч занял отдельную нишу. Маленькие фигурки и брелоки покупают в том числе те, кто не смотрел аниме." },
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
              <a onClick={() => navigate("manga")}>Манга</a>
              <a onClick={() => navigate("series")}>Серии</a>
              <a onClick={() => navigate("eren")}>Эрен Йегер</a>
            </div>
          </div>

          {/* SIDEBAR */}
          <aside className="char-sidebar">
            <div className="sidebar-card fade-in-up delay-2">
              <h3>Рейтинги</h3>
              {[
                ["MAL", "7.4/10"],
                ["IMDb (ср.)", "7.4/10"],
                ["AniList", "73%"],
                ["Манга томов", "4"],
                ["Эпизодов", "12"],
                ["Год", "2015"],
              ].map(([l,v]) => (
                <div className="sidebar-stat" key={l}><span className="s-label">{l}</span><span className="s-val">{v}</span></div>
              ))}
            </div>

            <div className="sidebar-card fade-in-up delay-2">
              <h3>Chibi-роли</h3>
              {[
                ["Эрен 😤",    "Декларирует"],
                ["Микаса 🧣",  "Защищает"],
                ["Армин 😰",   "Планирует"],
                ["Леви 🧹",    "Убирает"],
                ["Саша 🍖",    "Ест"],
                ["Жан 🐴",     "Возражает"],
                ["Хандзи 🔬",  "Экспериментирует"],
                ["Эрвин 📋",   "Командует"],
                ["Райнер 🛡️",  "Следует правилам"],
                ["Берольт 💨", "Молчит"],
                ["Энни 🧊",    "Невозмутима"],
              ].map(([l,v]) => (
                <div className="sidebar-stat" key={l}><span className="s-label">{l}</span><span className="s-val">{v}</span></div>
              ))}
            </div>

            <div className="sidebar-card fade-in-up delay-3">
              <h3>Навигация</h3>
              {[
                ["manga","→ Манга vs Аниме"],
                ["series","→ Серии"],
                ["eren","→ Эрен Йегер"],
                ["home","← Главная"],
              ].map(([p,l]) => (
                <div className="sidebar-stat" key={p}>
                  <a onClick={() => navigate(p)} style={{ color: "var(--red-light)", textDecoration: "none", fontSize: ".85rem", cursor: "pointer" }}>{l}</a>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <div style={{ background: "var(--bg2)", borderTop: "1px solid var(--border2)", padding: "48px 0", textAlign: "center" }}>
        <div className="container">
          <div style={{ fontSize: "3rem", marginBottom: "16px" }}>🍖🧹😤</div>
          <p style={{ fontFamily: "var(--font-display)", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#e67e22", marginBottom: "16px" }}>
            Саша Браус · Плац · Эпизод 1
          </p>
          <blockquote style={{ fontSize: "clamp(1rem, 2vw, 1.4rem)", fontStyle: "italic", color: "var(--text)", lineHeight: 1.8, maxWidth: "600px", margin: "0 auto 16px" }}>
            «Это <strong style={{ color: "#e67e22", fontStyle: "normal" }}>моя картошка</strong>. Я её несла от самой деревни.»
          </blockquote>
          <p style={{ fontSize: "0.75rem", color: "var(--text-faint)", fontFamily: "var(--font-display)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            Реплика, задавшая тон всему спин-оффу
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