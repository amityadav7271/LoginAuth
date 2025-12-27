import * as Yup from 'yup';

// Common validation patterns
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_MIN_LENGTH = 6;

// Reusable validation messages
export const ValidationMessages = {
  REQUIRED: 'This field is required',
  EMAIL_INVALID: 'Please enter a valid email address',
  EMAIL_REQUIRED: 'Email is required',
  PASSWORD_REQUIRED: 'Password is required',
  PASSWORD_MIN_LENGTH: `Password must be at least ${PASSWORD_MIN_LENGTH} characters`,
  PASSWORD_WEAK: 'Password should contain at least one uppercase letter, one lowercase letter, and one number',
} as const;

// Login validation schema
export const loginValidationSchema = Yup.object().shape({
  email: Yup.string()
    .required(ValidationMessages.EMAIL_REQUIRED)
    .matches(EMAIL_REGEX, ValidationMessages.EMAIL_INVALID)
    .trim(),
  password: Yup.string()
    .required(ValidationMessages.PASSWORD_REQUIRED)
    .min(PASSWORD_MIN_LENGTH, ValidationMessages.PASSWORD_MIN_LENGTH),
});

// Registration validation schema (for future use)
export const registrationValidationSchema = Yup.object().shape({
  name: Yup.string()
    .required('Name is required')
    .min(2, 'Name must be at least 2 characters')
    .trim(),
  email: Yup.string()
    .required(ValidationMessages.EMAIL_REQUIRED)
    .matches(EMAIL_REGEX, ValidationMessages.EMAIL_INVALID)
    .trim(),
  password: Yup.string()
    .required(ValidationMessages.PASSWORD_REQUIRED)
    .min(PASSWORD_MIN_LENGTH, ValidationMessages.PASSWORD_MIN_LENGTH)
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      ValidationMessages.PASSWORD_WEAK
    ),
  confirmPassword: Yup.string()
    .required('Please confirm your password')
    .oneOf([Yup.ref('password')], 'Passwords must match'),
});

// Forgot password validation schema
export const forgotPasswordValidationSchema = Yup.object().shape({
  email: Yup.string()
    .required(ValidationMessages.EMAIL_REQUIRED)
    .matches(EMAIL_REGEX, ValidationMessages.EMAIL_INVALID)
    .trim(),
});

export type LoginFormValues = Yup.InferType<typeof loginValidationSchema>;
export type RegistrationFormValues = Yup.InferType<typeof registrationValidationSchema>;
export type ForgotPasswordFormValues = Yup.InferType<typeof forgotPasswordValidationSchema>;