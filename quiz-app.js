// Fonctionnement des quiz (questions dans quizzes-grands.js, quizzes-seq-*.js et quizzes-psr.js)
(function () {
  // Tous les quiz utilisent le format court q / c / b / e / r (window.QUIZZES_SEQ), dans l'ordre de chargement.
  const SEQ = (window.QUIZZES_SEQ || []).map(z => ({
    id: z.id, titre: z.titre, matiere: z.matiere,
    questions: z.questions.map(x => ({ q: x.q, choix: x.c, bonne: x.b, explication: x.e }))
  }));
  window.QUIZ_RAPPELS = window.QUIZ_RAPPELS || {};
  (window.QUIZZES_SEQ || []).forEach(z => { window.QUIZ_RAPPELS[z.id] = z.questions.map(x => x.r); });
  const QUIZZES = SEQ.concat(window.QUIZZES || []);
  const liste = document.getElementById("liste-quiz");
  const jeu = document.getElementById("jeu");

  const el = (tag, attrs = {}, ...children) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") e.className = v;
      else if (k === "text") e.textContent = v;
      else e.setAttribute(k, v);
    }
    for (const c of children) if (c != null) e.append(c);
    return e;
  };

  // ---------- Progression, gardée sur l'appareil de l'élève ----------
  // Format : { [id]: { best, last, essais, hist: [{ d: "JJ/MM", s: score }] } }
  const CLE = "quiz-progression";
  const lireProgression = () => { try { return JSON.parse(localStorage.getItem(CLE) || "{}"); } catch (e) { return {}; } };
  const ecrireProgression = (p) => { try { localStorage.setItem(CLE, JSON.stringify(p)); } catch (e) { /* stockage indisponible */ } };
  const enregistrerTentative = (id, score) => {
    const p = lireProgression();
    const e = p[id] || { best: 0, last: 0, essais: 0, hist: [] };
    const d = new Date();
    e.hist = (e.hist || []).concat([{ d: String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0"), s: score }]).slice(-10);
    e.last = score; e.essais = (e.essais || 0) + 1; e.best = Math.max(e.best || 0, score);
    p[id] = e; ecrireProgression(p);
  };
  const reinitialiserProgression = () => { try { localStorage.removeItem(CLE); } catch (e) {} };

  const melanger = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- Liste des quiz ----------
  function afficherListe() {
    const prog = lireProgression();
    liste.innerHTML = "";

    // Bandeau de progression globale
    const tentes = QUIZZES.filter(q => prog[q.id]);
    const masterises = tentes.filter(q => prog[q.id].best / q.questions.length >= 0.8);
    if (QUIZZES.length) {
      const effacer = el("button", { type: "button", class: "btn-prog-effacer", text: "Réinitialiser ma progression" });
      effacer.addEventListener("click", () => {
        if (confirm("Effacer tous tes scores enregistrés sur cet appareil ?")) { reinitialiserProgression(); afficherListe(); }
      });
      const meta = tentes.length
        ? tentes.length + " quiz" + (tentes.length > 1 ? " tentés" : " tenté") + " · " + masterises.length + " masterisé" + (masterises.length > 1 ? "s" : "") + " (80 % ou plus)"
        : "Aucun quiz terminé pour le moment : lance-toi !";
      liste.append(el("div", { class: "quiz-prog", role: "status" },
        el("p", { class: "quiz-prog-titre", text: "📈 Ma progression" }),
        el("p", { class: "quiz-prog-meta", text: meta }),
        effacer));
    }

    const matieres = [...new Set(QUIZZES.map(q => q.matiere))];
    matieres.forEach(m => {
      liste.append(el("h2", { class: "theme-titre", text: m }));
      const g = el("div", { class: "grille" });
      QUIZZES.filter(q => q.matiere === m).forEach(q => {
        const e = prog[q.id];
        const n = q.questions.length;
        const master = e && e.best / n >= 0.8;
        let metaTxt = n + " questions";
        if (e) {
          metaTxt += " · meilleur : " + e.best + "/" + n;
          if (e.essais > 1) metaTxt += " · dernier : " + e.last + "/" + n;
          if (e.essais > 2) metaTxt += " · " + e.essais + " essais";
        }
        const item = el("a", { class: "fiche-item quiz-item" + (master ? " quiz-master" : ""), href: "#" + q.id },
          el("span", { class: "fiche-item-titre", text: q.titre + (master ? " ✓" : "") }),
          el("span", { class: "fiche-item-meta", text: metaTxt }));
        g.append(item);
      });
      liste.append(g);
    });
  }

  // ---------- Déroulement d'un quiz ----------
  function lancer(quiz) {
    const rappels = (window.QUIZ_RAPPELS || {})[quiz.id] || [];
    const boiteRappel = q => q.rappel ? el("div", { class: "rappel" },
      el("p", { class: "rappel-titre", text: "📘 Rappel de cours" }), el("p", { text: q.rappel })) : null;
    const questions = melanger(quiz.questions.map((q, n) => ({ ...q, rappel: rappels[n] }))).map(q => {
      const ordre = melanger(q.choix.map((c, i) => i));
      return { ...q, ordre };
    });
    let i = 0, score = 0;
    const erreurs = [];

    function question() {
      const q = questions[i];
      jeu.innerHTML = "";
      const barre = el("div", { class: "progression", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(questions.length), "aria-valuenow": String(i) },
        el("span", { style: "width:" + (i / questions.length * 100) + "%" }));
      const tete = el("div", { class: "quiz-tete" },
        el("a", { href: "#", class: "retour", text: "← Tous les quiz" }),
        el("span", { class: "muted", text: "Question " + (i + 1) + " / " + questions.length + " · Score : " + score }));
      const carte = el("div", { class: "card question" }, el("p", { class: "eyebrow-dark", text: quiz.titre }), el("p", { class: "q-texte", text: q.q }));
      const choix = el("div", { class: "choices" });
      const suivant = el("button", { type: "button", class: "btn suivant", hidden: "" }, i + 1 < questions.length ? "Question suivante" : "Voir mon résultat");
      q.ordre.forEach(idx => {
        const b = el("button", { type: "button", text: q.choix[idx] });
        b.addEventListener("click", () => {
          const boutons = choix.querySelectorAll("button");
          boutons.forEach(x => (x.disabled = true));
          boutons[q.ordre.indexOf(q.bonne)].classList.add("ok");
          const juste = idx === q.bonne;
          if (juste) score++; else { b.classList.add("ko"); erreurs.push(q); }
          carte.append(el("p", { class: "explain " + (juste ? "explain-ok" : "explain-ko"), text: (juste ? "✔ Bonne réponse. " : "✘ Raté. ") + q.explication }));
          const r = boiteRappel(q);
          if (r) carte.append(r);
          suivant.hidden = false;
          suivant.focus();
        });
        choix.append(b);
      });
      suivant.addEventListener("click", () => { i++; i < questions.length ? question() : resultat(); });
      carte.append(choix);
      jeu.append(tete, barre, carte, suivant);
      window.scrollTo(0, 0);
    }

    function resultat() {
      enregistrerTentative(quiz.id, score);
      const prog = lireProgression()[quiz.id] || {};
      const n = questions.length;
      const msg = score === n ? "Parfait, bravo !" : score >= n * 0.8 ? "Très bien !" : score >= n * 0.5 ? "Pas mal, encore un effort." : "À retravailler : relis ta fiche de révision.";
      const record = prog.essais > 1 ? (prog.best === score ? " 🏆 Nouveau record !" : " (record : " + prog.best + "/" + n + ")") : "";
      jeu.innerHTML = "";
      const rejouer = el("button", { type: "button", class: "btn", text: "Recommencer" });
      rejouer.addEventListener("click", () => lancer(quiz));
      jeu.append(
        el("a", { href: "#", class: "retour", text: "← Tous les quiz" }),
        el("div", { class: "card resultat" },
          el("p", { class: "eyebrow-dark", text: quiz.titre }),
          el("p", { class: "score-final", text: score + " / " + n }),
          el("p", { class: "lead-dark", text: msg + record }),
          el("div", { class: "actions" }, rejouer, el("a", { class: "btn btn-light", href: "#", text: "Choisir un autre quiz" }))));
      // Envoi du résultat au formateur (formulaire Tally : prénom + quiz + score)
      const envoi = "https://tally.so/embed/Kp6BkD?hideTitle=1&transparentBackground=1&alignLeft=1"
        + "&quiz=" + encodeURIComponent(quiz.titre) + "&score=" + encodeURIComponent(score + "/" + n);
      jeu.append(el("div", { class: "card envoi-score" },
        el("iframe", { src: envoi, title: "Envoyer mon résultat à M. Andrès", loading: "lazy", width: "100%", height: "230", frameborder: "0" })));
      if (erreurs.length) {
        jeu.append(el("h2", { class: "theme-titre", text: "À revoir" }));
        erreurs.forEach(q => jeu.append(el("div", { class: "card" },
          el("p", { class: "q-texte", text: q.q }),
          el("p", { class: "bonne-rep", text: "Bonne réponse : " + q.choix[q.bonne] }),
          el("p", { class: "explain", text: q.explication }),
          boiteRappel(q))));
      }
      window.scrollTo(0, 0);
    }

    question();
  }

  function router() {
    const quiz = QUIZZES.find(q => q.id === decodeURIComponent(location.hash.slice(1)));
    liste.hidden = !!quiz;
    jeu.hidden = !quiz;
    document.body.classList.toggle("vue-fiche", !!quiz);
    if (quiz) { document.title = quiz.titre + " – Quiz CAP Cuisine"; lancer(quiz); }
    else { document.title = "Quiz – CAP Cuisine"; afficherListe(); }
  }

  window.addEventListener("hashchange", router);
  router();
})();
