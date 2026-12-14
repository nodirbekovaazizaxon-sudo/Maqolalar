
$(document).ready(function () {

    // MAQOLALAR MA'LUMOTLARI

    const articles = {

        1: {
            category: {
                uz: "Koinot",
                ru: "Космос",
                en: "Space"
            },
            title: {
                uz: "Galaktikalar qanday paydo bo‘ladi?",
                ru: "Как образуются галактики?",
                en: "How are galaxies formed?"
            },
            intro: {
                uz: "Galaktikalar koinotdagi eng ulkan kosmik tuzilmalardan biri hisoblanadi.",
                ru: "Галактики являются одними из крупнейших космических структур во Вселенной.",
                en: "Galaxies are among the largest cosmic structures in the universe."
            },
            content: {
                uz: [
                    ["Galaktika nima?", "Galaktika milliardlab yulduzlar, gaz, chang va boshqa kosmik jismlardan tashkil topgan ulkan tizimdir. Biz yashayotgan Somon yo‘li ham galaktikalardan biridir."],
                    ["Galaktikalar qanday shakllanadi?", "Koinotdagi moddalarning tortishish kuchi ta'sirida bir joyga to‘planishi galaktikalar shakllanishida muhim rol o‘ynaydi. Bu jarayon juda uzoq vaqt davom etadi."],
                    ["Galaktikalarni o‘rganish", "Astronomlar teleskoplar yordamida galaktikalarni kuzatib, ularning tarkibi, harakati va rivojlanishini o‘rganadilar."]
                ],
                ru: [
                    ["Что такое галактика?", "Галактика — это огромная система из миллиардов звёзд, газа, пыли и других космических объектов. Млечный Путь также является галактикой."],
                    ["Как формируются галактики?", "Гравитационное притяжение вещества играет важную роль в формировании галактик. Этот процесс продолжается очень долго."],
                    ["Изучение галактик", "Астрономы наблюдают за галактиками с помощью телескопов и изучают их состав, движение и развитие."]
                ],
                en: [
                    ["What is a galaxy?", "A galaxy is a huge system of billions of stars, gas, dust and other cosmic objects. The Milky Way is also a galaxy."],
                    ["How do galaxies form?", "The gravitational attraction of matter plays an important role in galaxy formation. This process takes a very long time."],
                    ["Studying galaxies", "Astronomers observe galaxies using telescopes and study their composition, movement and development."]
                ]
            },
            image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1200",
            date: "09.12.2026",
            time: {
                uz: "5 daqiqa",
                ru: "5 минут",
                en: "5 minutes"
            }
        },

        2: {
            category: {
                uz: "Texnologiya",
                ru: "Технологии",
                en: "Technology"
            },
            title: {
                uz: "Sun'iy intellekt kelajagimizni qanday o‘zgartiradi?",
                ru: "Как искусственный интеллект изменит наше будущее?",
                en: "How will artificial intelligence change our future?"
            },
            intro: {
                uz: "Sun'iy intellekt zamonaviy texnologiyalarning eng muhim yo‘nalishlaridan biridir.",
                ru: "Искусственный интеллект — одно из важнейших направлений современных технологий.",
                en: "Artificial intelligence is one of the most important areas of modern technology."
            },
            content: {
                uz: [
                    ["Sun'iy intellekt nima?", "Sun'iy intellekt — kompyuter tizimlarining ma'lumotlarni tahlil qilish, o‘rganish va turli vazifalarni bajarish imkoniyatidir."],
                    ["Qayerlarda ishlatiladi?", "U ta'lim, tibbiyot, transport, sanoat va boshqa ko‘plab sohalarda qo‘llanmoqda. Masalan, tarjima dasturlari va aqlli yordamchilar sun'iy intellektdan foydalanadi."],
                    ["Kelajakdagi imkoniyatlar", "Sun'iy intellekt yangi imkoniyatlarni yaratishi mumkin. Bunda inson nazorati, xavfsizlik va mas'uliyatli foydalanish muhim ahamiyatga ega."]
                ],
                ru: [
                    ["Что такое искусственный интеллект?", "Искусственный интеллект — это способность компьютерных систем анализировать данные, обучаться и выполнять различные задачи."],
                    ["Где он применяется?", "Он используется в образовании, медицине, транспорте, промышленности и других сферах."],
                    ["Возможности будущего", "Искусственный интеллект может создавать новые возможности. При этом важны контроль человека, безопасность и ответственное использование."]
                ],
                en: [
                    ["What is artificial intelligence?", "Artificial intelligence is the ability of computer systems to analyze data, learn and perform different tasks."],
                    ["Where is it used?", "It is used in education, medicine, transportation, industry and many other fields."],
                    ["Future possibilities", "Artificial intelligence may create new opportunities. Human oversight, safety and responsible use remain important."]
                ]
            },
            image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200",
            date: "08.12.2026",
            time: {
                uz: "7 daqiqa",
                ru: "7 минут",
                en: "7 minutes"
            }
        },

        3: {
            category: {
                uz: "Tabiat",
                ru: "Природа",
                en: "Nature"
            },
            title: {
                uz: "O‘rmonlar tabiat uchun nima sababdan muhim?",
                ru: "Почему леса важны для природы?",
                en: "Why are forests important for nature?"
            },
            intro: {
                uz: "O‘rmonlar Yer ekotizimining muhim qismi hisoblanadi.",
                ru: "Леса являются важной частью экосистемы Земли.",
                en: "Forests are an important part of Earth's ecosystem."
            },
            content: {
                uz: [
                    ["O‘rmonlarning ahamiyati", "O‘rmonlar ko‘plab hayvonlar, qushlar va o‘simliklar uchun tabiiy yashash muhitidir."],
                    ["Havo va iqlim", "Daraxtlar karbonat angidridni yutadi va kislorod aylanishida ishtirok etadi. O‘rmonlar iqlim muvozanatiga ham ta'sir ko‘rsatadi."],
                    ["Tabiatni asrash", "O‘rmonlarni muhofaza qilish biologik xilma-xillikni saqlash va kelajak avlodlar uchun sog‘lom muhit yaratishda muhimdir."]
                ],
                ru: [
                    ["Значение лесов", "Леса являются естественной средой обитания для многих животных, птиц и растений."],
                    ["Воздух и климат", "Деревья поглощают углекислый газ и участвуют в круговороте кислорода. Леса также влияют на климат."],
                    ["Защита природы", "Охрана лесов важна для сохранения биоразнообразия и создания здоровой среды для будущих поколений."]
                ],
                en: [
                    ["The importance of forests", "Forests are natural habitats for many animals, birds and plants."],
                    ["Air and climate", "Trees absorb carbon dioxide and participate in the oxygen cycle. Forests also influence climate."],
                    ["Protecting nature", "Protecting forests is important for biodiversity and a healthy environment for future generations."]
                ]
            },
            image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
            date: "07.12.2026",
            time: {
                uz: "4 daqiqa",
                ru: "4 минуты",
                en: "4 minutes"
            }
        },

        4: {
            category: {
                uz: "Ilm-fan",
                ru: "Наука",
                en: "Science"
            },
            title: {
                uz: "Ilmiy tajribalar dunyoni qanday o‘zgartirgan?",
                ru: "Как научные эксперименты изменили мир?",
                en: "How have scientific experiments changed the world?"
            },
            intro: {
                uz: "Ilmiy tajribalar yangi bilimlarni kashf qilish va tekshirishga yordam beradi.",
                ru: "Научные эксперименты помогают открывать и проверять новые знания.",
                en: "Scientific experiments help discover and test new knowledge."
            },
            content: {
                uz: [
                    ["Ilmiy tajriba nima?", "Ilmiy tajriba — muayyan hodisa yoki savolni tekshirish uchun rejalashtirilgan kuzatish va sinov jarayonidir."],
                    ["Tajribaning bosqichlari", "Olimlar savol qo‘yadi, taxmin ishlab chiqadi, tajriba o‘tkazadi va olingan natijalarni tahlil qiladi."],
                    ["Ilm-fan taraqqiyoti", "Tajribalar orqali tabiat qonuniyatlari o‘rganiladi va yangi texnologiyalar uchun ilmiy asos yaratiladi."]
                ],
                ru: [
                    ["Что такое научный эксперимент?", "Научный эксперимент — это запланированное наблюдение и проверка определённого явления или вопроса."],
                    ["Этапы эксперимента", "Учёные формулируют вопрос, выдвигают гипотезу, проводят эксперимент и анализируют результаты."],
                    ["Развитие науки", "Эксперименты помогают изучать законы природы и создавать научную основу для новых технологий."]
                ],
                en: [
                    ["What is a scientific experiment?", "A scientific experiment is a planned observation and test designed to investigate a particular phenomenon or question."],
                    ["Stages of an experiment", "Scientists ask a question, develop a hypothesis, conduct an experiment and analyze the results."],
                    ["Scientific progress", "Experiments help us study the laws of nature and build scientific foundations for new technologies."]
                ]
            },
            image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1200",
            date: "06.12.2026",
            time: {
                uz: "6 daqiqa",
                ru: "6 минут",
                en: "6 minutes"
            }
        }

    };

    // TANLANGAN MAQOLANI ANIQLASH

    const params = new URLSearchParams(window.location.search);
    const articleId = params.get("id");

    let currentLanguage = localStorage.getItem("siteLanguage") || "uz";
    let currentArticle = articles[articleId];

    // TILGA OID SOZLAMALAR

    const labels = {
        uz: {
            back: "Barcha maqolalar",
            author: "ILM VA OLAM tahririyati",
            bottom: "Maqolalarga qaytish",
            error: "Maqola topilmadi",
            title: "ILM VA OLAM | Maqola"
        },
        ru: {
            back: "Все статьи",
            author: "Редакция ILM VA OLAM",
            bottom: "Вернуться к статьям",
            error: "Статья не найдена",
            title: "ILM VA OLAM | Статья"
        },
        en: {
            back: "All articles",
            author: "ILM VA OLAM Editorial Team",
            bottom: "Back to articles",
            error: "Article not found",
            title: "ILM VA OLAM | Article"
        }
    };

    // TILNI SAHIFAGA QO'LLASH

    function renderArticle(lang) {

        if (!currentArticle) {
            $("main").html(
                '<div class="container" style="padding:100px 0;text-align:center;">' +
                '<h1>' + labels[lang].error + '</h1>' +
                '<br><a href="index.html" class="btn-primary">Home</a>' +
                '</div>'
            );
            return;
        }

        $("#languageSelect").val(lang);

        $("#articleCategory").text(currentArticle.category[lang]);
        $("#articleTitle").text(currentArticle.title[lang]);
        $("#articleIntro").text(currentArticle.intro[lang]);

        $("#authorText").text(labels[lang].author);
        $("#articleDate").text(currentArticle.date);
        $("#readingTime").text(currentArticle.time[lang]);

        $("#backText").text(labels[lang].back);
        $("#bottomBack").text(labels[lang].bottom);

        $("#articleImage").attr("src", currentArticle.image);
        $("#articleImage").attr("alt", currentArticle.title[lang]);

        $("#articleContent").empty();

        currentArticle.content[lang].forEach(function (section) {

            let heading = $("<h2></h2>").text(section[0]);
            let paragraph = $("<p></p>").text(section[1]);

            $("#articleContent").append(heading);
            $("#articleContent").append(paragraph);

        });

        $("html").attr("lang", lang);
        document.title = labels[lang].title;
    }

    renderArticle(currentLanguage);

    // TILNI ALMASHTIRISH

    $("#languageSelect").on("change", function () {

        currentLanguage = $(this).val();

        localStorage.setItem("siteLanguage", currentLanguage);

        renderArticle(currentLanguage);

    });

    // DARK VA LIGHT REJIM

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

});
