@echo off
echo ========================================
echo Database Check Script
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

echo Checking if COURSE_DB exists...
mysql -u root -pUdhay@12 -e "USE COURSE_DB;" 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Database COURSE_DB does not exist.
    echo Please run init-database.bat first.
    pause
    exit /b 1
)

echo Database COURSE_DB exists!
echo.

echo Checking tables...
mysql -u root -pUdhay@12 COURSE_DB -e "SHOW TABLES;"
if %errorlevel% neq 0 (
    echo ERROR: Failed to show tables.
    pause
    exit /b 1
)

echo.
echo Checking courses table structure...
mysql -u root -pUdhay@12 COURSE_DB -e "DESCRIBE courses;"
if %errorlevel% neq 0 (
    echo ERROR: Courses table does not exist or cannot be described.
    pause
    exit /b 1
)

echo.
echo Checking if courses table has data...
mysql -u root -pUdhay@12 COURSE_DB -e "SELECT COUNT(*) as course_count FROM courses;"
if %errorlevel% neq 0 (
    echo ERROR: Cannot count courses.
    pause
    exit /b 1
)

echo.
echo Checking trainers table...
mysql -u root -pUdhay@12 COURSE_DB -e "SELECT COUNT(*) as trainer_count FROM trainers;"
if %errorlevel% neq 0 (
    echo ERROR: Cannot count trainers.
    pause
    exit /b 1
)

echo.
echo Checking users table...
mysql -u root -pUdhay@12 COURSE_DB -e "SELECT COUNT(*) as user_count FROM users;"
if %errorlevel% neq 0 (
    echo ERROR: Cannot count users.
    pause
    exit /b 1
)

echo.
echo ========================================
echo Database check completed!
echo ========================================
echo.
pause
