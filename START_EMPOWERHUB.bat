@echo off
setlocal
cd /d "%~dp0"
py -3 run_local.py
if errorlevel 1 (
  echo.
  echo Could not start EmpowerHub. Install Python 3 from https://www.python.org/downloads/
  echo and ensure the Python launcher is enabled, then run this file again.
  pause
)
