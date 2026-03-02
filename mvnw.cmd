@echo off
setlocal

rem Check if Java is installed
java -version >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo Java is not installed or not in PATH.
    echo Please install JDK 21 and try again.
    exit /b 1
)

rem Define Maven version and urls
set MAVEN_VERSION=3.9.6
set MAVEN_DIR=%~dp0.maven
set MAVEN_HOME=%MAVEN_DIR%\apache-maven-%MAVEN_VERSION%
set MAVEN_URL=https://archive.apache.org/dist/maven/maven-3/%MAVEN_VERSION%/binaries/apache-maven-%MAVEN_VERSION%-bin.zip
set MAVEN_ZIP=%MAVEN_DIR%\maven.zip

rem Create .maven directory if it doesn't exist
if not exist "%MAVEN_DIR%" mkdir "%MAVEN_DIR%"

rem Download and extract Maven if not present
if not exist "%MAVEN_HOME%\bin\mvn.cmd" (
    echo Downloading Maven %MAVEN_VERSION%...
    powershell -Command "Invoke-WebRequest -Uri '%MAVEN_URL%' -OutFile '%MAVEN_ZIP%'"
    
    if %ERRORLEVEL% neq 0 (
        echo Failed to download Maven.
        exit /b 1
    )
    
    echo Extracting Maven...
    powershell -Command "Expand-Archive -Path '%MAVEN_ZIP%' -DestinationPath '%MAVEN_DIR%' -Force"
    
    del "%MAVEN_ZIP%"
    echo Maven installed successfully.
)

rem Run Maven
"%MAVEN_HOME%\bin\mvn.cmd" %*
