@echo off
setlocal EnableExtensions
cd /d "%~dp0"
title Stop Mia Preview

powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\open-preview.ps1" -Action stop -NoOpen
set "PREVIEW_EXIT=%ERRORLEVEL%"

if not "%PREVIEW_EXIT%"=="0" pause

endlocal & exit /b %PREVIEW_EXIT%
