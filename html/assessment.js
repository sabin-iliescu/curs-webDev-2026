"use strict";

const select = selector => document.querySelector(selector);
const questions = new Map(assessmentQuestions.map(question => [question.id, question]));
const storageKey = "webdev-assessment-v1";
const modeNames = { practice: "Antrenament", exam: "Examen" };
const settings = select("#settings");
const timerSwitch = select("#timed");
const minutes = select("#minutes");
const dialog = select("dialog");
const examWarning = select("#exam-warning");
let attempt = null;
let timerId;
let warningTimer;
let examWasHidden = false;
let canSave = true;
let practiceSize = "all";
let practiceTimed = false;

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function chapterIcon(chapter) {
  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const use = document.createElementNS(icon.namespaceURI, "use");
  use.setAttribute("href", "#" + chapter);
  icon.setAttribute("aria-hidden", "true");
  icon.append(use);
  const badge = element("span", "", "badge " + chapter);
  badge.append(icon);
  return badge;
}

function showPage(id) {
  document.body.classList.toggle("exam-active", id === "quiz" && attempt.mode === "exam");
  clearTimeout(warningTimer);
  examWasHidden = false;
  examWarning.hidden = true;
  for (const page of ["setup", "quiz", "results"]) {
    select("#" + page).hidden = page !== id;
  }
  const heading = select("#" + id + " h1");
  document.title = heading.textContent + " · WebDev 2026";
  heading.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function countLabel(count) {
  if (count === 1) return "o întrebare";
  return count + (count < 20 ? " întrebări" : " de întrebări");
}

function createTopics() {
  for (const [id, title] of Object.entries(assessmentChapters)) {
    const row = element("label");
    const count = assessmentQuestions.filter(question => question.chapter === id).length;
    const input = element("input");
    input.type = "checkbox";
    input.name = "topic";
    input.value = id;
    input.defaultChecked = true;
    row.append(chapterIcon(id), element("span", title), element("span", count, "quantity"), input);
    select("#topics").append(row);
  }
}

function selectedQuestions() {
  const data = new FormData(settings);
  const topics = data.getAll("topic");
  if (data.get("mode") === "exam") return assessmentQuestions;
  return assessmentQuestions.filter(question => topics.includes(question.chapter));
}

function renderSettings() {
  const exam = settings.elements.mode.value === "exam";
  for (const topic of settings.elements.topic) {
    topic.disabled = exam;
    topic.checked = exam || topic.defaultChecked;
  }
  const available = selectedQuestions().length;
  const all = available === questions.size;
  select("#select-all").hidden = exam;
  select("#select-all").textContent = all ? "Deselectează tot" : "Selectează tot";
  const availability = select("#availability");
  if (exam) availability.textContent = "Examenul include toate cele 8 capitole.";
  else if (!available) availability.textContent = "Selectează cel puțin un capitol pentru a începe.";
  else availability.textContent = countLabel(available) + " disponibile";
  select("#start").disabled = available === 0;

  const sizes = select("#sizes");
  sizes.replaceChildren();
  const values = exam ? [] : [10, 25, 50].filter(size => size < available);
  const chosen = exam || !values.includes(Number(practiceSize)) ? "all" : practiceSize;
  for (const size of [...values, "all"]) {
    const label = element("label");
    const input = element("input");
    input.type = "radio";
    input.name = "size";
    input.value = size;
    input.checked = String(size) === chosen;
    input.disabled = exam || !available;
    label.append(input, element("span", size === "all" ? available : size));
    sizes.append(label);
  }

  timerSwitch.checked = exam || practiceTimed;
  timerSwitch.disabled = exam;
  minutes.disabled = exam || !practiceTimed;
  select("#time-limit").hidden = minutes.disabled;
  let hint = practiceTimed ? "Stabilește durata testului" : "Fără limită de timp";
  if (exam) hint = "90 de minute · durată fixă";
  select("#timer-hint").textContent = hint;
}

select("#select-all").onclick = () => {
  const checked = selectedQuestions().length < questions.size;
  for (const topic of settings.elements.topic) topic.defaultChecked = checked;
  renderSettings();
};

settings.onchange = event => {
  const input = event.target;
  if (input.name === "size") {
    practiceSize = input.value;
    return;
  }
  if (input.name === "topic") input.defaultChecked = input.checked;
  if (input === timerSwitch) practiceTimed = input.checked;
  if (input !== minutes) renderSettings();
};

function shuffle(values) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

function sampleQuestions(pool, count) {
  if (count >= pool.length) return shuffle(pool);
  const groups = new Map();
  for (const question of shuffle(pool)) {
    if (!groups.has(question.chapter)) groups.set(question.chapter, []);
    groups.get(question.chapter).push(question);
  }
  const sample = [];
  while (sample.length < count) {
    for (const group of groups.values()) {
      if (group.length) sample.push(group.pop());
      if (sample.length === count) break;
    }
  }
  return shuffle(sample);
}

settings.onsubmit = event => {
  event.preventDefault();
  const pool = selectedQuestions();
  if (!pool.length) return;
  const mode = settings.elements.mode.value;
  const size = select("#sizes :checked").value;
  const count = size === "all" ? pool.length : Number(size);
  const duration = mode === "exam" ? 90 : Number(minutes.value);
  startAttempt(mode, sampleQuestions(pool, count), timerSwitch.checked ? duration : 0);
};

function startAttempt(mode, pool, duration) {
  const startedAt = Date.now();
  attempt = {
    mode,
    startedAt,
    deadline: duration ? startedAt + duration * 60000 : null,
    completedAt: null,
    index: 0,
    items: pool.map(question => ({
      id: question.id,
      order: shuffle(Object.keys(question.options)),
      selected: [],
      flagged: false,
      checked: false,
    })),
  };
  saveAttempt();
  openAttempt();
}

function storageUnavailable() {
  canSave = false;
  select(".save-hint").hidden = true;
  select("#storage-warning").hidden = false;
  select("#storage-warning").textContent = "Salvarea locală este indisponibilă. Păstrează pagina deschisă până la final.";
}

function saveAttempt() {
  if (!canSave) return;
  try {
    if (attempt) localStorage.setItem(storageKey, JSON.stringify(attempt));
    else localStorage.removeItem(storageKey);
  } catch {
    storageUnavailable();
  }
}

function validItem(item) {
  const question = questions.get(item?.id);
  if (!question || !Array.isArray(item.order) || !Array.isArray(item.selected)) return false;
  const keys = Object.keys(question.options);
  return item.order.length === keys.length &&
    keys.every(key => item.order.includes(key)) &&
    item.selected.length <= question.correct.length &&
    new Set(item.selected).size === item.selected.length &&
    item.selected.every(key => keys.includes(key)) &&
    typeof item.flagged === "boolean" && typeof item.checked === "boolean";
}

function readAttempt() {
  let raw;
  try {
    raw = localStorage.getItem(storageKey);
  } catch {
    storageUnavailable();
    return null;
  }
  if (!raw) return null;
  try {
    const saved = JSON.parse(raw);
    if (["practice", "exam"].includes(saved.mode) &&
        Array.isArray(saved.items) && saved.items.every(validItem) &&
        new Set(saved.items.map(item => item.id)).size === saved.items.length &&
        Number.isInteger(saved.index) && saved.items[saved.index] &&
        Number.isFinite(saved.startedAt) &&
        (saved.deadline === null || Number.isFinite(saved.deadline)) &&
        (saved.completedAt === null || Number.isFinite(saved.completedAt))) {
      return saved;
    }
  } catch {
    return null;
  }
  return null;
}

function openAttempt() {
  clearInterval(timerId);
  if (dialog.open) dialog.close("cancel");
  if (!attempt) {
    showPage("setup");
    return;
  }
  if (attempt.completedAt) {
    renderResults();
    return;
  }
  const exam = attempt.mode === "exam";
  select("#mode-title").textContent = modeNames[attempt.mode];
  select("#error-key").hidden = exam;
  select("#rules").textContent = "Primești un punct pentru fiecare răspuns complet corect. " +
    (exam ? "Poți modifica răspunsurile până la final." : "După verificare, răspunsul se blochează.");
  select(".time").hidden = !attempt.deadline;
  showPage("quiz");
  renderQuestion();
  if (attempt.deadline && !checkTime()) timerId = setInterval(checkTime, 1000);
}

function checkTime() {
  if (!attempt?.deadline || attempt.completedAt) return false;
  const seconds = Math.ceil((attempt.deadline - Date.now()) / 1000);
  if (seconds <= 0) {
    completeAttempt();
    return true;
  }
  select("#remaining").textContent = Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
  select(".time").classList.toggle("urgent", seconds <= 60);
  return false;
}

function warnDuringExam(message) {
  clearTimeout(warningTimer);
  examWarning.textContent = message;
  examWarning.hidden = false;
  warningTimer = setTimeout(() => {
    examWarning.hidden = true;
  }, 5000);
}

function preventExamCopy(event) {
  if (!document.body.classList.contains("exam-active")) return;
  event.preventDefault();
  warnDuringExam(event.type === "contextmenu"
    ? "Meniul contextual este dezactivat în timpul examenului."
    : "Copierea este dezactivată în timpul examenului.");
}

document.addEventListener("copy", preventExamCopy);
document.addEventListener("contextmenu", preventExamCopy);
document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === "c") {
    preventExamCopy(event);
  }
});
document.addEventListener("visibilitychange", () => {
  if (checkTime() || !document.body.classList.contains("exam-active")) return;
  if (document.hidden) {
    examWasHidden = true;
  } else if (examWasHidden) {
    examWasHidden = false;
    warnDuringExam("Ai părăsit pagina examenului. Rămâi în această filă până la finalul testului.");
  }
});

document.addEventListener("click", event => {
  if (checkTime()) {
    event.preventDefault();
    event.stopPropagation();
  }
}, true);

function restoreAttempt() {
  if (!canSave) return;
  attempt = readAttempt();
  openAttempt();
}

window.addEventListener("storage", event => {
  if (event.key === storageKey || event.key === null) restoreAttempt();
});
window.addEventListener("pageshow", event => {
  if (event.persisted) restoreAttempt();
});

function isComplete(item) {
  return item.selected.length === questions.get(item.id).correct.length;
}

function isCorrect(item) {
  const correct = questions.get(item.id).correct;
  return isComplete(item) && correct.every(key => item.selected.includes(key));
}

function currentItem() {
  return attempt.items[attempt.index];
}

function moveTo(index) {
  attempt.index = index;
  saveAttempt();
  renderQuestion();
  select("#prompt").focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function renderProgress() {
  const count = attempt.items.filter(isComplete).length;
  const total = attempt.items.length;
  select("#counter").textContent = count + " / " + total;
  select("#bar").max = total;
  select("#bar").value = count;
  const grid = select("#grid");
  grid.replaceChildren();
  attempt.items.forEach((item, index) => {
    const button = element("button", index + 1);
    let status = "necompletată";
    if (item.checked && !isCorrect(item)) {
      button.className = "incorrect";
      status = "greșită";
    } else if (isComplete(item)) {
      button.className = "done";
      status = "completată";
    }
    if (item.flagged) {
      button.classList.add("marked");
      status += ", marcată";
    }
    if (index === attempt.index) button.setAttribute("aria-current", "step");
    button.setAttribute("aria-label", "Întrebarea " + (index + 1) + ", " + status);
    button.onclick = () => moveTo(index);
    grid.append(button);
  });
}

function codeBlock(code) {
  const block = element("pre");
  const snippet = element("code");
  const tokens = /("[^"\n]*"|'[^'\n]*')|(\b(?:const|let|function|return|class|extends|new|if|else|of|for|static|this|super|true|false|async|await)\b)|(\b\d+\b)|([\w-]+(?=\s*[(:=]))/g;
  let offset = 0;
  for (const match of code.matchAll(tokens)) {
    const kind = ["string", "keyword", "number", "name"][match.slice(1).findIndex(Boolean)];
    snippet.append(code.slice(offset, match.index), element("span", match[0], kind));
    offset = match.index + match[0].length;
  }
  snippet.append(code.slice(offset));
  block.append(snippet);
  return block;
}

function answerList(item, review = false) {
  const question = questions.get(item.id);
  const list = element("div", "", "answers");
  const multiple = question.correct.length > 1;
  item.order.forEach((key, index) => {
    const selected = item.selected.includes(key);
    const option = element("label", "", "answer");
    const input = element("input");
    input.type = multiple ? "checkbox" : "radio";
    input.name = review ? item.id : "answer";
    input.value = key;
    input.checked = selected;
    input.disabled = review || item.checked;
    input.onchange = () => {
      if (checkTime()) return;
      item.selected = Array.from(list.querySelectorAll("input:checked"), node => node.value);
      saveAttempt();
      updateControls();
    };
    option.append(input, element("strong", "ABCD"[index]), element("span", question.options[key]));
    if (review || item.checked) {
      const correct = question.correct.includes(key);
      if (correct || selected) {
        option.classList.add(correct ? "right" : "wrong");
        option.append(element("small", correct ? "Corect" : "Greșit"));
      }
    }
    list.append(option);
  });
  return list;
}

function explanation(item) {
  const question = questions.get(item.id);
  const box = element("div", "", "explanation");
  const letters = keys => item.order.map((key, index) => keys.includes(key) ? "ABCD"[index] : "").filter(Boolean).join(", ");
  const choice = item.selected.length ? letters(item.selected) : "—";
  const verdict = item.selected.length ? "Răspuns greșit" : "Fără răspuns";
  box.append(element("strong", isCorrect(item) ? "Răspuns corect" : verdict));
  box.append(element("p", "Ai ales " + choice + " · Corect " + letters(question.correct)));
  box.append(element("p", question.explanation));
  const link = element("a", "Revezi lecția ↗");
  link.href = question.source;
  link.target = "_blank";
  link.rel = "noopener";
  box.append(link);
  return box;
}

function renderQuestion() {
  const item = currentItem();
  const question = questions.get(item.id);
  const body = select("#question-body");
  const position = "Întrebarea " + (attempt.index + 1) + " din " + attempt.items.length;
  select("#question-meta").textContent = position + " · " + question.level;
  const category = element("div", "", "category");
  category.append(chapterIcon(question.chapter), assessmentChapters[question.chapter]);
  const prompt = element("h2", question.prompt);
  prompt.id = "prompt";
  prompt.tabIndex = -1;
  body.replaceChildren(category, prompt);
  if (question.code) body.append(codeBlock(question.code));
  const group = element("fieldset");
  const quantity = ["", "o variantă", "două variante", "trei variante"][question.correct.length];
  const legend = element("legend", "Selectează " + quantity + ".");
  legend.id = "instruction";
  group.setAttribute("aria-labelledby", "prompt instruction");
  group.append(legend, answerList(item));
  body.append(group);
  const feedback = select("#feedback");
  feedback.replaceChildren();
  if (item.checked) feedback.append(explanation(item));
  updateControls();
}

function updateControls() {
  const item = currentItem();
  const flag = select("#flag");
  flag.setAttribute("aria-pressed", item.flagged);
  flag.querySelector("span").textContent = item.flagged ? "Marcată" : "Marchează";
  for (const input of document.querySelectorAll("#question-body input[type=checkbox]")) {
    input.disabled = item.checked || (isComplete(item) && !input.checked);
  }
  select("#prev").disabled = attempt.index === 0;
  const last = attempt.index === attempt.items.length - 1;
  const verify = attempt.mode === "practice" && !item.checked;
  const forward = select("#forward");
  select("#skip").hidden = last || !verify;
  select("#skip").textContent = isComplete(item) ? "Înainte" : "Sari peste";
  forward.disabled = verify && !isComplete(item);
  forward.textContent = verify ? "Verifică" : last ? "Finalizează" : "Înainte →";
  renderProgress();
}

select("#flag").onclick = () => {
  const item = currentItem();
  item.flagged = !item.flagged;
  saveAttempt();
  updateControls();
};
select("#prev").onclick = () => moveTo(attempt.index - 1);
select("#skip").onclick = () => moveTo(attempt.index + 1);
select("#forward").onclick = () => {
  const item = currentItem();
  if (attempt.mode === "practice" && !item.checked) {
    item.checked = true;
    saveAttempt();
    renderQuestion();
    select(".question-actions").scrollIntoView({ block: "nearest" });
  } else if (attempt.index === attempt.items.length - 1) {
    askToFinish();
  } else {
    moveTo(attempt.index + 1);
  }
};

function confirmAction(title, message, action, callback) {
  select("#dialog-title").textContent = title;
  select("#dialog-text").textContent = message;
  select("#confirm").textContent = action;
  dialog.returnValue = "cancel";
  dialog.onclose = () => {
    if (dialog.returnValue === "confirm" && !checkTime()) callback();
  };
  dialog.showModal();
}

function askToFinish() {
  const count = attempt.items.filter(isComplete).length;
  const marked = attempt.items.filter(item => item.flagged).length;
  let message = "Ai completat " + count + " din " + attempt.items.length + " întrebări.";
  if (attempt.items.length === 1) message = count ? "Ai răspuns la întrebare." : "Întrebarea este incompletă.";
  if (count !== attempt.items.length) message += " Întrebările omise sau incomplete primesc zero puncte.";
  if (marked) message += " Ai marcat " + countLabel(marked) + " pentru revizuire.";
  confirmAction("Finalizezi testul?", message, "Finalizează", completeAttempt);
}

select("#finish").onclick = askToFinish;
select("#discard").onclick = () => {
  confirmAction("Abandonezi testul?", "Vei pierde răspunsurile din această încercare.", "Abandonează", () => {
    attempt = null;
    saveAttempt();
    openAttempt();
  });
};

function completeAttempt() {
  clearInterval(timerId);
  attempt.completedAt = Date.now();
  if (dialog.open) dialog.close("cancel");
  saveAttempt();
  renderResults();
}

function renderResults() {
  const { mode, deadline, completedAt, items } = attempt;
  const score = items.filter(isCorrect).length;
  const skipped = items.filter(item => !item.selected.length).length;
  const wrong = items.length - score - skipped;
  const expired = deadline && completedAt >= deadline;
  const grade = (score * 10 / items.length).toFixed(2).replace(".", ",");
  select("#score-mode").textContent = modeNames[mode] + (expired ? " · Timp expirat" : "");
  select("#score").textContent = score + " / " + items.length;
  select("#grade").textContent = "Nota " + grade + " · " + Math.round(100 * score / items.length) + "%";
  select("#breakdown").textContent = [
    score + (score === 1 ? " corectă" : " corecte"),
    wrong + (wrong === 1 ? " greșită" : " greșite"),
    skipped + (skipped === 1 ? " omisă" : " omise"),
  ].join(" · ");
  const retry = select("#retry");
  retry.hidden = score === items.length;
  const missed = skipped + wrong;
  const reason = [wrong && "greșite", skipped && "omise"].filter(Boolean).join(" și ");
  retry.textContent = "Reia întrebările " + reason + " (" + missed + ")";
  if (missed === 1) retry.textContent = skipped ? "Reia întrebarea omisă" : "Reia întrebarea greșită";
  const report = select("#report");
  report.replaceChildren();
  for (const [id, title] of Object.entries(assessmentChapters)) {
    const group = items.filter(item => questions.get(item.id).chapter === id);
    if (!group.length) continue;
    const points = group.filter(isCorrect).length;
    const row = element("div", "", "row");
    const percent = Math.round(points * 100 / group.length);
    row.append(chapterIcon(id), element("span", title), element("strong", points + "/" + group.length), element("span", percent + "%", "quantity"));
    report.append(row);
  }
  select("#filter").value = "all";
  renderReview();
  showPage("results");
}

function renderReview() {
  const filter = select("#filter").value;
  const review = select("#review");
  review.replaceChildren();
  attempt.items.forEach((item, index) => {
    if (filter === "wrong" && isCorrect(item)) return;
    if (filter === "flagged" && !item.flagged) return;
    const question = questions.get(item.id);
    const details = element("details", "", "panel");
    const summary = element("summary");
    let status = "Omisă";
    if (item.selected.length) status = isCorrect(item) ? "Corectă" : "Greșită";
    summary.append(element("span", (index + 1) + ". " + question.prompt), element("small", status, isCorrect(item) ? "positive" : "negative"));
    details.append(summary);
    details.ontoggle = () => {
      if (!details.open || details.childElementCount > 1) return;
      if (question.code) details.append(codeBlock(question.code));
      details.append(answerList(item, true), explanation(item));
    };
    review.append(details);
  });
  if (!review.childElementCount) review.append(element("p", "Nicio întrebare pentru acest filtru."));
}

select("#filter").onchange = renderReview;
select("#retry").onclick = () => {
  const missed = attempt.items.filter(item => !isCorrect(item)).map(item => questions.get(item.id));
  startAttempt("practice", shuffle(missed), 0);
};
select("#restart").onclick = () => showPage("setup");

createTopics();
renderSettings();
restoreAttempt();
