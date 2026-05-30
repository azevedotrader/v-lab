#!/usr/bin/env python3
"""
Motion Transfer para Avatares de IA
Copia movimentos de um vídeo para sua imagem estática
"""

import os
import sys
import cv2
import imageio
import numpy as np
from argparse import ArgumentParser
from pathlib import Path

# Importar FOMM
try:
    from modules.generator import OcclusionAwareGenerator
    from modules.discriminator import MultiScaleDiscriminator
    from modules.keypoint_detector import KPDetector
except ImportError:
    print("⚠️ FOMM não encontrado. Execute setup primeiro.")
    sys.exit(1)

import torch
from torch import nn
from collections import OrderedDict


class MotionTransfer:
    def __init__(self, checkpoint_path="checkpoints/vox-cpk.pth.tar", device="cuda" if torch.cuda.is_available() else "cpu"):
        """
        Inicializa o modelo FOMM
        """
        self.device = device
        self.checkpoint = torch.load(checkpoint_path, map_location=self.device)

        # Carrega configuração
        self.config = self.checkpoint['config']

        # Inicializa modelos
        self.generator = OcclusionAwareGenerator(
            **self.config['model_params']['generator_params'],
            **self.config['model_params']['common_params']
        )
        self.kp_detector = KPDetector(
            **self.config['model_params']['kp_detector_params'],
            **self.config['model_params']['common_params']
        )

        # Carrega pesos
        self.generator.load_state_dict(self.checkpoint['generator'])
        self.kp_detector.load_state_dict(self.checkpoint['kp_detector'])

        # Modo eval
        self.generator.eval()
        self.kp_detector.eval()
        self.generator.to(self.device)
        self.kp_detector.to(self.device)

        print(f"✅ Modelo carregado em {self.device}")

    def read_video(self, video_path):
        """Lê vídeo e retorna frames"""
        print(f"📹 Lendo vídeo: {video_path}")
        vid = imageio.get_reader(video_path)
        frames = []

        for frame in vid:
            frames.append(frame)

        print(f"   {len(frames)} frames extraídos")
        return np.array(frames)

    def read_image(self, image_path):
        """Lê imagem"""
        print(f"🖼️  Lendo imagem: {image_path}")
        img = imageio.imread(image_path)
        return np.array(img)

    def normalize_frame(self, frame):
        """Normaliza frame para tensor"""
        return torch.from_numpy(frame.astype(np.float32)).permute(2, 0, 1).unsqueeze(0).to(self.device) / 255.0

    def transfer_motion(self, source_image, video_path, output_path="output.mp4", relative=True, adapt_movement_scale=True):
        """
        Aplica movimentos do vídeo à imagem

        Args:
            source_image: caminho da imagem estática (sua IA)
            video_path: caminho do vídeo com movimentos
            output_path: caminho do vídeo de saída
            relative: usar transformações relativas (melhor qualidade)
            adapt_movement_scale: adaptar escala de movimento
        """

        # Lê entrada
        source = self.read_image(source_image)
        driving_frames = self.read_video(video_path)

        # Normaliza resolução
        h, w = source.shape[:2]
        driving_frames = np.array([cv2.resize(frame, (w, h)) for frame in driving_frames])

        source_tensor = self.normalize_frame(source)

        # Extrai keypoints da fonte
        with torch.no_grad():
            source_kp = self.kp_detector(source_tensor)

        print("🎬 Processando frames...")
        output_frames = []

        with torch.no_grad():
            for i, driving_frame in enumerate(driving_frames):
                driving_tensor = self.normalize_frame(driving_frame)
                driving_kp = self.kp_detector(driving_tensor)

                # Calcula diferença de keypoints
                if relative:
                    kp_diff = driving_kp['value'] - source_kp['value']
                    kp_norm = kp_diff
                else:
                    kp_norm = driving_kp['value']

                # Adapta escala se necessário
                if adapt_movement_scale:
                    movement_scale = torch.mean(torch.abs(driving_kp['value'] - source_kp['value']))
                    if movement_scale > 0.1:
                        kp_norm = kp_norm * 0.8

                # Gera frame animado
                output = self.generator(source_tensor, {'value': source_kp['value'] + kp_norm})
                output_frame = (output['prediction'].squeeze(0).permute(1, 2, 0).cpu().numpy() * 255).astype(np.uint8)

                output_frames.append(output_frame)

                # Progress
                if (i + 1) % 10 == 0:
                    print(f"   [{i+1}/{len(driving_frames)}] frames processados")

        # Salva vídeo de saída
        print(f"💾 Salvando vídeo em: {output_path}")

        writer = imageio.get_writer(output_path, fps=driving_frames.shape[0] // 10)
        for frame in output_frames:
            writer.append_data(frame)
        writer.close()

        print("✨ Pronto! Vídeo gerado com sucesso!")
        return output_path


def main():
    parser = ArgumentParser()
    parser.add_argument("--source", required=True, help="Caminho da imagem (sua IA)")
    parser.add_argument("--video", required=True, help="Caminho do vídeo com movimentos")
    parser.add_argument("--output", default="output_animated.mp4", help="Caminho do vídeo de saída")
    parser.add_argument("--checkpoint", default="checkpoints/vox-cpk.pth.tar", help="Caminho do checkpoint")
    parser.add_argument("--gpu", type=int, default=0, help="GPU a usar (default: 0)")

    args = parser.parse_args()

    # Configura device
    device = f"cuda:{args.gpu}" if torch.cuda.is_available() else "cpu"

    # Inicializa e executa
    mt = MotionTransfer(checkpoint_path=args.checkpoint, device=device)
    mt.transfer_motion(args.source, args.video, args.output)


if __name__ == "__main__":
    main()
