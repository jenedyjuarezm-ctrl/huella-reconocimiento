# El Margen de lo Posible

Producto comunicativo transmedia sobre cómo interpretar datos con precisión y contexto.

## Tres piezas independientes

1. **Laboratorio:** `laboratorio.html`. Compara los valores publicados de Cuba en 2023 y 2024 y permite calcular el cambio sin atribuir causas.
2. **Árbol de la Duda:** `guia.html`. Guía visual e imprimible con cinco preguntas para revisar el contexto de una cifra.
3. **Dossier:** `archivo.html`. Plantilla editorial que separa dato observado, cálculo, interpretación y opinión.

## Caso verificado

- Publicador: Banco Mundial / World Development Indicators.
- Fuente original indicada: Unión Internacional de Telecomunicaciones (ITU).
- Indicador: `IT.NET.USER.ZS` — _Individuals using the Internet (% of population)_.
- Territorio: Cuba.
- 2023: 69,2 %.
- 2024: 70,0 %.
- Cambio: 70,0 − 69,2 = +0,8 puntos porcentuales.

Antes de publicar una actualización, ejecutar:

```bash
python3 scripts/reproducir.py --verificar-fuente
python3 -m unittest discover -s tests -v
```

La verificación externa es opcional y nunca modifica el CSV automáticamente.

## Reproducción local

```bash
python3 -m http.server 4173
```

Abrir `http://localhost:4173/`.

## Limitaciones

- Dos observaciones no constituyen una tendencia larga.
- El indicador no permite atribuir causalidad.
- No mide calidad, velocidad, precio, frecuencia diaria ni distribución interna.
- No se calcula incertidumbre sin una fuente que la proporcione.
- La cifra puede ser revisada por el publicador.

## Archivos principales

- `FUENTES.md`: procedencia y trazabilidad.
- `METODOLOGIA.md`: criterios editoriales y límites.
- `REPRODUCCION.md`: instrucciones de reproducción.
- `EVALUACION.md`: protocolo de evaluación con usuarios.
- `ANALISIS-PREPUBLICACION.md`: estado previo a publicación.
- `data/indicador-internet-cuba.csv`: instantánea versionada.
- `data/metadata.json`: metadatos del caso.
- `scripts/reproducir.py`: lectura, validación y cálculo.
- `tests/test_reproducibilidad.py`: pruebas mínimas.
