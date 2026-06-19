const validator = require('validator');

// Validate password
const validatePassword = (password) => {
    const minLength = 8;
    const maxLength = 16;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);

    if (password.length < minLength || password.length > maxLength) {
        return false;
    }

    if (!hasUpperCase || !hasSpecialChar) {
        return false;
    }

    return true;
};

// Validate email
const validateEmail = (email) => {
    return validator.isEmail(email);
};

// Validate name
const validateName = (name) => {
    return name.length >= 20 && name.length <= 60;
};

// Validate address
const validateAddress = (address) => {
    return address.length <= 400;
};

module.exports = {
    validatePassword,
    validateEmail,
    validateName,
    validateAddress
};
