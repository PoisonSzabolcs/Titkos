@echo off
chcp 65001 >nul
title BackEnd

cd /d "%~dp0BackEnd"
echo BackEnd inditasa itt: %CD%
node index.js

pause