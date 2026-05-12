**GBP EXPRESS**

**INFORME TÉCNICO FUNCIONAL (ITF)**

**📋 ITF — apps/desktop/src/components/ITF-LocationForm.tsx**

1.  Propósito Componente de formulario para crear nuevas ubicaciones de Google Business Profile en el sistema GBP Express.

2.  Responsabilidades y límites Hace: Proporciona formulario completo con validación para crear nuevas ubicaciones. No hace: No implementa lógica de negocio compleja (solo captura y validación de datos). Dependencias: React Router para navegación, Lucide React para iconos, Tauri API para comunicación con backend.

3.  Interfaces Componente funcional React sin props. Input: Datos del formulario a través de estado local. Output: Estructura JSX con formulario y manejo de envío.

4.  Modelos de datos interface LocationFormData { name: string address: string phone: string website: string placeId: string }

interface FormErrors { name?: string address?: string phone?: string website?: string placeId?: string general?: string }

5.  Configuración Variables relevantes:

- Estados para formulario, errores, carga y envío

- Validación en tiempo real de campos

- Manejo de envío asíncrono con feedback visual

6.  Errores y fallos previstos Error: Validación fallida, error al crear ubicación. Manejo: Mensajes de error específicos por campo y mensaje general.

7.  Seguridad y privacidad PII: No maneja PII directamente. Cifrado: No aplica (componente de presentación). Seguridad: Validación de entrada para prevenir datos incorrectos.

8.  Pruebas Unit: Verificar validación de formulario con diferentes inputs. Integration: Probar envío y navegación después de creación exitosa.

9.  Performance Complejidad: O(1) para renderizado y validación. Impacto: Mínimo, solo durante interacción del usuario.

10. Telemetría Logs errores en consola para depuración.

11. TODOs y decisiones TODO: Conectar con backend real para creación de ubicaciones. Decisión: Usar validación en tiempo real con feedback visual inmediato.

**Conclusión**

Fortalezas: Formulario completo con validación, feedback visual claro, manejo de estados robusto. Debilidades: Creación simulada actualmente, sin autocompletado de direcciones. Conexiones: Es el punto de entrada para agregar nuevas ubicaciones al sistema. Utilidad: Proporciona una interfaz intuitiva para la gestión inicial de ubicaciones.

Vigésimo octavo archivo creado y documentado.
