@echo off
echo ==========================================
echo Starting ResQ Local Server (Online Mode)
echo ==========================================
echo.
echo This script starts the PHP backend server required for the app to work locally.
echo Keep this window OPEN while using the app.
echo.
echo Frontend URL: http://localhost:5173
echo Backend URL:  http://localhost:8000
echo.
echo Starting server...
"C:\wamp64\bin\php\php8.2.18\php.exe" -S 0.0.0.0:8000 -t production_backend
pause
