@echo off
chcp 65001 >nul
setlocal DisableDelayedExpansion
set "PEACH_LANGUAGE=ko"
if not "%~1"=="" set "PEACH_DATA_ROOT=%~f1"
if not defined PEACH_DATA_ROOT set "PEACH_DATA_ROOT=%~dp0..\peach-data-0.65.0-ko"
if not exist "%~dp0_internal\standalone.txt" goto incomplete
if not exist "%~dp0Peach.exe" goto incomplete
if not exist "%PEACH_DATA_ROOT%\config.toml" goto missing
if not exist "%PEACH_DATA_ROOT%\database\ledger.db" goto missing
start "" /D "%~dp0." "%~dp0Peach.exe" --data-root "%PEACH_DATA_ROOT%" --show
exit /b %errorlevel%
:incomplete
echo Peach.exe와 _internal 폴더를 함께 복사하세요.
pause
exit /b 1
:missing
echo 설정과 데이터베이스가 있는 기존 Peach 데이터 폴더를 첫 번째 인수로 지정하세요.
pause
exit /b 1
