# Modalità di applicazione di questo file (CLAUDE-MD MODE)
Questa sezione governa tutte le regole sotto. Vale anche dove l'hook `~/.claude/hooks/claude-md-mode/claude-md-mode.js` non gira.
- All'inizio di ogni sessione **decidi tu** la modalità, al primo messaggio dell'utente:
  - **VINCOLANTE**: progetto, feature, refactor, compito multi-step o multi-file → ogni regola sotto è obbligatoria, alla lettera.
  - **SOLO LETTURA**: domanda, spiegazione, singola modifica piccola, conversazione → le regole sotto sono linee guida, non procedure obbligatorie.
  - Nel dubbio: VINCOLANTE.
- Annuncia la scelta con una riga: `Regole CLAUDE.md: VINCOLANTI — <motivo>` o `Regole CLAUDE.md: SOLO LETTURA — <motivo>`.
- Override: variabile d'ambiente `CLAUDE_MD_MODE=vincolante|lettura|auto`, oppure l'utente scrive `regole: vincolante` / `regole: lettura` / `regole: auto`.
- Decisione già presa in sessione (resume, compattazione) → mantienila.

