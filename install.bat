@echo off
chcp 65001 >nul
setlocal

cd /d "%~dp0"
node install.mjs

if errorlevel 1 (
  echo.
  echo Telepites sikertelen.
  pause
  exit /b 1
)

echo.
pause
endlocal