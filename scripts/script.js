const questions = [
    // --- МЕХАНИКА---
    { question: "Автомобиль проехал 60 км за 0.5 часа. Какова его скорость (км/ч)?", options: ["30", "120", "60", "90"], correct: 1, usedQuestion: false },
    { question: "Тело движется со скоростью 5 м/с. Какой путь оно пройдет за 10 секунд?", options: ["2 м", "50 м", "15 м", "100 м"], correct: 1, usedQuestion: false },
    { question: "Ускорение тела 2 м/с². На сколько увеличится его скорость за 3 секунды?", options: ["6 м/с", "1.5 м/с", "5 м/с", "2/3 м/с"], correct: 0, usedQuestion: false },
    { question: "Свободное падение длилось 2 с. Какую скорость набрало тело (g=10)?", options: ["5 м/с", "10 м/с", "20 м/с", "40 м/с"], correct: 2, usedQuestion: false },
    { question: "Какая величина характеризует быстроту изменения скорости?", options: ["Путь", "Ускорение", "Сила", "Перемещение"], correct: 1, usedQuestion: false },
    { question: "Вектор, соединяющий начальное и конечное положение тела:", options: ["Траектория", "Путь", "Перемещение", "Линия"], correct: 2, usedQuestion: false },
    { question: "На тело массой 2 кг действует сила 10 Н. Чему равно ускорение (м/с²)?", options: ["20", "5", "12", "0.2"], correct: 1, usedQuestion: false },
    { question: "Масса тела 5 кг. Чему равна его сила тяжести на Земле (g=10)?", options: ["0.5 Н", "5 Н", "50 Н", "500 Н"], correct: 2, usedQuestion: false },
    { question: "Сила упругости при жесткости 100 Н/м и растяжении 0.1 м равна:", options: ["1000 Н", "10 Н", "110 Н", "90 Н"], correct: 1, usedQuestion: false },
    { question: "Первый закон Ньютона — это закон...", options: ["Трения", "Ускорения", "Инерции", "Тяготения"], correct: 2, usedQuestion: false },
    { question: "Импульс тела массой 3 кг, движущегося со скоростью 4 м/с, равен:", options: ["12 кг·м/с", "7 кг·м/с", "1.33 кг·м/с", "0.75 кг·м/с"], correct: 0, usedQuestion: false },
    { question: "Работа силы 5 Н при перемещении тела на 4 метра равна:", options: ["1.25 Дж", "9 Дж", "20 Дж", "0.8 Дж"], correct: 2, usedQuestion: false },
    { question: "Кинетическая энергия тела массой 2 кг при скорости 3 м/с:", options: ["6 Дж", "18 Дж", "9 Дж", "12 Дж"], correct: 2, usedQuestion: false },
    { question: "Производная координаты по времени — это:", options: ["Ускорение", "Скорость", "Сила", "Путь"], correct: 1, usedQuestion: false },
    { question: "Вектор скорости при движении по окружности направлен:", options: ["К центру", "От центра", "По касательной", "Вниз"], correct: 2, usedQuestion: false },
    { question: "Центростремительное ускорение при увеличении v в 2 раза (R=const):", options: ["Растет в 2 раза", "Растет в 4 раза", "Падает", "0"], correct: 1, usedQuestion: false },
    { question: "При свободном падении без v0 скорость через 3 с (g=10) равна:", options: ["10", "20", "30", "45"], correct: 2, usedQuestion: false },
    { question: "Мера инертности тела — это:", options: ["Сила", "Вес", "Масса", "Плотность"], correct: 2, usedQuestion: false },
    { question: "Сила трения покоя всегда направлена:", options: ["К опоре", "Против возможного движения", "Вниз", "Вверх"], correct: 1, usedQuestion: false },
    { question: "Закон Гука: сила упругости пропорциональна:", options: ["Массе", "Скорости", "Деформации", "Времени"], correct: 2, usedQuestion: false },
    { question: "Произведение массы на скорость — это:", options: ["Сила", "Энергия", "Импульс", "Мощность"], correct: 2, usedQuestion: false },
    { question: "Сила Архимеда в жидкости равна:", options: ["mg", "ρgV", "ma", "F/S"], correct: 1, usedQuestion: false },
    { question: "При неупругом ударе тел сохраняется:", options: ["Энергия", "Импульс", "Скорость", "Форма"], correct: 1, usedQuestion: false },
    { question: "Закон всемирного тяготения: сила зависит от R как:", options: ["1/R", "1/R²", "R", "R²"], correct: 1, usedQuestion: false },
    { question: "Сила — причина изменения:", options: ["Массы", "Скорости", "Формы сосуда", "Времени"], correct: 1, usedQuestion: false },
    { question: "Направление силы тяжести всегда:", options: ["По вектору v", "К центру Земли", "Против v", "Вбок"], correct: 1, usedQuestion: false },
    { question: "Сила, зависящая только от свойств поверхностей:", options: ["Тяжести", "Трения", "Упругости", "Вес"], correct: 1, usedQuestion: false },
    { question: "Вес тела — это сила, действующая на:", options: ["Само тело", "Опору или подвес", "Центр Земли", "Нить"], correct: 1, usedQuestion: false },
    { question: "Если массу удвоить, а силу не менять, ускорение:", options: ["Удвоится", "Станет в 2 раза меньше", "Будет 0", "Не изменится"], correct: 1, usedQuestion: false },
    { question: "Сила упругости направлена против:", options: ["Скорости", "Деформации", "Тяжести", "Трения"], correct: 1, usedQuestion: false },
    { question: "Гравитационная постоянная G входит в закон:", options: ["Гука", "Ньютона (тяготения)", "Паскаля", "Кулона"], correct: 1, usedQuestion: false },

    // --- ТЕРМОДИНАМИКА (ЗАДАЧИ) ---
    { question: "Газу передали 500 Дж тепла, он совершил работу 200 Дж. Изменение внутр. энергии?", options: ["700 Дж", "300 Дж", "2.5 Дж", "1000 Дж"], correct: 1, usedQuestion: false },
    { question: "КПД тепловой машины 30%. Какую работу она совершит при получении 1000 Дж?", options: ["3000 Дж", "700 Дж", "300 Дж", "30 Дж"], correct: 2, usedQuestion: false },
    { question: "Для нагрева 1 кг меди на 10 К нужно 4000 Дж. Удельная теплоемкость меди?", options: ["400 Дж/(кг·К)", "40000 Дж/(кг·К)", "40 Дж/(кг·К)", "4000 Дж/(кг·К)"], correct: 0, usedQuestion: false },
    { question: "Процесс при постоянном объеме называется:", options: ["Изобарный", "Изохорный", "Изотермический", "Адиабатный"], correct: 1, usedQuestion: false },
    { question: "Сколько тепла выделится при сгорании 2 кг дров (q = 10 МДж/кг)?", options: ["5 МДж", "12 МДж", "20 МДж", "0.2 МДж"], correct: 2, usedQuestion: false },

    // --- МОЛЕКУЛЯРНАЯ ФИЗИКА ---
    { question: "Число молекул в 1 моле вещества:", options: ["Число Больцмана", "Число Авогадро", "Число Пи", "Заряд"], correct: 1, usedQuestion: false },
    { question: "Постоянная Больцмана k связывает T с:", options: ["Давлением", "Энергией молекул", "Массой", "Объемом"], correct: 1, usedQuestion: false },
    { question: "Уравнение идеального газа (P через n и T):", options: ["P = nkT", "P = nRT", "P = F/S", "P = ρgh"], correct: 0, usedQuestion: false },
    { question: "Изотермический процесс описывается законом:", options: ["Шарля", "Бойля-Мариотта", "Гей-Люссака", "Паскаля"], correct: 1, usedQuestion: false },
    { question: "При изохорном процессе (V=const) растет T. Давление:", options: ["Падает", "Растет", "Не меняется", "0"], correct: 1, usedQuestion: false },
    { question: "Относительная влажность воздуха измеряется в:", options: ["кг", "Па", "%", "°C"], correct: 2, usedQuestion: false },
    { question: "Переход из газа в жидкость — это:", options: ["Плавление", "Конденсация", "Сублимация", "Диффузия"], correct: 1, usedQuestion: false },
    { question: "Температура, при которой пар становится насыщенным:", options: ["Точка кипения", "Точка росы", "0 °C", "Критическая"], correct: 1, usedQuestion: false },
    { question: "Насыщенный пар (при T=const) при сжатии:", options: ["Повышает давление", "Давление неизменно", "Греется", "Мерзнет"], correct: 1, usedQuestion: false },
    { question: "Универсальная газовая постоянная R равна:", options: ["8.31", "1.38", "6.02", "9.8"], correct: 0, usedQuestion: false },
    { question: "Аморфные тела отличаются от кристаллов:", options: ["Прозрачностью", "Нет Т плавления", "Твердостью", "Цветом"], correct: 1, usedQuestion: false },
    { question: "Диффузия идет быстрее при:", options: ["Охлаждении", "Нагревании", "Сжатии", "Покое"], correct: 1, usedQuestion: false },
    { question: "Объем газа уменьшили в 2 раза при постоянной T. Как изменится давление?", options: ["Увеличится в 2 раза", "Уменьшится в 2 раза", "Не изменится", "Увеличится в 4 раза"], correct: 0, usedQuestion: false },
    { question: "Температура была 27 °C. Чему она равна в Кельвинах?", options: ["27 K", "-246 K", "300 K", "273 K"], correct: 2, usedQuestion: false },
    { question: "Количество вещества в 36 г воды (M = 18 г/моль):", options: ["1 моль", "0.5 моль", "2 моль", "18 моль"], correct: 2, usedQuestion: false },
    { question: "Хаотическое движение частиц в жидкости — это...", options: ["Диффузия", "Броуновское движение", "Конвекция", "Осмос"], correct: 1, usedQuestion: false },
    { question: "Прибор для измерения влажности воздуха:", options: ["Манометр", "Гигрометр", "Динамометр", "Весы"], correct: 1, usedQuestion: false },
    { question: "В каких единицах измеряется количество вещества?", options: ["Килограмм", "Литр", "Моль", "Атом"], correct: 2, usedQuestion: false },
    { question: "Число молей ν определяется как:", options: ["m/M", "M/m", "PV", "RT"], correct: 0, usedQuestion: false },
    { question: "При изобарном процессе V/T равно:", options: ["0", "const", "P", "n"], correct: 1, usedQuestion: false },
    { question: "Постоянная Больцмана k через R и Na:", options: ["R * Na", "R / Na", "Na / R", "1/R"], correct: 1, usedQuestion: false },
    { question: "С повышением влажности испарение:", options: ["Ускоряется", "Замедляется", "Не меняется", "0"], correct: 1, usedQuestion: false },
    { question: "Давление насыщенного пара зависит только от:", options: ["Объема", "Температуры", "Массы жидкости", "Времени"], correct: 1, usedQuestion: false },
    { question: "Абсолютная влажность — это:", options: ["%", "Плотность пара (г/м³)", "Масса воды", "P/Pн"], correct: 1, usedQuestion: false },
    { question: "Какое тело не имеет кристаллической решетки?", options: ["Алмаз", "Стекло", "Железо", "Лед"], correct: 1, usedQuestion: false },
    { question: "Силы взаимодействия молекул становятся силами отталкивания при:", options: ["Нагреве", "Сближении", "Растяжении", "0"], correct: 1, usedQuestion: false },
    { question: "Относительная атомная масса измеряется в:", options: ["кг", "а.е.м.", "моль", "Па"], correct: 1, usedQuestion: false },
    { question: "Молекула состоит из:", options: ["Только протонов", "Атомов", "Только электронов", "Кварков"], correct: 1, usedQuestion: false },
    { question: "Идеальный газ: объем молекул принят за:", options: ["Max", "0", "1 м³", "V сосуда"], correct: 1, usedQuestion: false },
    { question: "Постоянная R называется:", options: ["Больцмана", "Газовая универсальная", "Авогадро", "Планка"], correct: 1, usedQuestion: false },
    { question: "При сжатии газа его плотность:", options: ["Падает", "Растет", "Не меняется", "Становится 0"], correct: 1, usedQuestion: false },
    { question: "Пар в равновесии со своей жидкостью:", options: ["Перегретый", "Насыщенный", "Сухой", "Идеальный"], correct: 1, usedQuestion: false },
    { question: "Свойство жидкости сопротивляться течению:", options: ["Плотность", "Вязкость", "Инерция", "Вес"], correct: 1, usedQuestion: false },
    { question: "Переход из твердого тела в жидкость:", options: ["Кипение", "Плавление", "Сублимация", "Откачка"], correct: 1, usedQuestion: false },
    { question: "Броуновская частица движется из-за:", options: ["Ветра", "Ударов молекул", "Тяжести", "Магнитов"], correct: 1, usedQuestion: false },
    { question: "Прибор для измерения влажности по двум термометрам:", options: ["Барометр", "Психрометр", "Манометр", "Весы"], correct: 1, usedQuestion: false },
    { question: "Силы притяжения молекул действуют на расстоянии:", options: ["Любом", "Сравнимом с размером молекул", "1 км", "0"], correct: 1, usedQuestion: false },
    { question: "Какую скорость в милях в час должен был развить DeLorean в 'Назад в будущее'?", options: ["60", "77", "88", "100"], correct: 2, usedQuestion: false },
    { question: "В игре Portal пушки создают разрыв в пространстве. Как физики называют такой туннель?", options: ["Черная дыра", "Кротовая нора", "Струна", "Сингулярность"], correct: 1, usedQuestion: false },
    { question: "В фильме 'Интерстеллар' время на планете Миллер идет медленнее из-за...", options: ["Холода", "Гравитации черной дыры", "Скорости света", "Магнитного поля"], correct: 1, usedQuestion: false },
    { question: "Какой ученый, согласно легенде, воскликнул 'Эврика!', сидя в ванне?", options: ["Ньютон", "Эйнштейн", "Архимед", "Тесла"], correct: 2, usedQuestion: false },
    { question: "В комиксах Marvel металл щита Капитана Америка поглощает вибрации. Это нарушение закона...", options: ["Ома", "Сохранения энергии", "Гука", "Архимеда"], correct: 1, usedQuestion: false },

    // --- ЭЛЕКТРОСТАТИКА ---
    { question: "Сила взаимодействия зарядов определяется законом:", options: ["Ома", "Кулона", "Ампера", "Ньютона"], correct: 1, usedQuestion: false },
    { question: "Напряженность поля E — это отношение F к:", options: ["Расстоянию", "Заряду q", "Массе", "Работе"], correct: 1, usedQuestion: false },
    { question: "Потенциал — это характеристика поля:", options: ["Силовая", "Энергетическая", "Векторная", "Магнитная"], correct: 1, usedQuestion: false },
    { question: "Относительная диэлектрическая проницаемость вакуума:", options: ["0", "1", "8.85", "9*10⁹"], correct: 1, usedQuestion: false },
    { question: "Единица потенциала в системе СИ:", options: ["Кл", "В", "А", "Ом"], correct: 1, usedQuestion: false },
    { question: "При параллельном соединении конденсаторов C общая:", options: ["C1 + C2", "1/C1 + 1/C2", "C1 * C2", "0"], correct: 0, usedQuestion: false },
    { question: "Энергия конденсатора (основная формула):", options: ["CU/2", "CU²/2", "qU", "Ed"], correct: 1, usedQuestion: false },
    { question: "Емкость плоского конденсатора зависит от d как:", options: ["1/d", "d", "d²", "√d"], correct: 0, usedQuestion: false },
    { question: "Диэлектрик, внесенный в поле, его:", options: ["Усиливает", "Ослабляет", "Не меняет", "Удаляет"], correct: 1, usedQuestion: false },
    { question: "Заряд электрона по знаку:", options: ["Положительный", "Отрицательный", "Нейтральный", "Разный"], correct: 1, usedQuestion: false },
    { question: "Прибор для обнаружения электрического заряда:", options: ["Амперметр", "Электроскоп", "Вольтметр", "Вариометр"], correct: 1, usedQuestion: false },
    { question: "Энергия электростатического поля сосредоточена в:", options: ["Заряде", "Пространстве (поле)", "Проводах", "Земле"], correct: 1, usedQuestion: false },
    { question: "Напряженность поля точечного заряда (формула):", options: ["kQ/r", "kQ/r²", "kQ", "qE"], correct: 1, usedQuestion: false },
    { question: "Потенциал внутри проводника:", options: ["Растет", "Константа", "0", "Падает"], correct: 1, usedQuestion: false },
    { question: "Диэлектрик уменьшает силу в 4 раза. ε равно:", options: ["1", "2", "4", "16"], correct: 2, usedQuestion: false },
    { question: "Единица измерения электроемкости (Ф) — это:", options: ["Кл/В", "В/Кл", "Н/Кл", "Дж/Кл"], correct: 0, usedQuestion: false },
    { question: "Разность потенциалов — это:", options: ["E", "U (Напряжение)", "Q", "C"], correct: 1, usedQuestion: false },
    { question: "Емкость батареи при параллельном соединении:", options: ["Уменьшается", "Суммируется", "Не меняется", "1/C"], correct: 1, usedQuestion: false },
    { question: "Диэлектрическая проницаемость керосина (~2) больше чем:", options: ["Воды", "Воздуха (1)", "Слюды", "Стекла"], correct: 1, usedQuestion: false },
    { question: "Заряд на обкладках конденсатора всегда:", options: ["Одного знака", "Противоположный", "Положительный", "0"], correct: 1, usedQuestion: false },
    { question: "Чему равна ε0 (электрическая постоянная)?", options: ["9*10⁹", "8.85*10⁻¹²", "1.6*10⁻¹⁹", "1"], correct: 1, usedQuestion: false },
    { question: "Заземление проводника делает его потенциал:", options: ["Max", "0", "Отрицательным", "100 В"], correct: 1, usedQuestion: false },
    { question: "Заряд 2 Кл перенесли между точками с разностью потенциалов 5 В. Работа поля?", options: ["2.5 Дж", "10 Дж", "0.4 Дж", "7 Дж"], correct: 1, usedQuestion: false },
    { question: "Конденсатор емкостью 10 мкФ заряжен до 20 В. Каков его заряд (мкКл)?", options: ["2", "200", "0.5", "30"], correct: 1, usedQuestion: false },
    { question: "Как изменится сила Кулона, если один из зарядов увеличить в 3 раза?", options: ["Уменьшится в 3 раза", "Увеличится в 9 раз", "Увеличится в 3 раза", "Не изменится"], correct: 2, usedQuestion: false },
    { question: "Единица измерения электрической емкости:", options: ["Ом", "Кулон", "Фарад", "Вольт"], correct: 2, usedQuestion: false },
    { question: "Напряженность поля 100 В/м. Какая сила действует на заряд 0.01 Кл?", options: ["100 Н", "1 Н", "10 Н", "0.01 Н"], correct: 1, usedQuestion: false },

    // --- СМЕШАННЫЕ ---
    { question: "С какой силой Земля притягивает 1 кг (g=10)?", options: ["1 Н", "10 Н", "100 Н", "0.1 Н"], correct: 1, usedQuestion: false },
    { question: "Плотность вещества (определение):", options: ["m/V", "m*V", "V/m", "F/S"], correct: 0, usedQuestion: false },
    { question: "Сила трения скольжения определяется как:", options: ["kx", "μN", "mg", "ma"], correct: 1, usedQuestion: false },
    { question: "Кинетическая энергия (формула):", options: ["mgh", "mv²/2", "kx²/2", "P*V"], correct: 1, usedQuestion: false },
    { question: "Молярная масса измеряется в:", options: ["кг", "кг/моль", "моль", "а.е.м."], correct: 1, usedQuestion: false },
    { question: "Процесс, идущий при P=const:", options: ["Изохорный", "Изобарный", "Изотермический", "Адиабатный"], correct: 1, usedQuestion: false },
    { question: "Средняя скорость движения молекул растет при:", options: ["Сжатии", "Нагреве", "Охлаждении", "Покое"], correct: 1, usedQuestion: false },
    { question: "Внутренняя энергия при парообразовании жидкости:", options: ["Падает", "Растет", "Не меняется", "0"], correct: 1, usedQuestion: false },
    { question: "Что из списка является хорошим проводником?", options: ["Стекло", "Медь", "Резина", "Дистиллят"], correct: 1, usedQuestion: false },
    { question: "При последовательном соединении C общая емкость:", options: ["Растет", "Падает", "Не меняется", "Бесконечна"], correct: 1, usedQuestion: false },
    { question: "Приставка 'нано' означает множитель:", options: ["10⁻⁶", "10⁻⁹", "10⁻³", "10⁻¹²"], correct: 1, usedQuestion: false },
    { question: "Удельная теплоемкость (единица СИ):", options: ["Дж/кг", "Дж/(кг*К)", "Дж/К", "Вт"], correct: 1, usedQuestion: false },
    { question: "Прибор для измерения давления газа в сосуде:", options: ["Барометр", "Манометр", "Гигрометр", "Динамометр"], correct: 1, usedQuestion: false },
    { question: "Импульс силы равен изменению импульса тела — это:", options: ["Закон Гука", "Закон Ньютона (2-й)", "Закон Ома", "Закон Паскаля"], correct: 1, usedQuestion: false },
    { question: "Прибор для измерения малых зарядов:", options: ["Омметр", "Электрометр", "Ваттметр", "Спидометр"], correct: 1, usedQuestion: false },
    { question: "Напряжение в 1 кВ — это:", options: ["10 В", "1000 В", "0.001 В", "10⁶ В"], correct: 1, usedQuestion: false },
    { question: "Если убрать диэлектрик из заряженного конденсатора (q=const), U:", options: ["Упадет", "Вырастет", "Не изменится", "0"], correct: 1, usedQuestion: false },
    { question: "Сила трения качения обычно:", options: ["Больше скольжения", "Меньше скольжения", "Равна скольжению", "0"], correct: 1, usedQuestion: false },
    { question: "При плавлении средняя Ek молекул:", options: ["Растет", "Не меняется (T=const)", "Падает", "Max"], correct: 1, usedQuestion: false },
    { question: "Число Авогадро имеет размерность:", options: ["кг", "моль⁻¹", "Па", "м³"], correct: 1, usedQuestion: false },
    { question: "Изотерма — это график в осях P-V в форме:", options: ["Прямой", "Гиперболы", "Параболы", "Окружности"], correct: 1, usedQuestion: false },
    { question: "Потенциал поля — это отношение W к:", options: ["q", "E", "d", "r"], correct: 0, usedQuestion: false },
    { question: "Что произойдет с конденсатором при пробое?", options: ["Станет проводником", "Увеличит емкость", "Взорвется всегда", "Охладится"], correct: 0, usedQuestion: false },
    { question: "Сила — векторная величина?", options: ["Да", "Нет", "Иногда", "В статике — нет"], correct: 0, usedQuestion: false },

];  

// система сохранения названий команд
const teamName1 = document.getElementById('team-name-1');
const teamName2 = document.getElementById('team-name-2');

const savedTeamName1 = localStorage.getItem('localTeamName1');
const savedTeamName2 = localStorage.getItem('localTeamName2');

if (savedTeamName1) {
    teamName1.value = savedTeamName1; 
}
if (savedTeamName2) {
    teamName2.value = savedTeamName2; 
}

teamName1.addEventListener('input', (e) => {
    localStorage.setItem('localTeamName1', e.target.value);
});
teamName2.addEventListener('input', (e) => {
    localStorage.setItem('localTeamName2', e.target.value);
});

let timeLeft = 60;
let timerId = null;
window.isTimerRunning = false;


// Загружаем счёт раундов или ставим 0:0, если данных ещё нет
let roundsTeam1 = parseInt(localStorage.getItem('roundsTeam1')) || 0;
let roundsTeam2 = parseInt(localStorage.getItem('roundsTeam2')) || 0;

// Сразу отображаем актуальный счёт в блоке .rounds
function updateRoundsDisplay() {
    const roundsElement = document.querySelector('.rounds');
    if (roundsElement) {
        roundsElement.textContent = `${roundsTeam1} : ${roundsTeam2}`;
    }
}

// Вызываем при загрузке страницы
updateRoundsDisplay();

// Состояния для каждой команды
const teamState = {
    "team-1": { selection: 0, questionNum: 1, currentQ: null, isProcessing: false },
    "team-2": { selection: 0, questionNum: 1, currentQ: null, isProcessing: false }
};

const timerDisplay = document.getElementById('timer-display');
const timerBtn = document.getElementById('button-timer');

// 1. Функция получения вопроса
function getNextQuestion() {
    const available = questions.filter(q => !q.used);
    if (available.length === 0) return null;
    const q = available[Math.floor(Math.random() * available.length)];
    q.used = true;
    return q;
}

// 2. Отрисовка вопроса и обновление номера вопроса
function renderQuestion(teamId) {
    const qData = getNextQuestion();
    teamState[teamId].currentQ = qData;
    const block = document.getElementById(teamId);
    
    // Обновляем визуальный счетчик номера вопроса (например, "01", "02")
    const numCounter = block.querySelector('.team__question-counter');
    numCounter.textContent = teamState[teamId].questionNum < 10 ? 
        `0${teamState[teamId].questionNum}` : teamState[teamId].questionNum;

    if (!qData) {
        block.querySelector('.team__question-text').textContent = "Вопросы закончились!";
        return;
    }

    block.querySelector('.team__question-text').textContent = qData.question;
    const variants = block.querySelector('.team__question-variants');
    variants.innerHTML = qData.options.map((opt, i) => `<div class="variant" data-idx="${i}">${i + 1}. ${opt}</div>`).join('');
    
    updateVisualSelection(teamId);
}

// 3. Подсветка выбора
function updateVisualSelection(teamId) {
    const block = document.getElementById(teamId);
    const variants = block.querySelectorAll('.variant');
    variants.forEach((v, i) => {
        v.style.color = (i === teamState[teamId].selection) ? "#ff0055" : "white";
    });
}

// --- УПРАВЛЕНИЕ КЛАВИАТУРОЙ ---
window.addEventListener('keydown', (e) => {
    if (!isTimerRunning) return;

    if (e.code === 'ShiftLeft') {
        teamState["team-1"].selection = (teamState["team-1"].selection + 1) % 4;
        updateVisualSelection("team-1");
    }
    if (e.code === 'ControlLeft') confirmAnswer("team-1");

    if (e.code === 'ShiftRight') {
        teamState["team-2"].selection = (teamState["team-2"].selection + 1) % 4;
        updateVisualSelection("team-2");
    }
    if (e.code === 'ControlRight') confirmAnswer("team-2");
});

// Функция обновления текста таймера
function updateTimerDisplay() {
    let m = Math.floor(timeLeft / 60);
    let s = timeLeft % 60;
    timerDisplay.textContent = `${m}:${s < 10 ? '0' : ''}${s}`;
}

// Функция полной остановки (когда время вышло)
function stopTimer() {
    clearInterval(timerId);
    timerId = null;
    isTimerRunning = false;
    timerBtn.classList.remove('stop');

    document.querySelector('.main__games').classList.add('hidden');
    document.querySelector('.endscreen').classList.remove('hidden');

    const score1 = parseInt(document.querySelector('#team-1 .team__score-counter').textContent);
    const score2 = parseInt(document.querySelector('#team-2 .team__score-counter').textContent);

    // --- ЛОГИКА НАЧИСЛЕНИЯ ОЧКОВ ЗА РАУНД ---
    if (score1 > score2) {
        roundsTeam1++;
    } else if (score2 > score1) {
        roundsTeam2++;
    }
    // Если ничья — счёт раундов не меняется

    // Сохраняем новый счёт в localStorage
    localStorage.setItem('roundsTeam1', roundsTeam1);
    localStorage.setItem('roundsTeam2', roundsTeam2);
    
    // Обновляем текст "0 : 1" на экране
    updateRoundsDisplay();

    // --- Отрисовка мемов и итогов (как в прошлом ответе) ---
    ["team-1", "team-2"].forEach((teamId, index) => {
        const gameBlock = document.getElementById(teamId);
        const endscreenBlocks = document.querySelectorAll('.endscreen__team-block');
        const targetBlock = endscreenBlocks[index];

        const currentScore = (index === 0) ? score1 : score2;
        const opponentScore = (index === 0) ? score2 : score1;

        const isWinner = currentScore > opponentScore; // Кто набрал больше — тот победитель
        const memeFolder = isWinner ? 'good_memes' : 'bad_memes';
        const randomNum = Math.floor(Math.random() * 9) + 1;

        const teamNameInput = gameBlock.querySelector('.team__input');
        targetBlock.querySelector('.endscreen__team-name').textContent = teamNameInput.value || `Команда №${index + 1}`;
        targetBlock.querySelector('.endscreen__score-counter').textContent = currentScore;
        targetBlock.querySelector('.endscreen__corr-ans-counter').textContent = `${teamState[teamId].questionNum - 1}`;

        const memeImg = targetBlock.querySelector('.endscreen__team-picture');
        memeImg.src = `./images/${memeFolder}/${randomNum}.avif`;
    });
}

// Обработчик кнопки
timerBtn.addEventListener('click', () => {
    if (timerId) {
        // ПАУЗА (вызываем ту же логику, что в stopTimer, но без алерта)
        clearInterval(timerId);
        timerId = null;
        isTimerRunning = false;
        timerBtn.classList.remove('stop');

        ["team-1", "team-2"].forEach(teamId => {
            if (teamState[teamId].currentQ) {
                teamState[teamId].currentQ.used = true;
            }
            resetTeamUI(teamId);
        });
    } else {
        // СТАРТ
        if (timeLeft <= 0) timeLeft = 60; // Сброс, если запускаем заново
        isTimerRunning = true;
        timerBtn.classList.add('stop');
        
        renderQuestion("team-1");
        renderQuestion("team-2");

        timerId = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;
                updateTimerDisplay(); // Теперь эта функция существует!
            } else {
                stopTimer(); // И эта тоже!
            }
        }, 1000);
    }
});

// Вспомогательная функция для паузы
const sleep = (ms) => new Promise(res => setTimeout(res, ms));

async function confirmAnswer(teamId) {
    if (!isTimerRunning || !teamState[teamId].currentQ || teamState[teamId].isProcessing) return;

    teamState[teamId].isProcessing = true;
    const block = document.getElementById(teamId);
    const qData = teamState[teamId].currentQ;
    const variants = block.querySelectorAll('.variant');
    
    const isCorrect = teamState[teamId].selection === qData.correct;

    // Подсвечиваем результат
    variants.forEach((v, i) => {
        if (i === qData.correct) {
            v.innerHTML += " ✅";
            v.style.color = "#6ffa5daf";
            v.style.fontWeight = "bold";
        } else if (i === teamState[teamId].selection && !isCorrect) {
            v.innerHTML += " ❌";
            v.style.color = "#ff4444";
            v.style.fontWeight = "bold";
        }
    });

    // Начисляем очки/ходы
    if (isCorrect) {
        const moves = block.querySelector('.team__moves-counter');
        moves.textContent = parseInt(moves.textContent) + 5;
        teamState[teamId].questionNum++;
    } else {
        const score = block.querySelector('.team__score-counter');
        score.textContent = parseInt(score.textContent) - 50;
    }

    // Пауза 1 секунда, чтобы игрок увидел результат
    await sleep(1000);

    // Выдаем новый вопрос, если таймер всё еще идет
    if (isTimerRunning) {
        teamState[teamId].selection = 0;
        renderQuestion(teamId);
    }
    
    teamState[teamId].isProcessing = false;
}

// Вспомогательная функция для очистки интерфейса
function resetTeamUI(teamId) {
    const block = document.getElementById(teamId);
    
    // Возвращаем начальный текст
    block.querySelector('.team__question-text').textContent = "Вычислить: lg10";
    
    const variants = block.querySelector('.team__question-variants');
    variants.innerHTML = `
        <div class="variant">Вариант ответа 1</div>
        <div class="variant">Вариант ответа 2</div>
        <div class="variant">Вариант ответа 3</div>
        <div class="variant">Вариант ответа 4</div>
    `;
    
    // Сбрасываем текущий вопрос в памяти
    teamState[teamId].currentQ = null;
    teamState[teamId].selection = 0;
}