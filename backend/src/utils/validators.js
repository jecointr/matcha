/**
 * Manual validators - No external validation library (per project requirements)
 */

/**
 * Validate email format
 */
export const isValidEmail = (email) => {
  if (!email || typeof email !== 'string') return false;
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  return email.length <= 255 && emailRegex.test(email);
};

/**
 * Validate username (alphanumeric, 3-50 chars)
 */
export const isValidUsername = (username) => {
  if (!username || typeof username !== 'string') return false;
  const usernameRegex = /^[a-zA-Z0-9_-]{3,50}$/;
  return usernameRegex.test(username);
};

// Common English words rejected inside a password. Digits and symbols are
// stripped first, so "Password123!" still matches "password".
const COMMON_WORDS = [
  'password', 'welcome', 'monkey', 'dragon', 'sunshine', 'princess',
  'football', 'baseball', 'master', 'shadow', 'superman', 'whatever',
];

const containsCommonWord = (password) => {
  const letters = password.toLowerCase().replace(/[^a-z]/g, '');
  return COMMON_WORDS.some((word) => letters.includes(word));
};

/**
 * Validate password strength
 * - At least 8 characters
 * - Contains uppercase, lowercase, number, special char
 * - Letters must not contain a common English word from COMMON_WORDS
 */
export const validatePassword = (password) => {
  const errors = [];
  
  if (!password || typeof password !== 'string') {
    return { valid: false, errors: ['Password is required'] };
  }
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  
  if (password.length > 128) {
    errors.push('Password must be less than 128 characters');
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  
  if (!/[!@#$%^&*(),.?":{}|<>_\-+=\[\]\\\/`~]/.test(password)) {
    errors.push('Password must contain at least one special character');
  }

  if (containsCommonWord(password)) {
    errors.push('Password must not contain a common dictionary word');
  }
  
  return { valid: errors.length === 0, errors };
};

/**
 * Validate name (first name or last name)
 */
export const isValidName = (name) => {
  if (!name || typeof name !== 'string') return false;
  const trimmed = name.trim();
  // Allow letters, spaces, hyphens, apostrophes (for names like O'Connor, Jean-Pierre)
  const nameRegex = /^[a-zA-ZÀ-ÿ\s'-]{1,100}$/;
  return trimmed.length >= 1 && trimmed.length <= 100 && nameRegex.test(trimmed);
};

/**
 * Sanitize string input (basic XSS prevention)
 */
export const sanitizeString = (str) => {
  if (!str || typeof str !== 'string') return '';
  return str
    .trim()
    .replace(/[<>]/g, '') // Remove < and >
    .slice(0, 1000); // Limit length
};

/**
 * Sanitize email (lowercase and trim)
 */
export const sanitizeEmail = (email) => {
  if (!email || typeof email !== 'string') return '';
  return email.trim().toLowerCase().slice(0, 255);
};

/**
 * Sanitize username (lowercase and trim)
 */
export const sanitizeUsername = (username) => {
  if (!username || typeof username !== 'string') return '';
  return username.trim().toLowerCase().slice(0, 50);
};

/**
 * Validate registration input
 */
export const validateRegistration = (data) => {
  const errors = {};
  
  // Email
  if (!data.email) {
    errors.email = 'Email is required';
  } else if (!isValidEmail(data.email)) {
    errors.email = 'Invalid email format';
  }
  
  // Username
  if (!data.username) {
    errors.username = 'Username is required';
  } else if (!isValidUsername(data.username)) {
    errors.username = 'Username must be 3-50 characters (letters, numbers, _ -)';
  }
  
  // First name
  if (!data.firstName) {
    errors.firstName = 'First name is required';
  } else if (!isValidName(data.firstName)) {
    errors.firstName = 'Invalid first name';
  }
  
  // Last name
  if (!data.lastName) {
    errors.lastName = 'Last name is required';
  } else if (!isValidName(data.lastName)) {
    errors.lastName = 'Invalid last name';
  }
  
  // Password
  const passwordValidation = validatePassword(data.password);
  if (!passwordValidation.valid) {
    errors.password = passwordValidation.errors[0];
  }
  
  // Confirm password
  if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }
  
  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Validate login input
 */
export const validateLogin = (data) => {
  const errors = {};
  
  if (!data.username) {
    errors.username = 'Username is required';
  }
  
  if (!data.password) {
    errors.password = 'Password is required';
  }
  
  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Validate event creation
 */
export const validateEvent = (data) => {
  const errors = {};

  // Date validation
  if (!data.date) {
    errors.date = 'Date is required';
  } else {
    const eventDate = new Date(data.date);
    const now = new Date();
    if (isNaN(eventDate.getTime())) {
      errors.date = 'Invalid date format';
    } else if (eventDate < now) {
      errors.date = 'Date must be in the future';
    }
  }

  // Location validation
  if (!data.location) {
    errors.location = 'Location is required';
  } else if (typeof data.location !== 'string' || data.location.trim().length < 3) {
    errors.location = 'Location must be at least 3 characters';
  }

  // Description validation (optional but limits)
  if (data.description && data.description.length > 500) {
    errors.description = 'Description is too long (max 500 chars)';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
};