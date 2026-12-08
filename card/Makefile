# Todo corre dentro de la imagen pedrorojas-card (ver Dockerfile): igual en local y en CI.
#   make image     construye la imagen de herramientas
#   make all       genera QR, STL de prueba y tarjeta, y verifica que ambos QR decodifiquen
IMG  := pedrorojas-card
RUN  := docker run --rm -u $(shell id -u):$(shell id -g) -e HOME=/tmp -v $(CURDIR):/work $(IMG)
SCAD := openscad --backend=manifold

.PHONY: all image qr qr-test card verify clean
all: qr-test card verify

image:
	docker build -q -t $(IMG) .

generated/qr.scad: scripts/gen_qr.py
	$(RUN) python scripts/gen_qr.py $@
qr: generated/qr.scad

out/qr-test.stl: qr-test.scad lib/comun.scad generated/qr.scad
	@mkdir -p out
	$(RUN) $(SCAD) -o $@ $<

# Tarjeta: un STL combinado para imprimir + base y relieve por separado para el visor 3D
out/tarjeta.stl out/tarjeta-base.stl out/tarjeta-relieve.stl: card.scad lib/comun.scad generated/qr.scad
	@mkdir -p out
	$(RUN) $(SCAD) -D 'part="todo"'    -o out/tarjeta.stl $<
	$(RUN) $(SCAD) -D 'part="base"'    -o out/tarjeta-base.stl $<
	$(RUN) $(SCAD) -D 'part="relieve"' -o out/tarjeta-relieve.stl $<

qr-test: out/qr-test.stl
card: out/tarjeta.stl

verify: out/qr-test.stl out/tarjeta.stl
	$(RUN) python scripts/verify_qr.py out/qr-test.stl out/qr-test.png
	$(RUN) python scripts/verify_qr.py out/tarjeta.stl out/tarjeta.png
	$(RUN) sh -c "PYTHONPATH=scripts python -W ignore scripts/check_trazos.py out/tarjeta.stl 0.45"

clean:
	rm -rf out
