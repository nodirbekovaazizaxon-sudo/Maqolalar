
$(document).ready(function () {

    // 1. TIL TARJIMALARI
    const translations = {
        uz: {
            home: "Bosh sahifa",
            articles: "Maqolalar",
            categories: "Kategoriyalar",
            about: "Biz haqimizda",
            eyebrow: "ILM OLAMI SIZNI KUTMOQDA",
            heroTitle: 'Bilim bilan <span>kelajakni</span> kashf eting.',
            heroDesc: "Fan, texnologiya, tabiat va koinot haqidagi eng qiziqarli ilmiy maqolalar bir joyda.",
            explore: "Maqolalarni o‘qish",
            discover: "Yo‘nalishlarni ko‘rish",
            stat1: "Maqolalar",
            stat2: "Yo‘nalishlar",
            stat3: "Tillar",
            heroImageTitle: "Koinotni kashf eting",
            heroImageDesc: "Bilim chegarasizdir",
            sectionLabel: "BILIM OLAMI",
            categoryTitle: "Kategoriyalar",
            categoryDesc: "O‘zingizga qiziqarli yo‘nalishni tanlang.",
            all: "Barchasi",
            science: "Ilm-fan",
            technology: "Texnologiya",
            space: "Koinot",
            nature: "Tabiat",
            latest: "YANGI MA'LUMOTLAR",
            latestTitle: "So‘nggi maqolalar",
            searchPlaceholder: "Maqola qidirish...",
            article1: "Galaktikalar qanday paydo bo‘ladi?",
            article2: "Sun'iy intellekt kelajagimizni qanday o‘zgartiradi?",
            article3: "O‘rmonlar tabiat uchun nima sababdan muhim?",
            article4: "Ilmiy tajribalar dunyoni qanday o‘zgartirgan?",
            desc1: "Koinotning sirli tuzilishi va galaktikalar shakllanishi haqida qiziqarli ma'lumotlar.",
            desc2: "Sun'iy intellektning kundalik hayot va zamonaviy texnologiyalardagi o‘rni.",
            desc3: "Daraxtlar, kislorod va tabiat muvozanatining o‘zaro bog‘liqligi.",
            desc4: "Insoniyat taraqqiyotiga katta ta'sir ko‘rsatgan ilmiy kashfiyotlar.",
            read: "Batafsil o‘qish",
            noResults: "Maqolalar topilmadi.",
            aboutLabel: "BIZNING MAQSADIMIZ",
            aboutTitle: "Bilim — eng katta boylik.",
            aboutDesc: "ILM VA OLAM — ilmiy bilimlarni sodda va ommabop shaklda taqdim etishga mo‘ljallangan axborot portali.",
            modalLabel: "ILM VA OLAM",
            footer: "© 2026 ILM VA OLAM. Barcha huquqlar himoyalangan.",
            full1: "Galaktikalar milliardlab yulduzlar, gaz va changlardan tashkil topgan ulkan kosmik tizimlardir. Olimlar ularning shakllanishini koinot tarixidagi muhim jarayonlar bilan bog‘lashadi. Har bir galaktika o‘ziga xos tuzilish va xususiyatlarga ega.",
            full2: "Sun'iy intellekt kompyuterlarga ma'lumotlarni tahlil qilish, matnni tushunish va turli vazifalarni bajarishda yordam beradi. Bugungi kunda u ta'lim, tibbiyot, sanoat va boshqa sohalarda qo‘llanmoqda. Undan mas'uliyat bilan foydalanish muhim.",
            full3: "O‘rmonlar ko‘plab tirik organizmlar uchun yashash muhitidir. Daraxtlar karbonat angidridni yutish va kislorod aylanishida ishtirok etish orqali tabiat muvozanatiga hissa qo‘shadi. O‘rmonlarni asrash kelajak uchun muhimdir.",
            full4: "Ilmiy tajribalar tabiat hodisalarini tushunishga va yangi bilimlarni tekshirishga yordam beradi. Kuzatish, taxmin qilish va natijalarni tahlil qilish ilmiy izlanishning muhim qismlaridir."
        },

        ru: {
            home: "Главная",
            articles: "Статьи",
            categories: "Категории",
            about: "О нас",
            eyebrow: "МИР НАУКИ ЖДЁТ ВАС",
            heroTitle: 'Откройте <span>будущее</span> с помощью знаний.',
            heroDesc: "Самые интересные научные статьи о науке, технологиях, природе и космосе в одном месте.",
            explore: "Читать статьи",
            discover: "Посмотреть направления",
            stat1: "Статей",
            stat2: "Направлений",
            stat3: "Языка",
            heroImageTitle: "Исследуйте космос",
            heroImageDesc: "Знания без границ",
            sectionLabel: "МИР ЗНАНИЙ",
            categoryTitle: "Категории",
            categoryDesc: "Выберите интересующее направление.",
            all: "Все",
            science: "Наука",
            technology: "Технологии",
            space: "Космос",
            nature: "Природа",
            latest: "НОВАЯ ИНФОРМАЦИЯ",
            latestTitle: "Последние статьи",
            searchPlaceholder: "Поиск статей...",
            article1: "Как образуются галактики?",
            article2: "Как искусственный интеллект изменит наше будущее?",
            article3: "Почему леса важны для природы?",
            article4: "Как научные эксперименты изменили мир?",
            desc1: "Интересные сведения о строении Вселенной и формировании галактик.",
            desc2: "Роль искусственного интеллекта в повседневной жизни и современных технологиях.",
            desc3: "Взаимосвязь деревьев, кислорода и природного равновесия.",
            desc4: "Научные открытия, оказавшие большое влияние на развитие человечества.",
            read: "Читать далее",
            noResults: "Статьи не найдены.",
            aboutLabel: "НАША ЦЕЛЬ",
            aboutTitle: "Знание — величайшее богатство.",
            aboutDesc: "ILM VA OLAM — информационный портал, представляющий научные знания в простой и доступной форме.",
            modalLabel: "ILM VA OLAM",
            footer: "© 2026 ILM VA OLAM. Все права защищены.",
            full1: "Галактики — огромные космические системы, состоящие из миллиардов звёзд, газа и пыли. Учёные связывают их формирование с важными процессами в истории Вселенной. Каждая галактика имеет свою структуру и особенности.",
            full2: "Искусственный интеллект помогает компьютерам анализировать данные, понимать текст и выполнять различные задачи. Сегодня он применяется в образовании, медицине, промышленности и других сферах. Важно использовать его ответственно.",
            full3: "Леса являются средой обитания для множества живых организмов. Деревья поглощают углекислый газ и участвуют в круговороте кислорода, поддерживая природное равновесие. Сохранение лесов важно для будущего.",
            full4: "Научные эксперименты помогают понимать природные явления и проверять новые знания. Наблюдение, выдвижение гипотез и анализ результатов являются важными частями научного исследования."
        },

        en: {
            home: "Home",
            articles: "Articles",
            categories: "Categories",
            about: "About us",
            eyebrow: "THE WORLD OF SCIENCE AWAITS",
            heroTitle: 'Discover the <span>future</span> through knowledge.',
            heroDesc: "The most interesting articles about science, technology, nature and space in one place.",
            explore: "Read articles",
            discover: "Explore topics",
            stat1: "Articles",
            stat2: "Topics",
            stat3: "Languages",
            heroImageTitle: "Explore the universe",
            heroImageDesc: "Knowledge has no limits",
            sectionLabel: "WORLD OF KNOWLEDGE",
            categoryTitle: "Categories",
            categoryDesc: "Choose a topic that interests you.",
            all: "All",
            science: "Science",
            technology: "Technology",
            space: "Space",
            nature: "Nature",
            latest: "LATEST INFORMATION",
            latestTitle: "Latest articles",
            searchPlaceholder: "Search articles...",
            article1: "How are galaxies formed?",
            article2: "How will artificial intelligence change our future?",
            article3: "Why are forests important for nature?",
            article4: "How have scientific experiments changed the world?",
            desc1: "Interesting facts about the mysterious structure of the universe and galaxy formation.",
            desc2: "The role of artificial intelligence in everyday life and modern technology.",
            desc3: "The connection between trees, oxygen and the balance of nature.",
            desc4: "Scientific discoveries that have greatly influenced human progress.",
            read: "Read more",
            noResults: "No articles found.",
            aboutLabel: "OUR MISSION",
            aboutTitle: "Knowledge is the greatest wealth.",
            aboutDesc: "ILM VA OLAM is an information portal designed to present scientific knowledge in a simple and accessible way.",
            modalLabel: "ILM VA OLAM",
            footer: "© 2026 ILM VA OLAM. All rights reserved.",
            full1: "Galaxies are enormous cosmic systems consisting of billions of stars, gas and dust. Scientists connect their formation to important processes in the history of the universe. Every galaxy has its own structure and characteristics.",
            full2: "Artificial intelligence helps computers analyze data, understand text and perform different tasks. Today it is used in education, medicine, industry and many other fields. Responsible use is important.",
            full3: "Forests provide habitats for many living organisms. Trees absorb carbon dioxide and participate in the oxygen cycle, helping maintain nature's balance. Protecting forests is important for the future.",
            full4: "Scientific experiments help us understand natural phenomena and test new knowledge. Observation, forming hypotheses and analyzing results are important parts of scientific research."
        }
    };

    // 2. MAQOLALARNI TARJIMA QILISH
    function changeLanguage(lang) {
        $("[data-i18n]").each(function () {
            let key = $(this).attr("data-i18n");

            if (translations[lang][key]) {
                $(this).html(translations[lang][key]);
            }
        });

        $("#searchInput").attr(
            "placeholder",
            translations[lang].searchPlaceholder
        );

        $("#languageSelect").val(lang);
        localStorage.setItem("siteLanguage", lang);
    }

    let savedLanguage = localStorage.getItem("siteLanguage") || "uz";
    changeLanguage(savedLanguage);

    $("#languageSelect").on("change", function () {
        changeLanguage($(this).val());
    });

    // 3. MOBIL MENYU
    $("#menuBtn").on("click", function () {
        $("#navLinks").stop(true, true).slideToggle(250);

        let icon = $(this).find("i");

        if (icon.hasClass("fa-bars")) {
            icon.removeClass("fa-bars").addClass("fa-xmark");
        } else {
            icon.removeClass("fa-xmark").addClass("fa-bars");
        }
    });

    $(".nav-links a").on("click", function () {
        if ($(window).width() <= 650) {
            $("#navLinks").slideUp(200);
            $("#menuBtn i").removeClass("fa-xmark").addClass("fa-bars");
        }
    });

    // 4. KATEGORIYA BO'YICHA SARALASH
    let selectedCategory = "all";

    function filterArticles() {
        let searchText = $("#searchInput").val().toLowerCase();
        let visibleCount = 0;

        $(".article-card").each(function () {
            let category = $(this).attr("data-category");
            let title = $(this).find("h3").text().toLowerCase();
            let description = $(this).find("p").text().toLowerCase();

            let categoryMatch =
                selectedCategory === "all" ||
                category === selectedCategory;

            let searchMatch =
                title.includes(searchText) ||
                description.includes(searchText);

            if (categoryMatch && searchMatch) {
                $(this).stop(true, true).fadeIn(200);
                visibleCount++;
            } else {
                $(this).hide();
            }
        });

        $("#noResults").prop("hidden", visibleCount !== 0);
    }

    $(".category-card").on("click", function () {
        $(".category-card").removeClass("active");
        $(this).addClass("active");

        selectedCategory = $(this).attr("data-category");

        filterArticles();
    });

    // 5. QIDIRUV
    $("#searchInput").on("input", function () {
        filterArticles();
    });

    // 6. SEVIMLI MAQOLALAR
    $(".favorite-btn").on("click", function () {
        $(this).toggleClass("liked");

        let icon = $(this).find("i");

        if ($(this).hasClass("liked")) {
            icon.removeClass("fa-regular").addClass("fa-solid");
        } else {
            icon.removeClass("fa-solid").addClass("fa-regular");
        }
    });

    // 7. TUNGI VA KUNDUZGI REJIM
    if (localStorage.getItem("siteTheme") === "light") {
        $("body").addClass("light");
        $("#themeBtn i")
            .removeClass("fa-sun")
            .addClass("fa-moon");
    }

    $("#themeBtn").on("click", function () {
        $("body").toggleClass("light");

        if ($("body").hasClass("light")) {
            localStorage.setItem("siteTheme", "light");
            $(this).find("i")
                .removeClass("fa-sun")
                .addClass("fa-moon");
        } else {
            localStorage.setItem("siteTheme", "dark");
            $(this).find("i")
                .removeClass("fa-moon")
                .addClass("fa-sun");
        }
    });

    
// 8. MAQOLANI ALOHIDA SAHIFADA OCHISH

$(".read-more").on("click", function () {

    let articleId = $(this).attr("data-article");

    window.location.href = "article.html?id=" + articleId;

});

    // 9. MODALNI YOPISH
    $("#closeModal").on("click", function () {
        $("#articleModal").fadeOut(200);
    });

    $("#articleModal").on("click", function (event) {
        if (event.target === this) {
            $(this).fadeOut(200);
        }
    });

    $(document).on("keydown", function (event) {
        if (event.key === "Escape") {
            $("#articleModal").fadeOut(200);
        }
    });

    // 10. YILNI AVTOMATIK CHIQARISH
    $(".footer p").text(
        "© " + new Date().getFullYear() +
        " ILM VA OLAM. Barcha huquqlar himoyalangan."
    );

});
