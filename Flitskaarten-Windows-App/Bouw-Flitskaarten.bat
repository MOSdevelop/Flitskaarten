@echo off
chcp 65001 >nul
title Flitskaarten bouwen
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is nog niet geinstalleerd.
  echo Er opent nu een website: installeer de LTS-versie, start je computer niet opnieuw op
  echo en dubbelklik daarna nogmaals op dit bestand.
  start https://nodejs.org
  pause
  exit /b
)
echo Even geduld, de app wordt gebouwd (dit duurt een paar minuten)...
call npm install
if errorlevel 1 goto fout
call npm run dist
if errorlevel 1 goto fout
echo.
echo Klaar! De map met je programma gaat nu open.
start "" "%~dp0dist"
pause
exit /b
:fout
echo.
echo Er ging iets mis. Maak een foto van dit scherm en stuur die door.
pause
