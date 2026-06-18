# Screenshot & demo capture flow

The PNGs in `screenshots/` are real frames captured from the app running on an iOS
Simulator - no mockups. Because synthetic taps are unreliable on the simulator, the app
ships with a small capture harness (`src/capture.ts`) that auto-navigates to the next
route on every cold launch, so each screen can be driven with nothing but
`simctl terminate` + `simctl launch`.

## How it works

`src/capture.ts` exposes a `CAPTURE` flag and an ordered `CAPTURE_ROUTES` list. When
`CAPTURE` is true, `app/index.tsx` reads a persisted counter from AsyncStorage on launch,
redirects to `CAPTURE_ROUTES[counter]`, then increments the counter. Each cold launch
therefore advances one screen through the full flow. Set `CAPTURE` back to `false` before
shipping (the app then boots normally into onboarding).

## Capture screenshots

```bash
# 1. Build a clean Release app (no dev-menu chrome) and a booted simulator
npx expo run:ios --configuration Release --device "iPhone 17 Pro"

# 2. Flip CAPTURE = true in src/capture.ts, rebuild, then reinstall to reset the counter
xcrun simctl uninstall  booted com.haubin.expo-hearth-marketplace
xcrun simctl install    booted "$(...path to .app...)"

# 3. Clean status bar, then cold-launch once per screen
xcrun simctl status_bar booted override --time "9:41" --batteryLevel 100 --cellularBars 4 --wifiBars 3
for name in 01-welcome 02-verify 03-discover 04-search 05-filters \
            06-listing 07-booking 08-payment 09-conversation 10-profile 11-admin; do
  xcrun simctl terminate booted com.haubin.expo-hearth-marketplace
  xcrun simctl launch    booted com.haubin.expo-hearth-marketplace
  sleep 6
  xcrun simctl io booted screenshot "screenshots/$name.png"
done
```

## Build the demo GIF

A polished slideshow of the captured screens, via ffmpeg:

```bash
: > /tmp/list.txt
for f in 01-welcome 02-verify 03-discover 04-search 05-filters 06-listing \
         07-booking 08-payment 09-conversation 10-profile 11-admin; do
  echo "file '$PWD/screenshots/$f.png'" >> /tmp/list.txt
  echo "duration 1.4" >> /tmp/list.txt
done
echo "file '$PWD/screenshots/11-admin.png'" >> /tmp/list.txt
ffmpeg -y -f concat -safe 0 -i /tmp/list.txt -vf "fps=10,scale=300:-1:flags=lanczos,palettegen=stats_mode=full" /tmp/pal.png
ffmpeg -y -f concat -safe 0 -i /tmp/list.txt -i /tmp/pal.png \
  -lavfi "fps=10,scale=300:-1:flags=lanczos[x];[x][1:v]paletteuse" screenshots/demo.gif
```
