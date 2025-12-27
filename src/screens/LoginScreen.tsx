import React, { useCallback, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Formik } from 'formik';
import { loginValidationSchema, LoginFormValues } from '../utils/validationSchemas';
import { useAuthForm } from '../hooks/useFormHandler';
import Input from '../components/Input';
import Button from '../components/Button';

// Constants for better maintainability
const INITIAL_VALUES: LoginFormValues = {
  email: '',
  password: '',
};

const SOCIAL_PROVIDERS = [
  { id: 'google', label: 'G', color: '#4285F4' },
  { id: 'apple', label: '🍎', color: '#000000' },
  { id: 'facebook', label: 'f', color: '#1877F2' },
] as const;

const LoginScreen: React.FC = () => {
  const { handleLogin, clearAuthError, isLoading, error } = useAuthForm();

  // Clear errors when component mounts
  useEffect(() => {
    clearAuthError();
  }, [clearAuthError]);

  const handleSocialLogin = useCallback((provider: string) => {
    // TODO: Implement social login
    console.log(`Login with ${provider}`);
  }, []);

  const handleSignUp = useCallback(() => {
    // TODO: Navigate to sign up screen
    console.log('Navigate to sign up');
  }, []);

  const handleGuestLogin = useCallback(() => {
    // TODO: Implement guest login
    console.log('Enter as guest');
  }, []);

  const handleForgotPassword = useCallback(() => {
    // TODO: Navigate to forgot password screen
    console.log('Forgot password');
  }, []);

  const renderHeader = useCallback(() => (
    <View style={styles.headerSection}>
      <Text style={styles.brandTitle}>Plie</Text>
      
      {/* Placeholder Image */}
      <View style={styles.imagePlaceholder}>
        <View style={styles.imageIcon}>
          <View style={styles.mountainIcon}>
            <View style={styles.mountain1} />
            <View style={styles.mountain2} />
            <View style={styles.sun} />
          </View>
        </View>
      </View>
    </View>
  ), []);

  const renderSocialButtons = useCallback(() => (
    <View style={styles.socialButtonsContainer}>
      {SOCIAL_PROVIDERS.map((provider) => (
        <TouchableOpacity
          key={provider.id}
          style={styles.socialButton}
          onPress={() => handleSocialLogin(provider.id)}
          activeOpacity={0.7}
        >
          <Text style={styles.socialButtonText}>{provider.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  ), [handleSocialLogin]);

  const renderFormFields = useCallback((formikProps: any) => {
    const { values, errors, touched, handleChange, handleBlur, setFieldTouched } = formikProps;

    return (
      <>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Email</Text>
          <Input
            name="email"
            value={values.email}
            onChangeText={handleChange('email')}
            onBlur={() => {
              handleBlur('email');
              setFieldTouched('email', true);
            }}
            placeholder="email@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            textContentType="emailAddress"
            error={errors.email}
            touched={touched.email}
            leftIcon="✉️"
            style={styles.customInput}
            containerStyle={styles.inputContainer}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Password</Text>
          <Input
            name="password"
            value={values.password}
            onChangeText={handleChange('password')}
            onBlur={() => {
              handleBlur('password');
              setFieldTouched('password', true);
            }}
            placeholder="Password"
            secureTextEntry
            showPasswordToggle
            autoComplete="password"
            textContentType="password"
            error={errors.password}
            touched={touched.password}
            style={styles.customInput}
            containerStyle={styles.inputContainer}
          />
        </View>
      </>
    );
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top']}>
        <KeyboardAvoidingView
          style={styles.keyboardAvoidingView}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {renderHeader()}

            {/* Form Section with White Background */}
            <View style={styles.formSection}>
              <View style={styles.formContainer}>
                <Formik
                  initialValues={INITIAL_VALUES}
                  validationSchema={loginValidationSchema}
                  onSubmit={handleLogin}
                  validateOnChange={true}
                  validateOnBlur={true}
                >
                  {(formikProps) => {
                    const { handleSubmit, isSubmitting, isValid, dirty } = formikProps;
                    const isFormValid = isValid && dirty;

                    return (
                      <>
                        {renderFormFields(formikProps)}

                        <TouchableOpacity 
                          style={styles.forgotPasswordContainer}
                          onPress={handleForgotPassword}
                          activeOpacity={0.7}
                        >
                          <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                        </TouchableOpacity>

                        {/* Global error from Redux */}
                        {error && (
                          <Text style={styles.errorText}>{error}</Text>
                        )}

                        <Button
                          title="Sign In"
                          onPress={handleSubmit}
                          loading={isLoading || isSubmitting}
                          disabled={!isFormValid}
                          style={!isFormValid ? 
                            StyleSheet.flatten([styles.signInButton, styles.signInButtonDisabled]) : 
                            styles.signInButton
                          }
                          textStyle={styles.signInButtonText}
                        />

                        <View style={styles.signUpContainer}>
                          <Text style={styles.signUpText}>Not a member? </Text>
                          <TouchableOpacity onPress={handleSignUp} activeOpacity={0.7}>
                            <Text style={styles.signUpLink}>Sign Up Here</Text>
                          </TouchableOpacity>
                        </View>

                        {/* Divider */}
                        <View style={styles.dividerContainer}>
                          <View style={styles.dividerLine} />
                          <Text style={styles.dividerText}>or Sign In with:</Text>
                          <View style={styles.dividerLine} />
                        </View>

                        {/* Social Login Buttons */}
                        {renderSocialButtons()}

                        {/* Guest Login */}
                        <TouchableOpacity 
                          style={styles.guestContainer}
                          onPress={handleGuestLogin}
                          activeOpacity={0.7}
                        >
                          <Text style={styles.guestText}>Enter as Guest</Text>
                          <View style={styles.guestUnderline} />
                        </TouchableOpacity>
                      </>
                    );
                  }}
                </Formik>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E5E5E5',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  
  // Header Section (Gray Background)
  headerSection: {
    backgroundColor: '#E5E5E5',
    paddingTop: 40,
    paddingBottom: 60,
    alignItems: 'center',
    minHeight: 400,
    justifyContent: 'center',
  },
  brandTitle: {
    fontSize: 48,
    fontWeight: '300',
    color: '#000000',
    letterSpacing: 2,
    marginBottom: 60,
  },
  imagePlaceholder: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageIcon: {
    width: 80,
    height: 80,
    borderWidth: 3,
    borderColor: '#666666',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  mountainIcon: {
    width: 50,
    height: 35,
    position: 'relative',
  },
  mountain1: {
    position: 'absolute',
    bottom: 0,
    left: 5,
    width: 20,
    height: 20,
    backgroundColor: '#666666',
    transform: [{ rotate: '45deg' }],
  },
  mountain2: {
    position: 'absolute',
    bottom: 0,
    right: 5,
    width: 15,
    height: 15,
    backgroundColor: '#666666',
    transform: [{ rotate: '45deg' }],
  },
  sun: {
    position: 'absolute',
    top: 5,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#666666',
  },

  // Form Section (White Background)
  formSection: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -20,
    flex: 1,
    paddingTop: 32,
    paddingBottom: 40,
  },
  formContainer: {
    paddingHorizontal: 24,
  },
  
  // Input Styling
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '400',
    color: '#333333',
    marginBottom: 8,
  },
  inputContainer: {
    // Container for individual input fields
  },
  customInput: {
    backgroundColor: '#F8F8F8',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333333',
    borderWidth: 0,
    height: 48,
    paddingRight: 50, // Make room for password toggle
  },

  // Forgot Password
  forgotPasswordContainer: {
    alignSelf: 'flex-end',
    marginBottom: 24,
    marginTop: 8,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: '#999999',
    fontWeight: '400',
  },

  // Sign In Button
  signInButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 25,
    height: 50,
    marginBottom: 20,
  },
  signInButtonDisabled: {
    backgroundColor: '#A5D6A7',
    opacity: 0.6,
  },
  signInButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },

  // Sign Up Link
  signUpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  signUpText: {
    fontSize: 14,
    color: '#666666',
  },
  signUpLink: {
    fontSize: 14,
    color: '#000000',
    fontWeight: '500',
    textDecorationLine: 'underline',
  },

  // Divider
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E0E0E0',
  },
  dividerText: {
    fontSize: 14,
    color: '#666666',
    marginHorizontal: 16,
  },

  // Social Buttons
  socialButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 60,
    gap: 20,
  },
  socialButton: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: '#F8F8F8',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  socialButtonText: {
    fontSize: 18,
    fontWeight: '600',
  },

  // Guest Login
  guestContainer: {
    alignItems: 'center',
  },
  guestText: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 4,
  },
  guestUnderline: {
    width: 80,
    height: 2,
    backgroundColor: '#000000',
  },

  // Error Text
  errorText: {
    fontSize: 14,
    color: '#FF3B30',
    textAlign: 'center',
    marginBottom: 16,
  },
});

export default LoginScreen;