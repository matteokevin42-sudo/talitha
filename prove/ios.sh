# Avvia l'app in iPhone e iPad simulati e salva le schermate.
set -e; mkdir -p prove/uscita; A=app.talitha.medicaleducation; P=uscita/Build/Products/Release-iphonesimulator/App.app
du -sh "$P"; plutil -lint "$P/Info.plist"; ls "$P" | head -40
xcrun simctl list devices available > prove/uscita/dispositivi.txt
for t in 'iPhone' 'iPad'; do
 D=$(xcrun simctl list devices available | grep "$t" | grep -oE '[0-9A-F-]{36}' | head -1)
 xcrun simctl boot $D; xcrun simctl bootstatus $D -b > /dev/null
 xcrun simctl install $D "$P"; xcrun simctl launch $D $A; sleep 50
 xcrun simctl io $D screenshot "prove/uscita/$t.png"
 xcrun simctl spawn $D launchctl list | grep $A || { echo "L'app si è chiusa su $t"; exit 1; }
 xcrun simctl shutdown $D
done
