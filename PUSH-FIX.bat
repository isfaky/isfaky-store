@echo off
title ISFAKY STORE - FORCE PUSH FIX
cd /d "%~dp0"
echo ============================================
echo  ISFAKY STORE - Website GitHub e pathacchi
echo  (purono khali commit replace hobe)
echo ============================================
echo.
git remote set-url origin https://github.com/isfaky/isfaky-store.git >nul 2>nul
if errorlevel 1 git remote add origin https://github.com/isfaky/isfaky-store.git
echo Remote: isfaky/isfaky-store - OK
echo Ekhon sob file push hocche...
echo.
git push --force -u origin main
if errorlevel 1 goto FAIL
echo.
echo ============================================
echo  SUCCESS! Website GitHub e geche.
echo  Ekhon 2 minute opekkha koro.
echo  Cloudflare nijei notun deploy korbe.
echo  Tarpor khulo: https://isfaky-store.pages.dev
echo ============================================
start https://github.com/isfaky/isfaky-store
goto END
:FAIL
echo.
echo FAIL hoise. Uporer karo lal lekha screenshot dao.
echo GitHub e login chaile login koro, tarpor abar try koro.
:END
echo.
echo Window bondho korte jekono key chap dao...
pause >nul
