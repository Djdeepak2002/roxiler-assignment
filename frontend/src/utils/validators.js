// Validation utilities
export const validateName = (name) => {
    return name.length >= 20 && name.length <= 60;
};

export const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export const validateAddress = (address) => {
    return address.length <= 400;
};

export const validatePassword = (password) => {
    const hasUpperCase = /[A-Z]/.test(password);
    const hasSpecialChar = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password);
    const isValidLength = password.length >= 8 && password.length <= 16;

    return hasUpperCase && hasSpecialChar && isValidLength;
};

export const getValidationError = (field, value) => {
    switch (field) {
        case 'name':
            if (!value) return 'Name is required';
            if (!validateName(value)) return 'Name must be between 20-60 characters';
            return '';

        case 'email':
            if (!value) return 'Email is required';
            if (!validateEmail(value)) return 'Invalid email format';
            return '';

        case 'address':
            if (!value) return 'Address is required';
            if (!validateAddress(value)) return 'Address must not exceed 400 characters';
            return '';

        case 'password':
            if (!value) return 'Password is required';
            if (!validatePassword(value))
                return 'Password must be 8-16 characters with at least one uppercase letter and one special character';
            return '';

        default:
            return '';
    }
};

// Format rating
export const formatRating = (rating) => {
    return parseFloat(rating).toFixed(1);
};
