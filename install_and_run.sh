#!/bin/bash

# =============================================
# Motion Transfer - Setup Automático (Mac/Linux)
# =============================================

echo ""
echo "🚀 Motion Transfer - Instalação"
echo "============================================="
echo ""

# Verifica Python
if ! command -v python3 &> /dev/null; then
    echo "❌ Python3 não encontrado!"
    echo "   Mac: brew install python3"
    echo "   Linux: sudo apt install python3-venv python3-pip"
    exit 1
fi

echo "✅ Python encontrado: $(python3 --version)"

# Cria virtual environment
if [ ! -d "venv" ]; then
    echo ""
    echo "📦 Criando ambiente virtual..."
    python3 -m venv venv
fi

# Ativa venv
source venv/bin/activate

# Instala dependências
echo ""
echo "📦 Instalando dependências..."
echo "   (Isso pode levar alguns minutos)"
echo ""

pip install --upgrade pip > /dev/null 2>&1
pip install opencv-python pillow numpy tqdm mediapipe > /dev/null 2>&1

if [ $? -ne 0 ]; then
    echo "❌ Erro na instalação"
    exit 1
fi

echo ""
echo "✅ Dependências instaladas!"
echo ""
echo "============================================="
echo "🎬 COMO USAR:"
echo "============================================="
echo ""
echo "python3 motion_transfer_simple.py \\"
echo "    --source sua_ia.jpg \\"
echo "    --video video_movimentos.mp4 \\"
echo "    --output resultado.mp4"
echo ""
echo "Exemplos:"
echo ""
echo "python3 motion_transfer_simple.py --source avatar.jpg --video dance.mp4"
echo "python3 motion_transfer_simple.py --source girl.jpg --video talking.mp4 --output talking_avatar.mp4"
echo ""
echo "✨ Pronto! Agora você pode usar o script."
echo ""
