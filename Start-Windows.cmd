@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Install Node.js 20 or newer from https://nodejs.org/ first.
  pause
  exit /b 1
)
echo Portfolio: http://localhost:3000/
echo Dashboard: http://localhost:3000/dashboard
echo Set ADMIN_PASSWORD in .env before using the dashboard. See README.txt.
node server\index.mjs
pause
