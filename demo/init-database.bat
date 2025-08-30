@echo off
echo ========================================
echo Database Initialization Script
echo ========================================
echo.

echo Checking MySQL connection...
mysql -u root -pUdhay@12 -e "SELECT VERSION();" 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Cannot connect to MySQL. Please ensure MySQL is running.
    echo Make sure MySQL service is started and credentials are correct.
    pause
    exit /b 1
)

echo MySQL connection successful!
echo.

echo Creating database if it doesn't exist...
mysql -u root -pUdhay@12 -e "CREATE DATABASE IF NOT EXISTS COURSE_DB;"
if %errorlevel% neq 0 (
    echo ERROR: Failed to create database.
    pause
    exit /b 1
)

echo Database created/verified successfully!
echo.

echo Running schema creation script...
mysql -u root -pUdhay@12 COURSE_DB < src\main\resources\schema.sql
if %errorlevel% neq 0 (
    echo WARNING: Schema creation had some issues, but continuing...
)

echo Schema creation completed!
echo.

echo Inserting sample data...
mysql -u root -pUdhay@12 COURSE_DB < sample-data.sql
if %errorlevel% neq 0 (
    echo WARNING: Sample data insertion had some issues, but continuing...
)

echo Sample data insertion completed!
echo.

echo ========================================
echo Database initialization completed!
echo ========================================
echo.
echo You can now start the Spring Boot application.
echo The database should be properly configured.
echo.
pause
