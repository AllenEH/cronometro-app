```mermaid
sequenceDiagram

participant Operador
participant Sistema
participant Cronometro
participant Historial

Operador->>Sistema: iniciarCronometro()
Sistema->>Cronometro: iniciar()

Operador->>Sistema: capturarTiempo()

Sistema->>Cronometro: obtenerTiempo()
Sistema->>Historial: guardarTiempo()

Operador->>Sistema: verHistorial()

Sistema->>Historial: obtenerTiempos()
Sistema-->>Operador: mostrarLista
```