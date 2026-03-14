```mermaid
flowchart TD

Inicio --> IniciarCronometro

IniciarCronometro --> CronometroActivo

CronometroActivo --> CapturarTiempo

CapturarTiempo --> GuardarRegistro

GuardarRegistro --> CronometroActivo

CronometroActivo --> PausarCronometro

PausarCronometro --> Fin
```