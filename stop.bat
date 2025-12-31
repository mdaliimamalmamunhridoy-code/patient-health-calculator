@echo off
title Stopping Patient Health Calculator Server
echo.
echo ========================================
echo   Stopping Development Server...
echo ========================================
echo.
taskkill /F /IM node.exe 2>nul
if %errorlevel% == 0 (
    echo Server stopped successfully.
) else (
    echo No running server found.
)
echo.
pause
