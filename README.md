# claude-md-mode

Mode per Claude Code: a ogni avvio sessione Claude decide se il `CLAUDE.md` globale è **VINCOLANTE** (ogni regola obbligatoria, alla lettera) o **SOLO LETTURA** (regole come linee guida), e lo annuncia in una riga.

- **VINCOLANTE**: progetto, feature, refactor, compito multi-step o multi-file.
- **SOLO LETTURA**: domanda, spiegazione, piccola modifica, conversazione.
- Nel dubbio: VINCOLANTE.

## Installazione

```bash
git clone https://github.com/flor3xx/claude-md-mode.git
cd claude-md-mode && ./install.sh
```

Richiede Node.js. Lo script:
1. copia l'hook in `~/.claude/hooks/claude-md-mode/`;
2. aggiunge un hook `SessionStart` in `~/.claude/settings.json` (backup in `settings.json.bak-claude-md-mode`);
3. mette la sezione `claude-md-section.md` in testa a `~/.claude/CLAUDE.md` (backup in `CLAUDE.md.bak-claude-md-mode`), così la regola vale anche dove gli hook non girano.

Rieseguirlo non duplica nulla. Rispetta `CLAUDE_CONFIG_DIR`.

## Forzare la modalità

- In chat, in qualsiasi momento: `regole: vincolante`, `regole: lettura`, `regole: auto`.
- Variabile d'ambiente: `export CLAUDE_MD_MODE=vincolante` (o `lettura`, `auto`; accetta anche `strict` e `read`).

## Dove funziona

Claude Code su CLI, app desktop ed estensioni IDE, che leggono `~/.claude`. Non arriva a strumenti che non leggono `~/.claude/CLAUDE.md` (es. OpenCode con un proprio `AGENTS.md`) né alle sessioni cloud senza la tua `~/.claude`.

## Disinstallazione

Togli la voce `claude-md-mode.js` da `hooks.SessionStart` in `~/.claude/settings.json`, la sezione "CLAUDE-MD MODE" da `~/.claude/CLAUDE.md` e la cartella `~/.claude/hooks/claude-md-mode/`.

## Licenza

MIT
