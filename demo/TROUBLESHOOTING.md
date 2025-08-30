# Course Creation Error Troubleshooting Guide

## Problem Description
When creating a new course in the trainer dashboard, you get a 500 Internal Server Error with the message:
```
Failed to create course: {"path":"uri=/api/courses","message":"An unexpected error occurred. Please try again later.","error":"Internal Server Error","timestamp":"2025-08-22T10:07:07.745175","status":500}
```

## Root Causes Identified

### 1. Database Connection Issues
- MySQL service not running
- Incorrect database credentials
- Database/table doesn't exist
- Network connectivity issues

### 2. Data Structure Mismatch
- Frontend form sends data that doesn't match backend model
- Missing required fields
- Invalid trainer ID

### 3. Database Schema Issues
- Tables not created
- Incorrect table structure
- Foreign key constraints failing

## Solutions Implemented

### 1. Enhanced Error Handling
- Added detailed logging in CourseController
- Added validation for required fields
- Added comprehensive error messages

### 2. Database Schema Creation
- Created `schema.sql` with proper table structure
- Added database initialization configuration
- Set `spring.jpa.hibernate.ddl-auto=create-drop` temporarily

### 3. Frontend Fixes
- Fixed trainer ID resolution
- Added fallback error handling
- Improved data validation

### 4. Testing Endpoints
- `/api/courses/health` - Basic database connectivity
- `/api/courses/schema-check` - Database schema validation
- `/api/courses/test-all` - Comprehensive system test

## Step-by-Step Resolution

### Step 1: Initialize Database
1. Ensure MySQL is running
2. Run the database initialization script:
   ```bash
   cd demo
   init-database.bat
   ```

### Step 2: Test Database Connectivity
1. Start the Spring Boot application
2. Test the health endpoint: `http://localhost:8080/api/courses/health`
3. Test the schema check: `http://localhost:8080/api/courses/schema-check`
4. Test comprehensive system: `http://localhost:8080/api/courses/test-all`

### Step 3: Verify Frontend Configuration
1. Ensure frontend proxy is set to `http://localhost:8080`
2. Check browser console for any CORS or network errors
3. Verify user authentication and trainer role

### Step 4: Test Course Creation
1. Navigate to trainer dashboard
2. Try to create a course with minimal data:
   - Title: "Test Course"
   - Description: "Test Description"
   - Status: "ACTIVE"

## Common Issues and Fixes

### Issue: "Database connection failed"
**Fix:** 
- Start MySQL service
- Verify credentials in `application.properties`
- Check if database `COURSE_DB` exists

### Issue: "Table doesn't exist"
**Fix:**
- Run `init-database.bat`
- Check if `schema.sql` is in `src/main/resources`
- Verify `spring.sql.init.mode=always` in properties

### Issue: "Trainer not found"
**Fix:**
- Ensure user has TRAINER role
- Check if trainer record exists in trainers table
- Verify user ID to trainer ID mapping

### Issue: "Foreign key constraint fails"
**Fix:**
- Ensure all referenced tables exist
- Check if sample data is properly inserted
- Verify trainer ID exists before creating course

## Monitoring and Debugging

### Backend Logs
Check Spring Boot console output for:
- Database connection messages
- SQL queries being executed
- Error stack traces
- Course creation logs

### Frontend Console
Check browser developer tools for:
- Network request failures
- JavaScript errors
- API response details

### Database Verification
```sql
-- Check if tables exist
SHOW TABLES;

-- Check courses table structure
DESCRIBE courses;

-- Check if trainers exist
SELECT * FROM trainers;

-- Check if courses exist
SELECT * FROM courses;
```

## Prevention Measures

1. **Always run database initialization** before starting the application
2. **Use proper error handling** in both frontend and backend
3. **Validate data** before sending to backend
4. **Monitor logs** for early error detection
5. **Test endpoints** regularly to ensure system health

## Support

If issues persist after following this guide:
1. Check the comprehensive test endpoint: `/api/courses/test-all`
2. Review backend logs for detailed error information
3. Verify database state using the provided SQL queries
4. Ensure all dependencies are properly configured
