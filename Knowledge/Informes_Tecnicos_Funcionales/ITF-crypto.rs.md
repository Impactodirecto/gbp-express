**GBP EXPRESS**

**INFORME TÉCNICO FUNCIONAL (ITF)**

**📋 ITF — src-tauri/src/shared/crypto.rs**

**1. Propósito**

Provee funciones de cifrado/descifrado simétrico para snapshots de reseñas usando libsodium (secretbox).

**2. Responsabilidades y límites**

- **Hace**: Cifra/descifra datos con nonce + clave.

- **No hace**: No gestiona almacenamiento de claves (usa keyring de Tauri).

- **Dependencias**: **sodiumoxide**.

**3. Interfaces**

rust

pub fn generate_key() -\> Result\<secretbox::Key, CryptoError\>;

pub fn encrypt(data: &\[u8\], key: &secretbox::Key) -\> Result\<Vec\<u8\>, CryptoError\>;

pub fn decrypt(encrypted_data: &\[u8\], key: &secretbox::Key) -\> Result\<Vec\<u8\>, CryptoError\>;

- **Input**: Datos crudos + clave de 32 bytes.

- **Output**: Datos cifrados (nonce + ciphertext) o error.

#### 4. Modelos de datos

rust

pub enum CryptoError {

KeyGenerationFailed,

EncryptionFailed,

DecryptionFailed,

InvalidKeyLength,

}

#### 5. Configuración

- Clave maestra: Almacenada en keyring de Tauri (**ENCRYPTION_MASTER_KEY**).

- Permiso: Acceso a keyring del sistema.

#### 6. Errores y fallos previstos

- **Error**: Clave inválida o datos corruptos.

- **Manejo**: Propaga **CryptoError** con mensajes descriptivos.

#### 7. Seguridad y privacidad

- **PII**: Los datos cifrados nunca exponen PII.

- **Claves**: Generadas aleatoriamente (nunca hardcodeadas).

#### 8. Pruebas

- **Unit**: Verifica cifrado/descifrado con datos conocidos.

- **Integration**: Prueba con clave real del keyring.

#### 9. Performance

- **Complejidad**: O(n) (lineal con tamaño de datos).

- **Impacto**: Optimizado con libsodium (native).

#### 10. Telemetría

No emite logs (evita exposición de operaciones criptográficas).

#### 11. TODOs y decisiones

- **TODO**: Integrar con keyring de Tauri para gestión de claves.

- **Decisión**: Usar secretbox (más simple que box para datos locales).

### **✅ Conclusión**

**Fortalezas**: Seguro (libsodium), manejo claro de errores, no bloqueante.\
**Debilidades**: Requiere clave externa (keyring).\
**Conexiones**: Usado por **snapshot.rs** para cifrar reseñas.\
**Utilidad**: Protección de datos sensibles en reposo (crítico para cumplimiento GDPR).

**Segundo archivo creado y documentado.** 🛑
