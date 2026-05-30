@echo off
title VLAB - Estudio Editorial @azvdou
color 0E
echo.
echo ===============================================
echo    VLAB - Smart money. Smart content.
echo    Iniciando ferramenta...
echo ===============================================
echo.
cd /d "C:\Users\Gabi\Documents\Claude\Projects\V-LAB\carousel-generator\app"
start "" "http://localhost:5173"
npm run dev
pause
