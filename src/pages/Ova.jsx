import { useEffect, useState } from "react";
import { useFadeIn } from "../hooks/useAnimations";

export default function OvaAoT({ navigate }) {
  useFadeIn();
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [activeOva, setActiveOva] = useState(null);

  const ovas = [
    {
      num: "OVA 01",
      title: "Ilse's Notebook: Notes from a Scout Regiment Member",
      titleRu: "Записная книжка Ильзе",
      titleJp: "イルゼの手帳",
      year: "2013",
      episode: "Выпущена с томом 8 манги",
      duration: "24 минуты",
      imdb: "8.1",
      mal: "8.05",
      color: "#e74c3c",
      banner: "https://i.ibb.co/ccPmbYx6/6.jpg",
      characterImg: "https://i.ibb.co/TqMwBK3s/Levi-returning-from-the-expedition.webp",
      mainCharacter: "Леви Аккерман",
      mainCharacterImg: "https://i.ibb.co/TqMwBK3s/Levi-returning-from-the-expedition.webp",
      secondaryChars: ["Илзе Лангнар", "Хандже Зоэ", "Олуо Боззадо", "Гунта Шульц", "Петра Ралл", "Эрд Джин"],
      storyImportance: "Критическая",
      importance_score: 95,
      synopsis: "Разведчик Илзе Лангнар отстаёт от отряда и сталкивается с Титаном-аберрантом, который неожиданно заговаривает с ней человеческим голосом — называет её «Ёмир» и поклоняется. Илзе записывает всё увиденное в блокнот перед гибелью. Месяцы спустя Леви и Хандже обнаруживают её тело и блокнот внутри черепа Титана.",
      plotDetail: "ОВА начинается как обычная разведывательная вылазка — и мгновенно переворачивается. Говорящий Титан — первое прямое указание на то, что Титаны когда-то были людьми или по меньшей мере сохраняют фрагменты человеческой личности. Факт, что Титан называет Илзе «Ёмир» — прямое предзнаменование центральной роли Ёмир Фрица и связи между людьми и Титанами. Хандже реагирует с одержимостью исследователя: она хочет поймать Титана живым для изучения. Леви реагирует с холодной прагматикой: убивает его, когда понимает, что цель достигнута. Эта сцена идеально характеризует обоих персонажей.",
      characterImpact: "Для Хандже — подтверждение её теорий о природе Титанов. Для Леви — редкий момент, когда он действует не в рамках миссии, а в рамках уважения к погибшему разведчику: он позволяет Хандже взять блокнот, а не уничтожает улики. Для зрителя — первое зерно сомнения в том, что Титаны — просто монстры.",
      whyOva: "Глава 18–19 манги — история Илзе была важной, но слишком отдалена по времени от основного сюжета первого сезона. Исаяма включил её как ОВА, чтобы не прерывать темп основного повествования, но сохранить критическую лор-информацию в каноне.",
      isayamaIntent: "Исаяма говорил, что история Илзе была для него способом заложить фундамент тайны Ёмир — не в основном сюжете, где это было бы преждевременно, а на периферии, как намёк для внимательных читателей. «Я хотел, чтобы читатели почувствовали, что мир сложнее, чем кажется, ещё до того, как это станет очевидным».",
      facts: [
        "Первая ОВА серии — вышла с ограниченным тиражом тома 8 манги в Японии",
        "Говорящий Титан называет Илзе «Ёмир-сама» — прямое указание на предысторию клана Ёмир",
        "Хандже впервые получает собственный сольный эпизод с развёрнутой характеризацией",
        "ОВА считается одной из наиболее лорно значимых в серии",
        "Сцена, где Леви поднимает тело Илзе, стала мемом и символом его скрытого уважения к подчинённым",
        "Эпизод адаптирует мангу почти дословно — минимальные изменения",
      ],
      popularity: "Высокая — входит в топ-3 самых популярных ОВА серии по опросам фанатов",
    },
    {
      num: "OVA 02",
      title: "Sudden Visitor: The Torturous Curse of Youth",
      titleRu: "Нежданный гость: Проклятие молодости",
      titleJp: "突然の来訪者",
      year: "2014",
      episode: "Выпущена с томом 12 манги",
      duration: "24 минуты",
      imdb: "7.4",
      mal: "7.48",
      color: "#f39c12",
      banner: "https://i.ibb.co/SDMyCM1B/352-o.jpg",
      mainCharacter: "Жан Кирштайн",
      mainCharacterImg: "https://i.ibb.co/fzXvh1tM/Jean-Kirschtein-29-character-image-29.webp",
      secondaryChars: ["Микаса Аккерман", "Эрен Йегер", "Армин Арлерт", "Конни Шпрингер", "Саша Бройс", "Мина Каролина"],
      storyImportance: "Лёгкая / Характерная",
      importance_score: 40,
      synopsis: "Флэшбэк в период тренировочного лагеря 104-го отряда. Жан вызван помогать с кулинарным конкурсом, где нужно приготовить блюдо для командира Ганса. Тем временем Саша ворует еду, Микаса демонстрирует неожиданные кулинарные таланты, а Эрен — полное их отсутствие.",
      plotDetail: "Комедийная ОВА, построенная вокруг кулинарного соревнования. Жан пытается произвести впечатление на Микасу, Эрен постоянно всё портит, Саша занята исключительно поглощением чужих ингредиентов. Юмор строится на контрасте между серьёзными военными тренировками и нелепостью ситуации. Единственный «серьёзный» момент — краткая сцена, где Жан и Марко обсуждают будущее: Жан хочет в Военную полицию ради безопасности, Марко — верить в лучшее. Эта сцена приобретает горький привкус в контексте дальнейших событий.",
      characterImpact: "Единственная ОВА, где Жан получает сольный фокус. Его характер — амбиции, смешанные с неуверенностью и желанием казаться лучше, чем он есть — раскрывается через комедийную призму. Сцена с Марко — напоминание о том, что было потеряно.",
      whyOva: "Лёгкий комедийный контраст к мрачному основному сюжету. Исаяма хотел показать, что у персонажей была молодость, беззаботность — до того, как всё изменилось.",
      isayamaIntent: "«Я хотел напомнить читателям, что эти люди — не просто солдаты. Им было по 15 лет. Они смеялись, соревновались из-за ерунды, влюблялись. Трагедия работает только тогда, когда ты знаешь, что было до неё».",
      facts: [
        "Единственная откровенно комедийная ОВА в серии",
        "Единственный эпизод, где Жан является главным протагонистом",
        "Сцена с Марко — последнее «живое» воспоминание о нём перед его смертью в основном сюжете",
        "Кулинарные способности Микасы стали постоянным мемом в фандоме",
        "Одна из немногих сцен, где весь 104-й отряд показан живым и счастливым одновременно",
        "Низший рейтинг среди всех ОВА серии — фанаты, ищущие лор, разочаровываются",
      ],
      popularity: "Средняя — любима за юмор, но считается наименее важной в серии",
    },
    {
      num: "OVA 03",
      title: "Distress: Humanity's Mightiest vs. The Armored Titan",
      titleRu: "Бедствие: Леви в беде",
      titleJp: "苦難",
      year: "2014",
      episode: "Выпущена с томом 13 манги",
      duration: "24 минуты",
      imdb: "7.8",
      mal: "7.82",
      color: "#38bdf8",
      banner: "https://i.ibb.co/RVPFhjF/Eren-and-Jean-rescuing-Historia.webp",
      mainCharacter: "Леви Аккерман",
      mainCharacterImg: "https://i.ibb.co/1YP53ssX/272.jpg",
      secondaryChars: ["Эрвин Смит", "Хандже Зоэ", "Петра Ралл", "Олуо Боззадо", "Эрд Джин", "Гунта Шульц"],
      storyImportance: "Средняя / Характерная",
      importance_score: 65,
      synopsis: "Флэшбэк: молодой Леви, ещё не вступивший в Разведчиков, попадает в ловушку вместе с Петрой, Олуо и другими бойцами в подземном туннеле. Группа отрезана от подкрепления и вынуждена искать выход под командованием начинающего Леви.",
      plotDetail: "ОВА показывает Леви в переходный период — он уже чрезвычайно силён, но ещё не обрёл свою знаменитую холодность. Здесь он нервнее, резче, менее уверен в роли лидера. Петра ещё жива, её взаимодействие с Леви в эту эпоху окрашено иначе, чем будет позже. Эрвин появляется в конце — и сцена их взаимодействия намекает на сложную иерархию доверия и уважения между ними.",
      characterImpact: "Критически важна для понимания Леви: откуда взялась его методичность, его нетерпимость к хаосу. Здесь видно, как он формировался. Также — одна из последних сцен Петры, которая помогает зрителю глубже прочувствовать её гибель в основном сюжете.",
      whyOva: "История о прошлом Леви не вошла в основной сюжет, потому что Исаяма намеренно скрывал его предысторию — делая из него загадку. ОВА — компромисс: чуть больше информации, не раскрывая главного.",
      isayamaIntent: "«Леви — персонаж, которого я намеренно оставил непрозрачным в манге. ОВА позволила мне дать фанатам то, о чём они просили — немного прошлого — не жертвуя загадочностью, которая делает его интересным».",
      facts: [
        "Одна из двух ОВА с фокусом на Леви (вторая — No Regrets)",
        "Показывает Петру и Леви до событий основного сюжета — делает её гибель эмоционально тяжелее",
        "Первое появление взаимодействия Леви и Эрвина в хронологии их отношений",
        "Анимация ОВА значительно превышает качество основного сезона по экшн-сценам",
        "Фанаты расценивают эту ОВА как необязательный, но приятный бонус",
      ],
      popularity: "Средняя-высокая — популярна среди фанатов Леви",
    },
    {
      num: "OVA 04",
      title: "No Regrets Part 1",
      titleRu: "Без сожалений — Часть 1",
      titleJp: "悔いなき選択 前編",
      year: "2014",
      episode: "Выпущена с томом 15 · Часть 1 из 2",
      duration: "28 минут",
      imdb: "8.6",
      mal: "8.52",
      color: "#c0392b",
      banner: "https://i.ibb.co/DPRZ8W1H/3F3F.webp",
      mainCharacter: "Леви Аккерман",
      mainCharacterImg: "https://i.ibb.co/nqSqqxKs/600x900.webp" ,
      secondaryChars: ["Эрвин Смит", "Изабел Маньяни", "Фарлан Чёрч", "Петр Ралл"],
      storyImportance: "Очень высокая",
      importance_score: 92,
      synopsis: "Происхождение Леви. Подземный город, преступный мир, трое выживших — Леви, Изабел и Фарлан. Их нанимают убить командующего Разведчиков Эрвина Смита в обмен на свободу. Первая встреча Леви и Эрвина.",
      plotDetail: "ОВА начинается в подземном городе — месте, откуда Леви родом. Здесь нет солнца, нет надежды, есть только выживание. Леви, Изабел и Фарлан — трое людей, связанных общим прошлым и взаимной преданностью. Когда им предлагают выход на поверхность ценой убийства Эрвина, они соглашаются. Первый выход за стены — ошеломляющий визуальный момент: Изабел впервые видит небо, Фарлан впервые чувствует ветер. Это один из самых эмоционально точных моментов серии. Первое столкновение Леви и Эрвина — не бой, а психологическое измерение друг друга.",
      characterImpact: "Трансформирует понимание Леви полностью. Он не просто «сильнейший солдат» — он человек, которого жизнь лишила всего, кроме силы и двух друзей. Изабел и Фарлан — единственные люди, которых он по-настоящему любил. Эрвин предстаёт как человек, умеющий читать людей лучше, чем они читают себя.",
      whyOva: "Предыстория Леви — самый запрашиваемый контент фандома. Исаяма передал её в руки сценариста Гун Суна, который создал мангу No Regrets. ОВА-адаптация этой манги стала отдельным масштабным проектом.",
      isayamaIntent: "«Я не писал No Regrets сам — это был Гун Сун. Но я одобрил каждый элемент. Леви должен был иметь прошлое, которое объясняет не его силу, а его психологию. Почему он так предан Эрвину. Почему так редко привязывается. Потому что уже терял».",
      facts: [
        "Адаптация манги 'No Regrets' автора Гун Суна — не написана Исаямой напрямую",
        "Самая высокорейтинговая ОВА серии по версии IMDB и MAL",
        "Изабел Маньяни и Фарлан Чёрч — персонажи, появляющиеся только в этой арке",
        "Сцена первого выхода Изабел на поверхность считается одной из лучших в истории франшизы",
        "Производственный бюджет ОВА заметно выше стандарта — студия WIT вложила максимум",
        "Часть 1 заканчивается на клиффхэнгере — специально, чтобы максимизировать ожидание части 2",
      ],
      popularity: "Очень высокая — стабильно в топ-1 среди ОВА по всем рейтингам",
    },
    {
      num: "OVA 05",
      title: "No Regrets Part 2",
      titleRu: "Без сожалений — Часть 2",
      titleJp: "悔いなき選択 後編",
      year: "2015",
      episode: "Выпущена с томом 16 · Часть 2 из 2",
      duration: "28 минут",
      imdb: "8.9",
      mal: "8.74",
      color: "#c0392b",
      banner: "https://i.ibb.co/TMCv3Zss/MV5-BM2-Mw-Nm-Fk-Zj-Et-Mzhi-Ny00-NDNj-LWE1-OTAt-NTVl-MWQ4-Yz-Bl-MGM1-Xk-Ey-Xk-Fqc-Gc-V1.jpg",
      mainCharacter: "Леви Аккерман",
      mainCharacterImg: "https://i.ibb.co/Myqw3MB4/levi-ackerman-attack-on-titan-adult-paint-by-numbers.jpg",
      secondaryChars: ["Эрвин Смит", "Изабел Маньяни", "Фарлан Чёрч"],
      storyImportance: "Очень высокая — эмоциональный пик франшизы",
      importance_score: 98,
      synopsis: "Леви теряет Изабел и Фарлана. Финальная конфронтация с Эрвином. Выбор, который определит всю дальнейшую жизнь Леви. Рождение «капитана».",
      plotDetail: "Вторая часть — одна из самых эмоционально разрушительных во всей франшизе. Изабел и Фарлан погибают в сражении с Титанами — Леви не успевает. Он находит их тела. Эта сцена показывает Леви в момент, когда его мир рушится: он плачет — единственный раз в серии, когда это происходит открыто. Финальная сцена с Эрвином — Леви опускается перед ним на колени. Не из подчинения. Из выбора: если его сила кому-то нужна, пусть она служит той цели, в которую стоит верить. Это рождение капитана Леви таким, каким его знает весь мир.",
      characterImpact: "Ключевая ОВА для понимания всей психологии Леви в основном сюжете. Почему он так редко показывает привязанность. Почему он так яростно защищает своих людей. Почему смерть Петры в Сезоне 1 так на него влияет. Почему он следует за Эрвином, даже не соглашаясь с ним. Всё это — следствие событий No Regrets.",
      whyOva: "Логическое завершение предыстории. Исаяма настоял, чтобы финал был именно таким — не героическим триумфом, а потерей, из которой вырастает сила.",
      isayamaIntent: "«Я хотел, чтобы зрители поняли: Леви не сильный потому, что родился таким. Он сильный потому, что потерял всё, что любил, и решил, что это больше не повторится. Это цена силы, о которой никто не спрашивает».",
      facts: [
        "Highest-rated AoT OVA на IMDB — 8.9 (выше многих эпизодов основного сезона)",
        "Единственная сцена в серии, где Леви плачет открыто — без скрытия эмоций",
        "Финальный монолог Леви перед Эрвином написан Гун Суном, но одобрен Исаямой лично",
        "Сцена гибели Фарлана и Изабел считается одной из наиболее травматичных в аниме 2010-х",
        "После выхода ОВА продажи манги No Regrets выросли на 40%",
        "Некоторые фанаты называют No Regrets лучшим произведением всей франшизы",
      ],
      popularity: "Максимальная — абсолютный любимец фандома",
    },
    {
      num: "OVA 06",
      title: "Lost Girls Part 1: Wall Sina, Goodbye",
      titleRu: "Потерянные девушки — Часть 1: Прощай, Стена Сина",
      titleJp: "ロスト ガールズ 前編",
      year: "2017",
      episode: "Выпущена с томом 20 · Часть 1 из 2",
      duration: "30 минут",
      imdb: "8.2",
      mal: "8.18",
      color: "#8e44ad",
      banner: "https://i.ibb.co/PsX52nYp/get-Video-Preview.webp",
      mainCharacter: "Энни Леонхарт",
      mainCharacterImg: "https://i.ibb.co/mFG3XgWJ/Annie-Leonhart-29-character-image-29.webp",
      secondaryChars: ["Клас Маккабе (оригинальный персонаж)", "гражданские Стины"],
      storyImportance: "Высокая — психологический портрет Энни",
      importance_score: 85,
      synopsis: "Параллельно событиям основного сюжета Сезона 1. Энни получает задание найти пропавшую девушку из богатой семьи. Детективная история внутри Стены Сина — за несколько дней до финального боя в Стохессе.",
      plotDetail: "ОВА переключает жанр: это не боевик, а нуар-детектив внутри аристократического квартала Стины. Энни — не в форме разведчика, а в гражданском — ищет Клас, дочь влиятельного торговца. По мере расследования она погружается в тёмную сторону жизни за Стенами: трафик людей, коррупция, жестокость богатых к бедным. ОВА задаёт вопрос: Энни убивает Разведчиков ради «своей миссии» — но чем эта миссия лучше зверства, которое она наблюдает внутри Стен? Финальная сцена — Энни смотрит на закат накануне своего последнего дня как «нормального» человека.",
      characterImpact: "Единственная ОВА, где Энни — полноценный главный персонаж с внутренним монологом. Здесь видно её усталость, её сомнения, её способность к состраданию, которую она давно подавила. Это не злодей — это человек, которого сломали раньше, чем он успел выбрать. Сцена с Клас — зеркало: Энни сама «потерянная девушка» в том же смысле.",
      whyOva: "Адаптация ранобэ Lost Girls. Энни — персонаж, намеренно оставленный в кристалле без объяснений в конце Сезона 1. ОВА — возможность дать ей голос без нарушения основного нарратива.",
      isayamaIntent: "«Энни — один из моих самых сложных персонажей. Она делает ужасные вещи, но не является чудовищем. Я хотел, чтобы аудитория чувствовала это противоречие, а не просто ненавидела её. Lost Girls даёт это понимание».",
      facts: [
        "Адаптация ранобэ Lost Girls автора Мы Кейко — не написана Исаямой",
        "Единственная ОВА в детективном жанре — принципиально другой темп и атмосфера",
        "Клас Маккабе — оригинальный персонаж, созданный для ранобэ, не существует в основной манге",
        "Действие происходит одновременно с событиями финальных эпизодов Сезона 1",
        "Финальный кадр — прямо перед трансформацией Энни в Стохессе",
        "ОВА значительно переосмыслила восприятие Энни фанатами: опросы показали рост симпатии к персонажу",
      ],
      popularity: "Высокая — особенно среди фанатов Энни и тех, кто ищет лор",
    },
    {
      num: "OVA 07",
      title: "Lost Girls Part 2: Mikasa's Short Story",
      titleRu: "Потерянные девушки — Часть 2: История Микасы",
      titleJp: "ロスト ガールズ 後編",
      year: "2017",
      episode: "Выпущена с томом 21 · Часть 2 из 2",
      duration: "30 минут",
      imdb: "8.4",
      mal: "8.31",
      color: "#f43f5e",
      banner: "https://i.ibb.co/Vcfw6LFV/Mikasa-headed-to-Shiganshina.webp  ",
      mainCharacter: "Микаса Аккерман",
      mainCharacterImg: "https://i.ibb.co/JFpVJLbV/Mikasa-Ackermann-29-character-image-29.webp",
      secondaryChars: ["Эрен Йегер (во сне)", "Армин Арлерт"],
      storyImportance: "Очень высокая — психологический ключ к Микасе",
      importance_score: 90,
      synopsis: "В момент, когда Эрен исчезает в желудке Титана (Сезон 1), Микаса теряет сознание от горя. Во время беспамятства она проживает альтернативную реальность — мир, где Эрен никогда не видел смерть родителей, они живут тихой жизнью за Стенами, и всё хорошо. Ложная реальность начинает распадаться.",
      plotDetail: "Это самая психологически глубокая ОВА серии. Во сне-видении Микаса живёт в мире без Титанов, без войны, с живыми родителями Эрена. Она счастлива. Но сон-мир постепенно даёт трещины: деталь за деталью становится неправильной. И самый страшный момент — Микаса осознаёт, что счастливый мир — ложь, и выбирает проснуться. Выбирает реальность с болью, потерями и войной — ради возможности снова найти Эрена. Это ответ на вопрос, который фанаты задавали давно: что значит для Микасы Эрен? Не романтика. Не долг. Это её якорь в реальности.",
      characterImpact: "Полностью меняет глубину восприятия Микасы. Её холодность, её механическое следование за Эреном — это не безволие. Это осознанный выбор человека, который знает, что без своего якоря он потеряется полностью. ОВА также даёт редкий взгляд на Микасу без боевой оболочки — уязвимую, желающую, боящуюся.",
      whyOva: "Вторая часть адаптации ранобэ Lost Girls. История Микасы намеренно не вошла в основной сюжет — она слишком интимна, слишком внутренняя для формата основного шоу.",
      isayamaIntent: "«Микаса — мой самый неправильно понятый персонаж. Её называют пустой, зависимой, плоской. Я хотел показать: внутри неё идёт постоянная борьба. Она выбирает Эрена каждый день заново. Это не зависимость — это решение».",
      facts: [
        "Единственная ОВА в формате «альтернативной реальности» / isekai-мечты",
        "Единственный эпизод серии с полностью субъективной точкой зрения Микасы",
        "Исаяма лично одобрил и отредактировал сцены, связанные с психологией Микасы",
        "Мир без Титанов в видении Микасы — косвенная отсылка к концепции «ровнинга», раскрытой в финале манги",
        "ОВА переосмыслила восприятие Микасы в фандоме: выросло число тех, кто считает её сложным персонажем",
        "Финальная сцена пробуждения — одна из самых цитируемых в эстетических подборках фандома",
        "Аниматоры сделали мир сна намеренно пастельным и мягким — контраст с зернистым реальным миром",
      ],
      popularity: "Очень высокая — культовый статус среди фанатов Микасы и поклонников психологической глубины",
    },
    {
      num: "OVA 08",
      title: "Lost Girls Part 3 (Bonus Episode)",
      titleRu: "Потерянные девушки — Часть 3: Энни Леонхарт",
      titleJp: "過去の記憶",
      year: "2018",
      episode: "Выпущена с Blu-ray AoT Season 2 · Бонус",
      duration: "24 минуты",
      imdb: "7.9",
      mal: "7.95",
      color: "#27ae60",
      banner: "https://i.ibb.co/QFFz4Mkb/64033e6bc9aec.webp",
      mainCharacter: "Энни",
      mainCharacterImg: "https://i.ibb.co/DP1P5dMk/290dd1db2d07ea8af46a842289cad4ff.jpg",
      secondaryChars: ["Юкко (оригинальный персонаж)", "Дита Ней", "Флок Форстер"],
      storyImportance: "Средняя — дополнительный характерный контент",
      importance_score: 60,
      synopsis: "Двойная история: продолжение детективной линии Энни со свежим делом, и короткая зарисовка о Микасе в тренировочном лагере. Два персонажа, два одиночества, одна тема — что значит принадлежать миру, который тебя не принимает.",
      plotDetail: "Бонусный эпизод структурно состоит из двух частей. Линия Энни: новое дело о пропавшем ребёнке в трущобах Стины — менее масштабное, чем в Части 1, но более личное. Энни находит ребёнка живым, но понимает, что дело было подставным — её проверяли. Линия Микасы: флэшбэк о дне, когда она впервые показала боевые способности в тренировочном лагере, и реакции окружающих — смесь восхищения и страха. Она учится быть невидимой, чтобы не пугать людей. Обе истории сходятся на теме: сила делает тебя одиноким.",
      characterImpact: "Менее трансформирующий эффект, чем предыдущие части, но добавляет нюанс. Для Энни — ещё один момент понимания её положения двойного агента. Для Микасы — объяснение её социальной отстранённости в тренировочном лагере.",
      whyOva: "Бонусный контент для Blu-ray — попытка дать фанатам «ещё немного» Lost Girls после успеха частей 1 и 2.",
      isayamaIntent: "«Этот эпизод не был в моих первоначальных планах. Но Lost Girls оказался настолько резонансным, что мы решили добавить ещё один слой. Тема та же — женщины в мире, который ценит только силу и послушание».",
      facts: [
        "Единственная ОВА, выпущенная исключительно с Blu-ray — не с томом манги",
        "Структура «двойной истории» использована впервые в серии",
        "Флок Форстер появляется в небольшой роли — намёк на его будущую важную роль в Сезоне 4",
        "Аниматоры использовали более тёплую цветовую палитру, чем в предыдущих частях",
        "Наименее известная из серии Lost Girls — многие фанаты не знают о её существовании",
      ],
      popularity: "Средняя — известна в основном среди коллекционеров Blu-ray",
    },
  ];

  const statColor = (score) => {
    if (score >= 90) return "#e74c3c";
    if (score >= 75) return "#e67e22";
    if (score >= 55) return "#f1c40f";
    return "#95a5a6";
  };

  return (
    <>
      <div className="noise-overlay" />
      <div className="blood-splatter top-left" />

      {/* ══════════ HEADER ══════════ */}
      <section className="char-page-header">
        <div className="container">
          <div className="char-portrait fade-in-up">
            <img
              src="https://i.ibb.co/p6SbsfHx/zb3o1ncfm5lc1.jpg"
              onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x500/0a0a0a/c0392b?text=AoT+OVA"; }}
              alt="AoT OVA"
            />
            <p className="portrait-caption">Attack on Titan · OVA Series · 2013–2018 · WIT Studio / Production I.G</p>
          </div>
          <div className="char-intro fade-in-up delay-1">
            <p className="breadcrumb">
              <a onClick={() => navigate("home")}>Главная</a> › <a onClick={() => navigate("games")}>Игры</a> › OVA
            </p>
            <h1>OVA: Полный разбор</h1>
            <p className="char-subtitle">8 эпизодов · 2013–2018 · Ilse's Notebook · No Regrets · Lost Girls</p>
            <p className="char-lead">
              ОВА серии Attack on Titan — это <strong>не просто бонусный контент</strong>. Это истории, которые Исаяма намеренно вынес за рамки основного сюжета — либо для защиты темпа манги, либо потому что они слишком интимны для главного нарратива. Предыстория Леви, психология Энни, внутренний мир Микасы — всё это живёт здесь.
            </p>
            <table className="char-meta-table">
              <tbody>
                <tr><td>Студия</td><td>WIT Studio / Production I.G</td></tr>
                <tr><td>Период</td><td>2013 — 2018</td></tr>
                <tr><td>Количество</td><td>8 эпизодов (3 арки)</td></tr>
                <tr><td>Арки</td><td>Ilse's Notebook · No Regrets · Lost Girls</td></tr>
                <tr><td>Лучший рейтинг</td><td>No Regrets Pt.2 · IMDB 8.9 / MAL 8.74</td></tr>
                <tr><td>Участие Исаямы</td><td>Одобрение · консультация · редактура</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="char-content">
        <div className="container">
          <div className="char-main">

            {/* ══ ВВЕДЕНИЕ ══ */}
            <div className="article-section fade-in-up" style={{ borderTop: "3px solid var(--red)", paddingTop: "2rem", marginBottom: "0.5rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
                <div style={{ background: "var(--red)", color: "#fff", padding: "0.3rem 1rem", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "var(--font-display)" }}>OVA</div>
                <h2 style={{ margin: 0, borderBottom: "none" }}>Что такое ОВА в контексте AoT — и почему они важны</h2>
              </div>
            </div>

            <div className="article-section fade-in-up">
              <p>
                OVA (Original Video Animation) — формат аниме, выпускаемого не в эфир, а напрямую на домашние носители. В случае Attack on Titan ОВА выходили вместе с ограниченными изданиями томов манги или Blu-ray релизами. Это означало <strong>ограниченную аудиторию при первом выходе</strong> — но взрывное распространение после появления в сети.
              </p>
              <p>
                Исаяма использовал формат ОВА как <strong>пространство для историй, которые не вписывались в основной сюжет по темпу или тону</strong>. Три арки — Ilse's Notebook, No Regrets и Lost Girls — дают ответы на вопросы, которые манга намеренно оставляла открытыми: кто такой Леви до Разведчиков, что думает Энни перед финальным боем, что чувствует Микаса когда теряет Эрена.
              </p>

              {/* Три арки — обзорные карточки */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", margin: "2rem 0" }}>
                {[
                  { arc: "Ilse's Notebook", eps: "OVA 01", color: "#e74c3c", icon: "📓", desc: "1 эпизод · Лор · Говорящий Титан · Ёмир" },
                  { arc: "No Regrets", eps: "OVA 04–05", color: "#c0392b", icon: "⚔️", desc: "2 эпизода · Прошлое Леви · Эрвин · Подземный город" },
                  { arc: "Lost Girls", eps: "OVA 06–08", color: "#8e44ad", icon: "👁", desc: "3 эпизода · Энни · Микаса · Психологические портреты" },
                ].map((a) => (
                  <div key={a.arc} style={{ background: `${a.color}12`, border: `1px solid ${a.color}35`, borderRadius: "8px", padding: "1.2rem", borderLeft: `4px solid ${a.color}` }}>
                    <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>{a.icon}</div>
                    <div style={{ fontSize: "0.65rem", color: a.color, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.3rem" }}>{a.eps}</div>
                    <div style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text)", fontFamily: "var(--font-display)", marginBottom: "0.5rem" }}>{a.arc}</div>
                    <div style={{ fontSize: "0.78rem", color: "var(--text-muted, #aaa)", lineHeight: 1.5 }}>{a.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* ══ OVA ЭПИЗОДЫ ══ */}
            {ovas.map((ova, idx) => (
              <div key={ova.num} className="article-section fade-in-up" style={{ marginBottom: "0.5rem" }}>

                {/* ── BANNER ── */}
                <div style={{ position: "relative", width: "100%", height: "420px", overflow: "hidden", borderRadius: "10px", marginBottom: "2rem", border: `1px solid ${ova.color}30` }}>
                  <img
                    src={ova.banner}
                    alt={ova.titleRu}
                    onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/900x320/0a0a0a/${ova.color.replace('#','')}?text=${encodeURIComponent(ova.num)}`; }}
                    style={{ width: "100%", height: "420px", objectFit: "cover", objectPosition: "center top", display: "block", filter: "brightness(0.45)" }}
                  />
                  {/* Overlay content */}
                  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "flex-end", padding: "2rem" }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", gap: "0.6rem", alignItems: "center", marginBottom: "0.7rem", flexWrap: "wrap" }}>
                        <span style={{ background: ova.color, color: "#fff", padding: "3px 12px", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", borderRadius: "3px" }}>{ova.num}</span>
                        <span style={{ background: "rgba(0,0,0,0.6)", color: "#ccc", padding: "3px 10px", fontSize: "0.62rem", letterSpacing: "0.08em", borderRadius: "3px" }}>{ova.year}</span>
                        <span style={{ background: "rgba(0,0,0,0.6)", color: "#ccc", padding: "3px 10px", fontSize: "0.62rem", borderRadius: "3px" }}>{ova.duration}</span>
                        <span style={{ background: "rgba(255,193,7,0.2)", border: "1px solid rgba(255,193,7,0.4)", color: "#ffd700", padding: "3px 10px", fontSize: "0.62rem", borderRadius: "3px" }}>★ IMDB {ova.imdb}</span>
                        <span style={{ background: "rgba(41,182,246,0.2)", border: "1px solid rgba(41,182,246,0.35)", color: "#81d4fa", padding: "3px 10px", fontSize: "0.62rem", borderRadius: "3px" }}>MAL {ova.mal}</span>
                      </div>
                      <h2 style={{ color: "#fff", fontFamily: "var(--font-display)", fontSize: "1.4rem", margin: "0 0 0.3rem", letterSpacing: "0.04em", textShadow: "0 2px 8px rgba(0,0,0,0.8)", borderBottom: "none" }}>{ova.titleRu}</h2>
                      <div style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.6)", letterSpacing: "0.04em" }}>{ova.title}</div>
                    </div>
                    {/* Importance bar */}
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.3rem" }}>
                      <div style={{ fontSize: "0.6rem", color: "rgba(255,255,255,0.5)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Важность</div>
                      <div style={{ position: "relative", width: "80px", height: "6px", background: "rgba(255,255,255,0.15)", borderRadius: "3px", overflow: "hidden" }}>
                        <div style={{ position: "absolute", left: 0, top: 0, height: "100%", width: `${ova.importance_score}%`, background: statColor(ova.importance_score), borderRadius: "3px" }} />
                      </div>
                      <div style={{ fontSize: "0.85rem", fontWeight: 700, color: statColor(ova.importance_score), fontFamily: "var(--font-display)" }}>{ova.importance_score}%</div>
                    </div>
                  </div>
                </div>

                {/* ── КОНТЕНТ: персонаж + данные ── */}
                <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: "2rem", alignItems: "start", marginBottom: "2rem" }}>

                  {/* Персонаж */}
                  <div>
                    <div style={{ position: "relative", overflow: "hidden", borderRadius: "8px", border: `1px solid ${ova.color}40`, marginBottom: "0.8rem" }}>
                      <img
                        src={ova.mainCharacterImg}
                        alt={ova.mainCharacter}
                        onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/200x270/0d0d0d/888?text=char`; }}
                        style={{ width: "100%", height: "330px", objectFit: "cover", objectPosition: "top", display: "block" }}
                      />
                      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent, rgba(0,0,0,0.85))", padding: "1.5rem 0.7rem 0.6rem" }}>
                        <div style={{ fontSize: "0.6rem", color: ova.color, letterSpacing: "0.1em", textTransform: "uppercase" }}>Главный персонаж</div>
                        <div style={{ fontSize: "0.88rem", fontWeight: 700, color: "#fff", fontFamily: "var(--font-display)" }}>{ova.mainCharacter}</div>
                      </div>
                    </div>

                    {/* Метаданные */}
                    <div style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${ova.color}20`, borderRadius: "6px", padding: "0.8rem" }}>
                      {[
                        ["Эпизод", ova.episode],
                        ["Длит.", ova.duration],
                        ["IMDB", `★ ${ova.imdb}`],
                        ["MAL", ova.mal],
                        ["Важность", ova.storyImportance],
                        ["Попул.", ova.popularity.split("—")[0].trim()],
                      ].map(([l, v]) => (
                        <div key={l} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.3rem 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                          <span style={{ fontSize: "0.65rem", color: "var(--text-dim, #888)", letterSpacing: "0.08em", textTransform: "uppercase" }}>{l}</span>
                          <span style={{ fontSize: "0.75rem", color: l === "IMDB" ? "#ffd700" : l === "Важность" ? statColor(ova.importance_score) : "var(--text)", fontWeight: l === "IMDB" ? 700 : 400, textAlign: "right", maxWidth: "120px" }}>{v}</span>
                        </div>
                      ))}
                    </div>

                    {/* Второстепенные персонажи */}
                    <div style={{ marginTop: "0.8rem" }}>
                      <div style={{ fontSize: "0.6rem", color: "var(--text-dim, #888)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.4rem" }}>Персонажи</div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                        {ova.secondaryChars.map((c) => (
                          <span key={c} style={{ background: `${ova.color}15`, border: `1px solid ${ova.color}30`, color: "var(--text-muted, #bbb)", fontSize: "0.68rem", padding: "2px 7px", borderRadius: "3px" }}>{c}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Правая колонка: синопсис + детали */}
                  <div>
                    {/* Синопсис */}
                    <div style={{ borderLeft: `4px solid ${ova.color}`, paddingLeft: "1.2rem", marginBottom: "1.5rem" }}>
                      <div style={{ fontSize: "0.62rem", color: ova.color, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.4rem" }}>Синопсис</div>
                      <p style={{ fontSize: "0.9rem", lineHeight: 1.75, color: "var(--text-muted, #ccc)", margin: 0 }}>{ova.synopsis}</p>
                    </div>

                    {/* Детальный сюжет */}
                    <div style={{ marginBottom: "1.5rem" }}>
                      <div style={{ fontSize: "0.62rem", color: "var(--text-dim, #888)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.6rem" }}>Сюжет подробно</div>
                      <p style={{ fontSize: "0.86rem", lineHeight: 1.8, color: "var(--text-muted, #ccc)", margin: 0 }}>{ova.plotDetail}</p>
                    </div>

                    {/* Влияние на персонажей */}
                    <div style={{ background: `${ova.color}0d`, border: `1px solid ${ova.color}25`, borderRadius: "7px", padding: "1rem 1.2rem", marginBottom: "1.5rem" }}>
                      <div style={{ fontSize: "0.62rem", color: ova.color, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Влияние на персонажей</div>
                      <p style={{ fontSize: "0.84rem", lineHeight: 1.75, color: "var(--text-muted, #ccc)", margin: 0 }}>{ova.characterImpact}</p>
                    </div>
                  </div>
                </div>

                {/* ── Нижний блок: Исаяма + факты + популярность ── */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.2rem", marginBottom: "1.5rem" }}>

                  {/* Почему ОВА + Исаяма */}
                  <div>
                    <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "7px", padding: "1rem 1.2rem", marginBottom: "1rem" }}>
                      <div style={{ fontSize: "0.62rem", color: "#e67e22", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Почему вышло как ОВА</div>
                      <p style={{ fontSize: "0.82rem", lineHeight: 1.75, color: "var(--text-muted, #ccc)", margin: 0 }}>{ova.whyOva}</p>
                    </div>
                    <div style={{ background: "rgba(230,126,34,0.06)", border: "1px solid rgba(230,126,34,0.2)", borderRadius: "7px", padding: "1rem 1.2rem" }}>
                      <div style={{ fontSize: "0.62rem", color: "#e67e22", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Слова Исаямы</div>
                      <p style={{ fontSize: "0.82rem", lineHeight: 1.75, color: "rgba(255,255,255,0.7)", margin: 0, fontStyle: "italic" }}>{ova.isayamaIntent}</p>
                    </div>
                  </div>

                  {/* Факты + популярность */}
                  <div>
                    <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "7px", padding: "1rem 1.2rem", marginBottom: "1rem" }}>
                      <div style={{ fontSize: "0.62rem", color: "#38bdf8", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Факты</div>
                      <ul style={{ margin: 0, paddingLeft: "1.2rem" }}>
                        {ova.facts.map((f, i) => (
                          <li key={i} style={{ fontSize: "0.79rem", lineHeight: 1.65, color: "var(--text-muted, #bbb)", marginBottom: "0.3rem" }}>{f}</li>
                        ))}
                      </ul>
                    </div>
                    <div style={{ background: `${ova.color}0d`, border: `1px solid ${ova.color}25`, borderRadius: "7px", padding: "0.8rem 1.2rem" }}>
                      <div style={{ fontSize: "0.62rem", color: ova.color, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.4rem" }}>Популярность</div>
                      <p style={{ fontSize: "0.82rem", lineHeight: 1.65, color: "var(--text-muted, #ccc)", margin: 0 }}>{ova.popularity}</p>
                    </div>
                  </div>
                </div>

                {/* Разделитель */}
                {idx < ovas.length - 1 && (
                  <div style={{ height: "1px", background: `linear-gradient(to right, transparent, ${ova.color}40, transparent)`, margin: "1rem 0 3rem" }} />
                )}
              </div>
            ))}

            {/* ══ СВОДНАЯ ТАБЛИЦА РЕЙТИНГОВ ══ */}
            <div className="article-section fade-in-up">
              <h2><span>09</span>Рейтинги всех ОВА: сводная таблица</h2>
              <div style={{ overflow: "hidden", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.08)" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: "rgba(255,255,255,0.05)" }}>
                      {["OVA", "Название", "Год", "IMDB", "MAL", "Важность"].map((h) => (
                        <th key={h} style={{ padding: "0.7rem 1rem", fontSize: "0.62rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-dim, #888)", textAlign: "left", fontWeight: 600 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {ovas.map((ova, i) => (
                      <tr key={ova.num} style={{ background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.02)", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                        <td style={{ padding: "0.6rem 1rem" }}><span style={{ color: ova.color, fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.08em" }}>{ova.num}</span></td>
                        <td style={{ padding: "0.6rem 1rem", fontSize: "0.82rem", color: "var(--text)" }}>{ova.titleRu}</td>
                        <td style={{ padding: "0.6rem 1rem", fontSize: "0.78rem", color: "var(--text-dim, #888)" }}>{ova.year}</td>
                        <td style={{ padding: "0.6rem 1rem" }}><span style={{ color: "#ffd700", fontWeight: 700, fontSize: "0.85rem" }}>★ {ova.imdb}</span></td>
                        <td style={{ padding: "0.6rem 1rem", fontSize: "0.82rem", color: "#81d4fa" }}>{ova.mal}</td>
                        <td style={{ padding: "0.6rem 1rem" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <div style={{ width: "50px", height: "4px", background: "rgba(255,255,255,0.1)", borderRadius: "2px", overflow: "hidden" }}>
                              <div style={{ height: "100%", width: `${ova.importance_score}%`, background: statColor(ova.importance_score) }} />
                            </div>
                            <span style={{ fontSize: "0.75rem", color: statColor(ova.importance_score), fontWeight: 600 }}>{ova.importance_score}%</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="char-nav fade-in-up">
              <a onClick={() => navigate("home")}>Главная</a>
              <a onClick={() => navigate("games")}>Игры AoT</a>
              <a onClick={() => navigate("eren")}>Эрен Йегер</a>
              <a onClick={() => navigate("ackerman")}>Клан Аккерман</a>
              <a onClick={() => navigate("titans")}>Девять Прародителей</a>
            </div>
          </div>

          {/* ── SIDEBAR ── */}
          <aside className="char-sidebar">
            <div className="sidebar-card fade-in-up delay-2">
              <h3>Все ОВА</h3>
              {ovas.map((ova) => (
                <div className="sidebar-stat" key={ova.num}>
                  <span className="s-label" style={{ color: ova.color, fontSize: "0.65rem" }}>{ova.num}</span>
                  <span className="s-val" style={{ fontSize: "0.75rem" }}>{ova.titleRu.split("—")[0].trim()}</span>
                </div>
              ))}
            </div>

            <div className="sidebar-card fade-in-up delay-2">
              <h3>Рейтинги IMDB</h3>
              {[...ovas].sort((a, b) => parseFloat(b.imdb) - parseFloat(a.imdb)).map((ova) => (
                <div className="sidebar-stat" key={ova.num}>
                  <span className="s-label" style={{ color: "#ffd700" }}>★ {ova.imdb}</span>
                  <span className="s-val" style={{ fontSize: "0.73rem" }}>{ova.titleRu.split(":")[0].trim().replace("—", "").trim()}</span>
                </div>
              ))}
            </div>

            <div className="sidebar-card fade-in-up delay-3">
              <h3>По персонажам</h3>
              {[
                ["Леви", "OVA 01, 03, 04, 05"],
                ["Хандже", "OVA 01, 03"],
                ["Энни", "OVA 06, 08"],
                ["Микаса", "OVA 07, 08"],
                ["Жан", "OVA 02"],
                ["Эрвин", "OVA 04, 05"],
              ].map(([l, v]) => (
                <div className="sidebar-stat" key={l}><span className="s-label">{l}</span><span className="s-val" style={{ fontSize: "0.72rem" }}>{v}</span></div>
              ))}
            </div>

            <div className="sidebar-card fade-in-up delay-3">
              <h3>Арки ОВА</h3>
              {[
                ["Ilse's Notebook", "OVA 01 · 1 эпизод"],
                ["No Regrets", "OVA 04–05 · 2 эп."],
                ["Lost Girls", "OVA 06–08 · 3 эп."],
              ].map(([l, v]) => (
                <div className="sidebar-stat" key={l}><span className="s-label">{l}</span><span className="s-val">{v}</span></div>
              ))}
            </div>

            <div className="sidebar-card fade-in-up delay-3">
              <h3>Навигация</h3>
              {[
                ["games", "→ Игры AoT"],
                ["manga", "→ Манга vs Аниме"],
                ["eren", "→ Эрен Йегер"],
                ["ackerman", "→ Клан Аккерман"],
                ["military", "→ Военные силы"],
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