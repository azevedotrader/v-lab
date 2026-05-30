@echo off
chcp 65001 >nul
cls

echo.
echo ╔════════════════════════════════════════════╗
echo ║                                            ║
echo ║   🚀 INSTALANDO MOTION TRANSFER            ║
echo ║                                            ║
echo ╚════════════════════════════════════════════╝
echo.

echo ⏳ Aguarde... instalando dependências...
echo.

python -m pip install --upgrade pip -q
python -m pip install opencv-python pillow numpy tqdm mediapipe -q

if %errorlevel% equ 0 (
    echo.
    echo ╔════════════════════════════════════════════╗
    echo ║     ✅ INSTALAÇÃO CONCLUÍDA COM SUCESSO!   ║
    echo ╚════════════════════════════════════════════╝
    echo.
    echo 📋 Próximas etapas:
    echo.
    echo   1. Coloque seus arquivos na pasta:
    echo      C:\Users\Gabi\Documents\Claude\Projects\V-LAB\
    echo.
    echo      • sua_ia.jpg (sua imagem de IA)
    echo      • video.mp4 (vídeo com movimentos)
    echo.
    echo   2. Execute no Command Prompt (cmd):
    echo.
    echo      cd C:\Users\Gabi\Documents\Claude\Projects\V-LAB
    echo      python motion_transfer_simple.py --source sua_ia.jpg --video video.mp4
    echo.
    echo   3. Pronto! O vídeo será salvo como "output_animated.mp4"
    echo.
    pause
) else (
    echo.
    echo ❌ Erro na instalação. Tente:
    echo    python -m pip install --upgrade pip
    echo    python -m pip install opencv-python pillow numpy tqdm mediapipe
    echo.
    pause
    exit /b 1
)
