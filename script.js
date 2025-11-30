// Einfache Mehrsprachen‑Lösung: Texte als Objekt
const translations = {
  de: {
    hero_title: "Willkommen",
    hero_text: "Wir bieten Beratung für Arbeit, Schule sowie Familie und Kinder — speziell für Albaner.",
    services_title: "Unsere Services",
    work_title: "Arbeit",
    work_text: "Unterstützung bei Jobsuche, Bewerbungen, Arbeitsrecht und Integration in den Arbeitsmarkt.",
    school_title: "Schule",
    school_text: "Beratung zu Schulwahl, Nachhilfe, Anerkennung von Zeugnissen und Bildungswegen.",
    family_title: "Familie & Kinder",
    family_text: "Unterstützung bei Familienfragen, Kinderbetreuung, Behördenkontakt und Integration.",
    about_title: "Über uns",
    about_text: "Wir sind ein Team, das albanischsprachige Menschen in Deutschland unterstützt. Unsere Beratung ist vertraulich und praxisorientiert.",
    contact_title: "Kontakt",
    label_name: "Name",
    label_email: "E‑Mail",
    label_message: "Nachricht",
    send_button: "Senden",
    footer_text: "© 2025 Beratung für Albaner"
  },
  en: {
    hero_title: "Welcome",
    hero_text: "We offer advice on work, school and family & children — tailored for Albanians.",
    services_title: "Our Services",
    work_title: "Work",
    work_text: "Support with job search, applications, labor law and integration into the job market.",
    school_title: "School",
    school_text: "Advice on school choice, tutoring, recognition of certificates and educational paths.",
    family_title: "Family & Children",
    family_text: "Support with family matters, childcare, dealing with authorities and integration.",
    about_title: "About us",
    about_text: "We are a team supporting Albanian speakers in Germany. Our counseling is confidential and practical.",
    contact_title: "Contact",
    label_name: "Name",
    label_email: "Email",
    label_message: "Message",
    send_button: "Send",
    footer_text: "© 2025 Advice for Albanians"
  },
  sq: {
    hero_title: "Mirësevini",
    hero_text: "Ne ofrojmë këshillim për punë, shkollë dhe familje & fëmijë — për shqiptarët.",
    services_title: "Shërbimet tona",
    work_title: "Punë",
    work_text: "Mbështetje për kërkimin e punës, aplikime, ligjin e punës dhe integrimin në tregun e punës.",
    school_title: "Shkollë",
    school_text: "Këshillim për zgjedhjen e shkollës, mësim plotësues, njohjen e dëftesave dhe rrugët arsimore.",
    family_title: "Familje & Fëmijë",
    family_text: "Mbështetje për çështjet familjare, kujdesin e fëmijëve, kontaktet me autoritetet dhe integrimin.",
    about_title: "Rreth nesh",
    about_text: "Jemi një ekip që mbështet folësit shqip në Gjermani. Këshillimi ynë është konfidencial dhe praktik.",
    contact_title: "Kontakt",
    label_name: "Emri",
    label_email: "Email",
    label_message: "Mesazhi",
    send_button: "Dërgo",
    footer_text: "© 2025 Këshillim për shqiptarët"
  }
};

const defaultLang = 'de';
let currentLang = localStorage.getItem('siteLang') || defaultLang;

function applyTranslations(lang){
  document.documentElement.lang = lang === 'de' ? 'de' : (lang === 'en' ? 'en' : 'sq');
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    if(translations[lang] && translations[lang][key]){
      el.textContent = translations[lang][key];
    }
  });
  document.querySelectorAll('.lang-switch button').forEach(btn=>{
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  localStorage.setItem('siteLang', lang);
  currentLang = lang;
}

// Sprachbuttons
document.querySelectorAll('.lang-switch button').forEach(btn=>{
  btn.addEventListener('click', ()=> applyTranslations(btn.dataset.lang));
});

// Formular: Frontend‑Feedback (kein Backend)
document.getElementById('contact-form').addEventListener('submit', function(e){
  e.preventDefault();
  const status = document.getElementById('form-status');
  status.textContent = translations[currentLang].send_button + '...';
  // Simulierter Versand
  setTimeout(()=>{
    status.textContent = currentLang === 'sq' ? 'Mesazhi u dërgua.' : (currentLang === 'en' ? 'Message sent.' : 'Nachricht gesendet.');
    this.reset();
  }, 800);
});

// Initial
applyTranslations(currentLang);
