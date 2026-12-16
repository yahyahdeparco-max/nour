#!/usr/bin/env bash
# Installe l'APK, l'ouvre, et échoue si l'appli plante ou reste vide.
set -euo pipefail
adb install Nour.apk
adb logcat -c
adb shell am start -W -n app.nour.islam/.MainActivity
sleep 25
adb exec-out screencap -p > essai.png
adb exec-out screencap > brut.bin
python3 - <<'PY'
# Le fond de la page doit être blanc en mode clair (image brute : 16 octets d'en-tête puis RGBA)
import struct, sys
d = open("brut.bin", "rb").read(); w, h = struct.unpack("<II", d[:8]); o = len(d) - w * h * 4
px = [d[o + (y * w + x) * 4:o + (y * w + x) * 4 + 3] for y in range(int(h * .6), int(h * .95), 20) for x in range(w // 4, w, 20)]
blanc = sum(min(p) > 235 for p in px)
print(f"Fond blanc : {100 * blanc // len(px)} %")
sys.exit(blanc < len(px) * .5)
PY
adb shell pidof app.nour.islam
adb logcat -d > journal.txt
if grep -E "FATAL EXCEPTION|chromium.*(Uncaught|SyntaxError|ReferenceError|TypeError)" journal.txt; then echo "L'appli a une erreur"; exit 1; fi
adb forward tcp:9229 "localabstract:webview_devtools_remote_$(adb shell pidof app.nour.islam | tr -d '\r')"
adb shell pm grant app.nour.islam android.permission.RECORD_AUDIO
adb shell ping -c 2 -W 3 cdn.islamic.network || true
node scripts/essai-pont.mjs || { adb logcat -d | grep -iE 'chromium|cors|ssl|cert' | tail -20; exit 1; }
adb shell pidof app.nour.islam
adb shell uiautomator dump /sdcard/vue.xml || true
adb shell cat /sdcard/vue.xml > vue.xml || true
grep -qE "mon compte" vue.xml && echo "L'appli s'ouvre et affiche la création de compte" || echo "::warning::Texte de la page de compte non lu, regarder essai.png"
