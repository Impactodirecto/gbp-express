#!/bin/bash

# Script de pre-commit para validar ITFs en GBP Express
# Verifica que cada archivo modificado tenga su correspondiente ITF

echo "Ejecutando validación de ITFs..."

# Obtener lista de archivos modificados en el commit
changed_files=$(git diff --cached --name-only)

# Variables para seguimiento
missing_itfs=0
total_files=0

# Extensiones de archivo que requieren ITF
required_extensions=("ts" "rs" "sql")

# Función para verificar si un archivo necesita ITF
needs_itf() {
    local file="$1"
    local extension="${file##*.}"
    
    # Verificar si la extensión está en la lista de requeridas
    for req_ext in "${required_extensions[@]}"; do
        if [[ "$extension" == "$req_ext" ]]; then
            return 0
        fi
    done
    return 1
}

# Función para verificar si existe el ITF correspondiente
itf_exists() {
    local file="$1"
    local dir=$(dirname "$file")
    local basename=$(basename "$file")
    local itf_file="${dir}/ITF-${basename}"
    
    if [[ -f "$itf_file" ]]; then
        return 0
    else
        return 1
    fi
}

# Procesar cada archivo modificado
for file in $changed_files; do
    # Verificar si el archivo existe (podría haber sido eliminado)
    if [[ ! -f "$file" ]]; then
        continue
    fi
    
    # Verificar si el archivo necesita ITF
    if needs_itf "$file"; then
        total_files=$((total_files + 1))
        
        # Verificar si existe el ITF
        if ! itf_exists "$file"; then
            echo "❌ ITF faltante para: $file"
            missing_itfs=$((missing_itfs + 1))
        else
            echo "✅ ITF encontrado para: $file"
        fi
    fi
done

# Mostrar resumen
echo ""
echo "Resumen de validación ITF:"
echo "  - Archivos que requieren ITF: $total_files"
echo "  - ITFs faltantes: $missing_itfs"

# Si hay ITFs faltantes, prevenir el commit
if [[ $missing_itfs -gt 0 ]]; then
    echo ""
    echo "❌ Commit bloqueado: Faltan $missing_itfs ITF(s)"
    echo ""
    echo "Por favor, crea los ITFs faltantes antes de intentar el commit nuevamente."
    echo "Usa la convención: ITF-nombre.ext para cada archivo nombre.ext"
    exit 1
else
    echo ""
    echo "✅ Todos los ITFs requeridos están presentes"
    echo "¡Commit permitido!"
    exit 0
fi