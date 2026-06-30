const screens = [...document.querySelectorAll(".screen")];
const navButtons = [...document.querySelectorAll("[data-screen-target]")];
const bottomButtons = [...document.querySelectorAll(".bottom-nav button")];

const planets = [
  {
    name: "Merkür",
    order: 1,
    color: "linear-gradient(90deg, #8f8a83, #d8d0bf, #69645f)",
    glow: "rgba(210, 198, 174, 0.42)",
    fact: "Güneş'e en yakın ve en küçük gezegendir. Atmosferi çok ince olduğu için gündüzleri aşırı sıcak, geceleri çok soğuktur.",
    distance: "57,9 M km",
    day: "59 gün",
    moons: "0"
  },
  {
    name: "Venüs",
    order: 2,
    color: "linear-gradient(90deg, #b77a38, #f2c46d, #8e4d24)",
    glow: "rgba(242, 196, 109, 0.48)",
    fact: "Kalın atmosferi ısıyı hapseder. Bu yüzden Güneş'e Merkür'den uzak olsa da yüzeyi en sıcak gezegendir.",
    distance: "108 M km",
    day: "243 gün",
    moons: "0"
  },
  {
    name: "Dünya",
    order: 3,
    color: "linear-gradient(90deg, #0f63b9, #35d493 35%, #1547a8 62%, #d8f2ff)",
    glow: "rgba(67, 231, 255, 0.5)",
    fact: "Sıvı su, koruyucu atmosfer ve manyetik alan sayesinde bildiğimiz yaşamın evidir.",
    distance: "150 M km",
    day: "24 saat",
    moons: "1"
  },
  {
    name: "Mars",
    order: 4,
    color: "linear-gradient(90deg, #8d2e22, #df6a36, #5c1d18)",
    glow: "rgba(255, 100, 58, 0.42)",
    fact: "Kızıl rengi demir oksitten gelir. Olympus Mons, Güneş Sistemi'nin bilinen en yüksek yanardağıdır.",
    distance: "228 M km",
    day: "24,6 saat",
    moons: "2"
  },
  {
    name: "Jüpiter",
    order: 5,
    color: "repeating-linear-gradient(90deg, #b77a48 0 18px, #f0d0a0 19px 34px, #7f4b35 35px 49px)",
    glow: "rgba(240, 208, 160, 0.44)",
    fact: "En büyük gezegendir. Büyük Kırmızı Leke, yüzyıllardır süren dev bir fırtına sistemidir.",
    distance: "778 M km",
    day: "10 saat",
    moons: "95+"
  },
  {
    name: "Satürn",
    order: 6,
    ring: true,
    color: "linear-gradient(90deg, #9c713f, #ead59b, #76532f)",
    glow: "rgba(234, 213, 155, 0.48)",
    fact: "Buz ve kaya parçalarından oluşan görkemli halkalarıyla tanınır. Yoğunluğu sudan daha düşüktür.",
    distance: "1,43 B km",
    day: "10,7 saat",
    moons: "140+"
  },
  {
    name: "Uranüs",
    order: 7,
    color: "linear-gradient(90deg, #5db9ca, #b8f1f0, #3b7a9a)",
    glow: "rgba(116, 230, 239, 0.46)",
    fact: "Neredeyse yan yatmış şekilde döner. Metan gazı, gezegene mavi-yeşil rengini verir.",
    distance: "2,87 B km",
    day: "17 saat",
    moons: "27"
  },
  {
    name: "Neptün",
    order: 8,
    color: "linear-gradient(90deg, #123b9d, #426dff, #071a54)",
    glow: "rgba(66, 109, 255, 0.5)",
    fact: "Güneş Sistemi'nin en uzak gezegenidir. Çok hızlı rüzgarları saatte 2.000 kilometreyi aşabilir.",
    distance: "4,5 B km",
    day: "16 saat",
    moons: "14"
  }
];

const quiz = [
  {
    question: "Güneş'e en yakın gezegen hangisidir?",
    answers: ["Merkür", "Venüs", "Mars", "Dünya"],
    correct: 0,
    info: "Merkür ilk sıradadır ve Güneş çevresindeki turunu 88 Dünya gününde tamamlar."
  },
  {
    question: "Halkalarıyla en çok tanınan gezegen hangisidir?",
    answers: ["Uranüs", "Satürn", "Jüpiter", "Neptün"],
    correct: 1,
    info: "Satürn'ün halkaları buz, kaya ve toz parçalarından oluşur."
  },
  {
    question: "Kızıl Gezegen olarak bilinen gezegen hangisidir?",
    answers: ["Mars", "Venüs", "Merkür", "Jüpiter"],
    correct: 0,
    info: "Mars'ın kırmızı görünümü yüzeyindeki demir oksit tozundan gelir."
  },
  {
    question: "Güneş Sistemi'nin en büyük gezegeni hangisidir?",
    answers: ["Dünya", "Satürn", "Jüpiter", "Uranüs"],
    correct: 2,
    info: "Jüpiter o kadar büyüktür ki içine 1.300'den fazla Dünya sığabilir."
  },
  {
    question: "Yaşam olduğunu bildiğimiz tek gezegen hangisidir?",
    answers: ["Dünya", "Mars", "Venüs", "Neptün"],
    correct: 0,
    info: "Dünya sıvı su, uygun sıcaklık ve koruyucu atmosfere sahiptir."
  },
  {
    question: "Yan yatmış gibi dönen gezegen hangisidir?",
    answers: ["Merkür", "Uranüs", "Mars", "Satürn"],
    correct: 1,
    info: "Uranüs'ün eksen eğikliği yaklaşık 98 derecedir."
  },
  {
    question: "En hızlı rüzgarlarıyla bilinen uzak gezegen hangisidir?",
    answers: ["Neptün", "Dünya", "Venüs", "Merkür"],
    correct: 0,
    info: "Neptün'deki rüzgarlar saatte 2.000 kilometrenin üzerine çıkabilir."
  },
  {
    question: "Venüs neden çok sıcaktır?",
    answers: ["Halkaları olduğu için", "Atmosferi ısıyı hapsettiği için", "En büyük olduğu için", "Uydusu olmadığı için"],
    correct: 1,
    info: "Venüs'teki güçlü sera etkisi yüzeyi olağanüstü sıcak yapar."
  }
];

const explorerNotes = [
  "Bugün Jüpiter'in fırtınalarını inceliyoruz. Büyük Kırmızı Leke, Dünya'dan daha geniş bir fırtına sistemi.",
  "Satürn'ün halkaları tek parça değildir; sayısız buz ve kaya parçası birlikte halka gibi görünür.",
  "Mars görevinde hedefimiz demir oksit izlerini bulmak. Kızıl renk buradan geliyor.",
  "Uranüs'ü izlerken pusulayı şaşırma: gezegen yan yatmış gibi döner.",
  "Neptün uzak ama sakin değil. Rüzgarları inanılmaz hızlıdır."
];

let selectedPuzzleIndex = null;
let puzzleState = [];
let quizIndex = 0;
let quizScore = 0;

function showScreen(name) {
  screens.forEach((screen) => screen.classList.toggle("active", screen.dataset.screen === name));
  bottomButtons.forEach((button) => button.classList.toggle("active", button.dataset.screenTarget === name));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => showScreen(button.dataset.screenTarget));
});

function drawScoreWave() {
  const canvas = document.querySelector("#score-wave");
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  ctx.clearRect(0, 0, width, height);
  const gradient = ctx.createLinearGradient(0, 0, width, 0);
  gradient.addColorStop(0, "#a34cff");
  gradient.addColorStop(0.55, "#6c30ff");
  gradient.addColorStop(1, "#d875ff");
  ctx.strokeStyle = gradient;
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let x = 0; x <= width; x += 8) {
    const y = height * 0.58 + Math.sin(x / 12) * 6 + Math.cos(x / 35) * 8;
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
}

function renderPlanets(selected = planets[2]) {
  const selector = document.querySelector("#planet-selector");
  selector.innerHTML = "";
  planets.forEach((planet) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = planet.name;
    button.classList.toggle("active", planet.name === selected.name);
    button.addEventListener("click", () => renderPlanets(planet));
    selector.appendChild(button);
  });

  const visual = document.querySelector("#planet-visual");
  visual.className = `planet-3d${selected.ring ? " ring" : ""}`;
  visual.style.setProperty("--planet", selected.color);
  visual.style.setProperty("--glow", selected.glow);

  document.querySelector("#planet-info").innerHTML = `
    <p class="eyebrow">${selected.order}. GEZEGEN</p>
    <h3>${selected.name}</h3>
    <p>${selected.fact}</p>
    <div class="stat-grid">
      <span><strong>${selected.distance}</strong><small>Güneş uzaklığı</small></span>
      <span><strong>${selected.day}</strong><small>Gün süresi</small></span>
      <span><strong>${selected.moons}</strong><small>Uydu</small></span>
    </div>
  `;
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function renderPuzzle() {
  const board = document.querySelector("#puzzle-board");
  board.innerHTML = "";
  puzzleState.forEach((planet, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "puzzle-card";
    card.style.setProperty("--dot", planet.color);
    card.style.setProperty("--glow", planet.glow);
    card.innerHTML = `<span class="planet-dot"></span><strong>${index + 1}. ${planet.name}</strong>`;
    card.classList.toggle("selected", selectedPuzzleIndex === index);
    card.addEventListener("click", () => selectPuzzleCard(index));
    board.appendChild(card);
  });
}

function selectPuzzleCard(index) {
  if (selectedPuzzleIndex === null) {
    selectedPuzzleIndex = index;
  } else if (selectedPuzzleIndex === index) {
    selectedPuzzleIndex = null;
  } else {
    [puzzleState[selectedPuzzleIndex], puzzleState[index]] = [puzzleState[index], puzzleState[selectedPuzzleIndex]];
    selectedPuzzleIndex = null;
  }
  renderPuzzle();
}

function shufflePuzzle() {
  selectedPuzzleIndex = null;
  puzzleState = shuffle(planets);
  document.querySelector("#puzzle-feedback").textContent = "Kartları seçerek yer değiştir. Sıralama Güneş'e yakınlığa göre olmalı.";
  renderPuzzle();
}

function checkPuzzle() {
  const cards = [...document.querySelectorAll(".puzzle-card")];
  let correct = 0;
  puzzleState.forEach((planet, index) => {
    const ok = planet.order === index + 1;
    cards[index].classList.toggle("correct", ok);
    if (ok) correct += 1;
  });
  const feedback = document.querySelector("#puzzle-feedback");
  if (correct === planets.length) {
    feedback.textContent = "Mükemmel! Yiğit rotayı onayladı: Güneş Sistemi sırası tamamlandı. +300 URAZ";
    addPoints(300);
  } else {
    feedback.textContent = `${correct}/8 doğru. İpucu: iç gezegenler Merkür, Venüs, Dünya ve Mars ile başlar.`;
  }
}

function addPoints(amount) {
  const balance = document.querySelector("#point-balance");
  const academy = document.querySelector("#academy-score");
  const currentBalance = Number(balance.textContent.replace(".", ""));
  const currentAcademy = Number(academy.textContent.replace(".", ""));
  balance.textContent = (currentBalance + amount).toLocaleString("tr-TR");
  academy.textContent = (currentAcademy + amount).toLocaleString("tr-TR");
}

function renderQuiz() {
  const item = quiz[quizIndex];
  document.querySelector("#quiz-step").textContent = `${quizIndex + 1}/${quiz.length}`;
  document.querySelector("#quiz-meter").style.setProperty("--progress", `${((quizIndex + 1) / quiz.length) * 100}%`);
  document.querySelector("#quiz-question").textContent = item.question;
  document.querySelector("#quiz-feedback").textContent = "";
  const answers = document.querySelector("#quiz-answers");
  answers.innerHTML = "";
  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = answer;
    button.addEventListener("click", () => answerQuiz(index));
    answers.appendChild(button);
  });
}

function answerQuiz(index) {
  const item = quiz[quizIndex];
  const buttons = [...document.querySelectorAll("#quiz-answers button")];
  buttons.forEach((button) => (button.disabled = true));
  buttons[item.correct].classList.add("correct");
  const feedback = document.querySelector("#quiz-feedback");
  if (index === item.correct) {
    quizScore += 1;
    buttons[index].classList.add("correct");
    feedback.textContent = `Doğru! ${item.info}`;
    feedback.className = "quiz-feedback good";
    addPoints(50);
  } else {
    buttons[index].classList.add("wrong");
    feedback.textContent = `Yaklaştın. ${item.info}`;
    feedback.className = "quiz-feedback";
  }
  setTimeout(() => {
    if (quizIndex < quiz.length - 1) {
      quizIndex += 1;
      renderQuiz();
    } else {
      finishQuiz();
    }
  }, 1300);
}

function finishQuiz() {
  const question = document.querySelector("#quiz-question");
  const answers = document.querySelector("#quiz-answers");
  document.querySelector("#quiz-step").textContent = "Tamamlandı";
  document.querySelector("#quiz-meter").style.setProperty("--progress", "100%");
  question.textContent = `Skorun: ${quizScore}/${quiz.length}`;
  answers.innerHTML = `
    <button type="button" id="restart-quiz">Yarışmayı Yeniden Başlat</button>
    <button type="button" id="go-planets">Gezegen Atlasına Dön</button>
  `;
  document.querySelector("#quiz-feedback").textContent =
    quizScore >= 6 ? "Yiğit seni ileri seviye kaşif listesine aldı. +200 URAZ" : "Tekrar dene, yıldız haritası her turda daha netleşir.";
  if (quizScore >= 6) addPoints(200);
  document.querySelector("#restart-quiz").addEventListener("click", () => {
    quizIndex = 0;
    quizScore = 0;
    renderQuiz();
  });
  document.querySelector("#go-planets").addEventListener("click", () => showScreen("planets"));
}

function rotateExplorerNote() {
  const note = document.querySelector("#explorer-note");
  const current = explorerNotes.indexOf(note.textContent);
  note.textContent = explorerNotes[(current + 1) % explorerNotes.length];
}

document.querySelector("#shuffle-puzzle").addEventListener("click", shufflePuzzle);
document.querySelector("#check-puzzle").addEventListener("click", checkPuzzle);
document.querySelector("#new-note").addEventListener("click", rotateExplorerNote);

drawScoreWave();
renderPlanets();
shufflePuzzle();
renderQuiz();
