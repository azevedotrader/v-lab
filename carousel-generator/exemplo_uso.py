#!/usr/bin/env python3
"""
Exemplo prático de como usar Motion Transfer
Personalize este script com seus arquivos
"""

import subprocess
import sys
from pathlib import Path

# ===================================================
# CONFIGURE ESSES VALORES COM SEUS ARQUIVOS
# ===================================================

# Caminho da sua imagem de IA
SOURCE_IMAGE = "sua_ia.jpg"

# Caminho do vídeo com movimentos que quer copiar
DRIVING_VIDEO = "video_movimentos.mp4"

# Caminho de saída (onde o vídeo será salvo)
OUTPUT_VIDEO = "resultado_animado.mp4"

# ===================================================

def main():
    """Executa motion transfer"""

    print("\n" + "="*50)
    print("🎬 Motion Transfer - Animador de IA")
    print("="*50 + "\n")

    # Validação
    print("📋 Validando arquivos...")

    if not Path(SOURCE_IMAGE).exists():
        print(f"❌ Erro: Imagem não encontrada: {SOURCE_IMAGE}")
        print(f"   Coloque a imagem no mesmo diretório ou forneça o caminho completo")
        sys.exit(1)

    if not Path(DRIVING_VIDEO).exists():
        print(f"❌ Erro: Vídeo não encontrado: {DRIVING_VIDEO}")
        print(f"   Coloque o vídeo no mesmo diretório ou forneça o caminho completo")
        sys.exit(1)

    print(f"✅ Imagem: {SOURCE_IMAGE}")
    print(f"✅ Vídeo: {DRIVING_VIDEO}")
    print(f"✅ Saída: {OUTPUT_VIDEO}\n")

    # Constrói comando
    cmd = [
        "python",
        "motion_transfer_simple.py",
        "--source", SOURCE_IMAGE,
        "--video", DRIVING_VIDEO,
        "--output", OUTPUT_VIDEO
    ]

    print("🚀 Iniciando processamento...\n")

    try:
        # Executa
        result = subprocess.run(cmd, check=True)

        if result.returncode == 0:
            print("\n" + "="*50)
            print("✅ SUCESSO!")
            print("="*50)
            print(f"\n🎥 Vídeo salvo em: {OUTPUT_VIDEO}")
            print("\n📊 Próximos passos:")
            print(f"   1. Abra o arquivo: {OUTPUT_VIDEO}")
            print("   2. Se gostar, tente com outros vídeos")
            print("   3. Ajuste as imagens se precisar de melhor qualidade\n")

    except subprocess.CalledProcessError as e:
        print(f"\n❌ Erro ao processar: {e}")
        sys.exit(1)
    except FileNotFoundError:
        print("\n❌ Erro: motion_transfer_simple.py não encontrado")
        print("   Certifique-se de que está no mesmo diretório\n")
        sys.exit(1)


if __name__ == "__main__":
    main()
