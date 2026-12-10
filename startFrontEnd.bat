@echo off
chcp 65001 >nul
title FrontEnd

cd /d "%~dp0FrontEnd"
echo FrontEnd inditasa itt: %CD%
start "" "http://localhost:5174"
npm run dev

pause