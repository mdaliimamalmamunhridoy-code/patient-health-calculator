@echo off
title Patient Health Calculator - Development Server
echo.
echo ========================================
echo   Patient Health Calculator
echo   Starting Development Server...
echo ========================================
echo.
cd /d "%~dp0"
npm run dev
pause
