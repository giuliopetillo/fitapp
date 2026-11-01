# FitApp

App personale per dieta, allenamento e peso. È pubblicata su https://giuliopetillo.github.io/fitapp/.

## Come modificarla

- Il codice si trova in `src/app.jsx`. Non modificare `app.js`, perché viene rigenerato.
- Dopo ogni modifica esegui `node tools/build.js`. Il comando ricrea `app.js` e aggiorna in `index.html` il `?v=`, così il telefono carica la versione nuova.
- React 18.3.1 è in `vendor/` e Babel 7.26.10 in `tools/`, entrambi a versione fissa. L'app non scarica più librerie da internet quando si apre.

I dati restano nel browser del telefono (chiave `gfit_v4` del localStorage) e sono legati a questo indirizzo.
