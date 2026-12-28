# Avvia l'app nel telefono simulato e salva schermate e registro.
mkdir -p prove/uscita; A=app.talitha.medicaleducation
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
adb shell settings put global hide_error_dialogs 1; adb shell am force-stop com.google.android.apps.nexuslauncher
adb logcat -c; adb shell am start -W -n $A/.MainActivity; T=$(date +%s)
f(){ while [ $(( $(date +%s) - T )) -lt $1 ]; do sleep 1; done; adb exec-out screencap -p > prove/uscita/$2.png; }
sleep 5; adb shell am force-stop com.google.android.apps.nexuslauncher; f 28 1-avvio; f 42 2-home; f 78 3-atlante; f 92 4-esercizi; f 138 5-quiz; f 172 6-tc; f 186 7-info; f 198 8-esito
adb shell input keyevent 4; sleep 4; adb exec-out screencap -p > prove/uscita/9-indietro.png
adb logcat -d | grep -iE "$A|chromium|Capacitor|AndroidRuntime|FATAL" | tail -300 > prove/uscita/registro.txt
grep -iE "console|PROVA|errori|FATAL" prove/uscita/registro.txt | tail -40
adb shell pidof $A || { echo "L'app si è chiusa"; exit 1; }
if grep -q "FATAL EXCEPTION" prove/uscita/registro.txt; then exit 1; fi
