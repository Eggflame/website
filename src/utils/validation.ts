/**
 * Validation for the contact form fields. Surrounding whitespace is ignored.
 */

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

const valid: ValidationResult = { isValid: true };
const invalid = (error: string): ValidationResult => ({
  isValid: false,
  error,
});

export function validateEmail(email: string): ValidationResult {
  email = email.trim();
  if (!email) return invalid("Email is required");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return invalid("Please enter a valid email address");
  }
  return valid;
}

export function validateName(name: string): ValidationResult {
  name = name.trim();
  if (!name) return invalid("Name is required");
  if (name.length < 2) return invalid("Name must be at least 2 characters");
  if (name.length > 100) return invalid("Name must be at most 100 characters");
  return valid;
}

export function validateMessage(message: string): ValidationResult {
  message = message.trim();
  if (!message) return invalid("Message is required");
  if (message.length < 10) {
    return invalid("Message must be at least 10 characters");
  }
  if (message.length > 5000) {
    return invalid("Message must be at most 5000 characters");
  }
  return valid;
}
