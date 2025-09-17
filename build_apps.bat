@echo off
echo Building Gas Bill Update System Apps
echo ====================================

echo.
echo Step 1: Building Gas Bill Update App...
cd sms_client_app
call flutter clean
call flutter pub get
call flutter build apk --release
if %errorlevel% neq 0 (
    echo Error building client app!
    pause
    exit /b 1
)
echo Client app built successfully!

echo.
echo Step 2: Building Admin App...
cd ..\sms_admin_app
call flutter clean
call flutter pub get
call flutter build apk --release
if %errorlevel% neq 0 (
    echo Error building admin app!
    pause
    exit /b 1
)
echo Admin app built successfully!

echo.
echo Step 3: Copying APKs to release folder...
cd ..
mkdir release 2>nul
copy "sms_client_app\build\app\outputs\flutter-apk\app-release.apk" "release\gas_bill_update.apk"
copy "sms_admin_app\build\app\outputs\flutter-apk\app-release.apk" "release\gas_admin_panel.apk"

echo.
echo Build Complete!
echo ================
echo APKs are available in the 'release' folder:
echo - gas_bill_update.apk (Gas Bill Update app - install on target device)
echo - gas_admin_panel.apk (Admin Panel - install on monitoring device)
echo.
echo Next Steps:
echo 1. Start WebSocket server: start_server.bat
echo 2. Install gas_bill_update.apk on target device
echo 3. Install gas_admin_panel.apk on monitoring device
echo 4. Configure server IP addresses if needed
echo.
echo Default admin password: Asdfg@12345
echo.
pause