@echo off
REM =============================================
REM Motion Transfer - Setup Automático (Windows)
REM =============================================

echo.
echo 🚀 Motion Transfer - Instalação
echo =============================================
echo.

REM Verifica Python
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python não encontrado! Instale Python 3.8+
    echo    https://www.python.org/downloads/
    pause
    exit /b 1
)

echo ✅ Python encontrado

REM Cria virtual environment
if not exist "venv" (
    echo.
    echo 📦 Criando ambiente virtual...
    python -m venv venv
)

REM Ativa venv
call venv\Scripts\activate.bat

REM Instala dependências
echo.
echo 📦 Instalando dependências...
echo    (Isso pode levar alguns minutos)
echo.

pip install --upgrade pip >nul 2>&1
pip install opencv-python pillow numpy tqdm mediapipe >nul 2>&1

if %errorlevel% neq 0 (
    echo ❌ Erro na instalação
    pause
    exit /b 1
)

echo.
echo ✅ Dependências instaladas!
echo.
echo =============================================
echo 🎬 COMO USAR:
echo =============================================
echo.
echo python motion_transfer_simple.py ^
    --source sua_ia.jpg ^
    --video video_movimentos.mp4 ^
    --output resultado.mp4
echo.
echo Exemplos:
echo.
echo python motion_transfer_simple.py --source avatar.jpg --video dance.mp4
echo python motion_transfer_simple.py --source girl.jpg --video talking.mp4 --output talking_avatar.mp4
echo.
echo ✨ Pronto! Agora você pode usar o script.
echo.
pause
