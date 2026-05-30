#!/bin/bash

# ============================================
# Setup Motion Transfer com FOMM
# ============================================

echo "🚀 Instalando dependências..."

# Python 3.8+ necessário
python --version

# Criar virtual environment
python -m venv fomm_env
source fomm_env/bin/activate  # No Windows: fomm_env\Scripts\activate

# Instalar dependências
pip install torch torchvision torchaudio
pip install opencv-python pillow numpy imageio imageio-ffmpeg scipy scikit-image

# Clonar First Order Motion Model
git clone https://github.com/AliakseiAdomau/first-order-model.git
cd first-order-model

# Baixar checkpoint pré-treinado
mkdir -p checkpoints
cd checkpoints
wget https://drive.google.com/uc?id=1PyQJmkdksJ6UlwJ4V-BMlMKIMrQMb8KN -O vox-cpk.pth.tar
cd ..

echo "✅ Setup completo! Pronto para usar."
