const assessmentChapters = {
  web: "Web și instrumente",
  html: "HTML și formulare",
  css: "CSS și responsive",
  js: "JavaScript și funcții",
  dom: "DOM și ES6",
  ajax: "HTTP și AJAX",
  oop: "Obiecte și clase",
  react: "React Basics",
};

const assessmentQuestions = [
  {
    id: "web-01",
    chapter: "web",
    source: "../introducere-web/introducere-web.html",
    level: "Ușor",
    prompt: "În browser introduci adresa unui site. Ce rol are DNS în încărcarea paginii?",
    options: {
      a: "Alege stilurile potrivite pentru ecran",
      b: "Găsește adresa IP asociată domeniului",
      c: "Transformă documentul HTML în elemente DOM",
      d: "Stabilește codul de răspuns HTTP",
    },
    correct: ["b"],
    explanation: "DNS permite găsirea unei adrese IP pornind de la numele domeniului. Browserul poate folosi apoi adresa pentru a contacta serverul.",
  },
  {
    id: "web-02",
    chapter: "web",
    source: "../introducere-web/introducere-web.html",
    level: "Mediu",
    prompt: "Ce acțiuni îi revin browserului când încarcă o pagină web de pe un server?",
    options: {
      a: "Trimite o cerere pentru document",
      b: "Alege codul de stare al răspunsului primit",
      c: "Interpretează HTML-ul primit",
      d: "Caută în baza de date privată a serverului",
    },
    correct: ["a", "c"],
    explanation: "Browserul este clientul. El trimite cererea și interpretează documentul. Serverul își consultă datele și stabilește statusul răspunsului.",
  },
  {
    id: "web-03",
    chapter: "web",
    source: "../introducere-web/introducere-web.html",
    level: "Ușor",
    prompt: "Ce parte din această adresă reprezintă calea către resursă?",
    code: `https://cinema.example/filme/azi?sala=2`,
    options: {
      a: "https",
      b: "cinema.example",
      c: "/filme/azi",
      d: "?sala=2",
    },
    correct: ["c"],
    explanation: "Calea apare după domeniu și înainte de semnul întrebării. Parametrul sala face parte din șirul de interogare.",
  },
  {
    id: "web-04",
    chapter: "web",
    source: "../introducere-web/web-developer-tools.html",
    level: "Ușor",
    prompt: "Schimbi culoarea unui titlu în panoul Elements din DevTools. Ce se întâmplă la reîncărcare, cu setările implicite?",
    options: {
      a: "Se salvează automat fișierul CSS local",
      b: "Toți vizitatorii văd schimbarea",
      c: "Browserul creează un commit",
      d: "Revine culoarea definită în fișierele paginii",
    },
    correct: ["d"],
    explanation: "Modificarea din Elements se aplică paginii deschise. Pentru a o păstra, editezi și salvezi fișierul sursă.",
  },
  {
    id: "web-05",
    chapter: "web",
    source: "../introducere-web/web-developer-tools.html",
    level: "Mediu",
    prompt: "Ai editat index.html și ai rulat doar comanda de mai jos. De ce lipsește versiunea nouă din istoricul local?",
    code: `git add index.html`,
    options: {
      a: "Ai pregătit modificarea, dar mai ai de făcut un commit",
      b: "Lipsește un git push înainte de git add",
      c: "Trebuie să clonezi din nou proiectul",
      d: "Git păstrează doar istoricul fișierelor CSS",
    },
    correct: ["a"],
    explanation: "git add pregătește conținutul pentru următorul commit. git commit creează versiunea în istoricul local.",
  },
  {
    id: "web-06",
    chapter: "web",
    source: "../introducere-web/web-developer-tools.html",
    level: "Ușor",
    prompt: "Ce instrumente folosești pentru a inspecta cererile HTTP și pentru a citi mesajele console.log în Chrome?",
    options: {
      a: "Panoul Network",
      b: "Panoul Elements",
      c: "Panoul Console",
      d: "Panoul Styles",
    },
    correct: ["a", "c"],
    explanation: "Network arată cererile și răspunsurile. Console afișează mesajele emise din JavaScript.",
  },
  {
    id: "html-01",
    chapter: "html",
    source: "02-HTML-building-blocks.html",
    level: "Ușor",
    prompt: "Ce element semantic delimitează meniul principal de navigare al unui site?",
    options: {
      a: "<main>",
      b: "<nav>",
      c: "<article>",
      d: "<aside>",
    },
    correct: ["b"],
    explanation: "Elementul nav grupează legăturile care formează o zonă de navigare.",
  },
  {
    id: "html-02",
    chapter: "html",
    source: "02-HTML-building-blocks.html",
    level: "Mediu",
    prompt: "Pagina se află în site/html/index.html. Imaginea se află în site/img/afis.jpg. Ce cale relativă scrii în src?",
    options: {
      a: "img/afis.jpg",
      b: "./img/afis.jpg",
      c: "../img/afis.jpg",
      d: "../../img/afis.jpg",
    },
    correct: ["c"],
    explanation: "Din folderul html urci un nivel până în site folosind ../, apoi intri în img.",
  },
  {
    id: "html-03",
    chapter: "html",
    source: "02-HTML-building-blocks.html",
    level: "Mediu",
    prompt: "Ce trebuie corectat pentru ca acest link să ducă la secțiunea Program din aceeași pagină?",
    code: `<a href="program">Vezi programul</a>
<section id="program">Program</section>`,
    options: {
      a: "Adaugi target=\"_blank\"",
      b: "Schimbi href în \"#program\"",
      c: "Înlocuiești id cu class",
      d: "Schimbi textul linkului în #program",
    },
    correct: ["b"],
    explanation: "Un fragment începe cu # și trimite la elementul care are acel id. Fără #, program este interpretat drept o cale relativă.",
  },
  {
    id: "html-04",
    chapter: "html",
    source: "02-HTML-building-blocks.html",
    level: "Ușor",
    prompt: "Ce afirmații despre atributele id și class sunt corecte într-o pagină HTML validă?",
    options: {
      a: "Mai multe elemente pot avea aceeași clasă",
      b: "Un id trebuie să fie unic în document",
      c: "Un element poate avea o singură clasă",
      d: "Un element cu id trebuie să renunțe la class",
    },
    correct: ["a", "b"],
    explanation: "Un id identifică un singur element. Clasele sunt reutilizabile și pot apărea împreună pe același element.",
  },
  {
    id: "html-05",
    chapter: "html",
    source: "02-HTML-building-blocks.html",
    level: "Ușor",
    prompt: "Ce element alegi pentru o listă de pași în care ordinea contează?",
    options: {
      a: "<ul>",
      b: "<li>",
      c: "<ol>",
      d: "<table>",
    },
    correct: ["c"],
    explanation: "ol creează lista ordonată. Fiecare pas al listei este un element li.",
  },
  {
    id: "html-06",
    chapter: "html",
    source: "02-HTML-building-blocks.html",
    level: "Mediu",
    prompt: "Un afiș este singurul loc în care apare data festivalului. Cum faci informația disponibilă și celor care nu văd imaginea?",
    code: `<img src="afis.jpg">`,
    options: {
      a: "Adaugi alt=\"Imagine\"",
      b: "Adaugi id=\"festival\"",
      c: "Schimbi numele fișierului în data.jpg",
      d: "Adaugi alt=\"Festivalul de film, 14 iulie\"",
    },
    correct: ["d"],
    explanation: "Textul alternativ al unei imagini informative trebuie să transmită informația relevantă, aici evenimentul și data.",
  },
  {
    id: "html-07",
    chapter: "html",
    source: "03-HTML-forms.html",
    level: "Ușor",
    prompt: "Ce atribut comun face ca două butoane radio din același formular să permită o singură alegere?",
    options: {
      a: "id",
      b: "name",
      c: "value",
      d: "class",
    },
    correct: ["b"],
    explanation: "Butoanele radio din același formular se grupează după name. Fiecare poate avea un value diferit.",
  },
  {
    id: "html-08",
    chapter: "html",
    source: "03-HTML-forms.html",
    level: "Ușor",
    prompt: "Cursantul poate alege mai multe tehnologii în același formular. Ce tip de input folosești pentru fiecare opțiune?",
    options: {
      a: "type=\"radio\"",
      b: "type=\"submit\"",
      c: "type=\"checkbox\"",
      d: "type=\"text\"",
    },
    correct: ["c"],
    explanation: "Fiecare checkbox se poate bifa și debifa independent, inclusiv atunci când mai multe au același name.",
  },
  {
    id: "html-09",
    chapter: "html",
    source: "03-HTML-forms.html",
    level: "Mediu",
    prompt: "De ce clickul pe etichetă nu mută focusul în câmpul de mai jos?",
    code: `<label for="email">E-mail</label>
<input id="contact" name="email" type="email">`,
    options: {
      a: "Lipsește un placeholder",
      b: "Câmpul trebuie să aibă type=\"text\"",
      c: "Atributul for trebuie să coincidă cu id-ul câmpului",
      d: "Eticheta trebuie să fie după input",
    },
    correct: ["c"],
    explanation: "for identifică elementul prin id. Aici se poate folosi for=\"contact\". Atributul name denumește valoarea trimisă.",
  },
  {
    id: "html-10",
    chapter: "html",
    source: "03-HTML-forms.html",
    level: "Mediu",
    prompt: "Care sunt rolurile elementelor fieldset și legend?",
    options: {
      a: "fieldset grupează câmpuri asociate",
      b: "legend validează automat opțiunile",
      c: "fieldset trimite datele prin POST",
      d: "legend oferă un titlu grupului de câmpuri",
    },
    correct: ["a", "d"],
    explanation: "fieldset ține împreună controalele aceleiași întrebări, iar legend le dă un titlu comun.",
  },
  {
    id: "html-11",
    chapter: "html",
    source: "03-HTML-forms.html",
    level: "Ușor",
    prompt: "Un buton de previzualizare dintr-un formular trimite accidental datele. Ce atribut îl face un buton obișnuit?",
    code: `<button>Previzualizare</button>`,
    options: {
      a: "type=\"submit\"",
      b: "type=\"button\"",
      c: "type=\"reset\"",
      d: "formmethod=\"get\"",
    },
    correct: ["b"],
    explanation: "Într-un formular, un button simplu poate declanșa trimiterea. type=\"button\" permite tratarea clickului prin JavaScript fără acea acțiune implicită.",
  },
  {
    id: "html-12",
    chapter: "html",
    source: "03-HTML-forms.html",
    level: "Avansat",
    prompt: "Ce perechi nume–valoare apar în cerere la trimiterea acestui formular, cu opțiunile din exemplu?",
    code: `<form method="get">
  <input type="radio" name="nivel" value="mediu" checked>
  <input type="radio" name="nivel" value="incepator">
  <input type="checkbox" name="noutati" value="da" checked>
  <input type="checkbox" name="sms" value="da">
  <button>Trimite</button>
</form>`,
    options: {
      a: "nivel=mediu",
      b: "nivel=incepator",
      c: "noutati=da",
      d: "sms=da",
    },
    correct: ["a", "c"],
    explanation: "Dintre controalele radio și checkbox se trimit cele bifate, cu numele și valoarea fiecăruia.",
  },
  {
    id: "css-01",
    chapter: "css",
    source: "04-CSS-basics.html",
    level: "Ușor",
    prompt: "Ce selector se aplică tuturor elementelor cu clasa oferta?",
    options: {
      a: "#oferta",
      b: "oferta",
      c: ".oferta",
      d: "[id=oferta]",
    },
    correct: ["c"],
    explanation: "Punctul introduce un selector de clasă. Semnul # introduce un selector de id.",
  },
  {
    id: "css-02",
    chapter: "css",
    source: "04-CSS-basics.html",
    level: "Mediu",
    prompt: "Ce culoare va avea textul unui paragraf cu id=\"pret\" și class=\"oferta\" după aplicarea acestor reguli?",
    code: `#pret { color: blue; }
.oferta { color: green; }
p { color: red; }`,
    options: {
      a: "Albastră",
      b: "Verde",
      c: "Roșie",
      d: "Culoarea părintelui",
    },
    correct: ["a"],
    explanation: "Selectorul de id are specificitate mai mare decât selectorul de clasă sau cel de element. În acest exemplu, ordinea nu schimbă rezultatul.",
  },
  {
    id: "css-03",
    chapter: "css",
    source: "04-CSS-basics.html",
    level: "Avansat",
    prompt: "Regula colorează linkul A, dar îl omite pe B. Cu ce selectori poți înlocui selectorul actual ca să colorezi ambele linkuri din meniu?",
    code: `<nav class="meniu">
  <a href="/">A</a>
  <div><a href="/blog">B</a></div>
</nav>

<style>
  .meniu > a { color: coral; }
</style>`,
    options: {
      a: ".meniu a",
      b: "a .meniu",
      c: ".meniu > div > a",
      d: "nav a",
    },
    correct: ["a", "d"],
    explanation: "Spațiul selectează descendenți la orice adâncime. Operatorul > cere o relație directă între părinte și copil.",
  },
  {
    id: "css-04",
    chapter: "css",
    source: "04-CSS-basics.html",
    level: "Mediu",
    prompt: "Care reguli folosesc o pseudo-clasă pentru a stiliza un element în funcție de starea lui?",
    options: {
      a: "a:hover { color: red; }",
      b: "p::before { content: '★'; }",
      c: "input:focus { color: blue; }",
      d: "a[href] { color: green; }",
    },
    correct: ["a", "c"],
    explanation: ":hover și :focus descriu stări. ::before este un pseudo-element, iar [href] este un selector de atribut.",
  },
  {
    id: "css-05",
    chapter: "css",
    source: "05-CSS-properties.html",
    level: "Ușor",
    prompt: "Câți pixeli va avea fontul titlului?",
    code: `html { font-size: 16px; }
body { font-size: 20px; }
h1 { font-size: 2rem; }`,
    options: {
      a: "16 px",
      b: "18 px",
      c: "32 px",
      d: "40 px",
    },
    correct: ["c"],
    explanation: "Unitatea rem se raportează la dimensiunea fontului elementului rădăcină. Două unități înseamnă 2 × 16 px.",
  },
  {
    id: "css-06",
    chapter: "css",
    source: "05-CSS-properties.html",
    level: "Avansat",
    prompt: "Ce lățime rămâne pentru conținutul acestui card, fără padding și bordură?",
    code: `.card {
  width: 240px;
  padding: 12px;
  border: 2px solid;
  box-sizing: border-box;
}`,
    options: {
      a: "240 px",
      b: "216 px",
      c: "212 px",
      d: "268 px",
    },
    correct: ["c"],
    explanation: "Cu border-box, cei 240 px includ ambele margini interioare și ambele borduri. Rămân 240 − 24 − 4 = 212 px.",
  },
  {
    id: "css-07",
    chapter: "css",
    source: "05-CSS-properties.html",
    level: "Ușor",
    prompt: "Ce proprietate adaugă spațiu între conținutul unui element și bordura lui?",
    options: {
      a: "margin",
      b: "gap",
      c: "padding",
      d: "outline",
    },
    correct: ["c"],
    explanation: "Paddingul se află în interiorul bordurii. Marginea exterioară este controlată de margin.",
  },
  {
    id: "css-08",
    chapter: "css",
    source: "05-CSS-properties.html",
    level: "Mediu",
    prompt: "Un mesaj de confirmare trebuie ascuns temporar, iar locul lui în pagină trebuie păstrat. Ce alegi?",
    options: {
      a: "display: none",
      b: "visibility: hidden",
      c: "position: absolute",
      d: "overflow: hidden",
    },
    correct: ["b"],
    explanation: "visibility: hidden ascunde vizual elementul și îi păstrează spațiul în fluxul paginii.",
  },
  {
    id: "css-09",
    chapter: "css",
    source: "05-CSS-properties.html",
    level: "Mediu",
    prompt: "Eticheta se poziționează față de pagină. Ce declarație adaugi pe .card pentru a poziționa eticheta față de card și a păstra cardul în flux?",
    code: `<div class="card"><span>Nou</span></div>

<style>
  .card span {
    position: absolute;
    top: 0;
    right: 0;
  }
</style>`,
    options: {
      a: "position: relative",
      b: "position: absolute",
      c: "display: block",
      d: "position: static",
    },
    correct: ["a"],
    explanation: "Un părinte cu position: relative oferă reperul pentru copilul poziționat absolut și își păstrează locul în flux.",
  },
  {
    id: "css-10",
    chapter: "css",
    source: "06-CSS-advanced.html",
    level: "Mediu",
    prompt: "Care afirmații descriu corect transform și transition?",
    options: {
      a: "scale(1.2) mărește vizual elementul",
      b: "transition poate face trecerea între două valori ale lui transform treptată",
      c: "translateX(10px) mărește lățimea cu 10 px",
      d: "rotate(45deg) rotește elementul",
    },
    correct: ["a", "b", "d"],
    explanation: "scale schimbă dimensiunea vizuală, translateX deplasează elementul pe orizontală și rotate îl rotește. O tranziție poate anima trecerea.",
  },
  {
    id: "css-11",
    chapter: "css",
    source: "06-CSS-advanced.html",
    level: "Mediu",
    prompt: "De ce nu pornește animația cercului, chiar dacă durata este de o secundă?",
    code: `@keyframes apare {
  from { opacity: 0; }
  to { opacity: 1; }
}
.cerc { animation: intrare 1s; }`,
    options: {
      a: "Lipsește o regulă :hover",
      b: "Numele animației diferă de numele din @keyframes",
      c: "opacity nu poate fi animată",
      d: "Durata trebuie exprimată în milisecunde",
    },
    correct: ["b"],
    explanation: "Numele folosit în proprietatea animation trebuie să coincidă cu cel din @keyframes. Aici putem scrie animation: apare 1s.",
  },
  {
    id: "css-12",
    chapter: "css",
    source: "06-CSS-advanced.html",
    level: "Ușor",
    prompt: "Ce condiție CSS folosești pentru a respecta preferința utilizatorului de a reduce mișcarea?",
    options: {
      a: "@media (max-width: 600px)",
      b: "@media (prefers-color-scheme: dark)",
      c: "@media (orientation: portrait)",
      d: "@media (prefers-reduced-motion: reduce)",
    },
    correct: ["d"],
    explanation: "Preferința prefers-reduced-motion: reduce permite reducerea sau oprirea animațiilor nenecesare.",
  },
  {
    id: "css-13",
    chapter: "css",
    source: "07-CSS-flexbox.html",
    level: "Ușor",
    prompt: "Ce elemente devin implicit elemente flex când aplici display: flex pe un container cu mai multe div-uri în flux normal?",
    options: {
      a: "Toate elementele din pagină",
      b: "Copiii direcți ai containerului",
      c: "Doar primul copil",
      d: "Părintele containerului",
    },
    correct: ["b"],
    explanation: "Flexbox organizează copiii direcți ai containerului. Un copil își poate organiza, la rândul lui, propriul conținut.",
  },
  {
    id: "css-14",
    chapter: "css",
    source: "07-CSS-flexbox.html",
    level: "Mediu",
    prompt: "Pe ce direcție centrează justify-content elementele, într-o pagină cu scriere orizontală?",
    code: `.container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 400px;
}`,
    options: {
      a: "Pe orizontală",
      b: "Pe ambele axe",
      c: "Pe verticală",
      d: "De-a lungul diagonalei",
    },
    correct: ["c"],
    explanation: "justify-content acționează pe axa principală. Cu flex-direction: column, aceasta este verticală în exemplul dat.",
  },
  {
    id: "css-15",
    chapter: "css",
    source: "07-CSS-flexbox.html",
    level: "Mediu",
    prompt: "Ce două declarații adaugi pentru a centra unicul copil pe ambele axe?",
    code: `.container {
  display: flex;
  height: 300px;
}`,
    options: {
      a: "justify-content: center",
      b: "align-items: center",
      c: "flex-wrap: wrap",
      d: "align-content: center",
    },
    correct: ["a", "b"],
    explanation: "justify-content centrează pe axa principală, iar align-items pe axa transversală. Containerul are o singură linie flex.",
  },
  {
    id: "css-16",
    chapter: "css",
    source: "07-CSS-flexbox.html",
    level: "Avansat",
    prompt: "Un container flex de 500 px are doar acești doi copii, fără spații, margini sau limite de dimensiune. Ce lățimi vor avea?",
    code: `.primul { flex-basis: 100px; flex-grow: 1; }
.alDoilea { flex-basis: 100px; flex-grow: 2; }`,
    options: {
      a: "100 px și 100 px",
      b: "250 px și 250 px",
      c: "150 px și 350 px",
      d: "200 px și 300 px",
    },
    correct: ["d"],
    explanation: "Din cei 500 px se scad bazele de 100 + 100. Cei 300 px liberi se împart în raport de 1 la 2, deci copiii primesc încă 100 și 200 px.",
  },
  {
    id: "css-17",
    chapter: "css",
    source: "layouting.html#exemplu",
    level: "Mediu",
    prompt: "Mini-blogul are articol și bară laterală într-un rând flex. Cum le așezi una sub alta la cel mult 600 px?",
    options: {
      a: "@media (min-width: 600px) { .rand { display: flex; } }",
      b: "@media (max-width: 600px) { .rand { flex-direction: column; } }",
      c: ".rand { justify-content: center; }",
      d: ".rand { align-items: flex-start; }",
    },
    correct: ["b"],
    explanation: "max-width: 600px include ecranele de exact 600 px și pe cele mai înguste. column schimbă direcția axei principale.",
  },
  {
    id: "css-18",
    chapter: "css",
    source: "layouting.html#exemplu",
    level: "Ușor",
    prompt: "Ce efecte au aceste reguli asupra unui div obișnuit din fluxul paginii?",
    code: `.pagina {
  max-width: 900px;
  margin: 0 auto;
}`,
    options: {
      a: "Îi limitează lățimea la 900 px",
      b: "Îl centrează orizontal când există spațiu liber",
      c: "Îl centrează vertical în fereastră",
      d: "Îi impun o lățime minimă de 900 px",
    },
    correct: ["a", "b"],
    explanation: "max-width stabilește limita superioară. Marginile laterale automate împart spațiul liber în mod egal.",
  },
  {
    id: "css-19",
    chapter: "css",
    source: "Responsive-Web-Design.html#media-queries",
    level: "Mediu",
    prompt: "La o lățime a ferestrei de exact 768 px, câte coloane are grila?",
    code: `.meniu { display: grid; grid-template-columns: 1fr; }
@media (min-width: 768px) {
  .meniu { grid-template-columns: 1fr 1fr; }
}
@media (min-width: 1024px) {
  .meniu { grid-template-columns: repeat(4, 1fr); }
}`,
    options: {
      a: "Una",
      b: "Două",
      c: "Trei",
      d: "Patru",
    },
    correct: ["b"],
    explanation: "Condiția min-width este inclusivă. De la 768 px intră în vigoare regula pentru două coloane.",
  },
  {
    id: "css-20",
    chapter: "css",
    source: "Responsive-Web-Design.html#bootstrap",
    level: "Avansat",
    prompt: "Cum se distribuie patru carduri identice într-un singur .row Bootstrap la pragurile indicate?",
    code: `<div class="col-12 col-md-6 col-lg-3">Card</div>`,
    options: {
      a: "Sub md, câte un card pe rând",
      b: "De la md până sub lg, două pe rând",
      c: "De la lg în sus, trei pe rând",
      d: "De la lg în sus, patru pe rând",
    },
    correct: ["a", "b", "d"],
    explanation: "Grila Bootstrap are 12 coloane. Un card ocupă succesiv 12, 6 și 3 coloane, deci încap 1, 2 și 4 carduri pe rând.",
  },
  {
    id: "css-21",
    chapter: "css",
    source: "Responsive-Web-Design.html#tailwind",
    level: "Mediu",
    prompt: "Ce clase Tailwind creează o grilă cu o coloană pe ecrane mici și două de la md în sus?",
    options: {
      a: "grid grid-cols-2 md:grid-cols-1",
      b: "grid grid-cols-1 md:grid-cols-2",
      c: "flex col-12 col-md-6",
      d: "grid grid-cols-1 lg:grid-cols-2",
    },
    correct: ["b"],
    explanation: "Clasa fără prefix definește valoarea de bază. md:grid-cols-2 o înlocuiește de la pragul md.",
  },
  {
    id: "css-22",
    chapter: "css",
    source: "Responsive-Web-Design.html#media-queries",
    level: "Ușor",
    prompt: "Pagina se afișează pe telefon ca o versiune micșorată a celei pentru desktop. Ce element din head verifici mai întâi?",
    options: {
      a: "<meta charset=\"UTF-8\">",
      b: "<title>Meniu</title>",
      c: "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">",
      d: "<link rel=\"icon\" href=\"icon.png\">",
    },
    correct: ["c"],
    explanation: "Declarația viewport adaptează lățimea de afișare la dispozitiv, astfel încât regulile responsive să lucreze cu lățimea așteptată.",
  },
  {
    id: "js-01",
    chapter: "js",
    source: "JavaScript-Basics.html#variabile",
    level: "Ușor",
    prompt: "Ce declarație alegi pentru un contor pe care îl vei incrementa la fiecare comandă?",
    options: {
      a: "const comenzi = 0;",
      b: "let comenzi = 0;",
      c: "const comenzi;",
      d: "number comenzi = 0;",
    },
    correct: ["b"],
    explanation: "Un contor numeric primește o nouă valoare la incrementare. let permite reatribuirea.",
  },
  {
    id: "js-02",
    chapter: "js",
    source: "JavaScript-Basics.html#texte",
    level: "Ușor",
    prompt: "Ce valoare afișează consola?",
    code: `console.log("10" + 5 + 2);`,
    options: {
      a: "17",
      b: "\"107\"",
      c: "\"1052\"",
      d: "NaN",
    },
    correct: ["c"],
    explanation: "Operațiile se evaluează de la stânga la dreapta. Prima adunare produce textul „105”, la care se adaugă apoi caracterul „2”.",
  },
  {
    id: "js-03",
    chapter: "js",
    source: "JavaScript-Basics.html#comparatii",
    level: "Mediu",
    prompt: "Care dintre expresii produc valoarea booleană true?",
    options: {
      a: "12 === \"12\"",
      b: "12 !== \"12\"",
      c: "5 > 3 && 2 < 1",
      d: "false || 4 >= 4",
    },
    correct: ["b", "d"],
    explanation: "Comparația strictă ține cont de tip. Operatorul || produce aici true deoarece 4 este egal cu 4.",
  },
  {
    id: "js-04",
    chapter: "js",
    source: "JavaScript-Basics.html#liste",
    level: "Ușor",
    prompt: "Vrei ultimul produs dintr-o listă care poate crește. Cu ce înlocuiești expresia dintre parantezele drepte din console.log?",
    code: `const produse = ["ceai", "cafea", "apă"];
console.log(produse[produse.length]);`,
    options: {
      a: "produse.length + 1",
      b: "produse.length - 1",
      c: "produse.length()",
      d: "-1",
    },
    correct: ["b"],
    explanation: "Indexarea începe la 0, deci ultimul index valid al unei liste nevide este lungimea minus 1.",
  },
  {
    id: "js-05",
    chapter: "js",
    source: "JavaScript-Basics.html#decizii",
    level: "Mediu",
    prompt: "La cafenea, ce valoare va avea reducerea pentru acest bon?",
    code: `const bon = 50;
let reducere = 0;
if (bon > 50) {
  reducere = 10;
} else if (bon >= 30) {
  reducere = 5;
}`,
    options: {
      a: "0",
      b: "5",
      c: "10",
      d: "15",
    },
    correct: ["b"],
    explanation: "Prima condiție este falsă la exact 50. A doua este adevărată și stabilește reducerea la 5.",
  },
  {
    id: "js-06",
    chapter: "js",
    source: "JavaScript-Basics.html#bucle",
    level: "Mediu",
    prompt: "Cât valorează total după încheierea buclei?",
    code: `let total = 0;
for (let numar = 2; numar <= 6; numar += 2) {
  total += numar;
}`,
    options: {
      a: "6",
      b: "12",
      c: "15",
      d: "20",
    },
    correct: ["b"],
    explanation: "Contorul ia valorile 2, 4 și 6. Următoarea valoare, 8, depășește limita.",
  },
  {
    id: "js-07",
    chapter: "js",
    source: "JavaScript-Basics.html#obiecte",
    level: "Mediu",
    prompt: "Ce operații sunt permise imediat după această declarație, luate separat?",
    code: `const produs = { nume: "Latte", pret: 12 };`,
    options: {
      a: "produs.pret = 15;",
      b: "produs = { pret: 15 };",
      c: "produs.stoc = 4;",
      d: "produs.pret++;",
    },
    correct: ["a", "c", "d"],
    explanation: "const fixează referința variabilei produs. Proprietățile obiectului pot fi adăugate sau modificate.",
  },
  {
    id: "js-08",
    chapter: "js",
    source: "JavaScript-Basics.html#calcule",
    level: "Mediu",
    prompt: "Pe bonul cafenelei apare 1212 în loc de 24. Ce expresie calculează corect suma celor două prețuri citite ca texte?",
    code: `const pret1 = "12";
const pret2 = "12";`,
    options: {
      a: "pret1 + pret2",
      b: "Number(pret1 + pret2)",
      c: "Number(pret1) + Number(pret2)",
      d: "pret1 + Number(pret2)",
    },
    correct: ["c"],
    explanation: "Ambele texte trebuie convertite înainte de adunare. Conversia după concatenare ar transforma „1212” în numărul 1212.",
  },
  {
    id: "js-09",
    chapter: "js",
    source: "JavaScript-Basics.html#tema-complexa",
    level: "Avansat",
    prompt: "Ce total obține barista dacă reducerea se aplică o singură dată, la final?",
    code: `const produse = [
  { pret: 12, cantitate: 2 },
  { pret: 10, cantitate: 1 }
];
let total = 0;
for (const produs of produse) {
  total += produs.pret * produs.cantitate;
}
if (total >= 30) total -= 5;`,
    options: {
      a: "27",
      b: "29",
      c: "31",
      d: "34",
    },
    correct: ["b"],
    explanation: "Cele două cafele costă 24 de lei, iar ceaiul 10 lei. Subtotalul de 34 de lei depășește pragul, așa că se scad 5 lei.",
  },
  {
    id: "js-10",
    chapter: "js",
    source: "JavaScript-Functions.html#return",
    level: "Mediu",
    prompt: "De ce variabila total primește undefined, deși în consolă apare 24?",
    code: `function calculeaza(pret, cantitate) {
  console.log(pret * cantitate);
}
const total = calculeaza(12, 2);`,
    options: {
      a: "Lipsește return pentru rezultatul calculat",
      b: "Funcția trebuie declarată cu let",
      c: "Parametrii au tipuri incompatibile",
      d: "Apelul trebuie pus înainte de declarație",
    },
    correct: ["a"],
    explanation: "console.log afișează valoarea. Pentru a o folosi în apelant, funcția trebuie să execute return pret * cantitate.",
  },
  {
    id: "js-11",
    chapter: "js",
    source: "JavaScript-Functions.html#parametri",
    level: "Mediu",
    prompt: "Ce pereche de valori se afișează în consolă?",
    code: `function bon(pret, cantitate = 1) {
  return pret * cantitate;
}
console.log(bon(10), bon(10, 0));`,
    options: {
      a: "10 și 10",
      b: "0 și 10",
      c: "10 și 0",
      d: "10 și NaN",
    },
    correct: ["c"],
    explanation: "Valoarea implicită se aplică dacă argumentul lipsește sau este undefined. Valoarea 0 este un argument transmis explicit.",
  },
  {
    id: "js-12",
    chapter: "js",
    source: "JavaScript-Functions.html#scope",
    level: "Ușor",
    prompt: "Ce valoare se afișează după apelul funcției?",
    code: `let pret = 12;
function pretRedus() {
  let pret = 8;
  return pret;
}
pretRedus();
console.log(pret);`,
    options: {
      a: "8",
      b: "12",
      c: "20",
      d: "undefined",
    },
    correct: ["b"],
    explanation: "Variabila pret din funcție este locală. Apelul întoarce 8, dar variabila exterioară își păstrează valoarea.",
  },
  {
    id: "js-13",
    chapter: "js",
    source: "JavaScript-Functions.html#callback",
    level: "Avansat",
    prompt: "Care apeluri trimit o funcție validă ca al treilea argument și întorc 12?",
    code: `function produs(stanga, dreapta) {
  return stanga * dreapta;
}
function aplica(primul, alDoilea, operatie) {
  return operatie(primul, alDoilea);
}`,
    options: {
      a: "aplica(3, 4, produs)",
      b: "aplica(3, 4, produs(3, 4))",
      c: "aplica(3, 4, (stanga, dreapta) => stanga * dreapta)",
      d: "aplica(3, 4, () => produs)",
    },
    correct: ["a", "c"],
    explanation: "Poți transmite direct funcția produs sau o funcție săgeată care înmulțește argumentele. produs(3, 4) furnizează deja un număr.",
  },
  {
    id: "js-14",
    chapter: "js",
    source: "JavaScript-Functions.html#metode-liste",
    level: "Ușor",
    prompt: "Ce metodă creează o listă nouă cu elementele care îndeplinesc o condiție?",
    options: {
      a: "map",
      b: "forEach",
      c: "push",
      d: "filter",
    },
    correct: ["d"],
    explanation: "filter păstrează elementele pentru care funcția de test întoarce o valoare evaluată drept adevărată.",
  },
  {
    id: "js-15",
    chapter: "js",
    source: "JavaScript-Functions.html#metode-liste",
    level: "Mediu",
    prompt: "Ce listă se afișează în consolă?",
    code: `const rezultat = [1, 2, 3, 4]
  .filter(numar => numar > 2)
  .map(numar => numar * 2);
console.log(rezultat);`,
    options: {
      a: "[2, 4, 6, 8]",
      b: "[3, 4]",
      c: "[4, 6, 8]",
      d: "[6, 8]",
    },
    correct: ["d"],
    explanation: "filter păstrează 3 și 4. map dublează fiecare dintre aceste două valori.",
  },
  {
    id: "js-16",
    chapter: "js",
    source: "JavaScript-Functions.html#metode-liste",
    level: "Mediu",
    prompt: "Ce două probleme împiedică această funcție să întoarcă lista prețurilor dublate?",
    code: `function dubleaza(preturi) {
  return preturi.forEach(pret => {
    pret * 2;
  });
}`,
    options: {
      a: "forEach întoarce undefined",
      b: "Prețurile trebuie transformate în texte",
      c: "Callbackul nu întoarce rezultatul înmulțirii",
      d: "Funcțiile săgeată nu acceptă parametri",
    },
    correct: ["a", "c"],
    explanation: "Pentru o listă transformată folosești map și întorci rezultatul pentru fiecare element. O variantă este preturi.map(pret => pret * 2).",
  },
  {
    id: "js-17",
    chapter: "js",
    source: "JavaScript-Functions.html#problema-24",
    level: "Avansat",
    prompt: "Funcția ar trebui să întoarcă minimul oricărei liste nevide de numere. Pentru care intrări dă un rezultat greșit?",
    code: `function minim(lista) {
  let rezultat = 0;
  for (const valoare of lista) {
    if (valoare < rezultat) rezultat = valoare;
  }
  return rezultat;
}`,
    options: {
      a: "[4, 2, 7]",
      b: "[-2, 3, 1]",
      c: "[8]",
      d: "[0, 3, 5]",
    },
    correct: ["a", "c"],
    explanation: "Un minim inițial de 0 rămâne neschimbat pentru listele cu valori strict pozitive. Pentru liste nevide poți porni de la lista[0].",
  },
  {
    id: "js-18",
    chapter: "js",
    source: "JavaScript-Functions.html#problema-29",
    level: "Avansat",
    prompt: "Ce valori întoarce apelul subMedie pentru lista dată?",
    code: `function subMedie(lista) {
  let suma = 0;
  for (const numar of lista) suma += numar;
  return lista.filter(numar => numar < suma / lista.length);
}
subMedie([2, 4, 6, 12]);`,
    options: {
      a: "[2, 4, 6]",
      b: "[2, 4]",
      c: "[4, 6]",
      d: "[2]",
    },
    correct: ["b"],
    explanation: "Suma este 24, iar media este 6. Filtrul folosește comparația strict mai mic, deci valoarea 6 este eliminată.",
  },
  {
    id: "dom-01",
    chapter: "dom",
    source: "js-dom-manipulation.html#pregatire",
    level: "Ușor",
    prompt: "Un script din head caută un buton definit mai jos în body și primește null. Ce atribut adaugi pe scriptul extern clasic ca să ruleze după parsarea HTML-ului?",
    code: `<script src="bilete.js"></script>`,
    options: {
      a: "async",
      b: "required",
      c: "defer",
      d: "disabled",
    },
    correct: ["c"],
    explanation: "Cu defer, scriptul extern clasic se execută după ce browserul a construit documentul.",
  },
  {
    id: "dom-02",
    chapter: "dom",
    source: "js-dom-manipulation.html#selectori",
    level: "Ușor",
    prompt: "Ce expresie întoarce primul element cu clasa film din document, dacă există?",
    options: {
      a: "document.getElementById(\"film\")",
      b: "document.querySelector(\".film\")",
      c: "document.querySelectorAll(\".film\")",
      d: "document.querySelector(\"film\")",
    },
    correct: ["b"],
    explanation: "querySelector întoarce prima potrivire. Punctul indică o clasă, iar querySelectorAll ar întoarce o colecție.",
  },
  {
    id: "dom-03",
    chapter: "dom",
    source: "js-dom-manipulation.html#continut",
    level: "Mediu",
    prompt: "Ce linie afișează exact textul introdus în câmp, inclusiv caracterele < și >, în paragraful mesaj?",
    options: {
      a: "mesaj.innerHTML = camp.value;",
      b: "mesaj.value = camp.textContent;",
      c: "mesaj.textContent = camp.value;",
      d: "camp.value = mesaj.textContent;",
    },
    correct: ["c"],
    explanation: "Valoarea curentă a inputului este în value. textContent o inserează în paragraf ca text simplu.",
  },
  {
    id: "dom-04",
    chapter: "dom",
    source: "js-dom-manipulation.html#atribute",
    level: "Mediu",
    prompt: "Butonul rămâne inactiv după executarea codului. Ce instrucțiuni îl pot reactiva, folosite separat?",
    code: `buton.setAttribute("disabled", "false");`,
    options: {
      a: "buton.setAttribute(\"disabled\", \"0\");",
      b: "buton.disabled = false;",
      c: "buton.removeAttribute(\"disabled\");",
      d: "buton.setAttribute(\"disabled\", \"\");",
    },
    correct: ["b", "c"],
    explanation: "disabled este un atribut boolean HTML. Cât timp atributul există, controlul este dezactivat. Proprietatea booleană sau eliminarea atributului rezolvă problema.",
  },
  {
    id: "dom-05",
    chapter: "dom",
    source: "js-dom-manipulation.html#stiluri",
    level: "Mediu",
    prompt: "Butonul pornește fără clasa activ. Ce valori se afișează?",
    code: `console.log(buton.classList.toggle("activ"));
console.log(buton.classList.toggle("activ"));`,
    options: {
      a: "true și false",
      b: "false și true",
      c: "true și true",
      d: "false și false",
    },
    correct: ["a"],
    explanation: "toggle adaugă clasa absentă, apoi o elimină la al doilea apel. Fiecare apel indică dacă elementul are clasa după schimbare.",
  },
  {
    id: "dom-06",
    chapter: "dom",
    source: "js-dom-manipulation.html#verificare",
    level: "Avansat",
    prompt: "În sală sunt exact două locuri selectate. După aceste instrucțiuni, ce valori apar în consolă?",
    code: `const locuri = sala.querySelectorAll(".seat.selected");
locuri[0].classList.remove("selected");
console.log(locuri.length);
console.log(sala.querySelectorAll(".seat.selected").length);`,
    options: {
      a: "1 și 1",
      b: "2 și 2",
      c: "1 și 2",
      d: "2 și 1",
    },
    correct: ["d"],
    explanation: "querySelectorAll creează o listă statică de referințe. Prima listă păstrează cele două elemente, iar o căutare nouă găsește un singur loc selectat.",
  },
  {
    id: "dom-07",
    chapter: "dom",
    source: "js-dom-manipulation.html#delegare",
    level: "Avansat",
    prompt: "Un listener de click este pe div-ul sălii. Apeși pe textul din span. Care afirmații sunt adevărate în listener?",
    code: `<div id="seats">
  <button class="seat"><span>A1</span></button>
</div>`,
    options: {
      a: "event.target este elementul span",
      b: "event.currentTarget este div-ul sălii",
      c: "event.target.closest(\".seat\") găsește butonul",
      d: "event.currentTarget este butonul",
    },
    correct: ["a", "b", "c"],
    explanation: "Clickul pornește din span și se propagă până la div. currentTarget indică elementul cu listenerul, iar closest urcă până la prima potrivire.",
  },
  {
    id: "dom-08",
    chapter: "dom",
    source: "js-dom-manipulation.html#movie-pas-7",
    level: "Mediu",
    prompt: "În Movie Tickets selectezi două locuri la Rocky, cu 10 lei biletul. Schimbi filmul cu Joker, cu 12 lei biletul. Ce se întâmplă?",
    options: {
      a: "Cele două locuri rămân selectate",
      b: "Totalul rămâne 20 de lei",
      c: "Totalul devine 24 de lei",
      d: "Selecția locurilor se golește",
    },
    correct: ["a", "c"],
    explanation: "La schimbarea filmului, aplicația citește prețul nou și recalculează totalul folosind locurile deja selectate.",
  },
  {
    id: "dom-09",
    chapter: "dom",
    source: "js-dom-manipulation.html#movie-pas-8",
    level: "Mediu",
    prompt: "În Movie Tickets ai selectat trei locuri și apeși butonul de resetare a selecției. Care sunt efectele?",
    options: {
      a: "Totalul devine zero",
      b: "Filmul revine obligatoriu la prima opțiune",
      c: "Locurile selectate pierd clasa selected",
      d: "Atributul aria-pressed al acelor locuri devine „false”",
    },
    correct: ["a", "c", "d"],
    explanation: "Resetarea elimină clasa selected, actualizează aria-pressed și recalculează totalul. Filmul curent este păstrat.",
  },
  {
    id: "dom-10",
    chapter: "dom",
    source: "ES6.html#variabile",
    level: "Ușor",
    prompt: "Unde este vizibilă o variabilă declarată cu let în interiorul unui bloc if, după linia declarației?",
    options: {
      a: "În bloc și în blocurile sale interioare, dacă nu e redefinită",
      b: "În toată funcția care conține blocul",
      c: "În toate fișierele JavaScript ale paginii",
      d: "Doar pe linia pe care a fost declarată",
    },
    correct: ["a"],
    explanation: "let are domeniu de vizibilitate la nivel de bloc. Acoladele lui if delimitează zona în care variabila poate fi citită.",
  },
  {
    id: "dom-11",
    chapter: "dom",
    source: "ES6.html#hoisting",
    level: "Avansat",
    prompt: "Ce se întâmplă la prima instrucțiune din bloc?",
    code: `let pret = 10;
{
  console.log(pret);
  let pret = 20;
}`,
    options: {
      a: "Se afișează 10",
      b: "Se afișează undefined",
      c: "Se afișează 20",
      d: "Apare o eroare ReferenceError",
    },
    correct: ["d"],
    explanation: "Declarația let din bloc ascunde variabila exterioară pe tot blocul. Citirea înainte de inițializare produce ReferenceError.",
  },
  {
    id: "dom-12",
    chapter: "dom",
    source: "ES6.html#arrow",
    level: "Mediu",
    prompt: "Ce funcții săgeată întorc pătratul argumentului numeric primit?",
    options: {
      a: "numar => numar * numar",
      b: "numar => { numar * numar; }",
      c: "numar => { return numar * numar; }",
      d: "numar => numar + numar",
    },
    correct: ["a", "c"],
    explanation: "O expresie după săgeată are return implicit. Într-un bloc între acolade scrii explicit return.",
  },
  {
    id: "dom-13",
    chapter: "dom",
    source: "ES6.html#this",
    level: "Mediu",
    prompt: "Cum își stabilește o funcție săgeată valoarea lui this?",
    options: {
      a: "Folosește automat primul argument primit",
      b: "Preia this din contextul în care a fost definită",
      c: "Folosește obiectul aflat înainte de punct la orice apel",
      d: "Creează un obiect this gol la fiecare apel",
    },
    correct: ["b"],
    explanation: "O funcție săgeată păstrează legătura cu this din exterior. Este utilă, de exemplu, într-un callback creat în interiorul unei metode.",
  },
  {
    id: "dom-14",
    chapter: "dom",
    source: "ES6.html#spread",
    level: "Mediu",
    prompt: "Ce conțin preturi și oferta la final?",
    code: `const preturi = [10, 12];
const oferta = [...preturi, 8];`,
    options: {
      a: "[10, 12, 8] și [10, 12, 8]",
      b: "[10, 12] și [[10, 12], 8]",
      c: "[10, 12] și [10, 12, 8]",
      d: "[8, 10, 12] și [8]",
    },
    correct: ["c"],
    explanation: "Spread desface elementele în lista nouă. Adăugarea lui 8 în oferta lasă lista preturi cu cele două elemente inițiale.",
  },
  {
    id: "dom-15",
    chapter: "dom",
    source: "ES6.html#spread",
    level: "Avansat",
    prompt: "Ce valori afișează cele două apeluri console.log?",
    code: `const bilet = { pret: 10, sala: { numar: 1 } };
const copie = { ...bilet };
copie.pret = 15;
copie.sala.numar = 2;
console.log(bilet.pret);
console.log(bilet.sala.numar);`,
    options: {
      a: "10 și 2",
      b: "10 și 1",
      c: "15 și 2",
      d: "15 și 1",
    },
    correct: ["a"],
    explanation: "Spread copiază proprietățile de la primul nivel. Cele două obiecte au prețuri independente, dar păstrează aceeași referință către sala.",
  },
  {
    id: "dom-16",
    chapter: "dom",
    source: "ES6.html#rest",
    level: "Mediu",
    prompt: "Ce valoare întoarce apelul de mai jos?",
    code: `function numara(film, ...preturi) {
  return preturi.length;
}
numara("Rocky", 10, 10);`,
    options: {
      a: "4",
      b: "3",
      c: "2",
      d: "20",
    },
    correct: ["c"],
    explanation: "Primul argument devine film. Parametrul rest adună cele două argumente rămase în lista preturi.",
  },
  {
    id: "ajax-01",
    chapter: "ajax",
    source: "Web-Concepts-Dive-Deeper.html#metode",
    level: "Ușor",
    prompt: "Ce metodă HTTP folosești în mod obișnuit pentru a citi programul filmelor fără să soliciți modificarea lui?",
    options: {
      a: "POST",
      b: "GET",
      c: "PUT",
      d: "DELETE",
    },
    correct: ["b"],
    explanation: "GET cere o reprezentare a resursei. Pentru programul filmelor, răspunsul poate conține date JSON.",
  },
  {
    id: "ajax-02",
    chapter: "ajax",
    source: "Web-Concepts-Dive-Deeper.html#status",
    level: "Mediu",
    prompt: "Ce asocieri între cod și rezultat HTTP sunt corecte?",
    options: {
      a: "200 — cerere reușită",
      b: "404 — resursă negăsită",
      c: "500 — eroare internă a serverului",
      d: "201 — acces interzis",
    },
    correct: ["a", "b", "c"],
    explanation: "200 indică succes, 404 o resursă negăsită și 500 o eroare internă. 201 înseamnă că a fost creată o resursă.",
  },
  {
    id: "ajax-03",
    chapter: "ajax",
    source: "Web-Concepts-Dive-Deeper.html#storage",
    level: "Mediu",
    prompt: "Un formular păstrează pasul curent la reîncărcarea paginii. Informația trebuie să fie specifică filei curente și să dispară în mod normal la închiderea ei. Ce alegi?",
    options: {
      a: "O variabilă let",
      b: "localStorage",
      c: "sessionStorage",
      d: "Un parametru din adresă",
    },
    correct: ["c"],
    explanation: "sessionStorage este asociat originii și filei curente, rezistă la reîncărcare și are durata sesiunii acelei file.",
  },
  {
    id: "ajax-04",
    chapter: "ajax",
    source: "Web-Concepts-Dive-Deeper.html#sesiuni",
    level: "Avansat",
    prompt: "Ce afirmații descriu corect felul în care un site poate păstra coșul aceluiași vizitator între cereri?",
    options: {
      a: "Un cookie poate conține identificatorul sesiunii",
      b: "Browserul trimite automat tot localStorage la fiecare cerere",
      c: "Serverul poate asocia identificatorul cu un coș de cumpărături",
      d: "O sesiune pe server necesită mereu un cont autentificat",
    },
    correct: ["a", "c"],
    explanation: "Browserul poate trimite un cookie aplicabil cererii, iar serverul poate folosi identificatorul pentru a găsi coșul inclusiv pentru un vizitator anonim.",
  },
  {
    id: "ajax-05",
    chapter: "ajax",
    source: "AJAX-Promises.html#event-loop",
    level: "Avansat",
    prompt: "În ce ordine apar mesajele în consola browserului?",
    code: `console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");`,
    options: {
      a: "A, B, C, D",
      b: "A, D, B, C",
      c: "A, D, C, B",
      d: "A, C, D, B",
    },
    correct: ["c"],
    explanation: "Codul sincron afișează A și D. Callbackul promisiunii rezolvate rulează ca microtask înaintea callbackului timerului.",
  },
  {
    id: "ajax-06",
    chapter: "ajax",
    source: "AJAX-Promises.html#lanturi",
    level: "Mediu",
    prompt: "Ce valoare primește ultimul callback?",
    code: `Promise.resolve(20)
  .then(pret => pret + 5)
  .then(pret => pret * 2)
  .then(total => console.log(total));`,
    options: {
      a: "20",
      b: "25",
      c: "40",
      d: "50",
    },
    correct: ["d"],
    explanation: "Fiecare then transmite valoarea întoarsă pasului următor. Mai întâi obținem 25, apoi 50.",
  },
  {
    id: "ajax-07",
    chapter: "ajax",
    source: "AJAX-Promises.html#fetch",
    level: "Mediu",
    prompt: "Serverul întoarce statusul 404 cu un corp JSON valid. De ce acest cod poate afișa datele de eroare în loc să intre în catch?",
    code: `fetch("filme.json")
  .then(raspuns => raspuns.json())
  .then(date => console.log(date))
  .catch(() => console.log("Eroare"));`,
    options: {
      a: "fetch respinge doar cererile GET",
      b: "Lipsește un setTimeout",
      c: "fetch poate furniza un Response și pentru 404, iar codul nu verifică ok",
      d: "json() transformă statusul în 200",
    },
    correct: ["c"],
    explanation: "Un răspuns HTTP 404 poate îndeplini promisiunea fetch. Verifică raspuns.ok și aruncă o eroare pentru a intra în catch.",
  },
  {
    id: "ajax-08",
    chapter: "ajax",
    source: "AJAX-Promises.html#json",
    level: "Ușor",
    prompt: "Ce expresie transformă textul JSON de mai jos într-un obiect JavaScript?",
    code: `const text = '{"oras":"Brașov"}';`,
    options: {
      a: "JSON.stringify(text)",
      b: "JSON.parse(text)",
      c: "text.json()",
      d: "String(text)",
    },
    correct: ["b"],
    explanation: "JSON.parse citește textul JSON și construiește valoarea corespunzătoare. JSON.stringify efectuează conversia în celălalt sens.",
  },
  {
    id: "ajax-09",
    chapter: "ajax",
    source: "AJAX-Promises.html#atelier",
    level: "Avansat",
    prompt: "În catalogul de filme ai deja lista. URL-ul programului depinde de id-ul filmului ales. Ce pași asigură afișarea orelor potrivite la un singur click?",
    options: {
      a: "Construiești URL-ul cu id-ul ales",
      b: "Citești orele direct din valoarea returnată sincron de fetch",
      c: "Aștepți citirea și conversia răspunsului JSON înainte să afișezi orele",
      d: "Tratezi orice status HTTP drept o listă validă de ore",
    },
    correct: ["a", "c"],
    explanation: "Identificatorul selectat determină fișierul de program. Operația este asincronă, deci afișarea orelor folosește datele obținute după citire.",
  },
  {
    id: "ajax-10",
    chapter: "ajax",
    source: "AJAX-Promises.html#async-await",
    level: "Mediu",
    prompt: "Ce afirmații sunt corecte despre o funcție async care folosește await?",
    options: {
      a: "Apelul funcției întoarce o promisiune",
      b: "await blochează toate butoanele paginii",
      c: "Un try/catch poate trata respingerea unei promisiuni așteptate",
      d: "O valoare returnată cu return 5 devine rezultatul unei promisiuni îndeplinite",
    },
    correct: ["a", "c", "d"],
    explanation: "async furnizează o promisiune. await suspendă continuarea funcției, iar respingerea poate fi tratată cu try/catch.",
  },
  {
    id: "oop-01",
    chapter: "oop",
    source: "Objects-Classes-OOP.html#clase",
    level: "Ușor",
    prompt: "Ce rol are constructorul unei clase când creezi un obiect cu new?",
    options: {
      a: "Inițializează instanța creată",
      b: "Transformă clasa în JSON",
      c: "Afișează automat obiectul în pagină",
      d: "Șterge instanța anterioară",
    },
    correct: ["a"],
    explanation: "Constructorul primește argumentele de la new și poate inițializa proprietățile instanței prin this.",
  },
  {
    id: "oop-02",
    chapter: "oop",
    source: "Objects-Classes-OOP.html#this",
    level: "Mediu",
    prompt: "Ce afișează consola dacă cele două obiecte folosesc aceeași funcție?",
    code: `function pretBilet() { return this.pret; }
const rocky = { pret: 10, pretBilet };
const joker = { pret: 12, pretBilet };
console.log(rocky.pretBilet(), joker.pretBilet());`,
    options: {
      a: "10 și 10",
      b: "12 și 12",
      c: "10 și 12",
      d: "undefined și undefined",
    },
    correct: ["c"],
    explanation: "Într-un apel obișnuit de metodă, this indică obiectul din stânga punctului. Fiecare obiect are propriul preț.",
  },
  {
    id: "oop-03",
    chapter: "oop",
    source: "Objects-Classes-OOP.html#incapsulare",
    level: "Mediu",
    prompt: "În exemplul SalaCinema, sala Orion are capacitatea 4 și toate locurile ocupate. Ce se întâmplă dacă mai apelezi o dată rezerva()?",
    options: {
      a: "Metoda întoarce false",
      b: "Capacitatea crește la 5",
      c: "Numărul de locuri ocupate rămâne 4",
      d: "Metoda eliberează ultimul loc",
    },
    correct: ["a", "c"],
    explanation: "Când nu mai sunt locuri libere, metoda întoarce false înainte să incrementeze numărul de locuri ocupate.",
  },
  {
    id: "oop-04",
    chapter: "oop",
    source: "Objects-Classes-OOP.html#mostenire",
    level: "Mediu",
    prompt: "Ce sumă întoarce apelul metodei pentru biletul de student?",
    code: `class Bilet {
  constructor(pret) { this.pret = pret; }
  calculeazaPret() { return this.pret; }
}
class BiletStudent extends Bilet {
  calculeazaPret() { return super.calculeazaPret() / 2; }
}
new BiletStudent(20).calculeazaPret();`,
    options: {
      a: "10",
      b: "20",
      c: "40",
      d: "undefined",
    },
    correct: ["a"],
    explanation: "BiletStudent moștenește constructorul. Metoda suprascrisă apelează implementarea părintelui prin super și împarte prețul de 20 la doi.",
  },
  {
    id: "oop-05",
    chapter: "oop",
    source: "Objects-Classes-OOP.html#compozitie",
    level: "Avansat",
    prompt: "O comandă conține un bilet standard de 20 lei și două bilete de student cu preț de bază 20 lei fiecare. Studenții plătesc jumătate. Ce total rezultă?",
    code: `calculeazaTotal() {
  let total = 0;
  for (const bilet of this.bilete) {
    total += bilet.calculeazaPret();
  }
  return total;
}`,
    options: {
      a: "20 lei",
      b: "30 lei",
      c: "40 lei",
      d: "60 lei",
    },
    correct: ["c"],
    explanation: "Comanda deleagă calculul fiecărui bilet. Implementarea standard întoarce 20, iar fiecare bilet de student întoarce 10.",
  },
  {
    id: "oop-06",
    chapter: "oop",
    source: "Objects-Classes-OOP.html#static",
    level: "Mediu",
    prompt: "De ce eșuează ultimul apel?",
    code: `class Bilet {
  constructor(date) { this.pret = date.pret; }
  static dinDate(date) { return new Bilet(date); }
}
const date = { pret: 20 };
const bilet = new Bilet(date);
bilet.dinDate(date);`,
    options: {
      a: "Metodele statice nu acceptă argumente",
      b: "Metoda statică se apelează pe clasă, prin Bilet.dinDate(date)",
      c: "Clasa trebuie să moștenească o altă clasă",
      d: "Metodele statice trebuie să fie asincrone",
    },
    correct: ["b"],
    explanation: "O metodă statică aparține clasei. Folosești Bilet.dinDate(date), iar metoda poate construi o instanță nouă.",
  },
  {
    id: "react-01",
    chapter: "react",
    source: "React-Basics.html#proiect",
    level: "Ușor",
    prompt: "Ce comandă pornește serverul de dezvoltare în proiectul React creat cu Vite din lecție, după instalarea dependențelor?",
    options: {
      a: "npm run build",
      b: "npm run preview",
      c: "npm run dev",
      d: "npm install react",
    },
    correct: ["c"],
    explanation: "Scriptul dev pornește serverul pentru dezvoltare. build pregătește versiunea pentru publicare, iar preview o poate servi local.",
  },
  {
    id: "react-02",
    chapter: "react",
    source: "React-Basics.html#props",
    level: "Ușor",
    prompt: "Ce text afișează această componentă?",
    code: `function HeroCard({ name }) {
  return <p>Eroul {name}</p>;
}

export default function App() {
  return <HeroCard name="Luna" />;
}`,
    options: {
      a: "Eroul name",
      b: "Eroul Luna",
      c: "Eroul {name}",
      d: "Luna",
    },
    correct: ["b"],
    explanation: "Componenta primește valoarea „Luna” prin props. Acoladele din JSX inserează valoarea variabilei în text.",
  },
  {
    id: "react-03",
    chapter: "react",
    source: "React-Basics.html#liste",
    level: "Mediu",
    prompt: "Care afirmații descriu o alegere bună pentru key într-o listă de eroi care poate fi reordonată?",
    options: {
      a: "Cheia este unică între elementele aceleiași liste",
      b: "Cheia se generează aleatoriu la fiecare randare",
      c: "Un id stabil al eroului poate fi folosit drept cheie",
      d: "Cheia trebuie să se schimbe când modifici numele eroului",
    },
    correct: ["a", "c"],
    explanation: "React folosește chei stabile pentru a recunoaște elementele între randări. ID-ul rămâne asociat cu același erou și după reordonare.",
  },
  {
    id: "react-04",
    chapter: "react",
    source: "React-Basics.html#state",
    level: "Mediu",
    prompt: "De ce poate apărea o buclă de randări înainte să apeși butonul?",
    code: `<button onClick={setSelectedId(hero.id)}>Alege</button>`,
    options: {
      a: "Setterul este apelat chiar în timpul randării",
      b: "onClick acceptă doar numere",
      c: "setSelectedId trebuie apelat în afara componentei",
      d: "Butonul are nevoie de o cheie pentru a fi apăsat",
    },
    correct: ["a"],
    explanation: "Parantezele apelează setterul imediat. Pentru a amâna apelul până la click, folosește onClick={() => setSelectedId(hero.id)}.",
  },
  {
    id: "react-05",
    chapter: "react",
    source: "React-Basics.html#formulare",
    level: "Mediu",
    prompt: "Ce două proprietăți JSX folosim pentru a lega un input text editabil de starea query și de setterul setQuery?",
    options: {
      a: "value={query}",
      b: "defaultValue={query}",
      c: "onChange={event => setQuery(event.target.value)}",
      d: "onChange={setQuery(query)}",
    },
    correct: ["a", "c"],
    explanation: "value reflectă starea curentă, iar funcția transmisă la onChange citește noul text din câmp și actualizează starea.",
  },
  {
    id: "react-06",
    chapter: "react",
    source: "React-Basics.html#formulare",
    level: "Mediu",
    prompt: "Câți eroi rămân vizibili după aplicarea filtrului?",
    code: `const heroes = ["Luna", "Lucian", "Atlas"];
const query = " LU ";
const visibleHeroes = heroes.filter(name =>
  name.toLowerCase().includes(query.trim().toLowerCase())
);
console.log(visibleHeroes.length);`,
    options: {
      a: "0",
      b: "1",
      c: "2",
      d: "3",
    },
    correct: ["c"],
    explanation: "trim elimină spațiile de la capete. După conversia la litere mici, Luna și Lucian conțin secvența „lu”, iar Atlas este eliminat.",
  },
  {
    id: "react-07",
    chapter: "react",
    source: "React-Basics.html#arhitectura",
    level: "Avansat",
    prompt: "În Liga eroilor, lista și panoul de detalii trebuie să reflecte aceeași selecție, inclusiv după editarea eroului. Ce alegeri corespund soluției din curs?",
    options: {
      a: "Păstrezi selectedId în părintele comun",
      b: "Fiecare copil păstrează o copie independentă a eroului",
      c: "Cauți eroul selectat în lista actuală la fiecare randare",
      d: "Salvezi separat în state fiecare rezultat al filtrării",
    },
    correct: ["a", "c"],
    explanation: "Părintele deține lista și ID-ul selectat. Un find pe lista curentă furnizează detaliile actualizate după editare.",
  },
  {
    id: "react-08",
    chapter: "react",
    source: "React-Basics.html#create",
    level: "Mediu",
    prompt: "Ce variante adaugă newHero la lista curentă fără să modifice direct array-ul heroes, într-un singur apel de adăugare?",
    options: {
      a: "heroes.push(newHero)",
      b: "setHeroes([...heroes, newHero])",
      c: "setHeroes(current => [...current, newHero])",
      d: "setHeroes(heroes.push(newHero))",
    },
    correct: ["b", "c"],
    explanation: "Ambele variante cu spread creează o listă nouă. Forma cu funcție folosește cea mai recentă stare disponibilă. push modifică lista și întoarce lungimea.",
  },
  {
    id: "react-09",
    chapter: "react",
    source: "React-Basics.html#update-delete",
    level: "Avansat",
    prompt: "Funcția trebuie să elimine doar eroul cu ID-ul primit, dar păstrează doar acel erou. Cum corectezi filtrul?",
    code: `function handleDelete(id) {
  setHeroes(current =>
    current.filter(hero => hero.id === id)
  );
}`,
    options: {
      a: "hero => hero.id !== id",
      b: "hero => hero.id === id",
      c: "hero => hero.id = id",
      d: "hero => id !== id",
    },
    correct: ["a"],
    explanation: "filter păstrează elementele pentru care condiția este adevărată. Pentru ștergere, păstrezi eroii cu ID diferit de cel primit.",
  },
  {
    id: "react-10",
    chapter: "react",
    source: "React-Basics.html#persistenta",
    level: "Avansat",
    prompt: "După ce ștergi ultimul erou, efectul rulează cu heroes egal cu o listă goală. Ce întoarce localStorage.getItem(\"liga-eroilor-v1\") dacă scrierea reușește?",
    code: `useEffect(() => {
  localStorage.setItem("liga-eroilor-v1", JSON.stringify(heroes));
}, [heroes]);`,
    options: {
      a: "null",
      b: "Un array gol",
      c: "Textul „[]”",
      d: "Textul „undefined”",
    },
    correct: ["c"],
    explanation: "JSON.stringify transformă lista goală în textul „[]”. localStorage păstrează text, iar JSON.parse îl poate transforma înapoi în listă la inițializare.",
  },
];
