# El Margen de lo Posible

Producto comunicativo transmedia sobre incertidumbre estadística, contexto metodológico y límites de interpretación.

## Ecosistema

1. [Simulador de supuestos](simulador.html): demuestra con datos sintéticos cómo cambian media, mediana y ajuste económico.
2. [Árbol de la Duda Razonable](matriz.html): ofrece un protocolo autónomo para auditar una afirmación.
3. [Archivo Clínico](archivo.html): permite practicar con casos breves y criterios visibles.

Las tres piezas comparten un único mensaje: **antes de confiar en una conclusión, revisa qué mide, de dónde salen los datos, qué supuestos usa y qué información falta**.

## Alcance y seguridad metodológica

- Los datos incluidos son inventados y didácticos.
- No representan a INEGI, ENOE, México ni a ningún mercado laboral real.
- Ninguna pieza atribuye intención a personas, medios o instituciones.
- Las cifras oficiales no deben añadirse hasta contar con una extracción reproducible y documentada.
- El ajuste real del 4% es un supuesto de demostración, no una tasa oficial.

## Ejecución local

```bash
python3 -m http.server 4173
```

Después, abre `http://localhost:4173/`.

No requiere dependencias ni servidor de producción. GitHub Pages puede publicar la rama `main` desde la raíz.
