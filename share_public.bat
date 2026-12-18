@echo off
title Temp Mail Pro - Public Share Link
echo ========================================================
echo   Creating Public HTTPS Link for http://localhost:3000
echo   Keep this window open so everyone can use the link!
echo ========================================================
echo.
:loop
ssh -o StrictHostKeyChecking=no -o ServerAliveInterval=30 -o ExitOnForwardFailure=yes -R 80:127.0.0.1:3000 nokey@localhost.run
echo.
echo Tunnel disconnected. Reconnecting in 3 seconds...
timeout /t 3 /nobreak >nul
goto loop
