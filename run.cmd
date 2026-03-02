@echo off
setlocal

echo =========================================
echo Starting E-Commerce Management System
echo =========================================

rem Start Backend
echo Starting Spring Boot Backend...
start "Backend (Spring Boot)" cmd /c "cd backend && ..\mvnw.cmd spring-boot:run"

rem Wait a few seconds for Backend to initialize
timeout /t 5 >nul

rem Start Frontend
echo Starting Angular Frontend...
start "Frontend (Angular)" cmd /c "cd frontend && npx @angular/cli@17 serve --open"

echo Both services have been started in separate windows.
echo Frontend should automatically open at http://localhost:4200
echo Backend API is running on http://localhost:8080
echo =========================================
