@echo off
chcp 65001 >nul
setlocal
title BackEnd

set "ROOT_DIR=%~dp0"
set "BE_DIR=%~dp0BackEnd"

if exist "%ROOT_DIR%.git" (
  where git >nul 2>nul
  if not errorlevel 1 (
    echo Git verzio ellenorzese...
    git -C "%ROOT_DIR%" fetch origin main >nul 2>nul
    if errorlevel 1 (
      echo [FIGYELMEZTETES] Nem sikerult lekerdezni a GitHub-ot (ellenorizd az internetet vagy a bejelentkezest). A BackEnd ettol fuggetlenul elindul.
      echo.
    ) else (
      for /f "tokens=*" %%A in ('git -C "%ROOT_DIR%" rev-parse @ 2^>nul') do set "LOCAL_REV=%%A"
      for /f "tokens=*" %%B in ('git -C "%ROOT_DIR%" rev-parse origin/main 2^>nul') do set "REMOTE_REV=%%B"

      if defined LOCAL_REV if defined REMOTE_REV (
        if not "%LOCAL_REV%"=="%REMOTE_REV%" (
          echo ====================================================================
          echo [FIGYELMEZTETES] Nem a legfrissebb verzio van fent ezen a gepen!
          echo Frissiteshez futtasd a frissit_git.bat fajlt. A BackEnd most elindul.
          echo ====================================================================
          echo.
        ) else (
          echo A helyi verzio naprakesz.
          echo.
        )
      )
    )
  )
)

cd /d "%BE_DIR%"
if errorlevel 1 (
  echo Hiba: A BackEnd mappa nem talalhato: "%BE_DIR%"
  pause
  exit /b 1
)

echo BackEnd inditasa itt: %CD%
node index.js

pause
endlocal