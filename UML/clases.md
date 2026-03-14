```mermaid
classDiagram

class Cronometro{
tiempoActual
estado
iniciar()
pausar()
reiniciar()
}

class RegistroTiempo{
id
valor
}

class Historial{
listaTiempos
agregarTiempo()
obtenerHistorial()
}

Cronometro --> Historial
Historial --> RegistroTiempo
```