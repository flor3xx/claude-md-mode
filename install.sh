#!/usr/bin/env bash
# Installa claude-md-mode in ~/.claude (o $CLAUDE_CONFIG_DIR). Rieseguibile: non duplica nulla.
set -euo pipefail
DIR="$(cd "$(dirname "$0")" && pwd)"
CFG="${CLAUDE_CONFIG_DIR:-$HOME/.claude}"
HOOK="$CFG/hooks/claude-md-mode/claude-md-mode.js"

command -v node >/dev/null || { echo "Serve Node.js nel PATH" >&2; exit 1; }

mkdir -p "$(dirname "$HOOK")"
cp "$DIR/claude-md-mode.js" "$HOOK"

# 1. Registra l'hook SessionStart in settings.json (backup prima)
SETTINGS="$CFG/settings.json"
[ -f "$SETTINGS" ] || echo '{}' > "$SETTINGS"
cp "$SETTINGS" "$SETTINGS.bak-claude-md-mode"
HOOK="$HOOK" SETTINGS="$SETTINGS" node -e '
const fs = require("fs");
const p = process.env.SETTINGS, cmd = "node " + JSON.stringify(process.env.HOOK);
const s = JSON.parse(fs.readFileSync(p, "utf8"));
s.hooks ??= {};
for (const [ev, extra, matcher] of [["SessionStart", "", "startup|resume|clear|compact"], ["UserPromptSubmit", " --prompt", undefined]]) {
  s.hooks[ev] ??= [];
  if (JSON.stringify(s.hooks[ev]).includes("claude-md-mode.js")) continue;
  s.hooks[ev].push({ ...(matcher && { matcher }),
    hooks: [{ type: "command", command: cmd + extra, timeout: 10, statusMessage: "Loading CLAUDE.md mode..." }] });
}
fs.writeFileSync(p, JSON.stringify(s, null, 2) + "\n");'

# 2. Mette la sezione in testa al CLAUDE.md globale (fallback dove gli hook non girano)
MD="$CFG/CLAUDE.md"
touch "$MD"
if ! grep -q "CLAUDE-MD MODE" "$MD"; then
  cp "$MD" "$MD.bak-claude-md-mode"
  { cat "$DIR/claude-md-section.md"; echo; cat "$MD.bak-claude-md-mode"; } > "$MD"
fi

echo "claude-md-mode installato. Parte dalla prossima sessione di Claude Code."
