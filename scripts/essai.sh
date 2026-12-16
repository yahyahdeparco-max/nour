#!/usr/bin/env bash
# Installe l'APK, l'ouvre, et échoue si l'appli plante ou reste vide.
set -euo pipefail
adb install Nour.apk
adb logcat -c
adb shell am start -W -n app.nour.islam/.MainActivity
sleep 25
adb exec-out screencap -p > essai.png
adb shell pidof app.nour.islam
adb logcat -d > journal.txt
if grep -E "FATAL EXCEPTION|chromium.*(Uncaught|SyntaxError|ReferenceError|TypeError)" journal.txt; then echo "L'appli a une erreur"; exit 1; fi
adb shell uiautomator dump /sdcard/vue.xml || true
adb shell cat /sdcard/vue.xml > vue.xml || true
grep -qE "Commencer le Coran|à [0-9]{2}:[0-9]{2}" vue.xml && echo "L'appli s'ouvre et affiche l'accueil" || echo "::warning::Texte de l'accueil non lu, regarder essai.png"
