#!/usr/bin/env bash
# Prepara una copia dell'Atelier (con /exec/ e /breve/) da caricare su Awesome (Adobe),
# per le reti che bloccano *.github.io via DNS, AdobeCorp compresa. Stesso schema di
# `awesome-pack.sh` per Intesa (25 nov 2026).
#
#   bash scripts/awesome-pack-atelier.sh [sottodominio]             # solo lo zip
#   bash scripts/awesome-pack-atelier.sh --pubblica                 # zip + upload su Awesome
#
# --pubblica (15 dic 2026): carica la build su experience-factory.entapp.adproto.com
# con la CLI di Awesome (`adt`, in ~/.local/bin), in modalità replace, e aspetta la
# pubblicazione. Serve la VPN e il login della CLI (`adt login`, una volta).
# Perché non GitHub: l'app GitHub di Awesome non si autorizza su questo repo
# personale (GitHub risponde 404), e un token Awesome nei secret di un repo
# pubblico darebbe poteri su tutta la piattaforma. Il token resta su questo Mac.
#
# Che cosa esce, e perché:
# - build alla RADICE del dominio (base '/'), come serve Awesome;
# - nessuna chiave Supabase: la telemetria del deck è fail-closed e tace, e nessun
#   dato esce verso un servizio non approvato;
# - gli analytics che Awesome inietta si spengono con `adtechAnalyticsConfig`;
# - il link da dare è `/exec/`: un telefono viene portato su `/breve/`.
# Lo zip finisce in docs/Factory/awesome/ (git-ignorato).
set -euo pipefail
cd "$(dirname "$0")/.."

PUBBLICA=0
if [ "${1:-}" = "--pubblica" ]; then PUBBLICA=1; shift; fi
SUB="${1:-experience-factory}"
# L'app su Awesome che serve experience-factory.entapp.adproto.com.
DEPLOYMENT_ID="89009281-5e50-45df-a487-0e54d9c268ef"
APP=apps/atelier
OUT=dist-awesome
DEST=docs/Factory/awesome
ZIP="$DEST/$SUB.zip"

PUBLIC_SUPABASE_URL= PUBLIC_SUPABASE_ANON_KEY= \
EDF_SITE="https://$SUB.entapp.adproto.com" EDF_BASE=/ EDF_OUT="./$OUT" \
  pnpm --filter atelier exec astro build >/dev/null

D="$APP/$OUT"
if grep -rlq "supabase.co" "$D"; then echo "✗ la build chiama ancora Supabase"; exit 1; fi
if grep -rl "experience-design-factory/atelier/" "$D" --include=*.html | head -1 | grep -q .; then
  echo "✗ percorsi rimasti sul vecchio base:"; grep -rlo "experience-design-factory/atelier/[a-z-]*" "$D" --include=*.html | head; exit 1
fi
for f in index.html exec/index.html breve/index.html; do [ -f "$D/$f" ] || { echo "✗ manca $f"; exit 1; }; done
grep -q 'location.replace("/breve/")' "$D/exec/index.html" || { echo "✗ il rinvio del telefono non punta a /breve/"; exit 1; }

SPEGNI='<script>window.adtechAnalyticsConfig={autoPageviews:false};</script>'
find "$D" -name '*.html' -print0 | xargs -0 perl -0pi -e "s|<head>|<head>$SPEGNI|i unless /adtechAnalyticsConfig/"
[ "$(grep -rL adtechAnalyticsConfig "$D" --include='*.html' | wc -l | tr -d ' ')" = 0 ] || { echo "✗ config analytics mancante in qualche pagina"; exit 1; }

mkdir -p "$DEST"; rm -f "$ZIP"
(cd "$D" && zip -qr "$OLDPWD/$ZIP" .)
echo "✓ $ZIP  ($(du -h "$ZIP" | cut -f1), $(find "$D" -name '*.html' | wc -l | tr -d ' ') pagine)"
echo "  link da dare: https://$SUB.entapp.adproto.com/exec/"
echo "  anteprima locale: npx serve $D"

if [ "$PUBBLICA" = 1 ]; then
  ADT="${ADT:-$HOME/.local/bin/adt}"
  [ -x "$ADT" ] || { echo "✗ manca la CLI di Awesome: curl -fsSL https://releases.adt.corp.adobe.com/cli/install.sh | sh"; exit 1; }
  "$ADT" whoami >/dev/null 2>&1 || { echo "✗ CLI non collegata (o VPN spenta): lancia «$ADT login»"; exit 1; }
  "$ADT" deployments upload "$DEPLOYMENT_ID" "$D" --publish-mode replace --wait --timeout 900
  echo "✓ pubblicato: https://$SUB.entapp.adproto.com/exec/"
fi
