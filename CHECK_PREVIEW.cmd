@echo off
setlocal EnableExtensions
cd /d "%~dp0"
title Check Mia Preview

powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\open-preview.ps1" -Action status -NoOpen
echo.
pause

endlocal
