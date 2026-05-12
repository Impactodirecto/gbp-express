**GBP EXPRESS**

**INFORME TÉCNICO FUNCIONAL (ITF)**

**📋 ITF — src-tauri/src/core/ITF-scoring.rs**

1.  Propósito Calcula puntuaciones cuantitativas para ubicaciones GBP en cuatro dimensiones: completitud, potencial de conversión, reputación y actividad.

2.  Responsabilidades y límites Hace: Calcula scores normalizados (0-100) basados en reseñas y métricas derivadas. No hace: No considera datos de la ubicación (solo reseñas). Dependencias: chrono para manejo de fechas, tracing para logging.

3.  Interfaces pub fn calculate_scores(reviews: &\[NormalizedReview\]) -\> LocationScores; Input: Slice de reseñas normalizadas. Output: Estructura con cuatro puntuaciones más un overall promedio.

4.  Modelos de datos pub struct LocationScores { pub completitud: f64, pub conversion_potencial: f64, pub reputacion: f64, pub actividad: f64, pub overall: f64, }

5.  Configuración No requiere configuración externa. Pesos fijos: 25% para cada dimensión en overall.

6.  Errores y fallos previstos Error: Fechas en formato inválido en cálculo de actividad. Manejo: Ignora reseñas con fechas inválidas.

7.  Seguridad y privacidad PII: No maneja PII directamente (solo datos agregados). Cifrado: No aplica (solo cálculos numéricos).

8.  Pruebas Unit: Verifica cálculos con datos de prueba conocidos. Integration: Procesa lote real de reseñas normalizadas.

9.  Performance Complejidad: O(n) lineal con número de reseñas. Optimización: Procesamiento paralelo pendiente para lotes grandes.

10. Telemetría Logs inicio/fin con puntuaciones calculadas.

11. TODOs y decisiones TODO: Añadir configuración de pesos por dimensión. Decisión: Usar f64 en vez de porcentajes enteros para mayor precisión.

**Conclusión**

Fortalezas: Cálculo multidimensional, algoritmos transparentes, logging detallado. Debilidades: Solo considera reseñas (no otros datos de GBP), pesos fijos. Conexiones: Recibe reseñas normalizadas, alimenta al generador de dossier. Utilidad: Proporciona métricas cuantitativas para evaluación y benchmarking.
