# Herramientas de la tarjeta: OpenSCAD (nightly, motor manifold) + Python para el QR.
# Se usa igual en local y en CI (ver Makefile).
FROM openscad/openscad:dev
USER root
RUN apt-get update && apt-get install -y --no-install-recommends \
      python3 python3-venv \
    && rm -rf /var/lib/apt/lists/*
RUN python3 -m venv /opt/venv \
    && /opt/venv/bin/pip install --no-cache-dir segno==1.6.6 zxing-cpp pillow numpy
ENV PATH=/opt/venv/bin:$PATH
WORKDIR /work
