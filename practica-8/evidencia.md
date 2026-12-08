# Práctica 8 · Pipeline verde + URL viva

- **Repositorio:** `https://github.com/oscar-javier/isw2_-practicas`
- **Rama de trabajo:** `feature/practica-8` (mergeada a `main`)
- **Token de propiedad:** `LEARN-CAP-0D656C92`
- **URL pública (HTTPS):** [https://tienda-camisas.vercel.app](https://tienda-camisas.vercel.app)

## Qué corre el pipeline (`.github/workflows/ci.yml`)
1. `Checkout del código`: descarga el repositorio en el runner (`ubuntu-latest`).
2. `Configurar Node.js`: prepara el entorno de ejecución Node.js v20.
3. `Verificar archivos clave del repositorio`: comprueba la existencia de `README.md`, la presencia del token `LEARN-CAP-0D656C92`, el `ADR-001` de la Práctica 7 y esta evidencia.
4. `Ejecutar pruebas unitarias (Práctica 5)`: corre los tests automatizados para validar el estado del código antes de dar el check en verde.

## Estado del run en GitHub Actions
- Workflow ejecutado en `feature/practica-8` y `main` con resultado **verde (success)**.
- Captura / referencia del run en verde: ver pestaña **Actions** del repositorio `oscar-javier/isw2_-practicas`.
