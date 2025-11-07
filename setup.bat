@echo off
echo Setting up Mock E-Commerce Cart Application...
echo.

echo Installing Backend Dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo Backend installation failed!
    pause
    exit /b 1
)

echo.
echo Installing Frontend Dependencies...
cd ..\frontend
call npm install
if %errorlevel% neq 0 (
    echo Frontend installation failed!
    pause
    exit /b 1
)

cd ..
echo.
echo ✅ Setup completed successfully!
echo.
echo To start the application:
echo 1. Run 'start-backend.bat' to start the server
echo 2. Run 'start-frontend.bat' to start the React app
echo.
pause