@echo off
chcp 65001 >nul
title Martlsoft-Webseite hochladen
echo === Schritt 1: Upload-Paket erstellen ===
powershell -NoProfile -ExecutionPolicy Bypass -File "C:\Users\marti\Documents\app.dev\Martlsoft-Website\IONOS-Paket-erstellen.ps1"
if errorlevel 1 goto fehler
echo.
echo === Schritt 2: Zu IONOS hochladen (ggf. SFTP-Passwort eintippen) ===
powershell -NoProfile -ExecutionPolicy Bypass -File "C:\Users\marti\Documents\app.dev\maki-apps\website-werkzeuge\IONOS-Hochladen.ps1"
if errorlevel 1 goto fehler
echo.
echo FERTIG. Bitte Claude Bescheid geben.
pause
exit /b 0
:fehler
echo.
echo FEHLER - bitte die rote Meldung oben an Claude schicken.
pause
exit /b 1
