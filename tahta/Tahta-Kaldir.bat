@echo off
title Tahta Kilidi - Kaldir
echo.
echo   Tahta Kilidi bu tahtadan kaldiriliyor...
powershell -NoProfile -ExecutionPolicy Bypass -File "%LOCALAPPDATA%\TahtaKilit\ajan.ps1" -Kaldir
timeout /t 6 >nul
