// Ovdje uredi svoje projekte. Svaki projekt mora imati jedinstven "id".
// Ove projekte vide samo prijavljeni korisnici.

export const projects = [
  {
    id: "web-portfolio",
    title: "Lični portfolio",
    category: "Web",
    year: 2026,
    description: "Web stranica s prijavom putem Google računa, napravljena u HTML-u, CSS-u i JavaScriptu uz Firebase Authentication.",
    tech: ["HTML", "CSS", "JavaScript", "Firebase"],
    link: "" // npr. "https://github.com/tvoj-username/naziv-repoa"
  },
  {
    id: "todo-lista",
    title: "To-Do lista",
    category: "Web",
    year: 2026,
    description: "Jednostavna aplikacija za dodavanje, brisanje i označavanje zadataka.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: ""
  },
  {
    id: "kalkulator",
    title: "Školski kalkulator",
    category: "Python",
    year: 2025,
    description: "Konzolni kalkulator s osnovnim i naprednim operacijama, urađen za nastavu programiranja.",
    tech: ["Python"],
    link: ""
  },
  {
    id: "igra-pogadjanja",
    title: "Igra pogađanja broja",
    category: "Python",
    year: 2025,
    description: "Igra u kojoj računar zamisli broj, a igrač ga pogađa uz naznake veće ili manje.",
    tech: ["Python"],
    link: ""
  },
  {
    id: "logo-dizajn",
    title: "Logo za školski klub",
    category: "Dizajn",
    year: 2025,
    description: "Vektorski logo i paleta boja izrađeni za školsku sekciju.",
    tech: ["Figma"],
    link: ""
  }
];
