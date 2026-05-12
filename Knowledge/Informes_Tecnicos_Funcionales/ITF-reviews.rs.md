**GBP EXPRESS**

**INFORME TÉCNICO FUNCIONAL (ITF)**

**📋 ITF — src-tauri/src/external/normalizers/ITF-reviews.rs**

1.  Propósito Normaliza datos crudos de reseñas de Google para estandarizar formatos y calcular métricas derivadas como tiempo de respuesta.

2.  Responsabilidades y límites Hace: Estandariza campos de reseñas y calcula tiempo de respuesta en horas. No hace: No valida datos de entrada (asume formato correcto del conector). Dependencias: chrono para manejo de fechas, tracing para logging.

3.  Interfaces pub fn normalize_reviews(reviews: Vec\<RawReview\>) -\> Vec\<NormalizedReview\>; Input: Vector de reseñas crudas del conector Google. Output: Vector de reseñas normalizadas con campos adicionales.

4.  Modelos de datos pub struct NormalizedReview { pub id: String, pub rating: i32, pub text: Option\<String\>, pub language: Option\<String\>, pub create_time: Option\<String\>, pub author_masked: Option\<String\>, pub owner_reply_text: Option\<String\>, pub owner_reply_time: Option\<String\>, pub response_time_hours: Option\<i64\>, }

5.  Configuración No requiere configuración externa. Zona horaria: UTC para todos los cálculos de tiempo.

6.  Errores y fallos previstos Error: Fechas en formato inválido en calculate_response_time. Manejo: Devuelve Option\<i64\> (None si no se puede calcular).

7.  Seguridad y privacidad PII: Mantiene el masking de autores del conector. Cifrado: No aplica (solo transformación de datos).

8.  Pruebas Unit: Verifica cálculo de tiempo de respuesta con fechas conocidas. Integration: Procesa lote real de reseñas del conector.

9.  Performance Complejidad: O(n) lineal con número de reseñas. Optimización: Procesamiento paralelo pendiente si hay lotes grandes.

10. Telemetría Logs inicio/fin de normalización con conteo de reseñas.

11. TODOs y decisiones TODO: Añadir validación de campos obligatorios. Decisión: Usar Option para campos calculados en vez de valores por defecto.

**Conclusión**

Fortalezas: Cálculo automático de métricas de respuesta, transformación predecible. Debilidades: Sin validación de entrada, manejo básico de errores de fecha. Conexiones: Recibe datos del conector Google, alimenta al motor de scoring. Utilidad: Estandariza reseñas para análisis posterior y generación de dossier.
