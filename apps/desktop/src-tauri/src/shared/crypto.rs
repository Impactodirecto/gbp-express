use sodiumoxide::crypto::secretbox;
use sodiumoxide::randombytes::randombytes;
use std::error::Error;
use std::fmt;

#[derive(Debug)]
pub enum CryptoError {
    KeyGenerationFailed,
    EncryptionFailed,
    DecryptionFailed,
    InvalidKeyLength,
}

impl fmt::Display for CryptoError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            CryptoError::KeyGenerationFailed => write!(f, "Failed to generate encryption key"),
            CryptoError::EncryptionFailed => write!(f, "Encryption failed"),
            CryptoError::DecryptionFailed => write!(f, "Decryption failed"),
            CryptoError::InvalidKeyLength => write!(f, "Invalid key length"),
        }
    }
}

impl Error for CryptoError {}

pub fn generate_key() -> Result<secretbox::Key, CryptoError> {
    secretbox::gen_key().ok_or(CryptoError::KeyGenerationFailed)
}

pub fn encrypt(data: &[u8], key: &secretbox::Key) -> Result<Vec<u8>, CryptoError> {
    let nonce = secretbox::gen_nonce();
    let ciphertext = secretbox::seal(data, &nonce, key)
        .map_err(|_| CryptoError::EncryptionFailed)?;
    
    let mut result = Vec::with_capacity(nonce.0.len() + ciphertext.len());
    result.extend_from_slice(&nonce.0);
    result.extend_from_slice(&ciphertext);
    Ok(result)
}

pub fn decrypt(encrypted_data: &[u8], key: &secretbox::Key) -> Result<Vec<u8>, CryptoError> {
    if encrypted_data.len() < secretbox::NONCEBYTES {
        return Err(CryptoError::DecryptionFailed);
    }

    let (nonce_bytes, ciphertext) = encrypted_data.split_at(secretbox::NONCEBYTES);
    let nonce = secretbox::Nonce::from_slice(nonce_bytes)
        .ok_or(CryptoError::DecryptionFailed)?;

    secretbox::open(ciphertext, &nonce, key)
        .map_err(|_| CryptoError::DecryptionFailed)
}