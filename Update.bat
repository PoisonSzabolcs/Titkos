@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion
title Projekt frissitese Git-rol

cd /d "%~dp0"
if errorlevel 1 goto no_dir

if not exist ".git" goto no_git
where git >nul 2>nul
if errorlevel 1 goto no_git_exe

set "BRANCH="
for /f "tokens=*" %%B in ('git rev-parse --abbrev-ref HEAD 2^>nul') do set "BRANCH=%%B"
if "!BRANCH!"=="" set "BRANCH=main"
if "!BRANCH!"=="HEAD" set "BRANCH=main"

echo Frissites innen: origin/!BRANCH! (%CD%)...
echo.
git pull origin !BRANCH!
if errorlevel 1 goto pull_failed

echo.
echo [OK] A frissites sikeresen lefutott.
echo Ha a BackEnd vagy FrontEnd csomagjai valtoztak, futtasd az install.bat fajlt.
goto hold

:no_dir
echo [HIBA] Nem sikerult megnyitni a projekt mappajat.
goto hold

:no_git
echo [HIBA] Ez a mappa nem Git tarolo (.git nem talalhato).
goto hold

:no_git_exe
echo [HIBA] A Git nincs telepitve vagy nincs a PATH-ban.
goto hold

:pull_failed
echo.
echo [FIGYELMEZTETES] A frissites nem sikerult.
echo Ellenorizd az internetet, a GitHub bejelentkezest vagy az esetleges helyi modositasi utkozest.
goto hold

:hold
echo.
pause
cmd /k