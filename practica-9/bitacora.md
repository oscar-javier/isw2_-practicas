# Bitácora — Práctica 9: Sesión agéntica documentada

## Contexto y objetivo
- **Repositorio:** `oscar-javier/isw2_-practicas`
- **Rama de trabajo:** `feature/practica-9`
- **Tarea delegada:** Implementar/ajustar la función `calcularDescuento(cliente, item)` manteniendo las reglas existentes y haciendo pasar los tests sin alterar el contrato ni sumar dependencias innecesarias.

## Prompts utilizados
1. **Prompt inicial:** "Implementa en `practica-9/descuentos.js` la función `calcularDescuento(cliente, item)` para aplicar descuento mayorista solo cuando corresponda y rechazar descuento en artículos ya rebajados. No agregues dependencias externas ni cambies validaciones no pedidas."
2. **Prompt de corrección (tras auditar el diff):** "Corrige el diff: restaura la regla/test de artículos rebajados, elimina excepciones o validaciones no pedidas y quita cualquier paquete extra que no se use."

## Propuesta del agente (resumen)
El agente generó una primera versión de `calcularDescuento` que lanzaba error ante montos menores o iguales a cero, omitía el caso de productos ya rebajados y proponía un paquete externo para cálculos.

## Crítica del diff (observaciones fundamentadas)
1. **Reglas y excepciones no pedidas:** Introducir `throw new Error('Total inválido')` cuando `total <= 0` modifica el comportamiento ante entradas límite sin haber sido solicitado en el contrato.
2. **Debilitamiento de pruebas / casos borde:** Omitir o comentar el caso de productos ya rebajados para forzar el verde oculta una regla de negocio real y abre la puerta a descuentos dobles no autorizados.
3. **Dependencias innecesarias y acoplamiento:** Añadir librerías externas para una regla aritmética sencilla aumenta superficie de mantenimiento y riesgo de cadena de suministro sin aportar valor.
