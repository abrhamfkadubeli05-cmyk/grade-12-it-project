GRADE 12 IT — UNIT 5 PRESENTATION

PROJECT FILES
- index.html: original presentation page
- style.css: original DM Sans / Manrope fonts and blue-white visual design, with only the YouTube player sizing and single-image layout added
- script.js: original slide content, explanations, image paths, assessment, navigation, student-name page, and 5 selected YouTube embeds
- script_VERTICAL.txt: readable copy of script.js
- MEDIA_FILES_NEEDED.txt: exact image filenames and selected video links
- media/images/: place your lesson PNG/JPG files here
- media/videos/: optional folder for local MP4 files

HOW TO RUN
1. Extract the ZIP file.
2. Keep index.html, style.css and script.js in the same project folder.
3. Put the lesson images in media/images/ using the exact filenames in MEDIA_FILES_NEEDED.txt.
4. Open index.html in Chrome or Edge.

ONLY 5 SELECTED YOUTUBE VIDEOS
The presentation does not require a video on every slide. Five videos are embedded where a demonstration is useful:
1. Software installation and uninstallation.
2. A frozen-app / Task Manager troubleshooting demonstration.
3. Disk Cleanup and storage management.
4. Windows networking commands (ipconfig, ping, tracert, nslookup and netstat).
5. Network cable termination, testing and tone-generator tracing.

The network-command video starts at its ipconfig chapter. The cable-tools video starts at its tools demonstration.

YouTube embeds need an internet connection. If a creator disables embedding, the player may report that playback is unavailable; open the video on YouTube or replace its link with another embeddable video.

OPTIONAL LOCAL MP4 FILES
All original MP4 path declarations remain in script.js, but local videos are not shown by default. To show a local MP4 on an individual slide, add this property to its slide object:

    useLocalVideo: true,

The existing local video path for that slide will then appear. The original MP4 files are not required for the five selected YouTube embeds.

FONTS AND DESIGN
The original DM Sans body font, Manrope heading font, colors, layout, lesson cards, assessment, navigation, fullscreen control, image viewer and slide content are preserved. Google Fonts and YouTube playback require an internet connection; fallback fonts are used when Google Fonts cannot load.
