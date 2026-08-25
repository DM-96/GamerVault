# 🎮 Game Tracker / Libreria Videogiochi

Un'applicazione Web **Full-Stack** che permette agli utenti di registrare, gestire e tracciare la propria collezione di videogiochi (stato di completamento, ore giocate, voto personale e note). 

L'applicazione si integra facoltativamente con l'API esterna di **RAWG** per cercare qualsiasi gioco dal loro database, o utilizza una lista di fallback salvata su database MySQL locale.

---

## 🚀 Caratteristiche Principali

- **Autenticazione Utente**: Registrazione e Login protetti tramite JWT (JSON Web Token) e hashing delle password (`bcrypt`).
- **Gestione Libreria Personale**: Aggiungi, modifica e rimuovi giochi dalla tua libreria personale.
- **Tracciamento Avanzato**: Inserisci ore giocate, valutazione (1-10), piattaforma, stato del gioco (*In corso, Completato, In pausa, Abbandonato*) e note personalizzate.
- **Integrazione API RAWG**: Ricerca istantanea di migliaia di giochi tramite l'API pubblica di RAWG.
- **Design Responsive**: Interfaccia moderna curata nei dettagli con **Tailwind CSS**.

---

## 🛠️ Tecnologie Utilizzate

### **Frontend**
- **React.js** (con Vite)
- **Tailwind CSS**
- **React Router** / Context API

### **Backend**
- **Node.js** & **Express.js**
- **MySQL** (Database Relazionale)
- **JSON Web Token (JWT)** & **Bcrypt** per la sicurezza

---

## 🕹️ Funzionamento dell'Applicazione

Il flusso di utilizzo dell'applicazione è studiato per essere semplice e immediato:

1. **Autenticazione**: 
   Al primo accesso, l'utente deve creare un account tramite la pagina di Registrazione. Una volta effettuato il Login, il sistema genera un token JWT che manterrà l'utente connesso in modo sicuro.

2. **La Dashboard (Libreria Personale)**:
   Dopo il login, l'utente atterra sulla sua libreria personale. Qui può visualizzare tutti i giochi aggiunti in precedenza, filtrarli per stato (es. *In corso, Completato, In pausa*) e consultare a colpo d'occhio i propri voti e le ore giocate.

3. **Aggiungere un Nuovo Gioco**:
   Cliccando sul pulsante "Aggiungi Gioco", si apre un form di ricerca:
   - Se è configurata la chiave API di RAWG, l'app cerca i titoli in tempo reale nel database globale.
   - Se l'API non è disponibile o la ricerca fallisce, l'app passa automaticamente in modalità *fallback*, cercando tra i titoli pre-caricati nel database locale (MySQL).
   Una volta selezionato il gioco, l'utente può inserire i propri dettagli personali (piattaforma, voto, ore, note) e salvarlo.

4. **Gestione e Aggiornamento**:
   Ogni gioco nella libreria ha un proprio pannello di gestione. L'utente può aggiornare in qualsiasi momento le ore di gioco (ad esempio dopo una sessione su console), cambiare lo stato (da *In corso* a *Completato*), modificare le note personali o rimuovere definitivamente il titolo dalla propria lista.


## 📁 Struttura del Progetto

```text
├── client/           # App React (Frontend)
├── server/           # Server Express & API (Backend)
│   ├── config/       # Configurazione Database MySQL
│   ├── routes/       # Rotte API (Auth, Library, Games)
│   └── migrations/   # Script SQL per il database
└── README.md

