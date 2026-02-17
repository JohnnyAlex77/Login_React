// src/utils/validators.js

/**
 * Utilidades de validación
 * Fáciles de modificar según requisitos
 */

/**
 * Valida formato de email
 * @param {string} email - Email a validar
 * @returns {boolean} - true si es válido
 */
export const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

/**
 * Valida longitud de contraseña
 * @param {string} password - Contraseña a validar
 * @param {number} minLength - Longitud mínima (default: 6)
 * @returns {boolean} - true si es válida
 */
export const validatePassword = (password, minLength = 6) => {
    return password && password.length >= minLength;
};

/**
 * Valida campo requerido
 * @param {any} value - Valor a validar
 * @returns {boolean} - true si no está vacío
 */
export const validateRequired = (value) => {
    if (value === undefined || value === null) return false;
    if (typeof value === 'string') return value.trim().length > 0;
    return true;
};

/**
 * Valida si el string parece ser un email
 * @param {string} value - Valor a verificar
 * @returns {boolean} - true si parece email
 */
export const looksLikeEmail = (value) => {
    return value && value.includes('@');
};

/**
 * Valida credenciales completas
 * @param {Object} credentials - { username, password }
 * @returns {Object} - { isValid: boolean, errors: Object }
 */
export const validateCredentials = (credentials) => {
    const errors = {};

    if (!validateRequired(credentials.username)) {
        errors.username = 'Usuario o email es requerido';
    }

    if (!validateRequired(credentials.password)) {
        errors.password = 'Contraseña es requerida';
    } else if (!validatePassword(credentials.password)) {
        errors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    // Validación adicional si parece email
    if (looksLikeEmail(credentials.username) && !validateEmail(credentials.username)) {
        errors.username = 'Formato de email inválido';
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};