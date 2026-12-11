@echo off
title ISFAKY STORE - Push to GitHub
cd /d "%~dp0"
echo ============================================
echo  ISFAKY STORE - GitHub e push hocche...
echo ============================================
echo.
where git >nul 2>nul
if errorlevel 1 goto NOGIT
echo [1/3] Git pawa geche. OK
git remote set-url origin https://github.com/isfaky/isfaky-store.git >nul 2>nul
if errorlevel 1 git remote add origin https://github.com/isfaky/isfaky-store.git
echo [2/3] Remote set hoise: isfaky/isfaky-store
echo [3/3] Ekhon push hocche... browser e login chaile login koro
echo.
git push -u origin main
if errorlevel 1 goto FAIL
echo.
echo ============================================
echo  SUCCESS! Push hoye geche.
echo  Ekhon Cloudflare e jao: dash.cloudflare.com
echo  Create -^> Pages -^> Connect to Git -^> isfaky-store
echo ============================================
goto END
:NOGIT
echo.
echo ERROR: Tomar PC te Git nai.
echo Git download page khulche... Download kore install koro,
echo tarpor abar ei BAT file double-click koro.
start https://git-scm.com/download/win
goto END
:FAIL
echo.
echo ============================================
echo  PUSH FAIL hoise. Sadharon karon:
echo  GitHub e repo isfaky-store ekhono banano nai.
echo.
echo  1. Prothome ei link e repo banao (name: isfaky-store):
echo     https://github.com/new?name=isfaky-store
echo  2. Tarpor abar ei PUSH-START.bat double-click koro.
echo ============================================
start https://github.com/new?name=isfaky-store
:END
echo.
echo Window bondho korte jekono key chap dao...
pause >nul
