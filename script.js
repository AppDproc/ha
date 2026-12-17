
const athletes = [
    {
        name: "Հենրիխ Մխիթարյան",
        sport: "Ֆուտբոլ",
        description: "Հենրիխ Մխիթարյանը Հայաստանի ամենահայտնի ֆուտբոլիստներից է։ Ծնվել է 1989 թվականին Երևանում։ Խաղացել է «Շախտյոր Դոնեցկ», «Բորուսիա Դորտմունդ», «Մանչեսթեր Յունայթեդ», «Արսենալ», «Ռոմա» և «Ինտեր» ակումբներում։ Նա Հայաստանի ազգային հավաքականի նախկին ավագն է։",
        achievements: "Հայաստանի ազգային հավաքականի նախկին ավագ, եվրոպական հեղինակավոր ակումբների ֆուտբոլիստ։"
    },
    {
        name: "Էդուարդ Սպերցյան",
        sport: "Ֆուտբոլ",
        description: "Էդուարդ Սպերցյանը հայ ֆուտբոլիստ է, ով հանդես է գալիս կիսապաշտպանի դիրքում։ Նա հայտնի է գնդակի կառավարման, հեռահար հարվածների և խաղային իրավիճակներ ստեղծելու կարողությամբ։ Հայաստանի ազգային հավաքականի կարևոր խաղացողներից է։",
        achievements: "Հայաստանի ազգային հավաքականի և «Կրասնոդար» ֆուտբոլային ակումբի խաղացող։"
    },
    {
        name: "Արման Ծառուկյան",
        sport: "MMA",
        description: "Արման Ծառուկյանը հայ խառը մենամարտերի մարզիկ է։ Նա հանդես է գալիս UFC-ում՝ թեթև քաշային կարգում։ Արմանը հայտնի է իր ուժեղ ըմբշամարտային տեխնիկայով, ֆիզիկական պատրաստվածությամբ և մարտական հմտություններով։",
        achievements: "UFC-ի թեթև քաշային կարգի առաջատար մարզիկներից։"
    },
    {
        name: "Դավիթ Խաչատրյան",
        sport: "MMA",
        description: "Այս բաժինը նախատեսված է Դավիթ Խաչատրյանի մարզական կենսագրության համար։ Այստեղ կարելի է լրացնել նրա մասնակցած մրցաշարերը, մարզական ակումբը, քաշային կարգը և նվաճումները։",
        achievements: "Մարզական տվյալները ենթակա են ճշտման։"
    },
    {
        name: "Սերյոժա Հարությունյան",
        sport: "Բոքս",
        description: "Այս էջը ներկայացնում է Սերյոժա Հարությունյանի մարզական ուղին։ Կարելի է ավելացնել նրա մարզումների, մրցումների, հաղթանակների և մարզական ձեռքբերումների մասին հաստատված տեղեկությունները։",
        achievements: "Մարզական տվյալները ենթակա են ճշտման։"
    },
    {
        name: "Արթուր Ալեքսանյան",
        sport: "Ըմբշամարտ",
        description: "Արթուր Ալեքսանյանը հունահռոմեական ոճի հայ ըմբիշ է։ Նա 2016 թվականի Ռիոյի օլիմպիական խաղերի չեմպիոն է, 2012 թվականի օլիմպիական բրոնզե մեդալակիր, աշխարհի և Եվրոպայի բազմակի չեմպիոն։ Նրան անվանում են «Սպիտակ արջ»։",
        achievements: "Օլիմպիական չեմպիոն, աշխարհի և Եվրոպայի բազմակի չեմպիոն։"
    },
    {
        name: "Արսեն Հարությունյան",
        sport: "Ըմբշամարտ",
        description: "Արսեն Հարությունյանը հայ ազատ ոճի ըմբիշ է։ Նա Եվրոպայի բազմակի չեմպիոն է և Հայաստանի առաջատար ըմբիշներից մեկը։ Իր ելույթներով ներկայացնում է Հայաստանը միջազգային մրցահարթակներում։",
        achievements: "Ազատ ոճի ըմբշամարտի Եվրոպայի բազմակի չեմպիոն։"
    },
    {
        name: "Կարեն Սարգսյան",
        sport: "Սամբո",
        description: "Այս բաժինը նախատեսված է Կարեն Սարգսյանի մասին տեղեկությունների համար։ Այստեղ կարելի է ներկայացնել նրա մարզական ուղին, մրցումներին մասնակցությունը և նվաճումները։",
        achievements: "Մարզական տվյալները ենթակա են ճշտման։"
    }
];

// ՄՈԲԱՅԼ ՄԵՆՅՈՒ

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("active");
});

navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");
    });
});

// ՄԱՐԶԻԿՆԵՐԻ ՈՐՈՆՈՒՄ

const searchInput = document.getElementById("searchInput");
const sportFilter = document.getElementById("sportFilter");
const athleteCards = document.querySelectorAll(".athlete-card");
const noResults = document.getElementById("noResults");

function filterAthletes() {
    const searchText = searchInput.value.toLowerCase().trim();
    const selectedSport = sportFilter.value;

    let visibleCount = 0;

    athleteCards.forEach(card => {
        const name = card.querySelector("h3").textContent.toLowerCase();
        const sport = card.dataset.sport;

        const matchesName = name.includes(searchText);
        const matchesSport =
            selectedSport === "Բոլորը" || sport === selectedSport;

        if (matchesName && matchesSport) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    noResults.style.display = visibleCount === 0 ? "block" : "none";
}

searchInput.addEventListener("input", filterAthletes);
sportFilter.addEventListener("change", filterAthletes);

// ՍՊՈՐՏԱՁԵՎԻՑ ՖԻԼՏՐՈՒՄ

function filterSport(sport) {
    sportFilter.value = sport;
    filterAthletes();
}

// ՄԱՐԶԻԿԻ ՄԱՆՐԱՄԱՍՆԵՐ

const modal = document.getElementById("athleteModal");
const modalImage = document.getElementById("modalImage");
const modalSport = document.getElementById("modalSport");
const modalName = document.getElementById("modalName");
const modalDescription = document.getElementById("modalDescription");

function showAthlete(index) {
    const athlete = athletes[index];
    const card = athleteCards[index];

    modalImage.src = card.querySelector("img").src;
    modalSport.textContent = athlete.sport;
    modalName.textContent = athlete.name;
    modalDescription.textContent =
        athlete.description + " " + athlete.achievements;

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
}

document.getElementById("closeModal").addEventListener("click", closeModal);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeModal();
    }
});

// ՎԻԿՏՈՐԻՆԱ

const questions = [
    {
        question: "Ո՞ր մարզաձևով է հայտնի Արթուր Ալեքսանյանը։",
        answers: ["Ֆուտբոլ", "Ըմբշամարտ", "Բոքս", "Ձյուդո"],
        correct: 1
    },
    {
        question: "Ո՞ր մարզաձևով է հանդես գալիս Հենրիխ Մխիթարյանը։",
        answers: ["Ֆուտբոլ", "MMA", "Սամբո", "Բոքս"],
        correct: 0
    },
    {
        question: "Ո՞ր մրցակցային կազմակերպությունում է հանդես գալիս Արման Ծառուկյանը։",
        answers: ["FIFA", "NBA", "UFC", "UEFA"],
        correct: 2
    },
    {
        question: "Ի՞նչ ոճի ըմբիշ է Արսեն Հարությունյանը։",
        answers: [
            "Հունահռոմեական",
            "Ազատ ոճի",
            "Սամբո",
            "Ձյուդո"
        ],
        correct: 1
    },
    {
        question: "Ո՞ր թվականին է Արթուր Ալեքսանյանը դարձել օլիմպիական չեմպիոն։",
        answers: ["2012", "2016", "2020", "2024"],
        correct: 1
    }
];

let currentQuestion = 0;
let totalScore = 0;
let answered = false;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const questionNumber = document.getElementById("questionNumber");
const scoreElement = document.getElementById("score");
const progressBar = document.getElementById("progressBar");
const feedback = document.getElementById("quizFeedback");
const nextButton = document.getElementById("nextQuestion");

function loadQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;
    questionNumber.textContent =
        `ՀԱՐՑ ${currentQuestion + 1} / ${questions.length}`;

    scoreElement.textContent = `Միավորներ՝ ${totalScore}`;

    progressBar.style.width =
        `${(currentQuestion + 1) / questions.length * 100}%`;

    feedback.textContent = "";
    answersElement.innerHTML = "";

    nextButton.style.display = "none";

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.className = "answer";
        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        answersElement.appendChild(button);
    });
}

function checkAnswer(index, selectedButton) {
    if (answered) return;

    answered = true;

    const q = questions[currentQuestion];
    const buttons = answersElement.querySelectorAll(".answer");

    buttons.forEach((button, i) => {
        button.disabled = true;

        if (i === q.correct) {
            button.classList.add("correct");
        }
    });

    if (index === q.correct) {
        totalScore++;
        feedback.textContent = "✓ Ճիշտ պատասխան։ Ապրե՛ս։";
        selectedButton.classList.add("correct");
    } else {
        feedback.textContent =
            "✕ Սխալ պատասխան։ Ճիշտ պատասխանն է՝ " +
            q.answers[q.correct];
        selectedButton.classList.add("wrong");
    }

    scoreElement.textContent = `Միավորներ՝ ${totalScore}`;
    nextButton.style.display = "inline-block";

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "Տեսնել արդյունքը"
            : "Հաջորդ հարցը →";
}

nextButton.addEventListener("click", () => {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    questionNumber.textContent = "ՎԻԿՏՈՐԻՆԱՆ ԱՎԱՐՏՎԱԾ Է";

    questionElement.textContent =
        `Դու հավաքեցիր ${totalScore} միավոր՝ ${questions.length}-ից։`;

    answersElement.innerHTML = "";

    progressBar.style.width = "100%";

    feedback.textContent =
        totalScore === 5
            ? "🏆 Գերազանց արդյունք։ Դու հայկական սպորտի իսկական գիտակ ես։"
            : totalScore >= 3
                ? "👏 Շատ լավ։ Շարունակի՛ր բացահայտել հայկական սպորտը։"
                : "💪 Մի՛ հանձնվիր։ Սովորիր ավելին հայկական մարզիկների մասին։";

    nextButton.textContent = "Կրկին անցնել";
    nextButton.style.display = "inline-block";

    nextButton.onclick = () => {
        currentQuestion = 0;
        totalScore = 0;
        nextButton.onclick = null;
        nextButton.addEventListener("click", () => {}, { once: true });
        loadQuestion();
    };
}

loadQuestion();
