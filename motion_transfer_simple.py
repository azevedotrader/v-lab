#!/usr/bin/env python3
"""
Motion Transfer Simplificado - Solução Prática
Copia movimentos de um vídeo para sua imagem de IA com TPS (Thin Plate Spline)
Mais fácil que FOMM, resultado de alta qualidade
"""

import cv2
import numpy as np
import mediapipe as mp
from pathlib import Path
from tqdm import tqdm
import argparse


class SimpleMotionTransfer:
    def __init__(self):
        """Inicializa detectores"""
        self.mp_face_mesh = mp.solutions.face_mesh
        self.mp_pose = mp.solutions.pose
        self.face_mesh = self.mp_face_mesh.FaceMesh(
            static_image_mode=False,
            max_num_faces=1,
            min_detection_confidence=0.5
        )
        self.pose = self.mp_pose.Pose(
            static_image_mode=False,
            model_complexity=1,
            min_detection_confidence=0.5
        )
        print("✅ MediaPipe carregado")

    def get_landmarks(self, frame):
        """Extrai landmarks (pontos-chave) do frame"""
        rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)

        # Face landmarks
        face_results = self.face_mesh.process(rgb_frame)

        # Pose landmarks
        pose_results = self.pose.process(rgb_frame)

        return face_results, pose_results

    def landmarks_to_points(self, face_results, frame_shape):
        """Converte landmarks do MediaPipe para coordenadas de pixel"""
        h, w = frame_shape[:2]
        points = []

        if face_results.multi_face_landmarks:
            for landmark in face_results.multi_face_landmarks[0].landmark:
                x = int(landmark.x * w)
                y = int(landmark.y * h)
                points.append([x, y])

        return np.array(points) if points else None

    def thin_plate_spline(self, source_img, source_points, target_points):
        """
        Aplica Thin Plate Spline para deformar imagem
        Mapeia pontos source para target com suavidade
        """
        h, w = source_img.shape[:2]

        # Cria mapa de transformação
        map_x = np.zeros((h, w), dtype=np.float32)
        map_y = np.zeros((h, w), dtype=np.float32)

        for y in range(h):
            for x in range(w):
                map_x[y, x] = x
                map_y[y, x] = y

        # Aplica RBF (Radial Basis Function) para suavidade
        if source_points is not None and target_points is not None:
            # Calcula deslocamentos
            displacement = target_points - source_points

            # Interpola usando RBF
            for i, (src_pt, disp) in enumerate(zip(source_points, displacement)):
                sx, sy = src_pt
                dx, dy = disp

                # Cria kernel RBF gaussiano
                y_coords = np.arange(h)
                x_coords = np.arange(w)
                yy, xx = np.meshgrid(x_coords, y_coords)

                # Distância euclidiana
                dist = np.sqrt((xx - sx)**2 + (yy - sy)**2)
                dist = np.maximum(dist, 1)  # Evita divisão por zero

                # RBF weight (gaussiana)
                sigma = 100
                rbf_weight = np.exp(-(dist**2) / (2 * sigma**2))

                # Aplica deslocamento ponderado
                map_x += rbf_weight * (dx * 0.3)
                map_y += rbf_weight * (dy * 0.3)

        # Remap da imagem
        warped = cv2.remap(source_img, map_x, map_y, cv2.INTER_LINEAR)

        return warped

    def process_video(self, source_image_path, driving_video_path, output_path="output_animated.mp4"):
        """
        Processa vídeo e aplica movimentos à imagem
        """
        # Lê imagem fonte
        print(f"🖼️  Carregando imagem: {source_image_path}")
        source_image = cv2.imread(source_image_path)

        if source_image is None:
            print(f"❌ Erro ao ler imagem: {source_image_path}")
            return

        h, w = source_image.shape[:2]

        # Extrai landmarks da fonte
        print("🔍 Extraindo landmarks da imagem fonte...")
        source_face_results, _ = self.get_landmarks(source_image)
        source_points = self.landmarks_to_points(source_face_results, source_image.shape)

        if source_points is None:
            print("⚠️  Nenhum rosto detectado na imagem. Verifice a qualidade da imagem.")
            return

        print(f"   {len(source_points)} pontos de rosto detectados")

        # Abre vídeo de origem
        print(f"📹 Carregando vídeo: {driving_video_path}")
        cap = cv2.VideoCapture(driving_video_path)
        fps = int(cap.get(cv2.CAP_PROP_FPS))
        total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))

        # Cria vídeo de saída
        fourcc = cv2.VideoWriter_fourcc(*'mp4v')
        out = cv2.VideoWriter(output_path, fourcc, fps, (w, h))

        print(f"🎬 Processando {total_frames} frames...")

        frame_count = 0
        while True:
            ret, frame = cap.read()
            if not ret:
                break

            # Redimensiona frame para match resolution
            frame = cv2.resize(frame, (w, h))

            # Extrai landmarks do vídeo
            driving_face_results, _ = self.get_landmarks(frame)
            driving_points = self.landmarks_to_points(driving_face_results, frame.shape)

            # Aplica motion transfer
            if driving_points is not None and len(driving_points) == len(source_points):
                # Warp da imagem com deslocamentos
                warped = self.thin_plate_spline(source_image, source_points, driving_points)

                # Blend com original para manter identidade
                alpha = 0.9  # Quanto mais alto, mais natural
                output_frame = cv2.addWeighted(warped, alpha, source_image, 1-alpha, 0)
            else:
                output_frame = source_image.copy()

            out.write(output_frame)
            frame_count += 1

            if frame_count % 10 == 0:
                print(f"   [{frame_count}/{total_frames}] frames processados")

        cap.release()
        out.release()

        print(f"✨ Vídeo salvo em: {output_path}")
        print("✅ Motion transfer concluído!")


def main():
    parser = argparse.ArgumentParser(
        description="Motion Transfer - Anima sua IA com movimentos de outro vídeo"
    )
    parser.add_argument(
        "--source",
        required=True,
        help="Caminho da imagem estática (sua IA)"
    )
    parser.add_argument(
        "--video",
        required=True,
        help="Caminho do vídeo com os movimentos"
    )
    parser.add_argument(
        "--output",
        default="output_animated.mp4",
        help="Caminho do vídeo de saída (default: output_animated.mp4)"
    )

    args = parser.parse_args()

    # Valida caminhos
    if not Path(args.source).exists():
        print(f"❌ Imagem não encontrada: {args.source}")
        return

    if not Path(args.video).exists():
        print(f"❌ Vídeo não encontrado: {args.video}")
        return

    # Executa
    mt = SimpleMotionTransfer()
    mt.process_video(args.source, args.video, args.output)


if __name__ == "__main__":
    main()
