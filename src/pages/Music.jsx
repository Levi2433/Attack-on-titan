import { useEffect, useRef } from "react";

/* ── СЕЗОНЫ (категории) ── */
const seasons = [
  {
    n: 1,
    title: "Сезон 1",
    year: "2013",
    eps: "Серии 1–25",
    studio: "Wit Studio",
    text: "Первый сезон принёс сразу два опенинга и два эндинга. Оба опенинга исполнили Linked Horizon — именно они задали звуковой образ всей франшизы.",
    ops: "2 опенинга",
    eds: "2 эндинга",
  },
  {
    n: 2,
    title: "Сезон 2",
    year: "2017",
    eps: "Серии 26–37",
    studio: "Wit Studio",
    text: "Короткий и мрачный сезон с одним опенингом: девиз Разведкорпуса стал гимном.",
    ops: "1 опенинг",
    eds: "1 эндинг",
  },
  {
    n: 3,
    title: "Сезон 3",
    year: "2018–2019",
    eps: "Серии 38–59",
    studio: "Wit Studio",
    text: "Сезон разделён на две части, и у каждой свой опенинг: траурный «Red Swan» и возвращение Linked Horizon с «Shoukei to Shikabane no Michi».",
    ops: "2 опенинга",
    eds: "2 эндинга",
  },
  {
    n: 4,
    title: "Сезон 4 · Финальный",
    year: "2020–2023",
    eps: "Серии 60–87 + спецвыпуски Final Chapters",
    studio: "MAPPA",
    text: "Финальный сезон: три опенинга (My War, The Rumbling, Saigo no Kyojin), две тематические песни финала (Under the Tree и песня Linked Horizon) и три эндинга.",
    ops: "3 опенинга + 2 темы финала",
    eds: "3 эндинга",
  },
];

const tracks = [
  /* ═════════ СЕЗОН 1 ═════════ */
  {
    id: "guren-no-yumiya",
    s: 1,
    slot: "Опенинг 1 из 8",
    title: "Guren no Yumiya",
    official: "Feuerroter Pfeil und Bogen",
    titleRu: "Алый лук и стрела",
    titleJp: "紅蓮の弓矢",
    artist: "Linked Horizon (Revo)",
    composer: "Revo (музыка и слова)",
    season: "Сезон 1 · Опенинг 1",
    episodes: "Серии 1–13 (2013)",
    type: "Опенинг",
    img: "https://i.ibb.co/j91zcgBV/image.png",
    tags: ["Опенинг 1", "Сезон 1", "Гимн", "Linked Horizon", "Культовая песня"],
    rating: "9.6",
    views: "Сотни миллионов просмотров (≈, уточнить)",
    meaningScore: "Очень высокая — задала тон всей франшизе",
    isayama: "Известно из открытых источников: Revo несколько раз встречался с Исаямой и режиссёром Тэцуро Араки, пока создавал песню. Обложку сингла нарисовал сам Исаяма. Дословной цитаты Исаямы о песне подтвердить не удалось — проверьте интервью.",
    synopsis: `<strong>Песня, с которой весь мир услышал «Атаку Титанов».</strong> Revo написал её как маршевый гимн человечества, загнанного в стены: пафос, хор, оркестр и немецкие вставки в тексте. Официальное немецкое название — «Feuerroter Pfeil und Bogen».

Текст — это <em>клятва и отчаяние одновременно</em>: «алый лук и стрела» — символ оружия слабых против неуязвимого врага. Песня не о победе, а о праве сражаться, даже когда шансов нет.

Для Revo это была первая работа для телевизионного аниме. Полная версия сингла вышла 10 июля 2013 года (Pony Canyon), а TV-версия ещё в апреле взлетела в рейтингах сайтов цифровой дистрибуции — редкий случай для укороченной версии.`,
    details: [
      { icon: "🎤", label: "Исполнитель", text: "Linked Horizon — проект Revo (Sound Horizon)" },
      { icon: "📺", label: "Где звучит", text: "Опенинг 1 (серии 1–13)" },
      { icon: "🎼", label: "Стиль", text: "Оркестровый рок, маршевый гимн, хор" },
      { icon: "🌍", label: "Влияние", text: "Мировой хит, главный символ 1 сезона" },
    ],
    meaning: {
      title: "Что значит песня",
      text: `Это гимн <strong>слабых, которые всё равно поднимают оружие</strong>. «Лук и стрела» — не сила, а воля. Песня задаёт главный нерв серии: свобода стоит крови.`,
    },
    difficulty: "Revo ещё не писал музыку для ТВ-аниме, а песня должна была передать и ужас, и героизм. Он влюбился в мангу после первого же выпуска и работал в тесном контакте с создателями.",
    fans: [
      { title: "Мгновенный культовый статус", text: "Фанаты до сих пор называют её одним из лучших аниме-опенингов вообще; её ставят на фон эпичных моментов в клипах и монтажах." },
      { title: "Каверы и концерты", text: "Бесчисленные оркестровые и рок-каверы, исполнение хором на фестивалях. Linked Horizon исполняла её в телеэфирах и на турах, включая первый тур 2013 года." },
    ],
    facts: [
      { title: "Прорыв в мейнстрим", text: "Песня вывела Linked Horizon из нишевой аудитории Sound Horizon в японский мейнстрим." },
      { title: "Обложка от Исаямы", text: "Обложку CD-сингла нарисовал автор манги — Хадзимэ Исаяма." },
    ],
  },
  {
    id: "jiyuu-no-tsubasa",
    s: 1,
    slot: "Опенинг 2 из 8",
    title: "Jiyuu no Tsubasa",
    official: "Die Flügel der Freiheit",
    titleRu: "Крылья свободы",
    titleJp: "自由の翼",
    artist: "Linked Horizon (Revo)",
    composer: "Revo (музыка и слова)",
    season: "Сезон 1 · Опенинг 2",
    episodes: "Серии 14–25 (2013)",
    type: "Опенинг",
    img: "https://i.ibb.co/0R1F3MQB/image.png",
    tags: ["Опенинг 2", "Сезон 1", "Крылья свободы", "Linked Horizon", "Разведкорпус"],
    rating: "9.3",
    views: "Сотни миллионов просмотров (≈, уточнить)",
    meaningScore: "Очень высокая — символ Разведкорпуса",
    isayama: "Отдельной публичной цитаты Исаямы именно об этой песне подтвердить не удалось — проверьте интервью. Контекст: «Крылья свободы» — эмблема Разведкорпуса, придуманная самим Исаямой, а Revo работал над музыкой серии в тесной связке с создателями.",
    synopsis: `<strong>Второй опенинг первого сезона — и снова Linked Horizon.</strong> Песня сменила «Guren no Yumiya» с 14-й серии, когда сюжет ушёл от обороны к вылазкам за стены и появились Разведкорпус и Эрвин. Официальное немецкое название — «Die Flügel der Freiheit».

Если первый опенинг был клятвой отчаяния, то этот — <em>порыв вперёд</em>: взлёт, крылья, движение за пределы клетки. Тот же хор и оркестр, но более светлый и стремительный.

Вместе с опенингом сменился и эндинг: «Utsukushiki Zankoku na Sekai» уступил место «Great Escape» группы Cinema Staff.`,
    details: [
      { icon: "🎤", label: "Исполнитель", text: "Linked Horizon" },
      { icon: "📺", label: "Где звучит", text: "Опенинг 2 (серии 14–25)" },
      { icon: "🕊", label: "Образ", text: "«Крылья свободы» — эмблема Разведкорпуса" },
      { icon: "🎼", label: "Стиль", text: "Симфонический рок, хор, марш" },
    ],
    meaning: {
      title: "Что значит песня",
      text: `Это песня о <strong>свободе как цели, ради которой рискуют жизнью</strong>. Крылья — не подарок, а то, что нужно заслужить.`,
    },
    difficulty: "Задача — сохранить узнаваемый почерк после огромного успеха первого опенинга и при этом дать новую эмоцию: не отчаяние, а стремление.",
    fans: [
      { title: "Любимый у «разведчиков»", text: "Многие фанаты связывают его именно с Разведкорпусом и второй половиной сезона; песню любят за энергию и подъём." },
      { title: "В тени первого опенинга", text: "Её часто сравнивают с «Guren no Yumiya», но многие считают, что она ничуть не слабее и лучше подходит для сцен вылазок." },
    ],
    facts: [
      { title: "Смена в 14-й серии", text: "Опенинг и эндинг поменялись одновременно — на середине сезона." },
      { title: "Эмблема в названии", text: "«Крылья свободы» — тот же символ, что на плащах Разведкорпуса." },
    ],
  },
  {
    id: "utsukushiki",
    s: 1,
    slot: "Эндинг 1 из 8",
    title: "Utsukushiki Zankoku na Sekai",
    official: "Utsukushiki Zankoku na Sekai",
    titleRu: "Прекрасный жестокий мир",
    titleJp: "美しき残酷な世界",
    artist: "Ёко Хикаса",
    composer: "Ёко Хикаса / команда",
    season: "Сезон 1 · Эндинг 1",
    episodes: "Серии 1–13 (2013)",
    type: "Эндинг",
    img: "https://i.ibb.co/YFwSqHRy/image.png",
    tags: ["Эндинг 1", "Сезон 1", "Микаса", "Лирика", "Контраст"],
    rating: "8.8",
    views: "Десятки миллионов (≈, уточнить)",
    meaningScore: "Высокая — раскрывает идею «жестокого мира»",
    isayama: "Название созвучно главной мысли Микасы: мир жесток, но прекрасен. Прямой цитаты Исаямы об этой песне нет — проверьте интервью.",
    synopsis: `<strong>Тихий контраст после кровавой серии.</strong> После адреналина опенинга эндинг даёт паузу: спокойный вокал, лёгкая грусть.

Название — «Прекрасный жестокий мир» — прямо отсылает к ключевой идее Микасы: <em>мир жесток, но в нём есть красота</em>. Эта фраза становится ядром её характера.`,
    details: [
      { icon: "🎤", label: "Исполнитель", text: "Ёко Хикаса" },
      { icon: "📺", label: "Где звучит", text: "Эндинг 1 (серии 1–13)" },
      { icon: "🧣", label: "Образ", text: "Микаса и её красный шарф" },
      { icon: "🎼", label: "Стиль", text: "Лирическая баллада" },
    ],
    meaning: {
      title: "Что значит песня",
      text: `Идея проста и страшна: <strong>красота существует рядом с жестокостью</strong> — и именно поэтому за неё стоит бороться.`,
    },
    difficulty: "Нужно было не повторять мощь опенинга, а дать эмоциональное эхо; баланс — главная сложность.",
    fans: [
      { title: "Любимый эндинг лирики", text: "Фанаты ценят его за возможность выдохнуть после тяжёлой серии." },
      { title: "Связь с Микасой", text: "Песню часто ассоциируют именно с ней и её фразой о жестоком мире." },
    ],
    facts: [
      { title: "Название = тема", text: "Фраза про жестокий мир повторяется в сюжете как рефрен." },
      { title: "Контрастная подача", text: "Нежная музыка поверх кровавой истории усиливает эффект." },
    ],
  },
  {
    id: "youseebiggirl",
    s: 1,
    slot: "OST",
    title: "YouSeeBIGGIRL/T:T",
    official: "YouSeeBIGGIRL/T:T",
    titleRu: "Саундтрек битвы",
    titleJp: "YouSeeBIGGIRL/T:T",
    artist: "Хироюки Савано",
    composer: "Хироюки Савано",
    season: "Сезон 1 (и далее)",
    episodes: "Ключевые сцены с Титанами",
    type: "OST",
    img: "https://i.ibb.co/Wv9g57cb/image.png",
    tags: ["OST", "Савано", "Битвы", "Титаны", "Самый узнаваемый трек"],
    rating: "9.7",
    views: "Десятки миллионов прослушиваний/просмотров (≈, уточнить)",
    meaningScore: "Очень высокая — звук самой серии",
    isayama: "Савано — основной композитор аниме; прямой цитаты Исаямы здесь не приведено.",
    synopsis: `<strong>Если у «Атаки Титанов» есть звук — это он.</strong> Тяжёлый ритм, хор и электроника, которые включаются в самые страшные и эпичные моменты — когда человек превращается из жертвы в охотника.

Название — игра слов, в стиле Савано: латиница, символы и шуточные заголовки при абсолютно серьёзной музыке. Трек стал синонимом «момента правды» в сериале.

Музыка работает как <em>триггер эмоций</em>: достаточно первых секунд, чтобы фанат вспомнил сцену целиком.`,
    details: [
      { icon: "🎹", label: "Композитор", text: "Хироюки Савано" },
      { icon: "📺", label: "Где звучит", text: "Сцены боёв и трансформаций" },
      { icon: "🎼", label: "Стиль", text: "Электро-оркестр, хор, тяжёлые барабаны" },
      { icon: "🎯", label: "Роль", text: "Сигнатурный боевой мотив франшизы" },
    ],
    meaning: {
      title: "Что значит трек",
      text: `Музыка <strong>превращает ужас в вызов</strong>. Там, где зритель ждёт смерти, Савано включает мощь — и человечество показывает зубы.`,
    },
    difficulty: "Задача — передать масштаб гигантов и одновременно человеческую ярость. Савано в интервью говорил о сложности баланса между оркестром и электроникой; точные слова — проверьте.",
    fans: [
      { title: "«Мурашки по коже»", text: "Самая частая реакция фанатов — физический отклик на первые такты: сцена и музыка срослись намертво." },
      { title: "Эталон боевой музыки", text: "Саундтрек часто приводят как образец того, как музыка делает экшен-сцену." },
    ],
    facts: [
      { title: "Фирменный стиль Савано", text: "Необычные названия треков с латиницей и символами — его визитная карточка." },
      { title: "Вокал без слов", text: "В его композициях вокал часто используется как инструмент, а не как текст." },
    ],
  },

  /* ═════════ СЕЗОН 2 ═════════ */
  {
    id: "shinzou-wo-sasageyo",
    s: 2,
    slot: "Опенинг 3 из 8",
    title: "Shinzou wo Sasageyo!",
    official: "Opfert eure Herzen!",
    titleRu: "Отдайте своё сердце!",
    titleJp: "心臓を捧げよ！",
    artist: "Linked Horizon (Revo)",
    composer: "Revo (музыка и слова)",
    season: "Сезон 2 · Опенинг",
    episodes: "Серии 26–37 (2017)",
    type: "Опенинг",
    img: "https://i.ibb.co/hRRRwGjJ/image.png",
    tags: ["Опенинг 3", "Сезон 2", "Девиз Разведкорпуса", "Linked Horizon"],
    rating: "9.4",
    views: "Сотни миллионов просмотров (≈, уточнить)",
    meaningScore: "Очень высокая — главный лозунг серии",
    isayama: "Фраза «Отдайте своё сердце» — салют Разведкорпуса в самой манге, поэтому песня напрямую опирается на мир Исаямы. Прямой цитаты Исаямы об опенинге подтвердить не удалось. Зато известно слово Revo: он говорил, что берёт слова из «Атаки Титанов» с гордостью, а не пересказывает их своими.",
    synopsis: `<strong>Девиз Разведкорпуса, превращённый в гимн.</strong> «Отдайте своё сердце!» — салют солдат, идущих на смерть; в песне это становится почти религиозным ритуалом. Официальное немецкое название — «Opfert eure Herzen!».

Опенинг второго сезона зазвучал на фоне более мрачной истории и стал её музыкальным двигателем: марш, хор, ощущение обречённого, но гордого шествия.

Песня говорит о том, что <em>сердце — это единственная валюта войны</em>, и человечество готово платить ей.`,
    details: [
      { icon: "🎤", label: "Исполнитель", text: "Linked Horizon" },
      { icon: "📺", label: "Где звучит", text: "Опенинг 3 (серии 26–37)" },
      { icon: "✊", label: "Образ", text: "Салют Разведкорпуса: кулак к сердцу" },
      { icon: "🎼", label: "Стиль", text: "Марш, хор, оркестровый рок" },
    ],
    meaning: {
      title: "Что значит песня",
      text: `Это <strong>клятва жертвы</strong>: сердце отдаётся не потому, что не страшно, а потому что есть что-то важнее страха.`,
    },
    difficulty: "Нужно было превзойти успех первого опенинга и не повторить его. Песня не достигла такого же коммерческого успеха, как «Guren no Yumiya», но стала главным лозунгом сезона.",
    fans: [
      { title: "Салют на концертах", text: "Фанаты на концертах повторяют жест Разведкорпуса, прижимая кулак к груди." },
      { title: "Награды и номинации", text: "Песня заняла 8-е место в категории лучшей темы на Newtype Anime Awards 2017 и была номинирована на Crunchyroll Anime Awards как лучший опенинг." },
    ],
    facts: [
      { title: "Название = салют", text: "Это тот самый жест, который зрители видят в сериале; песня превратила его в ритуал." },
      { title: "Слова из первоисточника", text: "Revo сознательно брал формулировки из самой «Атаки Титанов», а не пересказывал их." },
    ],
  },

  /* ═════════ СЕЗОН 3 ═════════ */
  {
    id: "red-swan",
    s: 3,
    slot: "Опенинг 4 из 8",
    title: "Red Swan",
    official: "Red Swan",
    titleRu: "Красный лебедь",
    titleJp: "Red Swan",
    artist: "Yoshiki feat. HYDE",
    composer: "Yoshiki",
    season: "Сезон 3 · Часть 1 · Опенинг",
    episodes: "Серии 38–49 (2018)",
    type: "Опенинг",
    img: "https://i.ibb.co/05dQMHz/image.png",
    tags: ["Опенинг 4", "Сезон 3", "Yoshiki", "HYDE", "Рок-легенды"],
    rating: "8.9",
    views: "Десятки/сотни миллионов (≈, уточнить)",
    meaningScore: "Высокая — траурный, но величественный",
    isayama: "Прямая цитата Исаямы об этой песне не подтверждена. Это единственный опенинг, к которому Linked Horizon отношения не имеет: он создан Yoshiki (X Japan) с вокалом HYDE (L'Arc~en~Ciel).",
    synopsis: `<strong>Две легенды японского рока на одном треке.</strong> Yoshiki (X Japan) написал мелодию, HYDE (L'Arc~en~Ciel) спел — получился трагический, величественный опенинг, четвёртый по счёту.

Песня звучит как <em>реквием перед бурей</em>: фортепиано, оркестр и мощный вокал. Она подчёркивает смену тона — сезон 3 становится политической драмой с огромной ценой.

Эндингом первой части стала «Akatsuki no Requiem» в исполнении Linked Horizon — так что на этот сезон Revo всё же вернулся, но не как автор опенинга.`,
    details: [
      { icon: "🎹", label: "Композитор", text: "Yoshiki (X Japan)" },
      { icon: "🎤", label: "Вокал", text: "HYDE" },
      { icon: "📺", label: "Где звучит", text: "Опенинг 4 (серии 38–49)" },
      { icon: "🎼", label: "Стиль", text: "Симфонический рок, баллада-реквием" },
    ],
    meaning: {
      title: "Что значит песня",
      text: `Красный лебедь — образ <strong>красивой гибели</strong>: победа и потеря идут рядом.`,
    },
    difficulty: "Объединить двух звёзд с разным стилем в одном треке, который работает на атмосферу сериала.",
    fans: [
      { title: "Эффект «громких имён»", text: "Многие фанаты пришли в аниме именно через имена Yoshiki и HYDE." },
      { title: "Спор о стиле", text: "Часть зрителей предпочитает бодрые опенинги 1–2 сезонов; другие ценят траурную глубину." },
    ],
    facts: [
      { title: "Рок-легенды в аниме", text: "Редкий случай, когда две звезды такого масштаба работают над одним аниме-треком." },
      { title: "Смена тона", text: "Мелодия сигнализирует: дальше — не только битвы, но и трагедия." },
    ],
  },
  {
    id: "shoukei-to-shikabane-no-michi",
    s: 3,
    slot: "Опенинг 5 из 8",
    title: "Shoukei to Shikabane no Michi",
    official: "Shoukei to Shikabane no Michi",
    titleRu: "Путь стремления и трупов",
    titleJp: "憧憬と屍の道",
    artist: "Linked Horizon (Revo)",
    composer: "Revo (музыка и слова)",
    season: "Сезон 3 · Часть 2 · Опенинг",
    episodes: "Серии 50–59 (2019)",
    type: "Опенинг",
    img: "https://i.ibb.co/YTJRmk3g/image.png",
    tags: ["Опенинг 5", "Сезон 3", "Linked Horizon", "Часть 2", "Недооценённый"],
    rating: "8.4",
    views: "Данные уточняются (≈)",
    meaningScore: "Высокая — музыка кульминации сезона 3",
    isayama: "Прямую цитату Исаямы об этой песне подтвердить не удалось — проверьте интервью. Русское название — буквальный перевод японского.",
    synopsis: `<strong>Возвращение Linked Horizon во второй половине третьего сезона.</strong> После траурного «Red Swan» Revo снова встал у руля опенинга, и это его пятая работа для франшизы.

Название сочетает два слова-антипода: <em>«стремление» (憧憬) и «трупы» (屍)</em>. Путь мечты в этой истории вымощен погибшими — и это та самая тема, которая приводит сезон к кульминации.

Эндингом второй части стал «Name of Love» группы Cinema Staff.`,
    details: [
      { icon: "🎤", label: "Исполнитель", text: "Linked Horizon" },
      { icon: "📺", label: "Где звучит", text: "Опенинг 5 (серии 50–59)" },
      { icon: "🎼", label: "Стиль", text: "Оркестровый рок, хор, марш" },
      { icon: "🏁", label: "Роль", text: "Опенинг кульминации сезона 3" },
    ],
    meaning: {
      title: "Что значит песня",
      text: `Мечта и смерть здесь неразделимы: <strong>каждый шаг к цели оплачен чьей-то жизнью</strong>. Это самый прямой разговор об этой цене во всех опенингах.`,
    },
    difficulty: "Задача — не звучать как перепевка прежних гимнов Linked Horizon, но сохранить фирменную мощь. Поклонники нередко считают, что песня похожа на прежние работы Revo, поэтому её недооценивают.",
    fans: [
      { title: "Самый недооценённый", text: "Часто называют одним из самых недооценённых опенингов: из-за схожести с прежними песнями Linked Horizon её слушают реже." },
      { title: "Сильнее в контексте", text: "Фанаты отмечают, что песня раскрывается именно в паре с сюжетом второй половины сезона." },
    ],
    facts: [
      { title: "Пятый опенинг", text: "Linked Horizon исполнила опенинги 1, 2, 3, 5 и 8." },
      { title: "Контраст с «Red Swan»", text: "Сезон 3 — единственный, где два опенинга написаны в разных стилях разными авторами." },
    ],
  },

  /* ═════════ СЕЗОН 4 ═════════ */
  {
    id: "my-war",
    s: 4,
    slot: "Опенинг 6 из 8",
    title: "My War",
    official: "Boku no Sensou (僕の戦争)",
    titleRu: "Моя война",
    titleJp: "僕の戦争",
    artist: "Shinsei Kamattechan",
    composer: "Shinsei Kamattechan",
    season: "Сезон 4 · Часть 1 · Опенинг",
    episodes: "Серии 60–75 (2020–2021)",
    type: "Опенинг",
    img: "https://i.ibb.co/bR5QrM9x/image.png",
    tags: ["Опенинг 6", "Сезон 4", "Shinsei Kamattechan", "MAPPA", "Победитель Crunchyroll"],
    rating: "9.2",
    views: "Десятки/сотни миллионов (≈, уточнить)",
    meaningScore: "Очень высокая — музыка новой, тёмной эпохи",
    isayama: "Это подтверждённая реакция Исаямы: в интервью Natalie он сказал, что как преданный фанат Shinsei Kamattechan очень рад, что опенинг сочинили именно они. Обложку сингла, как и у «Yuugure no Tori», нарисовал сам Исаяма.",
    synopsis: `<strong>Первый опенинг финального сезона и первый опенинг MAPPA.</strong> Группа Shinsei Kamattechan уже работала с франшизой: их «Yuugure no Tori» был эндингом 2 сезона. Теперь они вернулись, чтобы открыть сезон, в котором герои меняются местами с врагами.

Название «My War» подчёркивает: <em>у каждой стороны — своя война</em>. Нервная, резкая, почти исповедальная песня совсем не похожа на оркестровые гимны Linked Horizon.

Вокалист Ноко говорил, что в песне собраны все стили группы: жёсткий, глубокий, тихий, красивый. Он добавил, что у Исаямы с группой много общего, поэтому сотрудничество получилось естественным.`,
    details: [
      { icon: "🎤", label: "Исполнитель", text: "Shinsei Kamattechan" },
      { icon: "📺", label: "Где звучит", text: "Опенинг 6 (серии 60–75)" },
      { icon: "🏆", label: "Награда", text: "Лучшая заставка на Crunchyroll Anime Awards 2022" },
      { icon: "🎼", label: "Стиль", text: "Альтернативный рок, нервная эмоциональность" },
    ],
    meaning: {
      title: "Что значит песня",
      text: `Песня говорит от лица человека, для которого <strong>война стала личным делом</strong>. Нет «правых» и «неправых» — есть только своя боль и своя цель.`,
    },
    difficulty: "Отойти от оркестровой традиции Linked Horizon и при этом попасть в тон сюжета, который стал намного темнее.",
    fans: [
      { title: "Признание аудитории и жюри", text: "Опенинг выиграл Crunchyroll Anime Awards 2022 в категории лучшей заставки, а сингл вошёл в топ-10 мирового Billboard World Digital Song Sales." },
      { title: "Смена эпохи", text: "Одни фанаты в восторге от нового звучания, другим не хватает оркестрового пафоса первых сезонов." },
    ],
    facts: [
      { title: "Вторая работа группы", text: "После «Yuugure no Tori» (2017) это вторая песня Shinsei Kamattechan для аниме." },
      { title: "Обложки Исаямы", text: "Обе обложки группы для «Атаки Титанов» нарисованы самим автором манги." },
    ],
  },
  {
    id: "the-rumbling",
    s: 4,
    slot: "Опенинг 7 из 8",
    title: "The Rumbling",
    official: "The Rumbling",
    titleRu: "Дрожь земли",
    titleJp: "ザ・ランブリング",
    artist: "SiM",
    composer: "SiM",
    season: "Сезон 4 · Часть 2 · Опенинг",
    episodes: "Серии 76–87 (2022)",
    type: "Опенинг",
    img: "https://i.ibb.co/fbfMKYx/image.png",
    tags: ["Опенинг 7", "Сезон 4", "SiM", "Тяжёлый рок", "Rumbling"],
    rating: "9.3",
    views: "Сотни миллионов (≈, уточнить)",
    meaningScore: "Очень высокая — музыка апокалипсиса",
    isayama: "Песня связана с центральным событием финала. Прямую цитату Исаямы подтвердить не удалось. Зато известно слово самой группы: SiM говорили, что хотели уважать традиционную линию опенингов «Атаки Титанов», добавив свой почерк.",
    synopsis: `<strong>Музыка конца света.</strong> SiM — японская рок-группа с тяжёлым звучанием — написала седьмой опенинг к самой мрачной части истории.

Тяжёлые гитары, агрессивный вокал и ощущение неизбежного: песня звучит как <em>марш топчущих Титанов</em>, от которого дрожит земля.

Это резкий контраст с героическими гимнами первых сезонов: здесь нет романтики борьбы — только сила, разрушение и выбор, за которым нет возврата.`,
    details: [
      { icon: "🎤", label: "Исполнитель", text: "SiM" },
      { icon: "📺", label: "Где звучит", text: "Опенинг 7 (серии 76–87)" },
      { icon: "🎼", label: "Стиль", text: "Тяжёлый рок, металкор-элементы" },
      { icon: "🌍", label: "Тема", text: "Rumbling — Дрожь земли" },
    ],
    meaning: {
      title: "Что значит песня",
      text: `Песня говорит от лица <strong>неостановимой силы</strong>: пути назад нет, а цена известна.`,
    },
    difficulty: "Передать апокалиптический масштаб и при этом сохранить узнаваемый стиль группы и традиции франшизы.",
    fans: [
      { title: "Хайп перед эпизодами", text: "Фанаты ждали опенинг как отдельное событие; многие слушали его на повторе." },
      { title: "Контрастная реакция", text: "Одни в восторге от смены стиля, другим не хватает прежних оркестровых гимнов." },
    ],
    facts: [
      { title: "Седьмой по счёту", text: "Это седьмой опенинг ТВ-аниме; SiM ранее писала опенинги для Shingeki no Bahamut." },
      { title: "Тематическая кульминация", text: "Название напрямую отсылает к событию, вокруг которого строится финал." },
    ],
  },
  {
    id: "under-the-tree",
    s: 4,
    slot: "Тема финала",
    title: "Under the Tree",
    official: "Under the Tree",
    titleRu: "Под деревом",
    titleJp: "アンダー・ザ・ツリー",
    artist: "SiM",
    composer: "SiM (слова — MAH)",
    season: "Сезон 4 · The Final Chapters, часть 1",
    episodes: "Первый спецвыпуск финала (март 2023)",
    type: "Тема финала",
    img: "https://i.ibb.co/dq7Swwy/image.png",
    tags: ["Тема финала", "Сезон 4", "SiM", "Final Chapters", "Эмоциональная"],
    rating: "9.0",
    views: "Данные уточняются (≈)",
    meaningScore: "Высокая — эмоциональное сердце финала",
    isayama: "Прямую цитату Исаямы об этой песне подтвердить не удалось. Известно слово автора текста: вокалист SiM MAH сказал, что не хочет раскрывать смысл песни раньше времени, чтобы не спойлерить.",
    synopsis: `<strong>Не опенинг, а тема финала.</strong> Под этой песней открылась первая часть спецвыпуска «The Final Chapters». Официально её не считают номерным опенингом, а называют темой финала.

SiM вернулась после «The Rumbling», но звучание здесь иное: <em>мягче, печальнее и более личное</em>. Слова написал вокалист MAH.

Полная версия вышла 4 марта 2023 года, на следующий день после телепремьеры.`,
    details: [
      { icon: "🎤", label: "Исполнитель", text: "SiM" },
      { icon: "✍", label: "Слова", text: "MAH (вокалист SiM)" },
      { icon: "📺", label: "Где звучит", text: "Final Chapters, часть 1 (март 2023)" },
      { icon: "🎼", label: "Стиль", text: "Рок-баллада" },
    ],
    meaning: {
      title: "Что значит песня",
      text: `Песня о <strong>прощании и памяти</strong>: после апокалипсиса «Rumbling» остаётся тишина и дерево, у которого всё заканчивается.`,
    },
    difficulty: "Написать песню о финале так, чтобы не раскрыть сюжет: автор слов сам просил не спешить с объяснениями.",
    fans: [
      { title: "Слёзы под гитару", text: "Фанаты часто называют её самой эмоциональной песней финального сезона." },
      { title: "Контраст с «The Rumbling»", text: "Многие удивились, что та же группа сыграла так тихо после тяжёлого опенинга." },
    ],
    facts: [
      { title: "Тема, а не опенинг", text: "Под номером 8 в списке опенингов идёт уже «Saigo no Kyojin»; «Under the Tree» — отдельная тема." },
      { title: "Вторая работа SiM", text: "Группа дважды участвовала в финале: «The Rumbling» и «Under the Tree»." },
    ],
  },
  {
    id: "saigo-no-kyojin",
    s: 4,
    slot: "Опенинг 8 из 8",
    title: "Saigo no Kyojin",
    official: "The Last Titan",
    titleRu: "Последний титан",
    titleJp: "最後の巨人",
    artist: "Linked Horizon (Revo)",
    composer: "Revo (музыка и слова)",
    season: "Сезон 4 · The Final Chapters, часть 2",
    episodes: "Финал аниме (ноябрь 2023)",
    type: "Опенинг",
    img: "https://i.ibb.co/xKRKLpBw/image.png",
    tags: ["Опенинг 8", "Сезон 4", "Linked Horizon", "Финал", "Возвращение Revo"],
    rating: "8.8",
    views: "Данные уточняются (≈)",
    meaningScore: "Высокая — замыкает круг франшизы",
    isayama: "Прямую цитату Исаямы об этой песне подтвердить не удалось — проверьте интервью. Важно: Linked Horizon, с которой аниме начиналось в 2013 году, вернулась, чтобы закрыть его.",
    synopsis: `<strong>Финальный опенинг: круг замкнулся.</strong> Linked Horizon вернулась для опенинга последней серии. Песня звучит в эпизодической версии финала, куда вошли оба спецвыпуска.

Вместе с ним прозвучали две новые песни: эндинг «Itterasshai» (Ai Higuchi) и тема финала «Nisennen… Moshiku wa… Nimannengo no Kimi e…» от Linked Horizon.

Для Revo это завершение десятилетнего пути: с «Guren no Yumiya» в 2013 году он открывал аниме и теперь закрыл его.`,
    details: [
      { icon: "🎤", label: "Исполнитель", text: "Linked Horizon" },
      { icon: "📺", label: "Где звучит", text: "Финальный эпизод аниме (2023)" },
      { icon: "🔚", label: "Роль", text: "Опенинг 8 из 8 — последний" },
      { icon: "🎼", label: "Стиль", text: "Оркестровый рок, хор" },
    ],
    meaning: {
      title: "Что значит песня",
      text: `Название — «Последний титан». Песня подводит итог: <strong>всё, что начиналось как клятва, заканчивается прощанием</strong>.`,
    },
    difficulty: "Закрыть десятилетнюю историю так, чтобы звучать и как первый опенинг, и как финал.",
    fans: [
      { title: "Ностальгия", text: "Возвращение Linked Horizon в финале фанаты восприняли как красивое завершение круга." },
      { title: "Разные ожидания", text: "Часть зрителей хотела более мощного звучания, как в «Guren no Yumiya»; другим понравилась сдержанность." },
    ],
    facts: [
      { title: "Пять опенингов Linked Horizon", text: "Revo исполнил опенинги 1, 2, 3, 5 и 8, а также эндинги «Akatsuki no Requiem» и финальную песню." },
      { title: "Финальный пакет", text: "Опенинг, эндинг Ai Higuchi и тема Linked Horizon прозвучали в одном выпуске." },
    ],
  },
];

/* ── ВСЕ ЭНДИНГИ ── */
const endings = [
  ["Сезон 1", "Серии 1–13", "Utsukushiki Zankoku na Sekai", "美しき残酷な世界", "Yoko Hikasa"],
  ["Сезон 1", "Серии 14–25", "Great Escape", "great escape", "Cinema Staff"],
  ["Сезон 2", "Серии 26–37", "Yuugure no Tori", "夕暮れの鳥", "Shinsei Kamattechan"],
  ["Сезон 3 · ч.1", "Серии 38–49", "Akatsuki no Requiem", "暁の鎮魂歌", "Linked Horizon"],
  ["Сезон 3 · ч.2", "Серии 50–59", "Name of Love", "Name of Love", "Cinema Staff"],
  ["Сезон 4 · ч.1", "Серии 60–75", "Shogeki (Shock)", "衝撃", "Yuko Ando"],
  ["Сезон 4 · ч.2", "Серии 76–87", "Akuma no Ko", "悪魔の子", "Ai Higuchi"],
  ["Final Chapters", "Финал (2023)", "Itterasshai (See You Later)", "いってらっしゃい", "Ai Higuchi"],
];

const team = [
  {
    name: "Хироюки Савано",
    role: "Основной композитор · Сезоны 1–3, затем Финальный сезон",
    desc: "Автор большей части оркестрово-электронного звука серии. Известен латинскими названиями треков со странной орфографией и вокалом как инструментом. Его треки — основа боевых сцен.",
  },
  {
    name: "Кота Ямамото",
    role: "Композитор · Финальный сезон",
    desc: "Работал над музыкой финального сезона вместе с Савано. Его работа — более мрачные, атмосферные и камерные композиции.",
  },
  {
    name: "Revo / Linked Horizon",
    role: "Опенинги 1, 2, 3, 5 и 8, эндинг «Akatsuki no Requiem»",
    desc: "Автор «Guren no Yumiya», «Jiyuu no Tsubasa», «Shinzou wo Sasageyo!», «Shoukei to Shikabane no Michi» и «Saigo no Kyojin». Создал образ эпического гимна человечества. Выросло из проекта Sound Horizon.",
  },
  {
    name: "Yoshiki и HYDE",
    role: "Опенинг 4 (сезон 3, часть 1)",
    desc: "Две звезды японского рока, объединившиеся ради «Red Swan». Дали сезону траурное, величественное звучание.",
  },
  {
    name: "Shinsei Kamattechan",
    role: "Эндинг сезона 2 и опенинг 6",
    desc: "Группа, с которой связаны «Yuugure no Tori» и «My War». Обе обложки нарисовал Исаяма, который называл себя поклонником группы.",
  },
  {
    name: "SiM",
    role: "Опенинг 7 и тема «Under the Tree»",
    desc: "Тяжёлая рок-группа. «The Rumbling» стал музыкой апокалипсиса, а «Under the Tree» — эмоциональной песней первой части финала.",
  },
  {
    name: "Cinema Staff",
    role: "Эндинги «Great Escape» и «Name of Love»",
    desc: "Рок-группа, исполнившая два эндинга: во второй половине сезона 1 и во второй части сезона 3.",
  },
  {
    name: "Ai Higuchi",
    role: "Эндинги финального сезона",
    desc: "Исполнила «Akuma no Ko» и «Itterasshai» — два эндинга последней части франшизы.",
  },
  {
    name: "Yuko Ando",
    role: "Эндинг сезона 4, часть 1",
    desc: "Исполнительница «Shogeki (Shock)» — первого эндинга финального сезона.",
  },
  {
    name: "Ёко Хикаса",
    role: "Эндинг 1 сезона",
    desc: "Исполнительница «Utsukushiki Zankoku na Sekai». Мягкий вокал на контрасте с кровавым сюжетом.",
  },
];

const seasonMap = [
  ["Сезон 1", "Guren no Yumiya · Jiyuu no Tsubasa · Utsukushiki Zankoku na Sekai · Great Escape"],
  ["Сезон 2", "Shinzou wo Sasageyo! · Yuugure no Tori"],
  ["Сезон 3", "Red Swan · Akatsuki no Requiem · Shoukei to Shikabane no Michi · Name of Love"],
  ["Сезон 4 (Финальный)", "My War · Shogeki · The Rumbling · Akuma no Ko · Under the Tree · Saigo no Kyojin · Itterasshai"],
];

const openingsOrder = tracks
  .filter((t) => t.slot.startsWith("Опенинг") || t.slot === "Тема финала")
  .map((t) => t);

export default function Music({ navigate }) {
  const observerRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observerRef.current.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll(".rn-fade").forEach((el) =>
      observerRef.current.observe(el)
    );
    return () => observerRef.current?.disconnect();
  }, []);

  const placeholder = (t) =>
    `https://placehold.co/200x300/111/c0392b?text=${encodeURIComponent(t)}`;

  const goSeason = (n) => {
    const el = document.getElementById(`season-${n}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const baseCount = tracks.length;

  return (
    <>
      <div className="noise-overlay" />
      <div className="blood-splatter top-left" />

      {/* ── HEADER ── */}
      <section className="char-page-header">
        <div className="container">
          <div className="char-portrait fade-in-up">
            <img
              src="https://i.ibb.co/j91zcgBV/image.png" /* ← вставьте главное изображение страницы */
              onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x500/0a0a1a/c0392b?text=Музыка"; }}
              alt="Музыка AoT"
            />
            <p className="portrait-caption">Звук вселенной · Опенинги, эндинги, OST</p>
          </div>
          <div className="char-intro fade-in-up delay-1">
            <p className="breadcrumb">
              <a onClick={() => navigate("home")}>Главная</a> › Вселенная › Музыка
            </p>
            <h1>Музыка «Атаки Титанов»</h1>
            <p className="char-subtitle">Савано · Linked Horizon · Yoshiki &amp; HYDE · Shinsei Kamattechan · SiM</p>
            <p className="char-lead">
              Музыка — половина силы «Атаки Титанов». От маршей Linked Horizon до электро-оркестра Савано и тяжёлого рока SiM: разбираем все опенинги, ключевые эндинги и OST по сезонам — смысл, официальные названия, реакцию фанатов и историю создания.
            </p>

            <div className="rn-season-nav">
              {seasons.map((s) => (
                <a className="rn-season-pill" key={s.n} onClick={() => goSeason(s.n)}>
                  {s.title}
                </a>
              ))}
            </div>

            <table className="char-meta-table">
              <tbody>
                <tr><td>Разобрано треков</td><td>{tracks.length}</td></tr>
                <tr><td>Опенингов в аниме</td><td>8</td></tr>
                <tr><td>Эндингов в аниме</td><td>8</td></tr>
                <tr><td>Темы финала</td><td>Under the Tree (SiM) · Nisennen… (Linked Horizon)</td></tr>
                <tr><td>Главный композитор</td><td>Хироюки Савано</td></tr>
                <tr><td>Главные исполнители</td><td>Linked Horizon, Yoshiki &amp; HYDE, Shinsei Kamattechan, SiM</td></tr>
                <tr><td>Сезоны</td><td>1, 2, 3, 4 (Финальный)</td></tr>
                <tr><td>Лучший по оценке фанатов</td><td>YouSeeBIGGIRL/T:T — 9.7 / 10</td></tr>
                <tr><td>Примечание</td><td>Цифры приблизительные (≈)</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── TRACKS BY SEASON ── */}
      <section className="char-content" style={{ paddingTop: "60px" }}>
        <div className="container">
          <div className="char-main">

            {seasons.map((se) => (
              <div key={se.n}>
                <div className="article-section rn-fade rn-season-banner" id={`season-${se.n}`}>
                  <p className="rn-season-tag">{se.year} · {se.eps} · {se.studio}</p>
                  <h2>{se.title}</h2>
                  <p className="rn-season-text">{se.text}</p>
                  <div className="rn-season-chips">
                    <span className="rn-tag">{se.ops}</span>
                    <span className="rn-tag">{se.eds}</span>
                  </div>
                </div>

                {tracks.filter((t) => t.s === se.n).map((tr) => {
                  const idx = tracks.indexOf(tr);
                  return (
                    <div key={tr.id} className="article-section rn-fade rn-novel-block">

                      <h2>
                        <span>{String(idx + 1).padStart(2, "0")}</span>
                        {tr.title}
                      </h2>
                      <p className="rn-subtitle-line">
                        <em>{tr.titleRu}</em> · <strong>{tr.artist}</strong> · {tr.season} · {tr.type}
                      </p>

                      <div className="rn-tags">
                        <span className="rn-slot-badge">{tr.slot}</span>
                        {tr.tags.map((t) => (
                          <span className="rn-tag" key={t}>{t}</span>
                        ))}
                        <span className="rn-rating">★ {tr.rating}</span>
                      </div>

                      <div className="rn-main-grid">
                        <div className="rn-cover-wrap">
                          <img
                            src={tr.img || placeholder(tr.title)}
                            alt={tr.title}
                            className="rn-cover"
                            onError={(e) => { e.target.onerror = null; e.target.src = placeholder(tr.title); }}
                          />
                          <div className="rn-cover-meta">
                            <div className="rn-meta-row"><span>Официальное название</span><span>{tr.official}</span></div>
                            <div className="rn-meta-row"><span>Японское название</span><span>{tr.titleJp}</span></div>
                            <div className="rn-meta-row"><span>Номер</span><span>{tr.slot}</span></div>
                            <div className="rn-meta-row"><span>Исполнитель</span><span>{tr.artist}</span></div>
                            <div className="rn-meta-row"><span>Композитор</span><span>{tr.composer}</span></div>
                            <div className="rn-meta-row"><span>Сезон</span><span>{tr.season}</span></div>
                            <div className="rn-meta-row"><span>Серии</span><span>{tr.episodes}</span></div>
                            <div className="rn-meta-row"><span>Просмотры</span><span>{tr.views}</span></div>
                            <div className="rn-meta-row rn-meta-connection"><span>Значение для серии</span><span>{tr.meaningScore}</span></div>
                          </div>
                        </div>

                        <div className="rn-synopsis">
                          <p className="rn-synopsis-label">О треке</p>
                          <div
                            className="rn-synopsis-text"
                            dangerouslySetInnerHTML={{ __html: tr.synopsis.replace(/\n\n/g, "</p><p>") }}
                          />
                        </div>
                      </div>

                      <div className="rn-details-grid">
                        {tr.details.map((d) => (
                          <div className="rn-detail-card" key={d.label}>
                            <span className="rn-detail-icon">{d.icon}</span>
                            <span className="rn-detail-label">{d.label}</span>
                            <p className="rn-detail-text">{d.text}</p>
                          </div>
                        ))}
                      </div>

                      {/* MEANING + DIFFICULTY */}
                      <div className="rn-deep-dive">
                        <p className="rn-deep-title">🎼 Смысл и создание</p>
                        <div className="rn-deep-grid">
                          <div className="rn-deep-card rn-deep-annie">
                            <p className="rn-deep-card-title">{tr.meaning.title}</p>
                            <div
                              className="rn-deep-text"
                              dangerouslySetInnerHTML={{ __html: tr.meaning.text }}
                            />
                          </div>
                          <div className="rn-deep-card rn-deep-mikasa">
                            <p className="rn-deep-card-title">Насколько это было сложно</p>
                            <div className="rn-deep-text">{tr.difficulty}</div>
                          </div>
                        </div>
                      </div>

                      {/* ISAYAMA */}
                      <div className="rn-isayama-block">
                        <span className="rn-isayama-icon">✏</span>
                        <div>
                          <p className="rn-isayama-label">Официальный комментарий Исаямы</p>
                          <p className="rn-isayama-text">{tr.isayama}</p>
                        </div>
                      </div>

                      {/* FAN REACTION */}
                      <p className="rn-facts-title">Реакция фанатов</p>
                      <div className="mil-members-list">
                        {tr.fans.map((f) => (
                          <div className="mil-member-row" key={f.title}>
                            <div className="mil-member-head">
                              <span className="mil-member-name">{f.title}</span>
                            </div>
                            <p className="mil-member-desc">{f.text}</p>
                          </div>
                        ))}
                      </div>

                      {/* FACTS */}
                      <p className="rn-facts-title" style={{ marginTop: "24px" }}>Интересные факты</p>
                      <div className="mil-members-list">
                        {tr.facts.map((f) => (
                          <div className="mil-member-row" key={f.title}>
                            <div className="mil-member-head">
                              <span className="mil-member-name">{f.title}</span>
                            </div>
                            <p className="mil-member-desc">{f.text}</p>
                          </div>
                        ))}
                      </div>

                    </div>
                  );
                })}
              </div>
            ))}

            {/* OPENINGS CHRONOLOGY */}
            <div className="article-section rn-fade">
              <h2><span>{String(baseCount + 1).padStart(2, "0")}</span>Хронология опенингов (8 из 8)</h2>
              <div style={{ overflowX: "auto" }}>
                <table className="rn-compare-table">
                  <thead>
                    <tr><th>№</th><th>Опенинг</th><th>Официальное название</th><th>Исполнитель</th><th>Сезон</th><th>Серии</th></tr>
                  </thead>
                  <tbody>
                    {openingsOrder.map((t) => (
                      <tr key={t.id}>
                        <td><strong>{t.slot.replace(" из 8", "")}</strong></td>
                        <td>{t.title}</td>
                        <td>{t.official}</td>
                        <td>{t.artist}</td>
                        <td>{t.season}</td>
                        <td>{t.episodes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="rn-table-note">
                Тема финала «Nisennen… Moshiku wa… Nimannengo no Kimi e…» (Linked Horizon) прозвучала в финальном выпуске после «Under the Tree» и опенингом не считается.
              </p>
            </div>

            {/* ENDINGS */}
            <div className="article-section rn-fade">
              <h2><span>{String(baseCount + 2).padStart(2, "0")}</span>Все эндинги (8 из 8)</h2>
              <div style={{ overflowX: "auto" }}>
                <table className="rn-compare-table">
                  <thead>
                    <tr><th>Сезон</th><th>Серии</th><th>Эндинг</th><th>Японское название</th><th>Исполнитель</th></tr>
                  </thead>
                  <tbody>
                    {endings.map((e) => (
                      <tr key={e[2]}>
                        <td><strong>{e[0]}</strong></td>
                        <td>{e[1]}</td>
                        <td>{e[2]}</td>
                        <td>{e[3]}</td>
                        <td>{e[4]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* TEAM */}
            <div className="article-section rn-fade">
              <h2><span>{String(baseCount + 3).padStart(2, "0")}</span>Команда и музыканты</h2>
              <div className="mil-members-list">
                {team.map((m) => (
                  <div className="mil-member-row" key={m.name}>
                    <div className="mil-member-head">
                      <span className="mil-member-name">{m.name}</span>
                      <span className="mil-member-role"> · {m.role}</span>
                    </div>
                    <p className="mil-member-desc">{m.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* SEASON MAP */}
            <div className="article-section rn-fade">
              <h2><span>{String(baseCount + 4).padStart(2, "0")}</span>Музыка по сезонам</h2>
              <div style={{ overflowX: "auto" }}>
                <table className="rn-compare-table">
                  <thead>
                    <tr><th>Сезон</th><th>Ключевые треки</th></tr>
                  </thead>
                  <tbody>
                    {seasonMap.map(([s, t]) => (
                      <tr key={s}><td><strong>{s}</strong></td><td>{t}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* COMPARISON */}
            <div className="article-section rn-fade">
              <h2><span>{String(baseCount + 5).padStart(2, "0")}</span>Сравнение треков</h2>
              <div style={{ overflowX: "auto" }}>
                <table className="rn-compare-table">
                  <thead>
                    <tr>
                      <th>Трек</th><th>Тип</th><th>Сезон</th><th>Оценка</th><th>Значение</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tracks.map((t) => (
                      <tr key={t.id}>
                        <td><strong>{t.title}</strong></td>
                        <td>{t.type}</td>
                        <td>{t.season}</td>
                        <td>{t.rating}</td>
                        <td>{t.meaningScore}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* WHERE TO START */}
            <div className="article-section rn-fade">
              <h2><span>{String(baseCount + 6).padStart(2, "0")}</span>С чего начать слушать?</h2>
              <div className="rn-start-grid">
                <div className="rn-start-card">
                  <span className="rn-start-num">01</span>
                  <p className="rn-start-title">Если вы новичок</p>
                  <p className="rn-start-text">Начните с <strong>Guren no Yumiya</strong> — это визитная карточка серии.</p>
                </div>
                <div className="rn-start-card">
                  <span className="rn-start-num">02</span>
                  <p className="rn-start-title">Если хотите экшен</p>
                  <p className="rn-start-text"><strong>YouSeeBIGGIRL/T:T</strong> — звук битв и трансформаций.</p>
                </div>
                <div className="rn-start-card">
                  <span className="rn-start-num">03</span>
                  <p className="rn-start-title">Если любите тяжёлую музыку</p>
                  <p className="rn-start-text"><strong>The Rumbling</strong> — апокалиптический рок финального сезона.</p>
                </div>
                <div className="rn-start-card">
                  <span className="rn-start-num">04</span>
                  <p className="rn-start-title">Если хотите эмоций</p>
                  <p className="rn-start-text"><strong>Utsukushiki Zankoku na Sekai</strong> и <strong>Under the Tree</strong> — лирика и прощание.</p>
                </div>
              </div>
            </div>

            <div className="char-nav fade-in-up" style={{ marginTop: "40px" }}>
              <a onClick={() => navigate("ranobe")}>Ранобе</a>
              <a onClick={() => navigate("home")}>Главная</a>
              <a onClick={() => navigate("series")}>Серии аниме</a>
            </div>
          </div>

          {/* SIDEBAR */}
          <aside className="char-sidebar">
            <div className="sidebar-card fade-in-up delay-2">
              <h3>Оценки фанатов (≈)</h3>
              {tracks.map((t) => (
                <div className="sidebar-stat" key={t.id}>
                  <span className="s-label">{t.title}</span>
                  <span className="s-val">{t.rating} / 10</span>
                </div>
              ))}
            </div>
            <div className="sidebar-card fade-in-up delay-2">
              <h3>Исполнители</h3>
              {tracks.map((t) => (
                <div className="sidebar-stat" key={t.id}>
                  <span className="s-label">{t.title}</span>
                  <span className="s-val">{t.artist}</span>
                </div>
              ))}
            </div>
            <div className="sidebar-card fade-in-up delay-2">
              <h3>Сезоны</h3>
              {seasons.map((s) => (
                <div className="sidebar-stat" key={s.n}>
                  <a className="s-label rn-side-link" onClick={() => goSeason(s.n)}>{s.title}</a>
                  <span className="s-val">{s.ops}</span>
                </div>
              ))}
            </div>
            <div className="sidebar-card fade-in-up delay-3">
              <h3>Навигация</h3>
              <div className="sidebar-stat"><a onClick={() => navigate("ranobe")} style={{color:"var(--red-light)",textDecoration:"none",fontSize:".85rem",cursor:"pointer"}}>→ Ранобе</a></div>
              <div className="sidebar-stat"><a onClick={() => navigate("series")} style={{color:"var(--red-light)",textDecoration:"none",fontSize:".85rem",cursor:"pointer"}}>→ Серии аниме</a></div>
              <div className="sidebar-stat"><a onClick={() => navigate("studio")} style={{color:"var(--red-light)",textDecoration:"none",fontSize:".85rem",cursor:"pointer"}}>→ Студии</a></div>
              <div className="sidebar-stat"><a onClick={() => navigate("home")} style={{color:"var(--red-light)",textDecoration:"none",fontSize:".85rem",cursor:"pointer"}}>← Главная</a></div>
            </div>
          </aside>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <p>⚔ Attack on Titan Wiki · Фан-проект · Shingeki no Kyojin © Hajime Isayama · Kodansha · Цифры приблизительные</p>
        </div>
      </footer>
    </>
  );
}