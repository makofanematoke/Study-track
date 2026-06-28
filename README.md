# StudyTrack - Offline Timetable & Alarm PWA

A 100% offline, zero-backend study planner Progressive Web App. All your data is stored locally on your device using IndexedDB. No accounts, no servers, no tracking, no internet required after first load.

---

## Features

- **Weekly Timetable** - 5-day class schedule grid with color-coded classes, tests, and exams
- **Smart Alarms** - Set repeating alarms (daily, weekdays, weekends, once) with snooze
- **Personal Reminders** - One-time or recurring reminders with priority levels
- **Weekly Tasks** - Recurring tasks with checkboxes (grocery, laundry, study sessions)
- **Countdown Rings** - Visual countdown to upcoming tests and exams
- **Today's Events** - Quick view of today's classes with real-time status badges
- **Persistent Storage** - All data survives browser restarts using IndexedDB
- **Import/Export** - Backup and restore your data as JSON files
- **100% Offline** - Works without any internet connection after first install
- **PWA Install** - Add to your home screen for an app-like experience

---

## How to Use

### Quick Start (Any Device)

1. **Download** the `studytrack` folder containing these 4 files:
   - `index.html` (main app)
   - `manifest.json` (PWA manifest)
   - `sw.js` (service worker for offline)
   - `README.md` (this file)

2. **Open** `index.html` in any modern browser (Chrome, Firefox, Safari, Edge)
   - On phone: Transfer files and open in browser, or use a simple file server
   - On computer: Double-click `index.html`

3. **First Run** - Choose "Start with Sample Data" or "Start Fresh"

4. **Done!** Your data is automatically saved to your device's browser storage.

---

## Install as PWA

### Android (Chrome)

1. Open `index.html` in Chrome
2. Tap the **menu** (3 dots) > **"Add to Home screen"**
   - Or look for the install banner/pop-up at the bottom
3. Tap **"Install"**
4. The app icon appears on your home screen - open it like any native app

### iPhone/iPad (Safari)

1. Open `index.html` in Safari
2. Tap the **Share** button (square with arrow up)
3. Scroll down and tap **"Add to Home Screen"**
4. Tap **"Add"** in the top-right corner
5. The app icon appears on your home screen

### Desktop (Chrome/Edge)

1. Open `index.html` in Chrome or Edge
2. Look for the **install icon** in the address bar (a computer with a down arrow)
   - Or go to menu > "Install StudyTrack..."
3. Click **"Install"**
4. The app opens in its own window and can be launched from your Start Menu / Applications

---

## Data Backup & Restore

### Export Your Data

1. Go to **Settings** page (gear icon)
2. Tap **"Export Backup"**
3. A JSON file (`studytrack-backup-YYYY-MM-DD.json`) will be downloaded
4. Save this file somewhere safe (cloud storage, computer, etc.)

### Import Your Data

1. Go to **Settings** page
2. Tap **"Import Backup"**
3. Select your previously exported `.json` file
4. Confirm the replacement - all current data will be overwritten with the backup

### Reset All Data

1. Go to **Settings** page
2. Tap **"Reset All Data"**
3. Confirm twice - this permanently deletes everything and restarts the app

---

## Understanding the Interface

### Home Tab
- **Next Event Banner** - Shows your next upcoming class/test
- **Coming Up** - Countdown rings showing days until tests/exams
- **Alarm** - Your active alarms with on/off toggle
- **Today** - All of today's scheduled events with status badges
- **Weekly Tasks** - Recurring tasks with tap-to-complete checkboxes

### Timetable Tab
- 5-day grid (Mon-Fri) with 7:00 AM to 7:00 PM time slots
- Tap an empty cell to quickly add a class at that time
- Tap an existing class block to delete it
- Shows upcoming tests & exams below the grid

### Reminders Tab
- All personal reminders with date/time and repeat info
- Tap the trash icon to delete a reminder

### Settings Tab
- **Class Reminders** - Notify 1 hour before classes
- **Test Alerts** - Countdown alerts for upcoming tests
- **Alarm Sound** - Enable/disable alarm audio
- **Vibration** - Enable/disable phone vibration for alarms
- **Quiet Hours** - No alarms between 22:00 - 07:00
- **Weekend Alarm** - Enable separate weekend alarm schedule
- **Data section** - Import, Export, and Reset functions

---

## Important Limitations

### Alarms Need the App Open

**Browser alarms only work while the app is open or recently active.** This is a limitation of all web browsers - they restrict background code execution to save battery.

- **For wake-up alarms**: Use your phone's built-in Clock/Alarm app
- **For study reminders**: Keep this app open while studying, or check it periodically
- **If the tab was backgrounded**: Alarms may fire when you return to the app (missed alarm badge will show)

### Tips for Reliable Alarms

- Install as PWA (add to home screen) - it runs better than a browser tab
- Keep the app in your recent apps (don't swipe it away)
- On Android: disable battery optimization for your browser
- Check the app at least once every few hours for missed alarm badges

### No Sync Across Devices

Data is stored only in the browser where you use the app. To move data to another device, use **Export** on the old device and **Import** on the new one.

### Browser Storage

If you clear your browser's cookies/site data, ALL StudyTrack data will be deleted. Use **Export Backup** regularly to protect your data.

### Storage Limit

Browsers typically allow 5-50 MB of storage per website. StudyTrack uses very little space - you can store hundreds of events, alarms, and reminders without issues.

---

## File Structure

```
studytrack/
  index.html      - Main app (HTML + CSS + JavaScript + Dexie.js)
  manifest.json   - PWA configuration for installability
  sw.js           - Service worker for offline caching
  README.md       - This documentation file
```

**No server required.** These are all static files. Double-click `index.html` to run.

### Technology Used

- **IndexedDB** (via Dexie.js) - Client-side database for persistent storage
- **Service Worker** - Offline caching and PWA functionality
- **Web App Manifest** - Enables "Add to Home Screen" installation
- **No frameworks, no build step, no dependencies** except Dexie.js (loaded from CDN and cached offline)

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| App won't load | Make sure all 3 files are in the same folder |
| Alarms not ringing | App must be open or recently active. Check that alarm is toggled ON |
| Data disappeared | You may have cleared browser data. Import from your backup |
| Can't install PWA | Use Chrome (Android) or Safari (iOS). Make sure you're serving via HTTPS or localhost |
| "Add to Home Screen" not showing | Open the app a few times over a few days. Browsers show this after engagement |
| Export not working | Check your browser's download permissions. The file should auto-download |
| Import not working | Make sure you're selecting a valid `studytrack-backup-YYYY-MM-DD.json` file |
| App looks wrong | Refresh the page. If still broken, clear cache and reload (Ctrl+Shift+R) |
| Storage full | Export your data, reset the app, then import only what you need |

---

## Privacy

StudyTrack stores **100% of your data on your own device**. Nothing is uploaded to any server. There are no analytics, no tracking, no cookies, and no ads. Your timetable and personal information never leaves your browser.

---

## License

Free for personal use. No warranties provided.
