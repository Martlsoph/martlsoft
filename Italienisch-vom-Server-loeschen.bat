@echo off
chcp 65001 >nul
title Italienisch vom Server loeschen
powershell -NoProfile -ExecutionPolicy Bypass -File "C:\Users\marti\Documents\app.dev\maki-apps\website-werkzeuge\Italienisch-vom-Server-loeschen.ps1"
if errorlevel 1 (echo. & echo FEHLER - bitte die rote Meldung oben an Claude schicken.) else (echo. & echo FERTIG.)
pause
