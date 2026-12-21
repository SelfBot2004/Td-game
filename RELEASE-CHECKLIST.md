# Riftwatch release checklist

Run these before calling an Android build ready. A passing Node test or GitHub build does not verify physical touch, audio, rendering, or heat.

| Area | Automated check | On the Galaxy A15 |
| --- | --- | --- |
| Install and update | Android build succeeds and artifact matches the tested commit | Install a fresh copy and update over the prior APK. Existing progress must still open. |
| First match | `test-simple-ui.js`: title, first placement, wave actions and upgrade prices | Without instructions, place the free Commander and a tower, then start wave 1. Check both tap and drag. |
| Navigation | `test-battle-navigation.js`: save and exit, Back, replace confirmation, next sector and stop QA | Verify three-button Back and Pause → Save & main menu, including switching apps mid-dialog. |
| Save safety | `test-save-recovery.js`, `test-wave-recovery.js`: malformed saves, resume, restart and rollback protection | Save mid-wave, close/reopen, resume and restart. Export, import and cancel the Android picker. Test an old save as well. |
| Campaign | `test.js`: all 40 sectors, legal placement, wins and gear rewards; automated fresh-save runs have also cleared all 480 waves without Pilot, equipped gear or spent skills | Play opening levels and a late boss; verify win/defeat messaging and level unlocks. |
| Combat readability | `test-aim-projectiles.js`: aim, muzzle origin, shots at fast speed, frame scheduling and reduced effects | Observe fast and slow settings, sound, blocked-build labels, aiming and upgrade preview. |
| Accessibility | `test-simple-ui.js`, `test-wave-recovery.js`: readable actions and assistive tower selection | Check large text and handedness, tap targets, contrast, clipping, and screen-reader activation. |
| Quick QA and endurance | `test-quick-qa.js`, `test-endurance.js`: self-playing runs, error/cancel behavior, stable save and progress | Tap **Run quick QA** on the title, then **Copy report**. Leave the app open for a longer session and watch for heat, stutter, audio cutouts or resume failures. |

A legacy mid-wave save may not contain a start-of-wave snapshot. A new wave records one. If gear or progression changes while a battle is suspended, Resume is still available but Restart waits until the next wave so that earned or modified gear is not undone.
