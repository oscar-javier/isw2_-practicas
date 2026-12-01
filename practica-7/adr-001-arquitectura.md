# ADR-001: Estilo arquitectónico para el sistema de prácticas ISW2

- **Estado:** Aceptado
- **Fecha:** 2026-11-30

---

## Contexto
El sistema en evaluación requiere organizar su lógica de negocio, interfaces de entrada/salida y adaptadores de persistencia o servicios externos con fronteras claras, manteniendo facilidad de prueba, evolución incremental y bajo costo operativo en esta etapa.

---

## Opciones evaluadas

### Opción 1: Monolito modular
Consiste en una única unidad desplegable dividida en módulos cohesivos (dominio/reglas, casos de uso/aplicación, interfaz y adaptadores de infraestructura).
- **Ventajas:** Despliegue y depuración sencillos, comunicación directa en memoria sin latencia de red, y facilidad para refactorizar y aislar adaptadores detrás de puertos.
- **Desventajas:** Exige disciplina interna para evitar acoplamientos cruzados entre módulos; el escalado horizontal aplica al conjunto de la unidad desplegable.

### Opción 2: Microservicios
Consiste en separar el sistema en servicios independientes comunicados por red, cada uno con su propio ciclo de despliegue y almacén de datos.
- **Ventajas:** Escalado y despliegue independientes por servicio; mayor aislamiento de fallos entre servicios.
- **Desventajas:** Alta sobrecarga operativa y de infraestructura (red, latencia, consistencia distribuida, observabilidad y despliegue) desproporcionada para el tamaño actual del sistema.

### Opción 3: Serverless
Consiste en ejecutar la lógica mediante funciones gestionadas bajo demanda disparadas por eventos o peticiones HTTP.
- **Ventajas:** Escalado automático elástico y pago por uso sin administrar servidores.
- **Desventajas:** Posible latencia por *cold start*, dispersión de la lógica si no se estructura bien y mayor complejidad en pruebas locales integrales o flujos compartidos.

---

## Decisión
Se adopta el **Monolito modular** (Opción 1) como estilo arquitectónico base, manteniendo las reglas de negocio y casos de uso separados de la interfaz y de los adaptadores de infraestructura.

---

## Consecuencias

### Positivas
- Claridad en la separación de responsabilidades y respeto a la regla de dependencia.
- Simplicidad para probar casos de uso intercambiando adaptadores (como repositorios en memoria frente a implementaciones externas).
- Menor complejidad operativa y de mantenimiento inicial.

### Negativas y trade-offs
- Requiere mantener convenciones y revisiones para no mezclar capas ni acoplar módulos innecesariamente.
- Si en el futuro un componente exige escalado independiente específico, deberá extraerse de forma explícita.

---

## Diagrama de arquitectura (Mermaid)

```mermaid
flowchart TB
    actor["👤 Usuario / Cliente"]

    subgraph monolito["Monolito Modular"]
        ui["🖥️ Interfaz"]
        app["⚙️ Casos de Uso y Dominio"]
        infra["🔌 Adaptadores / Infraestructura"]
    end

    ext["🗄️ Base de Datos / Servicios Externos"]

    actor -->|"Interactúa"| ui
    ui -->|"Invoca"| app
    app -->|"Usa puerto / interfaz"| infra
    infra -->|"Conecta"| ext
```