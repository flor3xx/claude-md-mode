#!/usr/bin/env node
// claude-md-mode — SessionStart hook.
// A ogni avvio sessione fa decidere a Claude se il CLAUDE.md globale è VINCOLANTE o SOLO LETTURA.
// Override: variabile d'ambiente CLAUDE_MD_MODE = vincolante | lettura | auto (default auto).

const raw = (process.env.CLAUDE_MD_MODE || 'auto').toLowerCase().trim();
const alias = { strict: 'vincolante', vincolante: 'vincolante', read: 'lettura', lettura: 'lettura', auto: 'auto' };
const mode = alias[raw] || 'auto';

const common = `
Significato delle due modalità per il file globale ~/.claude/CLAUDE.md:
- VINCOLANTE: ogni regola del CLAUDE.md globale è obbligatoria e va eseguita alla lettera (piano iniziale, plan/grilling, orchestrazione Orchestratore→Sonnet→Haiku, skill specializzate).
- SOLO LETTURA: il CLAUDE.md globale è contesto e preferenze. Lo leggi e lo rispetti come linea guida, ma non sei obbligato a eseguire le procedure (piano iniziale, grilling, deleghe a subagenti) se non servono al compito.

Comandi dell'utente validi in qualsiasi momento della sessione: "regole: vincolante", "regole: lettura", "regole: auto" → cambia modalità e confermalo in una riga.
Se in questa sessione la modalità è già stata decisa (es. dopo compattazione o resume), mantienila.`;

const text = mode === 'auto'
  ? `CLAUDE-MD MODE: auto.
Al primo messaggio dell'utente DECIDI tu la modalità del CLAUDE.md globale per tutta la sessione:
- VINCOLANTE se il lavoro è un progetto, una feature, un refactor o un compito multi-step / multi-file.
- SOLO LETTURA se è una domanda, una spiegazione, una singola modifica piccola o una conversazione.
Nel dubbio scegli VINCOLANTE.
Annuncia la scelta nella prima risposta con una riga: "Regole CLAUDE.md: VINCOLANTI — <motivo>" oppure "Regole CLAUDE.md: SOLO LETTURA — <motivo>".
${common}`
  : `CLAUDE-MD MODE: ${mode === 'vincolante' ? 'VINCOLANTE' : 'SOLO LETTURA'} (forzata da CLAUDE_MD_MODE, non decidere).
Annuncia nella prima risposta: "Regole CLAUDE.md: ${mode === 'vincolante' ? 'VINCOLANTI' : 'SOLO LETTURA'} — forzato".
${common}`;

process.stdout.write(JSON.stringify({
  hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: text },
}));
