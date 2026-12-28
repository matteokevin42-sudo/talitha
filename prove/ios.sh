# Avvia l'app in iPhone e iPad simulati e salva le schermate.
set -e; mkdir -p prove/uscita; A=app.talitha.medicaleducation; P=uscita/Build/Products/Release-iphonesimulator/App.app
du -sh "$P"; plutil -lint "$P/Info.plist"; ls "$P" | head -40
xcrun simctl list devices available > prove/uscita/dispositivi.txt
for t in 'iPhone' 'iPad'; do
 D=$(xcrun simctl list devices available | grep "$t" | grep -oE '[0-9A-F-]{36}' | head -1)
 xcrun simctl boot $D; xcrun simctl bootstatus $D -b > /dev/null
 xcrun simctl install $D "$P"; xcrun simctl launch $D $A; T=$(date +%s)
 f(){ while [ $(( $(date +%s) - T )) -lt $1 ]; do sleep 1; done; xcrun simctl io $D screenshot "prove/uscita/$t-$2.png" 2>/dev/null; }
 f 84 1-avvio; f 126 2-home; f 234 3-atlante; f 276 4-esercizi; f 414 5-quiz; f 516 6-tc; f 558 7-info; f 594 8-esito
 xcrun simctl spawn $D log show --last 12m --style compact --predicate 'process CONTAINS "WebKit" OR process == "App"' 2>/dev/null | grep -iE 'terminat|crash|jetsam|memory limit' | tail -15 || true
 xcrun simctl spawn $D launchctl list | grep $A || { echo "L'app si è chiusa su $t"; exit 1; }
 xcrun simctl shutdown $D
done
