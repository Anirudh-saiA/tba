@echo off
setlocal
cd /d "%~dp0"
if not exist "site\index.html" (
  echo Extract the whole ZIP before starting TBA.
  pause
  exit /b 1
)
where node >nul 2>&1
if not errorlevel 1 (
  node server.cjs
  goto finish
)
where py >nul 2>&1
if not errorlevel 1 (
  py -3 server.py
  if not errorlevel 1 goto finish
)
where python >nul 2>&1
if not errorlevel 1 (
  python server.py
  if not errorlevel 1 goto finish
)
echo Node.js or Python is required for localhost.
echo Opening the standalone edition instead.
start "" "%~dp0TBA-Classic.html"
:finish
pause
