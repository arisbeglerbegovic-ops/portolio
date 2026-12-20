# Portfolio s prijavom (Google Sign-In)

3. seminarski rad iz predmeta Softversko inženjerstvo, 4. razred gimnazije (IT smjer).

## Opis projekta

Lični portfolio izrađen u HTML-u, CSS-u i vanilla JavaScriptu. Prijava je riješena putem Firebase Authentication (Google Sign-In). Početna stranica je javna, a projekti su vidljivi samo prijavljenim korisnicima.

Funkcionalnosti:

- Prijava putem Google računa (`signInWithPopup`)
- Prikaz imena, emaila i fotografije prijavljenog korisnika
- Odjava (Sign out)
- Zaštićeni sadržaj: lista projekata i kontakt se prikazuju tek nakon prijave, a pri odjavi se uklanjaju sa stranice
- Filtriranje projekata po kategoriji
- Označavanje omiljenih projekata zvjezdicom (spremljeno u pregledniku, zasebno za svakog korisnika)
- Responzivan dizajn za mobilne uređaje
- Opcionalno: Facebook prijava (uključuje se u `app.js` postavkom `ENABLE_FACEBOOK = true`)

## Struktura

```
index.html     struktura stranice
style.css      stilovi i responzivnost
app.js         Firebase Authentication i logika aplikacije
projects.js    podaci o projektima (uređuje se ručno)
firebase.json  postavke za Firebase Hosting
```

## Kako pokrenuti

1. Kloniraj repozitorij:
   ```
   git clone https://github.com/TVOJ-USERNAME/NAZIV-REPOA.git
   ```
2. U Firebase konzoli (https://console.firebase.google.com) kreiraj projekat, uključi Google provider (Authentication → Sign-in method) i dodaj Web aplikaciju.
3. Kopiraj `firebaseConfig` u `app.js`.
4. U Authentication → Settings → Authorized domains dodaj `localhost` i `TVOJ-USERNAME.github.io` (te Firebase domenu ako koristiš Firebase Hosting).
5. Pokreni lokalni server (moduli ne rade otvaranjem fajla dvoklikom):
   ```
   npx serve .
   ```
   ili u VS Code ekstenziju Live Server. Zatim otvori adresu koju server ispiše.

## Live verzija

https://arisbeglerbegovic-ops.github.io/portolio/

## Napomene o sigurnosti

`apiKey` u `firebaseConfig` nije tajna za web aplikacije. Pristup je ograničen autorizovanim domenama u Firebase konzoli. Podaci o korisniku se u stranicu upisuju preko `textContent`, a ne `innerHTML`.

## Autor

Aris Beglerbegovic, 4. razred, IT smjer. Profesor: Admir Demir.
