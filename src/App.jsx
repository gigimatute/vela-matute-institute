import { useState, useEffect } from 'react'

const SHEET_ID = ""; // <-- pega aquí el ID de tu Google Sheet cuando lo tengas listo

// ===== NOTICIAS =====
// Para agregar una noticia nueva: copia un bloque, ponlo AL INICIO de la lista (la más reciente primero)
// y cambia los textos. "imagen" y "enlace" son opcionales (puedes borrar esas líneas).
const noticias = [
  {
    id: "cronista-baruta-2026-12-17",
    fechaEs: "Jueves 17 de diciembre de 2026 · Las Mercedes, Baruta, Venezuela",
    fechaEn: "Thursday, December 17, 2026 · Las Mercedes, Baruta, Venezuela",
    tituloEs: "El Prof. Hernán Oswaldo Matute Brouzés es juramentado como Cronista Oficial del Municipio Baruta",
    tituloEn: "Prof. Hernán Oswaldo Matute Brouzés is sworn in as Official Chronicler of Baruta Municipality",
    imagen: "/noticias/cronista-baruta.jpg",
    video: "/noticias/cronista-baruta-video.mp4",
    videoPoster: "/noticias/cronista-baruta-video-poster.jpg",
    galeria: [
      { src: "/noticias/cronista-baruta-1.jpg", es: "Aplausos durante la juramentación en el Concejo Municipal de Baruta", en: "Applause during the swearing-in at the Baruta Municipal Council" },
      { src: "/noticias/cronista-baruta-3.jpg", es: "Foto grupal tras el acto de juramentación", en: "Group photo after the swearing-in ceremony" },
      { src: "/noticias/cronista-baruta-4.jpg", es: "Foto grupal en la sede del Concejo Municipal", en: "Group photo at the Municipal Council headquarters" },
      { src: "/noticias/cronista-baruta-5.jpg", es: "Asistentes al acto de juramentación", en: "Attendees at the swearing-in ceremony" },
      { src: "/noticias/cronista-baruta-2.jpg", es: "Momento del acto de juramentación", en: "A moment from the swearing-in ceremony", ancho: true },
      { src: "/noticias/cronista-baruta-comunicado-upel.jpg", es: "Comunicado del Vicerrectorado de Investigación y Postgrado de la UPEL", en: "Statement from UPEL's Vice-Rectorate for Research and Graduate Studies", texto: true },
    ],
    alt: "Invitación a la juramentación del Prof. Hernán Oswaldo Matute Brouzés como Cronista Oficial del Municipio Baruta",
    es: [
      "El Prof. Hernán Oswaldo Matute Brouzés, Director y Fundador de la Cátedra Libre Antidrogas (CLIAD-UPEL-IPC), fue juramentado como Nuevo Cronista Oficial Municipal de Baruta, tras ganar el Concurso Público convocado para tal fin.",
      "El acto se realizó a las 11:00 a. m. en la sede del Concejo Municipal de Baruta, en Las Mercedes, entre la calle París y la Av. Principal de Las Mercedes.",
      "El Vicerrectorado de Investigación y Postgrado de la UPEL, a cargo de la Dra. Moraima Esteves, celebró públicamente su juramentación y destacó su dedicación académica y su aporte a la vida institucional.",
      "Desde la CLIAD y el Instituto Vela Matute celebramos este logro y le enviamos nuestras felicitaciones y éxitos en esta nueva misión.",
    ],
    en: [
      "Prof. Hernán Oswaldo Matute Brouzés, Director and Founder of the Cátedra Libre Antidrogas (CLIAD-UPEL-IPC), was sworn in as the new Official Municipal Chronicler of Baruta after winning the public competition held for the post.",
      "The ceremony took place at 11:00 a.m. at the headquarters of the Baruta Municipal Council in Las Mercedes, between Calle París and Av. Principal de Las Mercedes.",
      "UPEL's Vice-Rectorate for Research and Graduate Studies, led by Dr. Moraima Esteves, publicly celebrated his swearing-in and highlighted his academic dedication and his contribution to institutional life.",
      "CLIAD and Vela Matute Institute celebrate this achievement and wish him great success in this new role.",
    ],
  },
  {
    id: "evento-294-2026-12-12",
    fechaEs: "Sábado 12 de diciembre de 2026 · Caracas, Venezuela · Evento N.º 294",
    fechaEn: "Saturday, December 12, 2026 · Caracas, Venezuela · Event No. 294",
    tituloEs: "Análisis Multidimensional de las Adicciones y sus Paradigmas · Evento N.º 294 de la CLIAD",
    tituloEn: "A Multidimensional Analysis of Addictions and Their Paradigms · CLIAD Event No. 294",
    imagen: "/noticias/evento-294-grupo.jpg",
    alt: "Participantes del Evento N.º 294 de la Cátedra Libre Antidrogas en Caracas",
    es: [
      "La Cátedra Libre Antidrogas (CLIAD-UPEL-IPC) realizó en Caracas el Evento N.º 294, décimo del Semestre 2026-II y quinto en modalidad presencial. Antes se habían realizado cinco eventos virtuales: uno desde Argentina, uno desde Colombia, uno desde México y dos desde Estados Unidos.",
      "Ponente central: Dra. Gladys Emilia Venegas, profesora universitaria de la Facultad de Farmacia de la UCV, la USM y la UNEFA, con el tema “Análisis Multidimensional de las Adicciones y sus Paradigmas”. La jornada incluyó testimonios de Alcohólicos Anónimos (A.A.).",
      "Responsable: Prof. Hernán Oswaldo Matute Brouzés.",
      "¡Rumbo a los 300 eventos! ¡Y vamos por más!",
    ],
    en: [
      "The Cátedra Libre Antidrogas (CLIAD-UPEL-IPC) held Event No. 294 in Caracas, the 10th of the 2026-II semester and the 5th in-person event. Five virtual events had already taken place: one from Argentina, one from Colombia, one from Mexico and two from the United States.",
      "Keynote speaker: Dr. Gladys Emilia Venegas, university professor at the Faculty of Pharmacy of UCV, USM and UNEFA, on “A Multidimensional Analysis of Addictions and Their Paradigms.” The session included testimonies from Alcoholics Anonymous (A.A.).",
      "Lead: Prof. Hernán Oswaldo Matute Brouzés.",
      "On the road to 300 events — and we're going for more!",
    ],
  },
  {
    id: "ponencia-codependencia-2026-12-10",
    fechaEs: "Jueves 10 de diciembre de 2026 · Evento virtual por Google Meet",
    fechaEn: "Thursday, December 10, 2026 · Virtual event on Google Meet",
    tituloEs: "Abuso de sustancias en codependencia · Ponencia de Lily Pais",
    tituloEn: "Substance Abuse in Codependency · Talk by Lily Pais",
    es: [
      "La Cátedra Libre Antidrogas (CLIAD-UPEL-IPC) realizó por Google Meet la ponencia “Abuso de sustancias en codependencia”, a cargo de Lily Pais: Máster en Coaching Educativo e Inteligencia Emocional, Consejera Profesional en Codependencia (Counselor CAC), escritora y conferencista internacional, desde Miami, Florida. Contó con más de 37 asistentes virtuales.",
      "La actividad forma parte del Servicio Comunitario en Prevención de Drogas, Alcohol y otras Adicciones del Instituto Pedagógico de Caracas (UPEL-IPC), y cerró con el tema de la codependencia en el abuso de sustancias.",
      "Responsable en Venezuela: Prof. Hernán Oswaldo Matute Brouzés. Responsable en Estados Unidos, Filial de la CLIAD: Dra. Giulliana Matute, Médico Cirujano.",
    ],
    en: [
      "The Cátedra Libre Antidrogas (CLIAD-UPEL-IPC) held the talk “Substance Abuse in Codependency” on Google Meet, led by Lily Pais: Master's in Educational Coaching and Emotional Intelligence, Professional Codependency Counselor (CAC), author and international speaker, based in Miami, Florida. More than 37 people attended virtually.",
      "The session is part of the Community Service in Drug, Alcohol and Other Addictions Prevention program at the Instituto Pedagógico de Caracas (UPEL-IPC), and closed with the topic of codependency in substance abuse.",
      "Lead in Venezuela: Prof. Hernán Oswaldo Matute Brouzés. Lead in the United States, CLIAD Chapter: Dr. Giulliana Matute, Médico Cirujano (Medical Doctor).",
    ],
  },
  {
    id: "nombramiento-directora-2026-11",
    fechaEs: "14 de noviembre de 2026 · Evento N.º 285 · 23.º aniversario de la CLIAD",
    fechaEn: "November 14, 2026 · Event No. 285 · CLIAD 23rd anniversary",
    tituloEs: "La Dra. Giulliana Matute asume como Directora Internacional de la Cátedra Libre Antidrogas (CLIAD) en Estados Unidos",
    tituloEn: "Dr. Giulliana Matute becomes International Director of the Cátedra Libre Antidrogas (CLIAD) in the United States",
    imagen: "/noticias/gigi-directora-cliad.jpg",
    alt: "Dra. Giulliana Matute, Directora Internacional de la CLIAD",
    es: [
      "En el marco del Evento N.º 285 y del 23.º aniversario de la Cátedra Libre Antidrogas (CLIAD) de la UPEL-IPC, se dio a conocer el nombramiento de la Dra. Giulliana Matute, médica egresada de la Universidad de Carabobo, como Directora Internacional de la CLIAD en Estados Unidos.",
      "Fundada el 25 de octubre de 2003 por el Prof. Hernán Oswaldo Matute Brouzés, la CLIAD tiene un récord mundial en eventos a nivel universitario, 89 ponentes especialistas y es creadora del Lazo Azul y la Bandera Antidrogas.",
      "Desde este cargo, la Dra. Matute llevará el modelo pedagógico de la Cátedra a Estados Unidos, comenzando por Florida a partir de 2027, con prevención educativa, gratuita y bilingüe —charlas, talleres y formación de multiplicadores— para escuelas, familias y comunidades hispanas.",
    ],
    en: [
      "During Event No. 285 and the 23rd anniversary of the Cátedra Libre Antidrogas (CLIAD) at UPEL-IPC, the appointment of Dr. Giulliana Matute, a physician trained at the Universidad de Carabobo, as International Director of CLIAD in the United States, was announced.",
      "Founded on October 25, 2003 by Prof. Hernán Oswaldo Matute Brouzés, CLIAD holds a world record for university-level events, has hosted 89 specialist speakers, and is the creator of the Blue Ribbon and the Anti-Drug Flag.",
      "In this role, Dr. Matute will bring the Chair's pedagogical model to the United States, beginning in Florida in 2027, with free, bilingual preventive education —talks, workshops and training of multipliers— for schools, families and Hispanic communities.",
    ],
    citaEs: "Prevenir es la forma más bonita de cuidar.",
    citaEn: "Prevention is the most beautiful way to care.",
    citaAutor: "Dra. Giulliana Matute",
  },
];

const defaultDistinciones = [
  { es: "Doctorado Honoris Causa, otorgado por unanimidad del Consejo Universitario de la UPEL (6 de julio de 2024)", en: "Doctorate Honoris Causa, awarded unanimously by UPEL's University Council (July 6, 2024)" },
  { es: "Reconocido por instituciones internacionales como el único con casi 300 sesiones de educación continua sobre prevención de una vida libre de drogas y alcohol", en: "Recognized by international institutions as the only one with nearly 300 continuing-education sessions on preventing drug and alcohol addiction" },
  { es: "Premio \"Buen Ciudadano\" — Concejo del Municipio Bolivariano Libertador", en: "\"Good Citizen\" Award — Municipal Council of Bolivarian Libertador" },
  { es: "Distinción Académica en Participación Ciudadana — Evento CLIAD N° 233", en: "Academic Distinction in Civic Participation — CLIAD Event No. 233" },
  { es: "Reconocimiento del Concejo Municipal de Baruta — Charla N° 200", en: "Recognition from the Baruta Municipal Council — 200th talk" },
];

const defaultBiblioteca = [
  {
    badgeClass: "live", badge_es: "Mencionado en prensa", badge_en: "Covered in the press",
    titulo_es: "Proyección a 20 años del consumo de alcohol en Venezuela",
    titulo_en: "A 20-year projection of alcohol use in Venezuela",
    texto_es: "Hallazgo atribuido al Prof. Hernán Matute (Cátedra Libre Antidrogas, UPEL-IPC), reportado por el boletín \"Sin Adicción\" de Seguros Venezuela (2017): de mantenerse las tendencias de consumo juvenil, el 60% de la población venezolana tendrá hábitos alcohólicos acentuados en 20 años.",
    texto_en: "Finding attributed to Prof. Hernán Matute (Cátedra Libre Antidrogas, UPEL-IPC), as reported by Seguros Venezuela's \"Sin Adicción\" bulletin (2017): if youth consumption trends continue, 60% of Venezuela's population will have pronounced alcohol habits within 20 years."
  },
  {
    badgeClass: "soon", badge_es: "Próximamente", badge_en: "Coming soon",
    titulo_es: "Fundamentos de la Cátedra", titulo_en: "Foundations of the Chair",
    texto_es: "Una introducción al trabajo académico de CLIAD sobre prevención y vida libre de sustancias.",
    texto_en: "An introduction to CLIAD's academic work on prevention and substance-free living."
  },
  {
    badgeClass: "soon", badge_es: "Próximamente", badge_en: "Coming soon",
    titulo_es: "Prevención en la adolescencia", titulo_en: "Prevention in adolescence",
    texto_es: "Investigación aplicada a entornos escolares y familiares en Latinoamérica.",
    texto_en: "Research applied to school and family settings across Latin America."
  },
  {
    badgeClass: "soon", badge_es: "Próximamente", badge_en: "Coming soon",
    titulo_es: "Recuperación y comunidad", titulo_en: "Recovery and community",
    texto_es: "El rol del entorno cercano en los procesos de recuperación sostenida.",
    texto_en: "The role of one's close environment in sustained recovery."
  },
  {
    badgeClass: "live", badge_es: "Mencionado en prensa", badge_en: "Covered in the press",
    titulo_es: "Un llamado a duplicar la inversión en prevención",
    titulo_en: "A call to double prevention funding",
    texto_es: "En declaraciones a la prensa (2013), el Prof. Matute Brouzés propuso duplicar el financiamiento de los programas de prevención de drogas en Venezuela, señalando que la labor de CLIAD-UPEL-IPC en esta línea llevaba ya más de una década, y pidiendo extender la atención al sector laboral juvenil, comunal y de padres y representantes.",
    texto_en: "In press statements (2013), Prof. Matute Brouzés proposed doubling the funding for drug-prevention programs in Venezuela, noting that CLIAD-UPEL-IPC's work on this front was already over a decade old, and calling for expanded outreach to young workers, communities, and parents."
  },
  {
    badgeClass: "live", badge_es: "Mencionado en prensa", badge_en: "Covered in the press",
    titulo_es: "Entrevista en Globovisión: adicciones y ansiedad tras el terremoto",
    titulo_en: "Globovisión interview: addiction and anxiety after the earthquake",
    texto_es: "El Prof. Matute Brouzés fue entrevistado por Globovisión, canal nacional de Venezuela, para hablar sobre cómo enfrentar el riesgo de consumo de drogas y alcohol derivado de la ansiedad tras el terremoto que afectó al país.",
    texto_en: "Prof. Matute Brouzés was interviewed by Globovisión, Venezuela's national television channel, about addressing the risk of drug and alcohol use stemming from the anxiety caused by the earthquake that struck the country."
  },
  {
    badgeClass: "live", badge_es: "Recurso descargable", badge_en: "Downloadable resource",
    titulo_es: "Neurotoxicidad y deterioro cognitivo en la adiccion",
    titulo_en: "Neurotoxicity and cognitive decline in addiction",
    texto_es: "Documento de referencia sobre los mecanismos fisiopatologicos del dano cognitivo por cocaina y heroina/opioides.",
    texto_en: "Reference document on the pathophysiological mechanisms of cognitive damage from cocaine and heroin/opioid use.",
    link_es: "/biblioteca/neurotoxicidad-adiccion-cliad.html",
    link_en: "/biblioteca/neurotoxicity-addiction-cliad-en.html"
  },
];

function sheetURL(tab) {
  return "https://opensheet.elk.sh/" + SHEET_ID + "/" + encodeURIComponent(tab);
}
function isYes(v) {
  return String(v || "").trim().toLowerCase().indexOf("s") === 0 || String(v || "").trim().toLowerCase() === "yes";
}
function sortRows(rows) {
  return rows.slice().sort((a, b) => (parseFloat(a.orden) || 0) - (parseFloat(b.orden) || 0));
}

export default function App() {
  const [lang, setLang] = useState('es');
  const [subscribed, setSubscribed] = useState(false);
  const [distinciones, setDistinciones] = useState(defaultDistinciones);
  const [biblioteca, setBiblioteca] = useState(defaultBiblioteca);

  useEffect(() => {
    let saved = null;
    try { saved = localStorage.getItem('vmi-lang'); } catch (e) {}
    if (saved === 'en') setLang('en');
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('lang-en', lang === 'en');
    document.documentElement.setAttribute('lang', lang);
    try { localStorage.setItem('vmi-lang', lang); } catch (e) {}
  }, [lang]);

  useEffect(() => {
    if (!SHEET_ID) return;
    fetch(sheetURL("Distinciones"))
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(rows => {
        rows = sortRows(rows.filter(r => isYes(r.visible)));
        if (rows.length) setDistinciones(rows);
      })
      .catch(() => console.warn("No se pudo cargar Distinciones desde Sheets, se muestra el contenido por defecto."));

    fetch(sheetURL("Biblioteca"))
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(rows => {
        rows = sortRows(rows.filter(r => isYes(r.visible)));
        if (rows.length) {
          setBiblioteca(rows.map(r => ({
            ...r,
            badgeClass: /public|live|disponible/i.test(r.badge_es || "") ? "live" : "soon"
          })));
        }
      })
      .catch(() => console.warn("No se pudo cargar Biblioteca desde Sheets, se muestra el contenido por defecto."));
  }, []);

  function handleSubscribe(e) {
    e.preventDefault();
    setSubscribed(true);
    e.target.reset();
  }

  return (
    <>

<div className="lang-switch">
  <button id="btn-es" className={lang==='es' ? "active" : ""} onClick={() => setLang('es')}>ES</button>
  <button id="btn-en" className={lang==='en' ? "active" : ""} onClick={() => setLang('en')}>EN</button>
</div>

<header className="top">
  <div className="navbar">
    <div className="brand">
      <svg className="brand-mark" viewBox="0 0 24 24" fill="none"><path d="M12 2C12 2 8 8 8 13a4 4 0 0 0 8 0c0-5-4-11-4-11Z" fill="#F0A93B"/></svg>
      <span className="brand-name">Vela Matute Institute</span>
    </div>
    <nav className="links">
      <a href="#biblioteca" data-es>Biblioteca</a><a href="#biblioteca" data-en>Library</a>
      <a href="#modulos" data-es>Módulos</a><a href="#modulos" data-en>Modules</a>
      <a href="#recursos" data-es>Recursos</a><a href="#recursos" data-en>Resources</a>
      <a href="#alcance" data-es>Nuestro Alcance</a><a href="#alcance" data-en>Our Reach</a>
      <a href="#noticias" data-es>Noticias</a><a href="#noticias" data-en>News</a>
      <a href="#catedra" data-es>La Cátedra</a><a href="#catedra" data-en>The Chair</a>
    </nav>
  </div>
</header>

<section className="hero">
  <div className="wrap hero-grid">
    <div>
      <p className="eyebrow" data-es>Investigación · Educación · Comunidad</p>
      <p className="eyebrow" data-en>Research · Education · Community</p>
      <h1 data-es>Una vida libre de drogas y alcohol, <em>al alcance de todos.</em></h1>
      <h1 data-en>A life free from drugs and alcohol, <em>within everyone's reach.</em></h1>
      <p className="lede" data-es>Décadas de investigación académica del Profesor Hernán Matute, ahora abiertas al mundo: gratuitas, bilingües, y hechas para llegar a las familias que más lo necesitan.</p>
      <p className="lede" data-en>Decades of academic research from Professor Hernán Matute, now open to the world: free, bilingual, and built to reach the families who need it most.</p>
      <div className="hero-ctas">
        <a href="#suscribirse" className="btn btn-primary"><span data-es>Recibir novedades</span><span data-en>Get updates</span></a>
        <a href="#biblioteca" className="btn btn-ghost"><span data-es>Explorar la biblioteca</span><span data-en>Explore the library</span></a>
      </div>
    </div>
    <div className="candle-stage">
      <div className="candle-base-glow"></div>
      <div className="candle">
        <div className="wick"></div>
        <div className="flame">
          <svg viewBox="0 0 26 44" fill="none">
            <path d="M13 0C13 0 24 15 24 26a11 11 0 1 1-22 0C2 15 13 0 13 0Z" fill="#F0A93B"/>
            <path d="M13 12C13 12 18 21 18 27a5 5 0 1 1-10 0c0-6 5-15 5-15Z" fill="#FBDFA3"/>
          </svg>
        </div>
      </div>
    </div>
  </div>
</section>

<div className="light-trail"></div>

<div className="stats">
  <div className="wrap stats-row">
    <div>
      <div className="stat-num">~300 <span data-es>sesiones</span><span data-en>sessions</span></div>
      <div className="stat-label" data-es>de educación continua dictadas por el Prof. Matute</div>
      <div className="stat-label" data-en>continuing-education sessions delivered by Prof. Matute</div>
    </div>
    <div>
      <div className="stat-num">23 <span data-es>años</span><span data-en>years</span></div>
      <div className="stat-label" data-es>CLIAD-UPEL-IPC, fundada el 25 de octubre de 2003</div>
      <div className="stat-label" data-en>CLIAD-UPEL-IPC, founded October 25, 2003</div>
    </div>
    <div>
      <div className="stat-num">100% <span data-es>gratis</span><span data-en>free</span></div>
      <div className="stat-label" data-es>acceso sin costo, para siempre</div>
      <div className="stat-label" data-en>no-cost access, always</div>
    </div>
    <div>
      <div className="stat-num">ES / EN</div>
      <div className="stat-label" data-es>contenido bilingüe desde el día uno</div>
      <div className="stat-label" data-en>bilingual content from day one</div>
    </div>
  </div>
</div>

<section id="que-es">
  <div className="wrap">
    <div className="section-head">
      <p className="eyebrow" data-es>Qué encontrarás aquí</p>
      <p className="eyebrow" data-en>What you'll find here</p>
      <h2 data-es>Cuatro formas de acercarte a la misma luz</h2>
      <h2 data-en>Four ways to reach the same light</h2>
      <p data-es>El Instituto reúne la investigación académica de la Cátedra en un solo lugar, organizada para que cualquier persona —estudiante, profesional de salud, o familia— encuentre lo que necesita.</p>
      <p data-en>The Institute brings the Chair's academic research together in one place, organized so that anyone — student, health professional, or family — can find what they need.</p>
    </div>
    <div className="pillars">
      <div className="pillar">
        <svg className="pillar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 4h9a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3V4Z"/><path d="M20 4h-4v16h4"/></svg>
        <h3 data-es>Biblioteca de investigación</h3>
        <h3 data-en>Research library</h3>
        <p data-es>Los estudios y publicaciones de la Cátedra, resumidos en lenguaje claro y disponibles en español e inglés.</p>
        <p data-en>The Chair's studies and publications, summarized in plain language and available in Spanish and English.</p>
        <span className="tag" data-es>En construcción</span><span className="tag" data-en>In progress</span>
      </div>
      <div className="pillar">
        <svg className="pillar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 4 3 8l9 4 9-4-9-4Z"/><path d="M3 8v8l9 4 9-4V8"/></svg>
        <h3 data-es>Módulos educativos</h3>
        <h3 data-en>Educational modules</h3>
        <p data-es>Rutas cortas y prácticas: cómo hablar con un ser querido en riesgo, prevención en jóvenes, entendiendo la adicción.</p>
        <p data-en>Short, practical paths: how to talk to a loved one at risk, prevention for young people, understanding addiction.</p>
        <span className="tag" data-es>En construcción</span><span className="tag" data-en>In progress</span>
      </div>
      <div className="pillar">
        <svg className="pillar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 21s-7-5.2-9.5-9.6C.6 7.8 2.6 4 6.3 4c2 0 3.6 1.2 4.7 2.7C12.1 5.2 13.7 4 15.7 4c3.7 0 5.7 3.8 3.8 7.4C19 15.8 12 21 12 21Z"/></svg>
        <h3 data-es>Directorio de recursos</h3>
        <h3 data-en>Resource directory</h3>
        <p data-es>Líneas de ayuda y centros de apoyo en Estados Unidos y Latinoamérica, listos para cuando más se necesitan.</p>
        <p data-en>Helplines and support centers across the U.S. and Latin America, ready for when they're needed most.</p>
        <span className="tag" data-es>Disponible</span><span className="tag" data-en>Available</span>
      </div>
      <div className="pillar">
        <svg className="pillar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4.5 5-6 8-6s6.5 1.5 8 6"/></svg>
        <h3 data-es>La Cátedra</h3>
        <h3 data-en>The Chair</h3>
        <p data-es>La trayectoria del Profesor Hernán Matute y la misión que da origen a este instituto.</p>
        <p data-en>Professor Hernán Matute's career and the mission behind this institute.</p>
        <span className="tag" data-es>Disponible</span><span className="tag" data-en>Available</span>
      </div>
    </div>
  </div>
</section>

<section id="biblioteca" style={{background: 'var(--ink-deep)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)'}}>
  <div className="wrap">
    <div className="section-head">
      <p className="eyebrow" data-es>Biblioteca de investigación</p>
      <p className="eyebrow" data-en>Research library</p>
      <h2 data-es>Investigación que se puede leer, no solo citar</h2>
      <h2 data-en>Research you can read, not just cite</h2>
      <p data-es>Iremos sumando aquí los estudios y materiales de la Cátedra Libre Antidrogas (CLIAD), según el Profesor Matute los comparta. Cada uno tendrá versión resumida y versión completa.</p>
      <p data-en>We'll add the Cátedra Libre Antidrogas (CLIAD)'s studies and materials here as Professor Matute shares them. Each will include a summary version and a full version.</p>
    </div>
    <div className="lib-grid" id="lib-grid-content">
      {biblioteca.map((item, i) => (
        <div className="card" key={i}>
          <span className={`badge ${item.badgeClass}`} data-es>{item.badge_es}</span>
          <span className={`badge ${item.badgeClass}`} data-en>{item.badge_en || item.badge_es}</span>
          <h3 data-es>{item.titulo_es}</h3>
          <h3 data-en>{item.titulo_en || item.titulo_es}</h3>
          <p data-es>{item.texto_es}</p>
          <p data-en>{item.texto_en || item.texto_es}</p>
          {(item.link_es || item.link_en) && (
            <a
              href={lang === "en" ? (item.link_en || item.link_es) : (item.link_es || item.link_en)}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-block", marginTop: "12px", fontWeight: 600, textDecoration: "underline" }}
            >
              <span data-es>Leer documento -&gt;</span>
              <span data-en>Read document -&gt;</span>
            </a>
          )}
        </div>
      ))}
    </div>
  </div>
</section>

<section id="modulos">
  <div className="wrap">
    <div className="section-head">
      <p className="eyebrow" data-es>Módulos educativos</p>
      <p className="eyebrow" data-en>Educational modules</p>
      <h2 data-es>Aprender en pasos claros y cortos</h2>
      <h2 data-en>Learning in clear, short steps</h2>
    </div>
    <div className="modules">
      <div className="module-row">
        <div className="m-left">
          <span className="m-index">01</span>
          <div>
            <h3 data-es>Entendiendo la adicción</h3>
            <h3 data-en>Understanding addiction</h3>
            <p data-es>Qué ocurre en el cerebro y por qué no es una cuestión de "fuerza de voluntad".</p>
            <p data-en>What happens in the brain, and why it isn't a matter of "willpower".</p>
          </div>
        </div>
        <span className="status" data-es>Próximamente</span><span className="status" data-en>Coming soon</span>
      </div>
      <div className="module-row">
        <div className="m-left">
          <span className="m-index">02</span>
          <div>
            <h3 data-es>Hablar con un ser querido en riesgo</h3>
            <h3 data-en>Talking to a loved one at risk</h3>
            <p data-es>Guía práctica para familias, sin juicio ni confrontación.</p>
            <p data-en>A practical guide for families, without judgment or confrontation.</p>
          </div>
        </div>
        <span className="status" data-es>Próximamente</span><span className="status" data-en>Coming soon</span>
      </div>
      <div className="module-row">
        <div className="m-left">
          <span className="m-index">03</span>
          <div>
            <h3 data-es>Prevención en jóvenes</h3>
            <h3 data-en>Prevention for young people</h3>
            <p data-es>Herramientas para escuelas, comunidades e iglesias.</p>
            <p data-en>Tools for schools, communities, and congregations.</p>
          </div>
        </div>
        <span className="status" data-es>Próximamente</span><span className="status" data-en>Coming soon</span>
      </div>
    </div>
  </div>
</section>

<section id="recursos" style={{background: 'var(--ink-deep)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)'}}>
  <div className="wrap">
    <div className="section-head">
      <p className="eyebrow" data-es>Ayuda inmediata</p>
      <p className="eyebrow" data-en>Immediate help</p>
      <h2 data-es>Si tú o alguien que conoces necesita ayuda ahora</h2>
      <h2 data-en>If you or someone you know needs help now</h2>
    </div>
    <div className="resources">
      <div className="res-card">
        <h3 data-es>SAMHSA National Helpline (EE.UU.)</h3>
        <h3 data-en>SAMHSA National Helpline (U.S.)</h3>
        <div className="phone">1-800-662-4357</div>
        <p data-es>Línea gratuita, confidencial, disponible 24/7, en español e inglés, para personas y familias enfrentando trastornos por consumo de sustancias.</p>
        <p data-en>Free, confidential helpline, available 24/7, in English and Spanish, for individuals and families facing substance use disorders.</p>
      </div>
      <div className="res-card">
        <h3 data-es>988 Línea de Crisis y Suicidio</h3>
        <h3 data-en>988 Suicide & Crisis Lifeline</h3>
        <div className="phone">988</div>
        <p data-es>Apoyo inmediato en momentos de crisis emocional, disponible en todo Estados Unidos, con opción en español.</p>
        <p data-en>Immediate support during an emotional crisis, available across the U.S., with a Spanish-language option.</p>
      </div>
    </div>
  </div>
</section>

<section id="noticias">
  <div className="wrap">
    <p className="eyebrow" data-es>Noticias</p>
    <p className="eyebrow" data-en>News</p>
    {noticias.map((n) => (
    <article className="news-card" key={n.id}>
      {n.imagen && <img className="news-cover" src={n.imagen} alt={n.alt} loading="lazy" />}
      <div className="news-body">
        <p className="news-date" data-es>{n.fechaEs}</p>
        <p className="news-date" data-en>{n.fechaEn}</p>
        <h2 className="news-title" data-es-block>{n.tituloEs}</h2>
        <h2 className="news-title" data-en-block>{n.tituloEn}</h2>
        <div data-es-block>{n.es.map((t, i) => <p key={i}>{t}</p>)}</div>
        <div data-en-block>{n.en.map((t, i) => <p key={i}>{t}</p>)}</div>
        {n.video && (
          <video controls preload="metadata" playsInline poster={n.videoPoster} style={{width: '100%', maxHeight: '440px', borderRadius: '10px', marginTop: '16px', background: '#000'}}>
            <source src={n.video} type="video/mp4" />
          </video>
        )}
        {n.galeria && (
          <div className="gallery">
            {n.galeria.map((g, i) => (
              <figure key={i} style={g.ancho || g.texto ? {gridColumn: '1 / -1'} : undefined}>
                <img src={g.src} alt={g.es} loading="lazy" style={g.texto ? {height: 'auto', objectFit: 'contain'} : g.ancho ? {height: '300px', objectPosition: 'center 40%'} : undefined} />
                <figcaption><span data-es>{g.es}</span><span data-en>{g.en}</span></figcaption>
              </figure>
            ))}
          </div>
        )}
        {n.enlace && (
          <p style={{marginTop: '16px'}}>
            <a className="btn btn-primary" href={n.enlace} target="_blank" rel="noopener noreferrer">
              <span data-es>{n.enlaceEs || 'Más información'}</span><span data-en>{n.enlaceEn || 'Learn more'}</span>
            </a>
          </p>
        )}
        {n.citaEs && (
          <div className="founder-quote" style={{marginTop: '20px'}}>
            <span data-es>"{n.citaEs}"</span>
            <span data-en>"{n.citaEn}"</span>
            <cite>{n.citaAutor}</cite>
          </div>
        )}
      </div>
    </article>
    ))}
  </div>
</section>

<section id="catedra">
  <div className="wrap founder">
    <div className="founder-card">
      <p className="eyebrow" data-es>Quiénes dirigen la Cátedra</p>
      <p className="eyebrow" data-en>Who leads the Chair</p>
      <img className="person-photo" src="/noticias/prof-hernan-matute.jpg" alt="Prof. Hernán Oswaldo Matute Brouzés, fundador de la Cátedra Libre Antidrogas (CLIAD)" loading="lazy" style={{objectPosition: 'center 4%'}} />
      <div className="founder-name" data-es>Prof. Dr. h.c. Hernán Oswaldo Matute Brouzés</div>
      <div className="founder-name" data-en>Prof. Dr. h.c. Hernán Oswaldo Matute Brouzés</div>
      <div className="founder-role" data-es>Profesor Emérito · Doctor Honoris Causa (UPEL) · Fundador y Coordinador General, CLIAD</div>
      <div className="founder-role" data-en>Professor Emeritus · Doctor Honoris Causa (UPEL) · Founder & General Coordinator, CLIAD</div>

      <ul className="distinctions" id="distinctions-content">
        {distinciones.map((item, i) => (
          <li key={i}>
            <span data-es>{item.es}</span>
            <span data-en>{item.en || item.es}</span>
          </li>
        ))}
      </ul>

      <div className="founder-bio">
        <p data-es>Profesor Emérito de la Universidad Pedagógica Experimental Libertador, Instituto Pedagógico de Caracas (UPEL-IPC), donde funda y coordina la Cátedra Libre Antidrogas (CLIAD) desde su creación el 25 de octubre de 2003, y la Actividad de Extensión Acreditable "Las drogas y su prevención desde el ámbito educativo". Reconocido internacionalmente por su trabajo sostenido en la enseñanza de una vida libre de drogas y alcohol.</p>
        <p data-en>Professor Emeritus at the Universidad Pedagógica Experimental Libertador, Instituto Pedagógico de Caracas (UPEL-IPC), where he founded and has coordinated the Cátedra Libre Antidrogas (CLIAD) since its creation on October 25, 2003, along with the accredited extension course "Drugs and Their Prevention in Education." Internationally recognized for his sustained work teaching a life free from drugs and alcohol.</p>
      </div>

      <div style={{height: '1px', background: 'var(--line)', margin: '26px 0'}}></div>

      <img className="person-photo" src="/noticias/gigi-graduacion-unicarabobo.jpg" alt="Dra. Giulliana Matute, médica egresada de la Universidad de Carabobo" loading="lazy" style={{objectPosition: '52% 30%'}} />
      <div className="founder-name" data-es>Dra. Giulliana Matute</div>
      <div className="founder-name" data-en>Dr. Giulliana Matute</div>
      <div className="founder-role" data-es>Directora Internacional de la CLIAD · Estados Unidos (USA)</div>
      <div className="founder-role" data-en>International Director of CLIAD · United States (USA)</div>
      <div className="founder-bio">
        <p data-es>Médico y fundadora de Vela Salud. Lidera la proyección internacional de la Cátedra, llevando su misión académica a comunidades hispanohablantes en Estados Unidos.</p>
        <p data-en>Physician and founder of Vela Salud. Leads the Chair's international outreach, bringing its academic mission to Spanish-speaking communities in the United States.</p>
      </div>

      <div style={{marginTop: '26px'}}>
        <p className="eyebrow" data-es>Galería · Evento N.º 294</p>
        <p className="eyebrow" data-en>Gallery · Event No. 294</p>
        <div className="gallery">
          <figure><img src="/noticias/evento-294-grupo.jpg" alt="Participantes del Evento N.º 294" loading="lazy" /><figcaption><span data-es>Participantes del Evento N.º 294</span><span data-en>Participants of Event No. 294</span></figcaption></figure>
          <figure><img src="/noticias/evento-294-salon.jpg" alt="Ponencia en el Evento N.º 294" loading="lazy" /><figcaption><span data-es>Ponencia en el Evento N.º 294</span><span data-en>Talk at Event No. 294</span></figcaption></figure>
          <figure><img src="/noticias/evento-294-audiencia.jpg" alt="Asistentes durante el Evento N.º 294" loading="lazy" /><figcaption><span data-es>Asistentes durante el Evento N.º 294</span><span data-en>Attendees during Event No. 294</span></figcaption></figure>
          <figure><img src="/noticias/evento-294-asistentes.jpg" alt="Sala del Evento N.º 294" loading="lazy" /><figcaption><span data-es>Sala del Evento N.º 294</span><span data-en>The room at Event No. 294</span></figcaption></figure>
          <figure><img src="/noticias/evento-294-responsable.jpg" alt="Evento N.º 294 · 12 de diciembre de 2026" loading="lazy" /><figcaption><span data-es>Evento N.º 294 · 12 de diciembre de 2026</span><span data-en>Event No. 294 · December 12, 2026</span></figcaption></figure>
        </div>
      </div>

      <div style={{marginTop: '26px'}}>
        <p className="eyebrow" data-es>Galería · Evento N.º 285</p>
        <p className="eyebrow" data-en>Gallery · Event No. 285</p>
        <div className="gallery">
          <figure><img src="/noticias/evento-285-discurso.jpg" alt="Evento N.º 285 · 23.º aniversario" loading="lazy" /><figcaption><span data-es>Evento N.º 285 · 23.º aniversario</span><span data-en>Event No. 285 · 23rd anniversary</span></figcaption></figure>
          <figure><img src="/noticias/auditorio-evento-285.jpg" alt="El auditorio durante el Evento N.º 285" loading="lazy" /><figcaption><span data-es>El auditorio durante el Evento N.º 285</span><span data-en>The audience at Event No. 285</span></figcaption></figure>
          <figure><img src="/noticias/gaceta-municipal-cliad.jpg" alt="Reconocimiento a la Cátedra Libre Antidrogas" loading="lazy" /><figcaption><span data-es>Reconocimiento a la Cátedra Libre Antidrogas</span><span data-en>Recognition of the Cátedra Libre Antidrogas</span></figcaption></figure>
          <figure><img src="/noticias/equipo-cliad.jpg" alt="Equipo de la CLIAD" loading="lazy" /><figcaption><span data-es>Equipo de la CLIAD</span><span data-en>The CLIAD team</span></figcaption></figure>
          <figure><img src="/noticias/equipo-cliad-mesa.jpg" alt="Equipo de la CLIAD" loading="lazy" /><figcaption><span data-es>Equipo de la CLIAD</span><span data-en>The CLIAD team</span></figcaption></figure>
          <figure><img src="/noticias/fondo-venezolano-educacion.jpg" alt="Momento del Evento N.º 285" loading="lazy" /><figcaption><span data-es>Momento del Evento N.º 285</span><span data-en>A moment from Event No. 285</span></figcaption></figure>
          <figure><img src="/noticias/entrega-diplomas-1.jpg" alt="Entrega de diplomas · cohorte 2026-I" loading="lazy" /><figcaption><span data-es>Entrega de diplomas · cohorte 2026-I</span><span data-en>Diploma ceremony · 2026-I cohort</span></figcaption></figure>
          <figure><img src="/noticias/entrega-diplomas-2.jpg" alt="Entrega de diplomas · cohorte 2026-I" loading="lazy" /><figcaption><span data-es>Entrega de diplomas · cohorte 2026-I</span><span data-en>Diploma ceremony · 2026-I cohort</span></figcaption></figure>
        </div>
      </div>
    </div>
    <div>
      <p className="eyebrow" data-es>La misión</p>
      <p className="eyebrow" data-en>The mission</p>
      <h2 style={{marginTop: '12px', fontSize: 'clamp(1.6rem,2.6vw,2.1rem)'}} data-es>De un salón de clases a millones de hogares</h2>
      <h2 style={{marginTop: '12px', fontSize: 'clamp(1.6rem,2.6vw,2.1rem)'}} data-en>From a classroom to millions of homes</h2>
      <p style={{color: 'var(--parchment-dim)', marginTop: '20px', fontSize: '0.98rem'}} data-es>
        Durante décadas, el Profesor Matute formó a generaciones de estudiantes en Venezuela desde las aulas. Ahora, junto a la Dra. Giulliana Matute como Directora Internacional de la Cátedra, ese mismo conocimiento llega —gratis, bilingüe, y accesible desde cualquier lugar— a las comunidades de Estados Unidos donde el consumo de drogas y alcohol afecta a tantas familias, muchas de ellas hispanohablantes que no encuentran recursos en su propio idioma.
      </p>
      <p style={{color: 'var(--parchment-dim)', marginTop: '20px', fontSize: '0.98rem'}} data-en>
        For decades, Professor Matute trained generations of students across Venezuela from the classroom. Now, alongside Dr. Giulliana Matute as International Director of the Chair, that same knowledge reaches — free, bilingual, and accessible from anywhere — communities across the United States where drug and alcohol use affects so many families, many of them Spanish-speaking and without resources in their own language.
      </p>
      <div className="founder-quote" style={{marginTop: '32px'}}>
        <span data-es>"¡Sigamos trabajando en un mundo libre de drogas, desde el ámbito educativo!"</span>
        <span data-en>"Let's keep working toward a world free of drugs, from the field of education!"</span>
        <cite data-es>Prof. Hernán Matute — Concejo Municipal de Baruta, charla N.º 200</cite><cite data-en>Prof. Hernán Matute — Baruta Municipal Council, 200th talk</cite>
      </div>
    </div>
  </div>
</section>

<section id="alcance" style={{background: 'var(--ink-deep)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)'}}>
  <div className="wrap">
    <div className="section-head">
      <p className="eyebrow" data-es>Nuestro enfoque</p>
      <p className="eyebrow" data-en>Our focus</p>
      <h2 data-es>De Caracas a las comunidades de Estados Unidos</h2>
      <h2 data-en>From Caracas to communities across the United States</h2>
      <p data-es>La Cátedra Libre Antidrogas (CLIAD) nació en la Universidad Pedagógica Experimental Libertador, Instituto Pedagógico de Caracas (UPEL-IPC), y hoy dirige su misión educativa a las comunidades hispanohablantes de Estados Unidos.</p>
      <p data-en>The Cátedra Libre Antidrogas (CLIAD) was founded at the Universidad Pedagógica Experimental Libertador, Instituto Pedagógico de Caracas (UPEL-IPC), and today it directs its educational mission to Spanish-speaking communities across the United States.</p>
    </div>
    <div className="resources">
      <div className="res-card">
        <h3 data-es>CLIAD — Sede fundadora</h3>
        <h3 data-en>CLIAD — Founding home</h3>
        <p data-es>Universidad Pedagógica Experimental Libertador, Instituto Pedagógico de Caracas (UPEL-IPC). Sede de la Actividad de Extensión Acreditable "Las drogas y su prevención desde el ámbito educativo", coordinada por el Prof. Hernán Matute Brouzés.</p>
        <p data-en>Universidad Pedagógica Experimental Libertador, Instituto Pedagógico de Caracas (UPEL-IPC). Home of the accredited extension course "Drugs and Their Prevention in Education," coordinated by Prof. Hernán Matute Brouzés.</p>
      </div>
      <div className="res-card">
        <h3 data-es>Vela Matute Institute — Puente a Estados Unidos</h3>
        <h3 data-en>Vela Matute Institute — A bridge to the United States</h3>
        <p data-es>Bajo la dirección internacional de la Dra. Giulliana Matute, el Instituto lleva el trabajo académico de CLIAD a familias hispanohablantes en Estados Unidos, en un formato gratuito y bilingüe.</p>
        <p data-en>Under the international direction of Dr. Giulliana Matute, the Institute brings CLIAD's academic work to Spanish-speaking families in the United States, in a free, bilingual format.</p>
      </div>
    </div>
  </div>
</section>

<section id="suscribirse" className="cta-band">
  <div className="wrap">
    <h2 data-es>Sé parte del lanzamiento</h2>
    <h2 data-en>Be part of the launch</h2>
    <p data-es>Déjanos tu correo y serás de los primeros en acceder a la biblioteca y los módulos apenas estén listos.</p>
    <p data-en>Leave us your email and you'll be among the first to access the library and modules as soon as they're ready.</p>
    <form className="cta-form" onSubmit={handleSubscribe}>
      <label htmlFor="email-input" style={{position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0,0,0,0)'}} data-es>Correo electrónico</label>
      <label htmlFor="email-input" style={{position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0,0,0,0)'}} data-en>Email address</label>
      <input id="email-input" type="email" required placeholder={lang==='en' ? 'you@email.com' : 'tu@correo.com'} />
      <button type="submit" className="btn btn-primary"><span data-es>Unirme</span><span data-en>Join</span></button>
    </form>
    {subscribed && (
      <p className="form-ok show" data-es>Gracias — te avisaremos apenas lancemos.</p>
    )}
    {subscribed && (
      <p className="form-ok show" data-en>Thanks — we'll let you know as soon as we launch.</p>
    )}
    <p className="cta-note" data-es>Sin spam. Un correo cuando haya novedades reales.</p>
    <p className="cta-note" data-en>No spam. One email when there's real news.</p>
  </div>
</section>

<footer>
  <div className="wrap footer-row">
    <p data-es>&copy; 2026 Vela Matute Institute — Un proyecto de Vela Salud, junto al Profesor Hernán Matute y la Dra. Giulliana Matute.</p>
    <p data-en>&copy; 2026 Vela Matute Institute — A Vela Salud project, together with Professor Hernán Matute and Dr. Giulliana Matute.</p>
  </div>
</footer>

    </>
  )
}
