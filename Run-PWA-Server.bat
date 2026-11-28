@echo off
title HSC Commerce Study Tracker - PWA Server
echo ========================================================
echo Starting Local PWA Server for HSC Commerce Study Tracker
echo ========================================================
echo This lets Microsoft Edge and Google Chrome recognize the app
echo and show the official [Install App] icon in the address bar!
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
pause