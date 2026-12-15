#!/usr/bin/env node
// claude-md-mode — hook SessionStart + UserPromptSubmit.
// Al primo messaggio di ogni sessione fa chiedere all'utente se il CLAUDE.md globale è VINCOLANTE o SOLO LETTURA.
// Uso: `node claude-md-mode.js` (SessionStart) e `node claude-md-mode.js --prompt` (UserPromptSubmit).
// Override: variabile d'ambiente CLAUDE_MD_MODE = vincolante | lettura | auto (default auto = chiedi).

const fs = require('fs');
const path = require('path');
const os = require('os');

const alias = { strict: 'vincolante', vincolante: 'vincolante', read: 'lettura', lettura: 'lettura', auto: 'auto' };
const forced = alias[(process.env.CLAUDE_MD_MODE || 'auto').toLowerCase().trim()] || 'auto';
const LABEL = { vincolante: 'VINCOLANTI', lettura: 'SOLO LETTURA' };

const DEFS = `Modalità del CLAUDE.md globale (~/.claude/CLAUDE.md):
- VINCOLANTE: ogni regola è obbligatoria, alla lettera (piano iniziale, plan/grilling, orchestrazione Orchestratore→Sonnet→Haiku, skill specializzate).
- SOLO LETTURA: le regole sono contesto e linee guida; le procedure (piano iniziale, grilling, deleghe) solo se servono al compito.
L'utente può cambiarla in ogni momento scrivendo "regole: vincolante", "regole: lettura" o "regole: auto" (auto = richiedi la scelta).`;

const out = (event, text) => process.stdout.write(JSON.stringify({
  hookSpecificOutput: { hookEventName: event, additionalContext: text },
}));

if (!process.argv.includes('--prompt')) {
  // SessionStart: solo le definizioni; la domanda parte al primo messaggio.
  out('SessionStart', `CLAUDE-MD MODE attiva. ${forced === 'auto'
    ? 'Al primo messaggio dell\'utente riceverai l\'istruzione di chiedergli la modalità.'
    : `Modalità forzata da CLAUDE_MD_MODE: ${LABEL[forced]}.`}\n${DEFS}`);
  process.exit(0);
}

// UserPromptSubmit
let input = {};
try { input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}'); } catch { /* input illeggibile: trattalo come primo messaggio */ }
const prompt = String(input.prompt || '');
const sid = String(input.session_id || 'nosession').replace(/[^\w-]/g, '');
const dir = path.join(process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude'), '.claude-md-mode');
const marker = path.join(dir, sid);
fs.mkdirSync(dir, { recursive: true });

const cmd = prompt.match(/regole\s*:\s*(vincolante|lettura|auto|strict|read)\b/i);
if (cmd) {
  const m = alias[cmd[1].toLowerCase()];
  if (m === 'auto') { try { fs.unlinkSync(marker); } catch {} }
  else {
    fs.writeFileSync(marker, m);
    out('UserPromptSubmit', `CLAUDE-MD MODE: l'utente ha scelto ${LABEL[m]}. Conferma in una riga ("Regole CLAUDE.md: ${LABEL[m]}") e applicala per il resto della sessione.\n${DEFS}`);
    process.exit(0);
  }
}

if (fs.existsSync(marker)) process.exit(0); // già decisa in questa sessione

if (forced !== 'auto') {
  fs.writeFileSync(marker, forced);
  out('UserPromptSubmit', `CLAUDE-MD MODE: ${LABEL[forced]} (forzata da CLAUDE_MD_MODE). Scrivi come prima riga della risposta "Regole CLAUDE.md: ${LABEL[forced]} — forzato".\n${DEFS}`);
  process.exit(0);
}

fs.writeFileSync(marker, 'asked');
out('UserPromptSubmit', `CLAUDE-MD MODE — OBBLIGATORIO, PRIMA DI QUALSIASI ALTRA AZIONE (prima di plan, skill, Bash, letture di file).
Questo è il primo messaggio della sessione. Chiedi all'utente la modalità del CLAUDE.md globale con lo strumento AskUserQuestion (se è differito, caricalo prima con ToolSearch "select:AskUserQuestion"):
- domanda: "Per questa sessione le regole del CLAUDE.md globale sono vincolanti o solo da leggere?"
- header: "Regole"
- opzioni: "Vincolante" e "Solo lettura"; metti per prima, con "(Recommended)", quella che consigli: Vincolante per progetto/feature/refactor/compito multi-step, Solo lettura per domanda/spiegazione/piccola modifica.
Dopo la risposta scrivi una riga "Regole CLAUDE.md: VINCOLANTI" o "Regole CLAUDE.md: SOLO LETTURA" e poi fai la richiesta dell'utente in quella modalità.
Se AskUserQuestion non esiste o nessuno può rispondere (sessione non interattiva), scegli tu con lo stesso criterio e scrivi come prima riga "Regole CLAUDE.md: <scelta> — <motivo>".
${DEFS}`);
