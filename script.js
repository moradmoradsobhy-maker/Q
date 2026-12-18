(function () {
  "use strict";

  const magdyPenaltyImageUrl = "";
  const poetIntroFr = "Selon l'avis du poète :";
  const poemFr =
    "Tout le monde s'éloigne, aux croisées des chemins, plus rien ne reste, Dieu reste. Mon cœur est sauf, Dieu sait. Ma maison est en verre, ne lancez pas de pierres.";

  const playerNamesList = [
    "ARN", "ELKARF⚽", "ANDREW", "JINO⚽", "OMAR ALY⚽", "HAMZA ESLAM⚽",
    "SHAR", "ALOA", "KARIM M", "TREE", "AMIGO (MOHAMED A)⚽", "MANUEL",
    "JUSTIN R", "JUSTIN G", "MOHAMED NABIL", "SHNODAAA", "MORADEEEE",
    "KARAS SAMI", "MALEK MOHAMED 🥅", "KEVIN BASSEM🥅", "KARLOS",
    "YOUNISKO⚽", "YASSIN", "SAIF R⚽", "SAIF H", "OMAR F", "GOAD A",
    "OMAR R", "BELAL", "ROVI", "KROZ", "BECHOY", "MATHIO⚽", "TINO⚽",
    "RAPHY⚽", "NOUR M⚽", "MAGED M⚽", "NOUR A🥅", "MAZEN", "MARK M"
  ];

  const qF = (t, q, o, a, h, m, e, v) => ({
    type: t,
    question: q,
    options: o || [],
    answer: a,
    supportHint: h,
    mmarkAdvice: m,
    explanation: e,
    visual: v || ""
  });

  const bF = [
    qF("CHOISIS", "Quelle est la première étape pour trouver la médiane d'une série ?", ["Ranger les données dans l'ordre croissant", "Calculer la moyenne", "Trouver le maximum"], "Ranger les données dans l'ordre croissant", "Classe du plus petit au plus grand.", "Astuce M.MARK : Toujours ordonner d'abord.", "On range les données dans l'ordre croissant ou décroissant."),
    qF("COMPLETE", "La valeur qui divise les données ordonnées en deux moitiés égales s'appelle la ________.", null, "médiane", "Elle est au milieu après classement.", "Astuce M.MARK : Écris médiane.", "La médiane partage la série en deux moitiés égales."),
    qF("CHOISIS", "Combien de points clés résume un diagramme en boîte ?", ["5 points clés", "3 points clés", "2 points clés"], "5 points clés", "Min, Q1, médiane, Q3, Max.", "Astuce M.MARK : Compte les 5 repères.", "Un diagramme en boîte résume la série en 5 points clés."),
    qF("COMPLETE", "Série 5 ; 8 ; 7 ; 15 ; 12 ; 18 ; 21 : quel est le minimum ?", null, "5", "La plus petite valeur.", "Astuce M.MARK : Plus petit nombre = 5.", "Le minimum est 5."),
    qF("CHOISIS", "Série 5 ; 8 ; 7 ; 15 ; 12 ; 18 ; 21 : quel est le maximum ?", ["21", "18", "15"], "21", "La plus grande valeur.", "Astuce M.MARK : Plus grande valeur = 21.", "Le maximum est 21."),
    qF("COMPLETE", "Le segment à gauche reliant le minimum à Q1 s'appelle la ________.", null, "moustache inférieure", "À gauche vers les petites valeurs.", "Astuce M.MARK : Écris moustache inférieure.", "C'est la moustache inférieure."),
    qF("CHOISIS", "De quel point à quel point va la moustache supérieure à droite ?", ["De Q3 au maximum", "Du minimum à Q1", "Du minimum à la médiane"], "De Q3 au maximum", "À droite vers le maximum.", "Astuce M.MARK : De Q3 au maximum.", "La moustache supérieure relie Q3 au maximum."),
    qF("COMPLETE", "Combien de lignes verticales forment le rectangle (la boîte) ?", null, "3", "Q1, médiane et Q3.", "Astuce M.MARK : Écris 3.", "On trace 3 lignes verticales puis on les relie."),
    qF("CHOISIS", "Série 11 ; 7 ; 6 ; 4 ; 9 : quelle est la médiane ?", ["7", "6", "9"], "7", "Ordre : 4 ; 6 ; 7 ; 9 ; 11.", "Astuce M.MARK : Valeur centrale = 7.", "La médiane est 7."),
    qF("COMPLETE", "Série 5 ; 7 ; 8 ; 12 ; 15 ; 18 ; 21 : quelle est la médiane ?", null, "12", "4ème valeur sur 7.", "Astuce M.MARK : 3 avant et 3 après -> 12.", "La médiane est 12.")
  ];

  const bD = [
    qF("COMPLETE", "Données 12 ; 20 ; 10 ; 6 ; 8 ; 14 : calcule la médiane.", null, "11", "Ordre : 6 ; 8 ; 10 ; 12 ; 14 ; 20 -> (10 + 12) / 2.", "Astuce M.MARK : 22 / 2 = 11.", "Médiane = (10 + 12) / 2 = 11."),
    qF("CHOISIS", "Série 11 ; 7 ; 6 ; 4 ; 9 : quel est le rang de la médiane ?", ["3ème", "2ème", "4ème"], "3ème", "Classe : 4 ; 6 ; 7 ; 9 ; 11.", "Astuce M.MARK : 7 est en 3ème position.", "Le rang de la médiane est 3ème."),
    qF("COMPLETE", "Série 5 ; 7 ; 8 ; 12 ; 15 ; 18 ; 21 : quel est Q1 ?", null, "7", "Moitié inférieure : 5 ; 7 ; 8.", "Astuce M.MARK : Milieu de 5 ; 7 ; 8 = 7.", "Q1 est 7."),
    qF("CHOISIS", "Série 5 ; 7 ; 8 ; 12 ; 15 ; 18 ; 21 : quel est Q3 ?", ["18", "15", "21"], "18", "Moitié supérieure : 15 ; 18 ; 21.", "Astuce M.MARK : Milieu de 15 ; 18 ; 21 = 18.", "Q3 est 18."),
    qF("COMPLETE", "Série ordonnée 2 ; 3 ; 5 ; 6 ; 7 ; 8 ; 8 ; 9 : calcule la médiane.", null, "6.5", "(6 + 7) / 2.", "Astuce M.MARK : 13 / 2 = 6.5.", "Médiane = (6 + 7) / 2 = 6.5."),
    qF("CHOISIS", "Série ordonnée 2 ; 3 ; 5 ; 6 ; 7 ; 8 ; 8 ; 9 : quel est le calcul de Q1 ?", ["(3 + 5) / 2 = 4", "(6 + 7) / 2 = 6.5", "(8 + 8) / 2 = 8"], "(3 + 5) / 2 = 4", "Moitié inférieure : 2 ; 3 ; 5 ; 6.", "Astuce M.MARK : Moyenne de 3 et 5 = 4.", "Q1 = (3 + 5) / 2 = 4."),
    qF("COMPLETE", "Série ordonnée 2 ; 3 ; 5 ; 6 ; 7 ; 8 ; 8 ; 9 : quel est Q3 ?", null, "8", "Moitié supérieure : 7 ; 8 ; 8 ; 9.", "Astuce M.MARK : (8 + 8) / 2 = 8.", "Q3 est 8."),
    qF("CHOISIS", "Extrémités de la moustache supérieure ?", ["De 21 à 24", "De 10 à 12", "De 12 à 21"], "De 21 à 24", "De Q3 (21) à Max (24).", "Astuce M.MARK : De 21 à 24.", "Elle va de 21 à 24.", "Min=10 --- [ Q1=12 | Médiane=18 | Q3=21 ] --- Max=24"),
    qF("COMPLETE", "De quel nombre à quel nombre va la moustache inférieure ?", null, "10 à 12", "De Min (10) à Q1 (12).", "Astuce M.MARK : De 10 à 12.", "Elle va de 10 à 12.", "Min=10 --- [ Q1=12 | Médiane=18 | Q3=21 ] --- Max=24"),
    qF("CHOISIS", "Données 12 ; 20 ; 10 ; 6 ; 8 ; 14 : pair ou impair ?", ["Pair", "Impair"], "Pair", "Il y a 6 valeurs.", "Astuce M.MARK : 6 est pair.", "Il y a 6 valeurs, donc pair.")
  ];

  const bN = [
    qF("COMPLETE", "Précision max : Série 8 ; 6 ; 2 ; 3 ; 7 ; 5 ; 3 ; 9 en ordre croissant (avec ;).", null, "2 ; 3 ; 3 ; 5 ; 6 ; 7 ; 8 ; 9", "Classe les 8 valeurs avec précision.", "Astuce M.MARK : Garde les deux 3.", "Ordre croissant : 2 ; 3 ; 3 ; 5 ; 6 ; 7 ; 8 ; 9."),
    qF("CHOISIS", "Précision max : Série 2 ; 3 ; 3 ; 5 ; 6 ; 7 ; 8 ; 9 : valeur exacte de Q1 ?", ["4", "3", "5"], "4", "Moitié inférieure : 2 ; 3 ; 3 ; 5 -> (3 + 5) / 2.", "Astuce M.MARK : (3 + 5) / 2 = 4.", "Q1 = 4."),
    qF("COMPLETE", "Précision max : Série 2 ; 3 ; 3 ; 5 ; 6 ; 7 ; 8 ; 9 : médiane exacte ?", null, "5.5", "(5 + 6) / 2.", "Astuce M.MARK : 11 / 2 = 5.5.", "Médiane = 5.5."),
    qF("CHOISIS", "Précision max : Série 2 ; 3 ; 3 ; 5 ; 6 ; 7 ; 8 ; 9 : valeur exacte de Q3 ?", ["7.5", "8", "7"], "7.5", "Moitié supérieure : 6 ; 7 ; 8 ; 9 -> (7 + 8) / 2.", "Astuce M.MARK : 15 / 2 = 7.5.", "Q3 = 7.5."),
    qF("COMPLETE", "Précision max : Échelle 10 à 32, boîte 14-22, médiane 18, max 26 : quel est le max ?", null, "26", "Extrémité droite.", "Astuce M.MARK : Maximum = 26.", "Le maximum est 26.", "10 -- 12 -- 14 -- 16 -- 18 -- 20 -- 22 -- 24 -- 26 -- 28 -- 30 -- 32"),
    qF("CHOISIS", "Précision max : Boîte entre 14 et 22, médiane à 18 : largeur exacte de la boîte ?", ["8", "4", "12"], "8", "Q3 - Q1 = 22 - 14.", "Astuce M.MARK : 22 - 14 = 8.", "Largeur = 22 - 14 = 8.", "Q1 = 14 | Médiane = 18 | Q3 = 22"),
    qF("COMPLETE", "Précision max : Série 10 ; 12 ; 14 ; 18 ; 20 ; 22 ; 26 : médiane ?", null, "18", "4ème valeur sur 7.", "Astuce M.MARK : Centre = 18.", "La médiane est 18."),
    qF("CHOISIS", "Précision max : Série 10 ; 12 ; 14 ; 18 ; 20 ; 22 ; 26 : quel est Q1 ?", ["12", "14", "10"], "12", "Moitié inférieure : 10 ; 12 ; 14.", "Astuce M.MARK : Milieu = 12.", "Q1 est 12."),
    qF("COMPLETE", "Précision max : Série 10 ; 12 ; 14 ; 18 ; 20 ; 22 ; 26 : quel est Q3 ?", null, "22", "Moitié supérieure : 20 ; 22 ; 26.", "Astuce M.MARK : Milieu = 22.", "Q3 est 22."),
    qF("CHOISIS", "Précision max : Q1 = 12 et Q3 = 21 : écart interquartile exact (Q3 - Q1) ?", ["9", "11", "33"], "9", "21 - 12.", "Astuce M.MARK : 21 - 12 = 9.", "Q3 - Q1 = 9.")
  ];

  const ex40 = (a, t) =>
    Array.from({ length: 40 }, (_, i) => {
      const s = a[i % a.length];
      return qF(
        s.type,
        "[" + t + " #" + (i + 1) + "] " + s.question,
        s.options.length ? s.options.slice() : null,
        s.answer,
        s.supportHint,
        s.mmarkAdvice,
        s.explanation,
        s.visual
      );
    });

  const banks = {
    facile: ex40(bF, "Facile"),
    difficile: ex40(bD, "Difficile"),
    nabil: ex40(bN, "Mohamed nabil")
  };

  let activeQ = banks.facile;
  let curDiff = "facile";
  let selectedPlayer = playerNamesList[0] || "";
  let idx = 0;
  let score = 0;
  let tLeft = 120;
  let tInt = null;
  let isDraw = false;
  let penColor = "#1e293b";
  let eraser = false;

  const $ = id => document.getElementById(id);
  const gameC = $("game-container");
  const quizS = $("quiz-screen");
  const endS = $("end-screen");
  const restBtn = $("restart-btn");
  const nextB = $("next-btn");
  const qCnt = $("question-counter");
  const tDisp = $("timer-display");
  const sDisp = $("score-display");
  const qBdg = $("q-type");
  const qTxt = $("question-text");
  const vAid = $("visual-aid");
  const optsB = $("options-container");
  const inpB = $("input-container");
  const cInp = $("complete-input");
  const subB = $("submit-complete-btn");
  const supB = $("support-btn");
  const markB = $("mmark-btn");
  const hBox = $("help-box");
  const fbOv = $("feedback-overlay");
  const fbCnt = document.querySelector(".feedback-content");
  const tBdg = $("team-badge");
  const fbTit = $("feedback-title");
  const fbExp = $("feedback-explanation");
  const fScr = $("final-score-text");
  const openP = $("open-scratchpad-btn");
  const padM = $("scratchpad-modal");
  const closeP = $("close-pad-btn");
  const clearP = $("clear-pad-btn");
  const erasB = $("eraser-btn");
  const cBtns = document.querySelectorAll(".pen-color");
  const canvas = $("scratchpad-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;

  const utdUrl = "https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg";
  const cityUrl = "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg";

  function updBanner() {
    let tag = $("active-level-banner");
    if (!tag && qBdg && qBdg.parentNode) {
      tag = document.createElement("div");
      tag.id = "active-level-banner";
      tag.className = "level-banner-tag";
      qBdg.parentNode.insertBefore(tag, qBdg);
    }
    if (!tag) return;
    const pTxt = selectedPlayer ? "Joueur : " + selectedPlayer : "Joueur : Invité";
    if (curDiff === "nabil") {
      tag.textContent = pTxt + " — Mohamed nabil — ماشاءالله (Niveau le plus dur & précis)";
    } else {
      tag.textContent = pTxt;
    }
    tag.classList.remove("hidden");
  }

  function syncPlayerUI(name) {
    selectedPlayer = (name || "").trim();
    const inp = $("player-name-input");
    const cur = $("selected-player-preview");
    if (inp && inp.value !== selectedPlayer) inp.value = selectedPlayer;
    if (cur) cur.textContent = selectedPlayer || "Aucun nom";
    document.querySelectorAll(".player-name-btn").forEach(btn => {
      const active = btn.getAttribute("data-player") === selectedPlayer;
      btn.classList.toggle("active", active);
      btn.style.outline = active ? "2px solid #fde047" : "none";
      btn.style.background = active ? "#1d4ed8" : "#0f172a";
    });
    updBanner();
  }

  function makeDiffScreen() {
    if (!gameC || $("difficulty-screen")) return;
    const sc = document.createElement("div");
    sc.id = "difficulty-screen";
    sc.className = "card difficulty-screen";

    const h = document.createElement("h2");
    h.className = "difficulty-title";
    h.textContent = "Choisis le niveau de difficulté";
    sc.appendChild(h);

    const lst = document.createElement("div");
    lst.className = "difficulty-list";

    const levels = [
      { k: "facile", l: "1. Facile", s: "", n: "", c: "diff-facile" },
      { k: "difficile", l: "2. Difficile", s: "", n: "", c: "diff-difficile" },
      { k: "nabil", l: "3. Mohamed nabil", s: "ماشاءالله", n: "Niveau le plus dur & précis", c: "diff-nabil" }
    ];

    levels.forEach(x => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "diff-btn " + x.c;
      b.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:4px;";
      const s1 = document.createElement("span");
      s1.textContent = x.l;
      b.appendChild(s1);
      if (x.s) {
        const s2 = document.createElement("span");
        s2.textContent = x.s;
        s2.style.cssText = "font-size:0.92rem;color:#fde047;";
        b.appendChild(s2);
      }
      if (x.n) {
        const s3 = document.createElement("span");
        s3.textContent = x.n;
        s3.style.cssText = "font-size:0.78rem;color:#fef08a;opacity:0.95;";
        b.appendChild(s3);
      }
      b.onclick = () => {
        curDiff = x.k;
        document.querySelectorAll("#difficulty-screen .diff-btn").forEach(btn => {
          btn.style.outline = "none";
        });
        b.style.outline = "3px solid #fde047";
        updBanner();
      };
      lst.appendChild(b);
    });
    sc.appendChild(lst);

    const pSec = document.createElement("div");
    pSec.id = "players-section";
    pSec.style.cssText = "margin-top:18px;padding-top:14px;border-top:1px solid rgba(255,255,255,0.18);display:flex;flex-direction:column;gap:10px;";

    const pHdr = document.createElement("div");
    pHdr.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;";
    const pTitle = document.createElement("h3");
    pTitle.textContent = "Choisis ou modifie le nom avant la question";
    pTitle.style.cssText = "margin:0;font-size:1rem;color:#fde047;";
    const pPrev = document.createElement("span");
    pPrev.id = "selected-player-preview";
    pPrev.style.cssText = "padding:4px 10px;border-radius:999px;background:#1e293b;color:#fff;font-weight:700;font-size:0.88rem;";
    pHdr.appendChild(pTitle);
    pHdr.appendChild(pPrev);
    pSec.appendChild(pHdr);

    const ctrlRow = document.createElement("div");
    ctrlRow.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;";
    const pInp = document.createElement("input");
    pInp.id = "player-name-input";
    pInp.type = "text";
    pInp.placeholder = "تحكم في الاسم قبل السؤال...";
    pInp.style.cssText = "flex:1;min-width:180px;padding:10px 12px;border-radius:10px;border:1px solid #475569;background:#0f172a;color:#fff;font-weight:700;";
    pInp.oninput = () => syncPlayerUI(pInp.value);

    const clrBtn = document.createElement("button");
    clrBtn.type = "button";
    clrBtn.textContent = "مسح";
    clrBtn.style.cssText = "padding:10px 14px;border-radius:10px;border:none;background:#334155;color:#fff;font-weight:700;cursor:pointer;";
    clrBtn.onclick = () => syncPlayerUI("");

    ctrlRow.appendChild(pInp);
    ctrlRow.appendChild(clrBtn);
    pSec.appendChild(ctrlRow);

    const grid = document.createElement("div");
    grid.className = "players-grid";
    grid.style.cssText = "display:grid;grid-template-columns:repeat(auto-fill,minmax(135px,1fr));gap:8px;max-height:240px;overflow-y:auto;padding:4px;";

    playerNamesList.forEach(name => {
      const nb = document.createElement("button");
      nb.type = "button";
      nb.className = "player-name-btn";
      nb.setAttribute("data-player", name);
      nb.textContent = name;
      nb.style.cssText = "padding:9px 8px;border-radius:10px;border:1px solid #334155;background:#0f172a;color:#f8fafc;font-weight:700;font-size:0.84rem;cursor:pointer;text-align:center;";
      nb.onclick = () => syncPlayerUI(name);
      grid.appendChild(nb);
    });
    pSec.appendChild(grid);

    const startBtn = document.createElement("button");
    startBtn.type = "button";
    startBtn.id = "start-quiz-with-player-btn";
    startBtn.textContent = "Commencer le quiz";
    startBtn.style.cssText = "margin-top:6px;padding:12px 18px;border-radius:12px;border:none;background:#16a34a;color:#fff;font-weight:900;font-size:1rem;cursor:pointer;";
    startBtn.onclick = () => startLvl(curDiff);
    pSec.appendChild(startBtn);

    sc.appendChild(pSec);
    gameC.insertBefore(sc, quizS);
    syncPlayerUI(selectedPlayer);
  }

  function startLvl(k) {
    curDiff = k;
    activeQ = banks[k] || banks.facile;
    idx = 0;
    score = 0;
    updBanner();
    const d = $("difficulty-screen");
    if (d) d.classList.add("hidden");
    if (endS) endS.classList.add("hidden");
    if (quizS) quizS.classList.remove("hidden");
    loadQ();
  }

  function clrPen() {
    const e = $("magdy-penalty-box");
    if (e) e.remove();
  }

  function clrPoem() {
    const i = $("poet-opinion-label");
    const p = $("poem-french-box");
    if (i) i.remove();
    if (p) p.remove();
  }

  function showPen() {
    clrPen();
    clrPoem();
    if (!fbCnt || !fbTit) return;
    const box = document.createElement("div");
    box.id = "magdy-penalty-box";
    box.className = "penalty-box";
    box.style.cssText = "width:220px;height:auto;flex-direction:column;";
    if (magdyPenaltyImageUrl.trim()) {
      const img = document.createElement("img");
      img.src = magdyPenaltyImageUrl.trim();
      img.style.cssText = "width:100%;height:100px;object-fit:cover;";
      box.appendChild(img);
    } else {
      const b = document.createElement("div");
      b.textContent = "PENALTY 1990";
      b.style.cssText = "width:100%;padding:16px 8px;background:#15803d;color:#fff;font-weight:900;";
      box.appendChild(b);
    }
    const cap = document.createElement("div");
    cap.textContent = "N'oublie pas le but de Magdy Abdelghani en Coupe du monde";
    cap.style.cssText = "background:#0f172a;color:#fde047;font-size:0.78rem;font-weight:bold;padding:6px 8px;";
    box.appendChild(cap);
    fbCnt.insertBefore(box, fbTit);
  }

  function showPoem() {
    clrPoem();
    if (!fbCnt || !nextB) return;
    const l = document.createElement("div");
    l.id = "poet-opinion-label";
    l.className = "poet-opinion-label";
    l.textContent = poetIntroFr;
    const p = document.createElement("div");
    p.id = "poem-french-box";
    p.className = "poem-french-box";
    p.textContent = poemFr;
    fbCnt.insertBefore(l, nextB);
    fbCnt.insertBefore(p, nextB);
  }

  function showClub(isU) {
    if (!tBdg) return;
    tBdg.innerHTML = "";
    const img = document.createElement("img");
    img.src = isU ? utdUrl : cityUrl;
    img.onerror = () => {
      img.remove();
      const d = document.createElement("div");
      d.textContent = isU ? "MAN UNITED" : "MAN CITY";
      d.style.fontWeight = "900";
      tBdg.appendChild(d);
    };
    tBdg.appendChild(img);
  }

  function drawClk() {
    if (tDisp) {
      tDisp.textContent =
        String(Math.floor(tLeft / 60)).padStart(2, "0") +
        ":" +
        String(tLeft % 60).padStart(2, "0");
    }
  }

  function startClk() {
    clearInterval(tInt);
    tLeft = 120;
    if (tDisp) tDisp.classList.remove("warning");
    drawClk();
    tInt = setInterval(() => {
      tLeft--;
      drawClk();
      if (tLeft <= 20 && tDisp) tDisp.classList.add("warning");
      if (tLeft <= 0) {
        clearInterval(tInt);
        onTime();
      }
    }, 1000);
  }

  function wrFb(q, pre) {
    clrPen();
    if (tBdg) {
      tBdg.className = "team-badge man-city";
      showClub(false);
    }
    if (fbTit) {
      fbTit.textContent = "INCORRECT RÉPONSE";
      fbTit.className = "title-incorrect";
    }
    const who = selectedPlayer ? "<strong>" + selectedPlayer + "</strong> — " : "";
    if (fbExp) {
      fbExp.innerHTML =
        who +
        (pre ? pre + "<br>" : "") +
        '<div class="pre-correction-note">À mes connaissances</div><br>Réponse correcte : <strong>' +
        q.answer +
        "</strong><br>" +
        q.explanation;
    }
    showPoem();
  }

  function onTime() {
    if (padM) padM.classList.add("hidden");
    if (fbOv) fbOv.classList.remove("hidden");
    wrFb(activeQ[idx], "Temps écoulé !");
  }

  function loadQ() {
    const q = activeQ[idx];
    updBanner();
    if (qCnt) qCnt.textContent = "Question " + (idx + 1) + " / " + activeQ.length;;
