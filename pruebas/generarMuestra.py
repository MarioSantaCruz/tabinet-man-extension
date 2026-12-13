# SPDX-FileCopyrightText: 2026 Mario Santacruz
# SPDX-License-Identifier: GPL-3.0-only

"""Genera el video local de la mesa de pruebas con OpenCV."""
from pathlib import Path

import cv2
import numpy as np


destino = Path(__file__).with_name("videoPrueba.webm")
video = cv2.VideoWriter(str(destino), cv2.VideoWriter_fourcc(*"VP80"), 24, (480, 270))
if not video.isOpened():
    raise RuntimeError("OpenCV necesita un codificador VP8 para generar la muestra.")

try:
    for cuadro in range(144):
        imagen = np.full((270, 480, 3), (204, 244, 255), dtype=np.uint8)
        x = 45 + cuadro * 2
        cv2.rectangle(imagen, (30, 32), (450, 237), (31, 15, 37), 4)
        cv2.rectangle(imagen, (31, 32), (449, 76), (31, 15, 125), -1)
        cv2.putText(imagen, "MUESTRA PIP", (53, 61), cv2.FONT_HERSHEY_SIMPLEX,
                    0.7, (204, 244, 255), 2, cv2.LINE_AA)
        cv2.rectangle(imagen, (x, 116), (x + 90, 171), (0, 175, 255), -1)
        cv2.rectangle(imagen, (x, 116), (x + 90, 171), (31, 15, 37), 4)
        cv2.putText(imagen, f"{cuadro // 24 + 1} / 6", (374, 213),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.52, (31, 15, 37), 1, cv2.LINE_AA)
        video.write(imagen)
finally:
    video.release()
