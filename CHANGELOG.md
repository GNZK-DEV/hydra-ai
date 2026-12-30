# What's new in HYDRA

Newest version first. Version numbers follow the Android app. The first public version was 0.1.12; earlier ones were development builds and are listed here for the full story.

## After 0.1.12: 10 to 30 December 2026

These changes are in the repository. They are not in the 0.1.12 APK.

- Paid APIs can be turned on if you want them. They are off by default and never used as an automatic fallback.
- New logo and project website.
- The web app installs with proper icons and keeps its interface available offline.
- Stricter browser security headers.
- The website works better on phones.
- Fixed English texts in the Android app that sometimes appeared in Polish.
- The install scripts create a unique proxy token for every installation.

## 0.1.12: 9 December 2026

First public release: source code and Android app.

- Interface in English and Polish.
- Hub: a start screen with the state of your host, today's usage and response times.
- Home screen widget with a daily briefing.
- HYDRA can run on an Android phone through Termux, not only on a Raspberry Pi or a computer.
- Support for models running on your own hardware.
- Admin panel screens for devices, users, backups and updates.

## 0.1.10 and 0.1.11: 27 November 2026

- Reminders arrive as normal Android notifications, without a cloud push service.
- If delivery fails, the app tries again.
- Light and dark theme, and a Plan tab that shows what is scheduled next.

## 0.1.9: 27 November 2026

- Create, list and cancel reminders by simply asking.
- Recurring tasks, such as "every day at 7:00".

## 0.1.5 to 0.1.8: 27 November 2026

- Voice: dictate a message, hear the answer, or talk in voice mode.
- Answers are read aloud while they are still being written.
- Settings for voice, speed, pitch and microphone sensitivity.
- Fixed a crash after speech recognition (0.1.7).

## 0.1.4: 27 November 2026

- Send a photo and ask about it.
- The app shows what HYDRA is doing while you wait.

## 0.1.2 and 0.1.3: 27 November 2026

- Step-by-step first setup, with invitation codes for other people.
- Automations you can run, pause and delete.
- Approve or reject an automation before it is created.

## 0.1.0 and 0.1.1: 27 November 2026

- First native Android app: pairing, chat with live answers, history and model choice.
- Task cards, and fixes after the first test on a real phone.

## Before the app: 24 and 25 November 2026

- 24 November: the first HYDRA gateway starts on a Raspberry Pi 5. It sends each question to a free AI provider and switches to another when one fails or runs out of quota.
- 25 November: web assistant with tasks and local memory, separate user profiles, device pairing, usage tracking and nightly backups.
