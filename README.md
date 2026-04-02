# Battistella's Local Library 📚

Applicazione web full-stack per la gestione del catalogo di una biblioteca locale, sviluppata da **Mattia Battistella** seguendo il tutorial ufficiale **[Express/Node.js — Local Library](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/Express_Nodejs/Tutorial_local_library_website)** di **MDN Web Docs** (Mozilla Developer Network), con estensioni e funzionalità aggiuntive implementate autonomamente.

> ⚠️ **Nota:** Il tutorial di riferimento è quello di MDN Web Docs, spesso erroneamente attribuito a W3Schools. Si tratta di una delle guide più complete e autorevoli per imparare lo sviluppo server-side con Node.js ed Express.

---

## Obiettivo

Realizzare un'applicazione web MVC (Model-View-Controller) che permetta di gestire il catalogo di una biblioteca: libri, autori, generi e copie fisiche disponibili. Il progetto nasce come percorso guidato per apprendere i fondamentali dello sviluppo backend con Node.js, Express e MongoDB, con l'aggiunta di funzionalità originali (sistema di voti, upload immagini, commenti) che vanno oltre il tutorial base.

---

## Tecnologie utilizzate

| Tecnologia | Versione | Utilizzo |
|---|---|---|
| **Node.js** | ≥16.15.0 | Runtime JavaScript server-side |
| **Express** | ^4.21.0 | Framework web, routing, middleware |
| **MongoDB Atlas** | — | Database NoSQL cloud-hosted |
| **Mongoose** | ^8.8.3 | ODM per MongoDB, definizione degli schemi |
| **Pug** | ^3.0.3 | Template engine per la generazione delle view HTML |
| **Luxon** | ^3.4.4 | Gestione e formattazione delle date |
| **express-validator** | ^7.1.0 | Validazione e sanitizzazione dei form |
| **express-async-handler** | ^1.2.0 | Gestione degli errori nelle funzioni async |
| **Multer** | ^2.0.0 | Upload di file (immagini di copertina) |
| **Helmet** | ^7.1.0 | Middleware di sicurezza HTTP (header CSP, ecc.) |
| **express-rate-limit** | ^7.3.0 | Rate limiting delle richieste |
| **compression** | ^1.7.4 | Compressione GZIP delle risposte |
| **Morgan** | ^1.10.0 | Logger HTTP per il debug |
| **Nodemon** | ^3.1.10 | Riavvio automatico del server in sviluppo |

---

## Struttura del progetto

Il progetto segue il pattern **MVC** (Model-View-Controller) proposto dal tutorial MDN:

```
library-main/
│
├── app.js                        # Entry point: configurazione Express, middleware, routing
├── bin/www                       # Script di avvio del server HTTP
├── package.json                  # Dipendenze e script npm
├── populatedb.js                 # Script per popolare il database con dati di esempio
│
├── models/                       # M — Modelli Mongoose (schema del database)
│   ├── book.js                   # Schema Libro (titolo, autore, ISBN, generi, voti, immagine)
│   ├── author.js                 # Schema Autore (nome, date di nascita/morte)
│   ├── genre.js                  # Schema Genere (nome)
│   └── bookinstance.js           # Schema Copia (libro, edizione, stato, data restituzione)
│
├── controllers/                  # C — Controller (logica applicativa)
│   ├── bookController.js         # CRUD libri + sistema di voti
│   ├── authorController.js       # CRUD autori
│   ├── genreController.js        # CRUD generi
│   └── bookinstanceController.js # CRUD copie fisiche
│
├── routes/                       # Definizione delle URL e associazione ai controller
│   ├── catalog.js                # Tutte le rotte del catalogo (/catalog/...)
│   ├── index.js                  # Rotta home (/)
│   └── users.js                  # Rotta utenti (placeholder)
│
├── views/                        # V — View Pug (template HTML)
│   ├── layout.pug                # Layout base condiviso da tutte le pagine
│   ├── index.pug                 # Homepage con conteggi
│   ├── book_list.pug             # Lista libri
│   ├── book_detail.pug           # Dettaglio libro + form voto
│   ├── book_form.pug             # Form creazione/modifica libro
│   ├── book_delete.pug           # Pagina eliminazione libro
│   ├── author_*.pug              # View per autori
│   ├── genre_*.pug               # View per generi
│   ├── bookinstance_*.pug        # View per le copie fisiche
│   └── error.pug                 # Pagina di errore
│
└── public/
    └── stylesheets/style.css     # Foglio di stile
```

---

## Struttura del database (MongoDB)

Il database `local_library` è ospitato su **MongoDB Atlas** e organizzato in quattro collezioni:

### `books`
Documento principale del catalogo. Campi principali:
- `title` — titolo del libro
- `author` — riferimento (`ObjectId`) all'autore
- `summary` — sinossi
- `isbn` — codice ISBN
- `genre` — array di riferimenti ai generi
- `comment` — commento redazionale *(aggiunta autonoma)*
- `image` — immagine di copertina in formato binario Buffer *(aggiunta autonoma)*
- `ratings` — array di voti numerici (1–5) *(aggiunta autonoma)*

### `authors`
- `first_name`, `family_name` — nome e cognome
- `date_of_birth`, `date_of_death` — date formattate tramite Luxon
- **Virtual fields**: `name` (nome completo), `url`, `lifespan`

### `genres`
- `name` — nome del genere (min 3, max 100 caratteri)

### `bookinstances`
Rappresenta una copia fisica specifica di un libro:
- `book` — riferimento al libro
- `imprint` — editore/edizione
- `status` — stato: `Available`, `Maintenance`, `Loaned`, `Reserved`
- `due_back` — data prevista di restituzione

---

## Funzionalità implementate

### Da tutorial MDN
- Visualizzazione homepage con conteggio aggregato di libri, copie, autori e generi (query in parallelo con `Promise.all`)
- Liste e pagine di dettaglio per tutte le entità (libri, autori, generi, copie)
- Creazione, modifica ed eliminazione di tutte le entità tramite form con validazione server-side (`express-validator`)
- Gestione delle dipendenze tra entità (es. impossibilità di eliminare un autore se ha libri associati)
- Template engine **Pug** con layout condiviso e blocchi `content`
- Gestione degli errori 404 e 500
- Configurazione per il deployment in produzione (Helmet, compression, rate limiting)

### Estensioni originali di Mattia Battistella
- **Sistema di voti** (1–5 stelle): ogni libro può ricevere voti dagli utenti; la media viene calcolata e mostrata nella lista e nel dettaglio
- **Upload immagine di copertina**: integrazione di **Multer** per salvare l'immagine in memoria e archiviarla come Buffer binario nel documento MongoDB, con rendering inline nel browser
- **Campo commento**: nota redazionale aggiuntiva associata a ogni libro

---

## Il tutorial MDN — cosa si impara

Il tutorial MDN "Local Library" copre: l'uso dell'Express Application Generator per creare un'applicazione scheletro, l'avvio del server Node, l'integrazione con un database, la creazione di route per gestire le richieste, l'uso di template per il rendering HTML, la gestione dei form e il deployment in produzione.

Il tutorial è suddiviso in 7 parti progressive:
1. Introduzione e panoramica del progetto
2. Creazione del progetto scheletro con Express Generator
3. Uso del database con Mongoose
4. Route e controller
5. Visualizzazione dei dati
6. Gestione dei form (CRUD completo)
7. Deployment in produzione

---

## Come avviare il progetto

**Prerequisiti:** Node.js ≥16.15.0, account MongoDB Atlas (o istanza locale)

```bash
# 1. Installare le dipendenze
npm install

# 2. (Opzionale) Popolare il database con dati di esempio
node populatedb <MONGODB_URI>

# 3. Avviare il server in modalità sviluppo
npm run devstart
# oppure con debug esteso:
npm run serverstart
```

Aprire il browser su `http://localhost:3000/catalog`

Il progetto utilizza di default un database **MongoDB Atlas** già configurato nella variabile `dev_db_url` in `app.js`. Per usare il proprio database, impostare la variabile d'ambiente:

```bash
MONGODB_URI="mongodb+srv://..." npm run devstart
```

---

## Note di sviluppo

- Il progetto è stato sviluppato da Mattia Battistella seguendo passo per passo il tutorial di MDN Web Docs come esercizio per apprendere lo sviluppo backend con Node.js durante il percorso di studi in informatica.
- Le funzionalità di upload immagini, sistema di voti e commenti sono state progettate e implementate in autonomia, estendendo il modello base proposto dal tutorial con nuovi campi nello schema Mongoose, nuove route e nuovi blocchi nelle view Pug.
- L'architettura MVC applicata separa nettamente la logica di business (controller), la struttura dei dati (model) e la presentazione (view), secondo le best practice dello sviluppo web moderno.
