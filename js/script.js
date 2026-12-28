
(() => {
  "use strict";

  const toggle = document.getElementById("languageToggle");
  if (!toggle) return;

  const translations = {
    de: {
      nav: ["Profil", "Berufserfahrung", "Ausbildung", "Kenntnisse", "Projekte"],
      navContact: "Kontakt ↗",
      eyebrow: "IT · SOFTWARE · SYSTEME",
      subtitle: "Informatik · IT-Systeme · Softwareentwicklung",
      intro: "Mit praktischer Erfahrung in IT-Support, Systemwartung und IT-Sicherheitsaufgaben sowie laufender akademischer und projektbezogener Weiterentwicklung in der Informatik.",
      heroButtons: ["Projekte entdecken ↗", "Lebenslauf herunterladen ↓"],
      heroInfo: ["Hochschule Niederrhein", "Krefeld · Deutschland"],

      profile: "BERUFLICHES PROFIL",
      profileItems: [
        "IT-Support & Sicherheit",
        "Softwareentwicklung",
        "Systeme & Datenbanken",
        "Technische Projekte"
      ],
      profileFooter: "ERFAHRUNG · TECHNOLOGIE · ENTWICKLUNG",

      introStrip: [
        "IT-ERFAHRUNG",
        "SOFTWAREENTWICKLUNG",
        "IT-SYSTEME",
        "TECHNISCHE PROJEKTE"
      ],

      sectionExperience: [
        "BERUFLICHE PRAXIS",
        "Berufserfahrung",
        "Berufliche Erfahrungen in IT, Technik und weiteren Arbeitsbereichen."
      ],
      experience: [
        [
          "Werkstudentin",
          "Rossmann / GVO Studyheads · Deutschland",
          "Berufliche Tätigkeit im Einzelhandel mit Verantwortung für Kundenservice, Kassenabläufe, Warenmanagement und allgemeine Filialaufgaben."
        ],
        [
          "Werkstudentin – Neurologie",
          "Kliniken Maria Hilf · Mönchengladbach",
          "Technische Unterstützung durch Verkabelung und Betreuung von Patientinnen und Patienten sowie Unterstützung bei administrativen Tätigkeiten."
        ],
        [
          "IT Support & Security Assistant",
          "Afriland First Bank Cameroon · Yaoundé, Kamerun",
          "Installation, Konfiguration und Wartung von Hard- und Software, technischer Support, Benutzerkonten- und Rechteverwaltung, Fehleranalyse sowie Unterstützung bei IT-Sicherheitsmaßnahmen und Sicherheitsvorfällen."
        ]
      ],

      sectionEducation: [
        "AKADEMISCHER WERDEGANG",
        "Schulischer Werdegang & Ausbildung",
        "Akademische Ausbildung, technische Weiterbildung und Sprachqualifikationen."
      ],
      education: [
        [
          "Bachelor of Science – Informatik",
          "Hochschule Niederrhein · Krefeld",
          "Informatikstudium mit praktischen Entwicklungsprojekten und technischen Anwendungen."
        ],
        [
          "C1 & DSH-Vorbereitung",
          "IBZ Essen · Deutschland",
          "Deutschsprachkurs und Vorbereitung auf die DSH-Prüfung."
        ],
        [
          "Deutschkurse A1 bis B2",
          "Goethe-Institut",
          "Aufbau und Weiterentwicklung der deutschen Sprachkenntnisse."
        ],
        [
          "Weiterbildung Software & IT-Wartung",
          "Cyber.Pro.Net Center · Yaoundé, Kamerun",
          "Technische Weiterbildung in Softwareentwicklung und IT-Wartung."
        ],
        [
          "Mathe-Tutorin & Nachhilfelehrerin",
          "Baptist High School und Privatunterricht",
          "Mathematikunterricht und individuelle Unterstützung von Lernenden."
        ],
        [
          "Abitur(1,7) – General Certificate of Education",
          "Baptist High School · Kamerun",
          "Schulische Ausbildung mit den Fächern Mathematik, Physik, Information and Communication Technology, Chemie und Biologie."
        ]
      ],

      sectionSkills: [
        "TECHNISCHES PROFIL",
        "IT-Kenntnisse & Kompetenzen",
        "Technische Kenntnisse aus beruflicher Praxis, Weiterbildung und eigenen Entwicklungsprojekten."
      ],
      skills: [
        [
          "IT Support & Systemwartung",
          "Hardware- und Softwareinstallation · Konfiguration · Wartung · Fehleranalyse · 1st- und 2nd-Level-Support"
        ],
        [
          "IT-Sicherheit & Benutzerverwaltung",
          "Identity & Access Management · Benutzerkonten und Zugriffsrechte · Sicherheitsrichtlinien · Sicherheitsvorfälle · ISO 27001 Grundlagen"
        ],
        [
          "Softwareentwicklung",
          "C · C++ · JavaScript · Python Grundlagen · R · HTML Grundlagen"
        ],
        [
          "Datenbanken",
          "SQL · MySQL · PostgreSQL · Datenbankanwendungen · Datenbankintegration"
        ],
        [
          "Betriebssysteme & IT-Systeme",
          "Windows · Linux (Ubuntu) · Betriebssysteminstallation · Systemkonfiguration"
        ],
        [
          "Webentwicklung & Tools",
          "Node.js · Express · HTML · CSS · JavaScript · Git · GitHub"
        ],
        [
          "Cloud-Technologien",
          "AWS Grundlagen"
        ],
        [
          "Technische Projektarbeit",
          "Softwareprojekte · Datenbankanwendungen · Robotik · Bildverarbeitung · Netzwerkpraktika"
        ]
      ],

      sectionProjects: [
        "AUSGEWÄHLTE ARBEITEN",
        "Projekte",
        "Praktische Anwendungen, technische Herausforderungen und Ergebnisse."
      ],
      project: [
        [
          "WEBENTWICKLUNG · FULL STACK",
          "Nagelstudio Online Booking",
          "Entwicklung einer webbasierten Buchungsplattform mit Kunden- und Administrationsfunktionen. Das System verwaltet Dienstleistungen, Verfügbarkeiten und Buchungen und berücksichtigt Zeitzonen, Arbeitszeiten sowie gesperrte Zeiträume.",
          "Projekt im Detail ansehen ↗"
        ],
        [
          "C++ · DATENBANKANWENDUNG",
          "BuchDB – Book & Publisher Management",
          "Entwicklung einer C++-Anwendung zur Verwaltung von Büchern und Verlagen mit PostgreSQL als relationalem Datenbanksystem.",
          "Projekt im Detail ansehen ↗"
        ],
        [
          "COMPUTER VISION · C++",
          "Bildverarbeitung & Spoof Detection",
          "Praktische Arbeit mit Farb- und Tiefenbildern zur Untersuchung von Gesichtserkennung und Spoof Detection. Einsatz von Bildverarbeitungsverfahren und Analyse von Erkennungsergebnissen.",
          "Projekt im Detail ansehen ↗"
        ],
        [
          "COMPUTERNETZWERKE",
          "Router- & Netzwerkkonfiguration",
          "Praktische Konfiguration von Routern und Switches, Einrichtung von IPv4- und IPv6-Adressen sowie Überprüfung der Netzwerkkommunikation mit Verbindungstests.",
          "Projekt im Detail ansehen ↗"
        ],
        [
          "ROBOTIK · TECHNISCHE SYSTEME",
          "RoboCar – Steuerung über Smartphone",
          "Mitarbeit an einem technischen Projekt zur Entwicklung eines kleinen Fahrzeugs mit mobiler Steuerung. Verbindung von Programmierung, Hardware und technischen Komponenten zu einem funktionierenden System.",
          "Projekt im Detail ansehen ↗"
        ]
      ],

      languages: ["SPRACHEN", "Kommunikation über Grenzen hinweg"],
      languageLevels: [
        ["Deutsch", "C1 · DSH-2"],
        ["Englisch", "Muttersprache"],
        ["Französisch", "Muttersprache"]
      ],
      contact: [
        "KONTAKT",
        "Neue Perspektiven.<br><span>Neue Möglichkeiten.</span>",
        "Ich freue mich über interessante Kontakte und neue berufliche Perspektiven.",
        ["E-Mail ↗", "LinkedIn ↗", "GitHub ↗"]
      ],
      footer: [
        "© 2026 Monica Gloria · Portfolio",
        "Informatik · Technologie · Software"
      ],
      switchLabel: "Switch to English"
    },

    en: {
      nav: ["Profile", "Work Experience", "Education", "Skills", "Projects"],
      navContact: "Contact ↗",
      eyebrow: "IT · SOFTWARE · SYSTEMS",
      subtitle: "Computer Science · IT Systems · Software Development",
      intro: "Practical experience in IT support, system maintenance and IT security, complemented by ongoing academic development and hands-on computer science projects.",
      heroButtons: ["Explore Projects ↗", "Download CV ↓"],
      heroInfo: ["Hochschule Niederrhein", "Krefeld · Germany"],

      profile: "PROFESSIONAL PROFILE",
      profileItems: [
        "IT Support & Security",
        "Software Development",
        "Systems & Databases",
        "Technical Projects"
      ],
      profileFooter: "EXPERIENCE · TECHNOLOGY · DEVELOPMENT",

      introStrip: [
        "IT EXPERIENCE",
        "SOFTWARE DEVELOPMENT",
        "IT SYSTEMS",
        "TECHNICAL PROJECTS"
      ],

      sectionExperience: [
        "PROFESSIONAL EXPERIENCE",
        "Work Experience",
        "Professional experience in IT, technology and other work areas."
      ],
      experience: [
        [
          "Working Student",
          "Rossmann / GVO Studyheads · Germany",
          "Retail experience involving customer service, checkout operations, merchandise management and general store tasks."
        ],
        [
          "Working Student – Neurology",
          "Kliniken Maria Hilf · Mönchengladbach",
          "Technical assistance with cabling, support for patients and assistance with administrative tasks."
        ],
        [
          "IT Support & Security Assistant",
          "Afriland First Bank Cameroon · Yaoundé, Cameroon",
          "Installation, configuration and maintenance of hardware and software, technical support, account and access-right management, troubleshooting, and support for IT security measures and incidents."
        ]
      ],

      sectionEducation: [
        "ACADEMIC BACKGROUND",
        "Education & Training",
        "Academic studies, technical training and language qualifications."
      ],
      education: [
        [
          "Bachelor of Science – Computer Science",
          "Hochschule Niederrhein · Krefeld",
          "Computer science studies with practical development projects and technical applications."
        ],
        [
          "C1 & DSH Preparation",
          "IBZ Essen · Germany",
          "German language course and preparation for the DSH examination."
        ],
        [
          "German Courses A1 to B2",
          "Goethe-Institut",
          "Building and improving German language skills."
        ],
        [
          "Software & IT Maintenance Training",
          "Cyber.Pro.Net Center · Yaoundé, Cameroon",
          "Technical training in software development and IT maintenance."
        ],
        [
          "Mathematics Tutor",
          "Baptist High School and private tutoring",
          "Mathematics teaching and individual learning support."
        ],
        [
          "GCE Advanced Level (Abitur 1.7 equivalent)",
          "Baptist High School · Cameroon",
          "Secondary education in Mathematics, Physics, Information and Communication Technology, Chemistry and Biology."
        ]
      ],

      sectionSkills: [
        "TECHNICAL PROFILE",
        "IT Skills & Competencies",
        "Technical skills gained through professional experience, training and personal development projects."
      ],
      skills: [
        [
          "IT Support & System Maintenance",
          "Hardware and software installation · Configuration · Maintenance · Troubleshooting · 1st- and 2nd-level support"
        ],
        [
          "IT Security & User Management",
          "Identity & Access Management · User accounts and access rights · Security policies · Security incidents · ISO 27001 fundamentals"
        ],
        [
          "Software Development",
          "C · C++ · JavaScript · Python fundamentals · R · HTML fundamentals"
        ],
        [
          "Databases",
          "SQL · MySQL · PostgreSQL · Database applications · Database integration"
        ],
        [
          "Operating Systems & IT Systems",
          "Windows · Linux (Ubuntu) · OS installation · System configuration"
        ],
        [
          "Web Development & Tools",
          "Node.js · Express · HTML · CSS · JavaScript · Git · GitHub"
        ],
        [
          "Cloud Technologies",
          "AWS fundamentals"
        ],
        [
          "Technical Project Work",
          "Software projects · Database applications · Robotics · Image processing · Network labs"
        ]
      ],

      sectionProjects: [
        "SELECTED WORK",
        "Projects",
        "Practical applications, technical challenges and results."
      ],
      project: [
        [
          "WEB DEVELOPMENT · FULL STACK",
          "Nail Studio Online Booking",
          "Development of a web-based booking platform with customer and administration features. The system manages services, availability and bookings while accounting for time zones, working hours and blocked periods.",
          "View project details ↗"
        ],
        [
          "C++ · DATABASE APPLICATION",
          "BuchDB – Book & Publisher Management",
          "Development of a C++ application for managing books and publishers, using PostgreSQL as a relational database system.",
          "View project details ↗"
        ],
        [
          "COMPUTER VISION · C++",
          "Image Processing & Spoof Detection",
          "Practical work with color and depth images to investigate face detection and spoof detection, using image-processing methods and analyzing detection results.",
          "View project details ↗"
        ],
        [
          "COMPUTER NETWORKS",
          "Router & Network Configuration",
          "Hands-on router and switch configuration, IPv4 and IPv6 setup, and testing network communication using connectivity checks.",
          "View project details ↗"
        ],
        [
          "ROBOTICS · TECHNICAL SYSTEMS",
          "RoboCar – Smartphone Control",
          "Contributed to a technical project developing a small remotely controlled vehicle, combining programming, hardware and technical components into a working system.",
          "View project details ↗"
        ]
      ],

      languages: ["LANGUAGES", "Communicating Across Borders"],
      languageLevels: [
        ["German", "C1 · DSH-2"],
        ["English", "Native"],
        ["French", "Native"]
      ],
      contact: [
        "CONTACT",
        "New Perspectives.<br><span>New Opportunities.</span>",
        "I welcome interesting connections and new professional opportunities.",
        ["Email ↗", "LinkedIn ↗", "GitHub ↗"]
      ],
      footer: [
        "© 2026 Monica Gloria · Portfolio",
        "Computer Science · Technology · Software"
      ],
      switchLabel: "Auf Deutsch wechseln"
    }
  };

  function setText(selector, value) {
    const el = document.querySelector(selector);
    if (el) el.textContent = value;
  }

  function setHTML(selector, value) {
    const el = document.querySelector(selector);
    if (el) el.innerHTML = value;
  }

  function applyLanguage(lang) {
    const t = translations[lang];
    document.documentElement.lang = lang;

    document.querySelectorAll(".navbar nav > a:not(.nav-contact)").forEach((el, i) => {
      if (t.nav[i]) el.textContent = t.nav[i];
    });

    setText(".nav-contact", t.navContact);
    setText(".hero .eyebrow", t.eyebrow);
    setText(".hero-subtitle", t.subtitle);
    setText(".hero-text", t.intro);

    document.querySelectorAll(".hero-buttons a").forEach((el, i) => {
      if (t.heroButtons[i]) el.textContent = t.heroButtons[i];
    });

    const info = document.querySelectorAll(".hero-info span");
    if (info[0]) {
      const dot = info[0].querySelector("i");
      info[0].textContent = "";
      if (dot) info[0].appendChild(dot);
      info[0].append(" " + t.heroInfo[0]);
    }
    if (info[1]) info[1].textContent = t.heroInfo[1];

    // Professional profile card
    setText(".visual-label", t.profile);

    document.querySelectorAll(".code-line").forEach((el, i) => {
      const number = el.querySelector("span");
      el.textContent = "";
      if (number) el.appendChild(number);
      el.append(" " + t.profileItems[i]);
    });

    setText(".visual-footer", t.profileFooter);

    // Blue intro strip
    document.querySelectorAll(".intro-strip span").forEach((el, i) => {
      if (t.introStrip[i]) el.textContent = t.introStrip[i];
    });

    const sections = [
      ["#berufserfahrung", t.sectionExperience],
      ["#ausbildung", t.sectionEducation],
      ["#kenntnisse", t.sectionSkills],
      ["#projekte", t.sectionProjects]
    ];

    sections.forEach(([selector, arr]) => {
      const heading = document.querySelector(selector + " .section-heading");
      if (!heading) return;

      const p = heading.querySelector(".eyebrow");
      const h = heading.querySelector("h2");
      const desc = heading.querySelector("p:last-child");

      if (p) p.textContent = arr[0];
      if (h) h.textContent = arr[1];
      if (desc) desc.textContent = arr[2];
    });

    document.querySelectorAll("#berufserfahrung .timeline-item").forEach((item, i) => {
      const data = t.experience[i];
      if (!data) return;

      const h = item.querySelector("h3");
      const inst = item.querySelector(".institution");
      const desc = item.querySelector("div p:last-child");

      if (h) h.textContent = data[0];
      if (inst) inst.textContent = data[1];
      if (desc) desc.textContent = data[2];
    });

    document.querySelectorAll("#ausbildung .timeline-item").forEach((item, i) => {
      const data = t.education[i];
      if (!data) return;

      const h = item.querySelector("h3");
      const inst = item.querySelector(".institution");
      const desc = item.querySelector("div p:last-child");

      if (h) h.textContent = data[0];
      if (inst) inst.textContent = data[1];
      if (desc) desc.textContent = data[2];
    });

    document.querySelectorAll(".skill-card").forEach((item, i) => {
      const data = t.skills[i];
      if (!data) return;

      const h = item.querySelector("h3");
      const p = item.querySelector("p");

      if (h) h.textContent = data[0];
      if (p) p.textContent = data[1];
    });

    document.querySelectorAll(".project-card").forEach((item, i) => {
      const data = t.project[i];
      if (!data) return;

      const type = item.querySelector(".project-type");
      const h = item.querySelector("h3");
      const p = item.querySelector("p");
      const link = item.querySelector(".project-link");

      if (type) type.textContent = data[0];
      if (h) h.textContent = data[1];
      if (p) p.textContent = data[2];
      if (link) link.textContent = data[3];
    });

    const langHead = document.querySelector(".languages-section .section-heading");
    if (langHead) {
      const p = langHead.querySelector(".eyebrow");
      const h = langHead.querySelector("h2");
      if (p) p.textContent = t.languages[0];
      if (h) h.textContent = t.languages[1];
    }

    document.querySelectorAll(".language-list > div").forEach((el, i) => {
      const data = t.languageLevels[i];
      if (!data) return;

      const s = el.querySelector("span");
      const b = el.querySelector("strong");

      if (s) s.textContent = data[0];
      if (b) b.textContent = data[1];
    });

    setText(".contact-section .eyebrow", t.contact[0]);
    setHTML(".contact-section h2", t.contact[1]);
    setText(".contact-section > p:not(.eyebrow)", t.contact[2]);

    document.querySelectorAll(".contact-links a").forEach((a, i) => {
      if (t.contact[3][i]) a.textContent = t.contact[3][i];
    });

    const footer = document.querySelectorAll("footer p");
    if (footer[0]) footer[0].textContent = t.footer[0];
    if (footer[1]) footer[1].textContent = t.footer[1];

    toggle.textContent = lang === "de" ? "EN" : "DE";
    toggle.setAttribute("aria-label", t.switchLabel);
    toggle.title = t.switchLabel;

    localStorage.setItem("portfolio-language", lang);
  }

  toggle.addEventListener("click", () => {
    const current = document.documentElement.lang === "en" ? "en" : "de";
    applyLanguage(current === "de" ? "en" : "de");
  });

  const saved = localStorage.getItem("portfolio-language");
  applyLanguage(saved === "en" ? "en" : "de");
})();
