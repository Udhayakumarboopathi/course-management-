@echo off
echo Running sample data for trainer dashboard...
echo.

REM Check if MySQL is running and accessible
mysql -u root -pUdhay@12 -e "SELECT 1;" >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Cannot connect to MySQL. Please make sure MySQL is running.
    echo Make sure you have the correct username and password.
    pause
    exit /b 1
)

echo Connected to MySQL successfully.
echo.

REM Run the sample data script
echo Executing sample-data.sql...
mysql -u root -pUdhay@12 < sample-data.sql

if %errorlevel% equ 0 (
    echo.
    echo Sample data loaded successfully!
    echo The trainer dashboard should now display courses, assessments, schedules, and enrollments.
    echo.
    echo You can now:
    echo 1. Start the backend server: mvn spring-boot:run
    echo 2. Start the frontend: npm start
    echo 3. Login as trainer1@example.com with password: password123
    echo.
) else (
    echo.
    echo Error loading sample data. Please check the MySQL connection and database setup.
    echo.
)

pause
