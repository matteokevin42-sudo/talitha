# Avvia l'app nel telefono simulato e salva schermate e registro.
mkdir -p prove/uscita; A=app.talitha.medicaleducation
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
adb logcat -c; adb shell am start -W -n $A/.MainActivity
f(){ adb exec-out screencap -p > prove/uscita/$1.png; }
sleep 45; f 1-avvio
read W H < <(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tr x ' ')
cat > /tmp/tocca.py <<'P'
# Tocca il centro dell'elemento con il testo indicato, letto dall'accessibilità
import re,subprocess,sys
subprocess.run(['adb','shell','uiautomator','dump','/sdcard/u.xml'],capture_output=True)
x=subprocess.run(['adb','exec-out','cat','/sdcard/u.xml'],capture_output=True,text=True).stdout
for m in re.finditer(r'<node [^>]*>',x):
    n=m.group(0)
    if re.search('(text|content-desc)="[^"]*'+sys.argv[1],n):
        a=list(map(int,re.findall(r'\d+',re.search(r'bounds="([^"]*)"',n).group(1))))
        subprocess.run(['adb','shell','input','tap',str((a[0]+a[2])//2),str((a[1]+a[3])//2)]);print('tocco',sys.argv[1],a);sys.exit()
print('non trovato',sys.argv[1])
P
t(){ python3 /tmp/tocca.py "$1"; sleep ${2:-6}; }
t 'Ho capito'; f 2-home
t 'Esplora' 25; f 3-atlante
t 'Esercizi' 6; f 4-esercizi
t 'Esercizi sul corpo in 3D' 5; t 'Muscoli' 30; f 5-quiz
t 'Patologie' 6; f 6-patologie
adb shell input keyevent 4; sleep 4; f 7-indietro
adb logcat -d | grep -iE "$A|chromium|Capacitor|AndroidRuntime|FATAL" | tail -300 > prove/uscita/registro.txt
adb shell pidof $A || { echo "L'app si è chiusa"; exit 1; }
grep -i "FATAL EXCEPTION" prove/uscita/registro.txt && exit 1 || true
