@echo off
title Installing HSC Commerce Study Tracker Desktop App...
echo ==========================================================
echo Installing HSC Commerce Study Tracker to Desktop & Start Menu
echo ==========================================================
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0install.ps1"
echo.
echo Press any key to exit this installer...
pause >nul