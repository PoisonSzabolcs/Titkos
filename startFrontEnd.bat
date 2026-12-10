@echo off
chcp 65001 >nul
title FrontEnd

cd /d "%~dp0FrontEnd"
echo FrontEnd inditasa itt: %CD%
npm run dev

pause