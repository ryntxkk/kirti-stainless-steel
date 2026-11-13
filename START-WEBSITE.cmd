@echo off
cd /d "%~dp0"
if not exist "node_modules\next\package.json" (
  echo Installing project dependencies...
  call npm ci
  if errorlevel 1 goto error
)
echo Open http://127.0.0.1:3000 in your browser.
echo Keep this window open while using the preview.
call npm run dev
goto end
:error
echo Setup could not finish. Share the error text with the assistant, without secrets.
:end
pause
