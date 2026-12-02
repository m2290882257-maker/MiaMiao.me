@echo off
setlocal EnableExtensions
cd /d "%~dp0"
title Mia Preview Launcher

powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\open-preview.ps1" -Action start
set "PREVIEW_EXIT=%ERRORLEVEL%"

if not "%PREVIEW_EXIT%"=="0" (
  echo.
  echo The preview stopped with an error. Keep this window open and share the message above.
  pause
)

endlocal & exit /b %PREVIEW_EXIT%
