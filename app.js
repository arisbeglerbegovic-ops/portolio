import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  FacebookAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js";
import { projects } from "./projects.js";

/* ------------------------------------------------------------------
   1) FIREBASE KONFIGURACIJA
   Zamijeni vrijednosti svojim iz Firebase konzole:
   Project settings → General → Your apps → Web app → SDK setup and configuration.
   apiKey nije tajna za web aplikacije.
------------------------------------------------------------------- */
const firebaseConfig = {
  apiKey: "OVDJE_UPISI_API_KEY",
  authDomain: "TVOJ-PROJEKT.firebaseapp.com",
  projectId: "TVOJ-PROJEKT",
  storageBucket: "TVOJ-PROJEKT.appspot.com",
  messagingSenderId: "OVDJE_UPISI_SENDER_ID",
  appId: "OVDJE_UPISI_APP_ID"
};

// Promijeni u true tek kad u Firebase konzoli uključiš Facebook provider.
const ENABLE_FACEBOOK = false;

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const facebookProvider = new FacebookAuthProvider();

/* ------------------------------------------------------------------
   2) ELEMENTI STRANICE
------------------------------------------------------------------- */
const gate = document.getElementById("gate");
const portfolio = document.getElementById("portfolio");
const userBox = document.getElementById("user-box");
const userPhoto = document.getElementById("user-photo");
const userName = document.getElementById("user-name");
const userEmail = document.getElementById("user-email");
const welcome = document.getElementById("welcome");
const googleBtn = document.getElementById("google-btn");
const facebookBtn = document.getElementById("facebook-btn");
const logoutBtn = document.getElementById("logout-btn");
const authError = document.getElementById("auth-error");
const filtersEl = document.getElementById("filters");
const projectsEl = document.getElementById("projects");

const ALL = "Svi";
const FAVORITES = "Omiljeni";

let currentUser = null;
let activeFilter = ALL;
let favorites = new Set();

/* ------------------------------------------------------------------
   3) PRIJAVA I ODJAVA
------------------------------------------------------------------- */
const errorMessages = {
  "auth/unauthorized-domain":
    "Ova domena nije dodana u Firebase (Authentication → Settings → Authorized domains).",
  "auth/popup-blocked":
    "Preglednik je blokirao prozor za prijavu. Dozvoli skočne prozore i pokušaj ponovo.",
  "auth/operation-not-allowed":
    "Ovaj način prijave nije uključen u Firebase konzoli.",
  "auth/account-exists-with-different-credential":
    "Račun s ovim emailom već postoji kod drugog načina prijave. Probaj Google prijavu.",
  "auth/network-request-failed":
    "Nema internet veze. Provjeri vezu i pokušaj ponovo."
};

function showError(message) {
  authError.textContent = message;
  authError.hidden = false;
}

function clearError() {
  authError.textContent = "";
  authError.hidden = true;
}

async function signIn(provider) {
  clearError();
  try {
    await signInWithPopup(auth, provider);
  } catch (err) {
    // Korisnik je sam zatvorio prozor: nije greška koju treba prikazati.
    if (err.code === "auth/popup-closed-by-user" || err.code === "auth/cancelled-popup-request") {
      return;
    }
    console.error(err);
    showError(errorMessages[err.code] || "Prijava nije uspjela. Pokušaj ponovo.");
  }
}

googleBtn.addEventListener("click", () => signIn(googleProvider));
facebookBtn.addEventListener("click", () => signIn(facebookProvider));
logoutBtn.addEventListener("click", () => signOut(auth));

facebookBtn.hidden = !ENABLE_FACEBOOK;

/* ------------------------------------------------------------------
   4) OMILJENI PROJEKTI (spremaju se u pregledniku, zasebno za svakog korisnika)
------------------------------------------------------------------- */
function favoritesKey(uid) {
  return `portfolio-favorites-${uid}`;
}

function loadFavorites(uid) {
  try {
    const raw = localStorage.getItem(favoritesKey(uid));
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function saveFavorites() {
  if (!currentUser) return;
  try {
    localStorage.setItem(favoritesKey(currentUser.uid), JSON.stringify([...favorites]));
  } catch {
    // Ako je localStorage nedostupan, omiljeni vrijede samo dok je stranica otvorena.
  }
}

function toggleFavorite(id) {
  if (favorites.has(id)) {
    favorites.delete(id);
  } else {
    favorites.add(id);
  }
  saveFavorites();
  renderProjects();
}

/* ------------------------------------------------------------------
   5) PRIKAZ PROJEKATA
------------------------------------------------------------------- */
function renderFilters() {
  const categories = [ALL, FAVORITES, ...new Set(projects.map((p) => p.category))];
  filtersEl.replaceChildren();

  for (const name of categories) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = name;
    chip.setAttribute("aria-pressed", String(name === activeFilter));
    chip.addEventListener("click", () => {
      activeFilter = name;
      renderFilters();
      renderProjects();
    });
    filtersEl.appendChild(chip);
  }
}

function createStarIcon() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "20");
  svg.setAttribute("height", "20");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.8");
  svg.setAttribute("stroke-linejoin", "round");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", "M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8L3.5 9.7l5.9-.9L12 3.5z");
  svg.appendChild(path);
  return svg;
}

function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project";

  const head = document.createElement("div");
  head.className = "project-head";

  const titleWrap = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = project.title;
  const meta = document.createElement("p");
  meta.className = "project-meta";
  meta.textContent = `${project.category}, ${project.year}`;
  titleWrap.append(title, meta);

  const isFavorite = favorites.has(project.id);
  const star = document.createElement("button");
  star.type = "button";
  star.className = "star";
  star.setAttribute("aria-pressed", String(isFavorite));
  star.setAttribute(
    "aria-label",
    isFavorite ? `Ukloni ${project.title} iz omiljenih` : `Dodaj ${project.title} u omiljene`
  );
  star.appendChild(createStarIcon());
  star.addEventListener("click", () => toggleFavorite(project.id));

  head.append(titleWrap, star);

  const description = document.createElement("p");
  description.textContent = project.description;

  card.append(head, description);

  if (project.link) {
    const link = document.createElement("a");
    link.href = project.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Pogledaj projekt";
    card.appendChild(link);
  }

  const tech = document.createElement("ul");
  tech.className = "tech";
  for (const t of project.tech) {
    const li = document.createElement("li");
    li.textContent = t;
    tech.appendChild(li);
  }
  card.appendChild(tech);

  return card;
}

function renderProjects() {
  let visible = projects;
  if (activeFilter === FAVORITES) {
    visible = projects.filter((p) => favorites.has(p.id));
  } else if (activeFilter !== ALL) {
    visible = projects.filter((p) => p.category === activeFilter);
  }

  projectsEl.replaceChildren();

  if (visible.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent =
      activeFilter === FAVORITES
        ? "Još nemaš omiljenih projekata. Klikni zvjezdicu na projektu koji ti se sviđa."
        : "Nema projekata u ovoj kategoriji.";
    projectsEl.appendChild(empty);
    return;
  }

  for (const project of visible) {
    projectsEl.appendChild(createProjectCard(project));
  }
}

/* ------------------------------------------------------------------
   6) PRAĆENJE STANJA PRIJAVE
------------------------------------------------------------------- */
onAuthStateChanged(auth, (user) => {
  currentUser = user;

  if (user) {
    // Prikaz podataka o korisniku (textContent, ne innerHTML, radi sigurnosti)
    userName.textContent = user.displayName || "Korisnik";
    userEmail.textContent = user.email || "";
    if (user.photoURL) {
      userPhoto.src = user.photoURL;
      userPhoto.hidden = false;
    } else {
      userPhoto.hidden = true;
    }

    const firstName = (user.displayName || "").split(" ")[0];
    welcome.textContent = firstName ? `Dobro došao/la, ${firstName}` : "Dobro došao/la";

    favorites = loadFavorites(user.uid);
    activeFilter = ALL;
    renderFilters();
    renderProjects();

    userBox.hidden = false;
    gate.hidden = true;
    portfolio.hidden = false;
    clearError();
  } else {
    favorites = new Set();
    userBox.hidden = true;
    portfolio.hidden = true;
    gate.hidden = false;
    projectsEl.replaceChildren(); // zaštićeni sadržaj se uklanja iz stranice pri odjavi
  }
});
