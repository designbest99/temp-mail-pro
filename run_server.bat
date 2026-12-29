@echo off
title Temp Mail Pro Server
cd /d "d:\Temp Mail"
echo ========================================================
echo   Temp Mail Pro - Always Running Server
echo   URL: http://localhost:3000
echo ========================================================
:loop
netstat -ano | findstr ":3000 " | findstr "LISTENING" >nul 2>&1
if %errorlevel%==0 (
  timeout /t 5 /nobreak >nul
  goto loop
)
"C:\Program Files\nodejs\node.exe" server.js
echo.
echo Server stopped. Auto-restarting in 2 seconds...
timeout /t 2 /nobreak >nul
goto loop
