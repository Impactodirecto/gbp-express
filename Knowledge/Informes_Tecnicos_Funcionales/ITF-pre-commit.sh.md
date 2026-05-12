**GBP EXPRESS**

**INFORME TÉCNICO FUNCIONAL (ITF)**

**📋 ITF — scripts/ITF-pre-commit.sh**

1.  Propósito Script de pre-commit que valida que cada archivo de código tenga su correspondiente ITF antes de permitir un commit.

2.  Responsabilidades y límites Hace: Verifica existencia de ITFs para archivos modificados con extensiones .ts, .rs o .sql. No hace: No valida el contenido de los ITFs (solo su existencia). Dependencias: Git CLI, bash shell.

3.  Interfaces Script de shell ejecutable sin parámetros. Input: Lista de archivos modificados obtenida de git diff --cached. Output: Código de salida 0 si todos los ITFs existen, 1 si faltan ITFs.

4.  Modelos de datos No aplica (script de shell).

5.  Configuración Variables relevantes:

- required_extensions: Array con extensiones que requieren ITF

- Funciones needs_itf() e itf_exists() para validación

- Contadores para seguimiento de archivos faltantes

6.  Errores y fallos previstos Error: ITFs faltantes, permisos de ejecución incorrectos. Manejo: Bloqueo del commit con mensaje descriptivo y lista de archivos faltantes.

7.  Seguridad y privacidad PII: No maneja PII directamente. Cifrado: No aplica (script de validación). Seguridad: Solo valida estructura de archivos, no accede a contenido.

8.  Pruebas Integration: Probar con archivos con y sin ITFs. Manual: Verificar comportamiento con diferentes tipos de archivos.

9.  Performance Complejidad: O(n) donde n es número de archivos modificados. Impacto: Mínimo, solo durante commit.

10. Telemetría Muestra resumen de validación en consola con contadores y resultados.

11. TODOs y decisiones TODO: Agregar validación básica de contenido de ITFs en el futuro. Decisión: Usar convención ITF-nombre.ext para facilitar búsqueda.

**Conclusión**

Fortalezas: Validación automática de documentación, previene commits incompletos, mensajes claros. Debilidades: No valida contenido de ITFs, solo verifica existencia. Conexiones: Se integra con el flujo de Git para garantizar calidad de documentación. Utilidad: Asegura que todo código nuevo esté debidamente documentado según estándares ISLL.

Vigésimo sexto archivo creado y documentado.
