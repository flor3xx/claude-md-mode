# claude-md-mode

Mode per Claude Code: al primo messaggio di ogni sessione Claude ti chiede, con due bottoni, se il `CLAUDE.md` globale è **VINCOLANTE** (ogni regola obbligatoria, alla lettera) o **SOLO LETTURA** (regole come linee guida). Il bottone consigliato è in cima:

- **VINCOLANTE** consigliato per progetto, feature, refactor, compito multi-step o multi-file.
- **SOLO LETTURA** consigliato per domanda, spiegazione, piccola modifica, conversazione.

La domanda arriva una sola volta per sessione. In sessioni non interattive Claude sceglie da solo e lo annuncia.

## Installazione

```bash
git clone https://github.com/flor3xx/claude-md-mode.git
cd claude-md-mode && ./install.sh
```

Richiede Node.js. Lo script:
1. copia l'hook in `~/.claude/hooks/claude-md-mode/`;
2. aggiunge due hook (`SessionStart` e `UserPromptSubmit`) in `~/.claude/settings.json` (backup in `settings.json.bak-claude-md-mode`);
3. mette la sezione `claude-md-section.md` in testa a `~/.claude/CLAUDE.md` (backup in `CLAUDE.md.bak-claude-md-mode`), così la regola vale anche dove gli hook non girano.

Rieseguirlo non duplica nulla. Rispetta `CLAUDE_CONFIG_DIR`.

## Forzare la modalità

- In chat, in qualsiasi momento: `regole: vincolante`, `regole: lettura`, `regole: auto`.
- Variabile d'ambiente: `export CLAUDE_MD_MODE=vincolante` (o `lettura`, `auto`; accetta anche `strict` e `read`).

## Dove funziona

Claude Code su CLI, app desktop ed estensioni IDE, che leggono `~/.claude`. Non arriva a strumenti che non leggono `~/.claude/CLAUDE.md` (es. OpenCode con un proprio `AGENTS.md`) né alle sessioni cloud senza la tua `~/.claude`.

## Disinstallazione

Togli le voci `claude-md-mode.js` da `hooks.SessionStart` e `hooks.UserPromptSubmit` in `~/.claude/settings.json`, la sezione "CLAUDE-MD MODE" da `~/.claude/CLAUDE.md` e le cartelle `~/.claude/hooks/claude-md-mode/` e `~/.claude/.claude-md-mode/` (indicatori per sessione).

## Licenza

MIT
