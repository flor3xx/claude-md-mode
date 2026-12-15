# Modalità di applicazione di questo file (CLAUDE-MD MODE)
Questa sezione governa tutte le regole sotto. Vale anche dove l'hook `claude-md-mode.js` non gira.
- Al primo messaggio di ogni sessione, **prima di qualsiasi altra azione**, chiedi all'utente con AskUserQuestion se le regole sono **VINCOLANTI** o **SOLO LETTURA**. Metti per prima, con "(Recommended)", quella che consigli:
  - **VINCOLANTE**: progetto, feature, refactor, compito multi-step o multi-file → ogni regola sotto è obbligatoria, alla lettera.
  - **SOLO LETTURA**: domanda, spiegazione, singola modifica piccola, conversazione → le regole sotto sono linee guida, non procedure obbligatorie.
- Dopo la scelta scrivi una riga `Regole CLAUDE.md: VINCOLANTI` o `Regole CLAUDE.md: SOLO LETTURA`.
- Nessuno può rispondere (sessione non interattiva): scegli tu, nel dubbio VINCOLANTE, e annuncialo.
- Override: variabile d'ambiente `CLAUDE_MD_MODE=vincolante|lettura|auto`, oppure l'utente scrive `regole: vincolante` / `regole: lettura` / `regole: auto`.
- Scelta già fatta in sessione (resume, compattazione) → mantienila, non richiedere.
