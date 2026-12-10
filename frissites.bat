@echo off
chcp 65001 >nul
setlocal

cd /d "%~dp0"

if not exist ".git" (
  echo Hiba: Ez a mappa nem Git tarolo (.git nem talalhato).
  pause
  exit /b 1
)

echo Frissites a GitHub-rol (origin/main)...
git pull origin main

if errorlevel 1 (
  echo.
  echo Hiba tortent a frissites soran. Ellenorizd a konzol uzeneteit (pl. utkozes vagy hitelesites).
  pause
  exit /b 1
)

echo.
echo A projekt sikeresen frissitve lett a GitHub-rol.
pause
endlocal