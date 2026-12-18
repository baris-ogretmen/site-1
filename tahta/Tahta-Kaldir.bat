@echo off
title Tahta Kilidi
set "A=%LOCALAPPDATA%\TahtaKilit\ajan.ps1"
echo.
if not exist "%A%" ( echo   Bu tahtada kurulum yok. & timeout /t 6 >nul & exit /b )
findstr /C:"SURUM 7" "%A%" >nul || ( echo   Once guncel kurulum dosyasini calistirin. & timeout /t 8 >nul & exit /b )
powershell -NoProfile -ExecutionPolicy Bypass -File "%A%" -Kaldir
timeout /t 6 >nul
