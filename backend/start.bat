@echo off
setlocal
if exist .env (
  for /f "usebackq delims== tokens=1,*" %%A in ('.env') do set %%A=%%B
)
node app.js
