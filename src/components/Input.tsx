import React, { useState, useCallback } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInputProps,
} from 'react-native';

interface InputProps extends Omit<TextInputProps, 'onBlur'> {
  label?: string;
  error?: string;
  touched?: boolean;
  secureTextEntry?: boolean;
  showPasswordToggle?: boolean;
  leftIcon?: string;
  onBlur?: (field: string) => void;
  name?: string;
  containerStyle?: any;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  touched,
  secureTextEntry = false,
  showPasswordToggle = false,
  leftIcon,
  style,
  containerStyle,
  onBlur,
  name,
  ...props
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const togglePasswordVisibility = useCallback(() => {
    setIsPasswordVisible(prev => !prev);
  }, []);

  const handleFocus = useCallback(() => {
    setIsFocused(true);
  }, []);

  const handleBlur = useCallback(() => {
    setIsFocused(false);
    if (onBlur && name) {
      onBlur(name);
    }
  }, [onBlur, name]);

  const handleChangeText = useCallback((text: string) => {
    if (props.onChangeText) {
      props.onChangeText(text);
    }
  }, [props.onChangeText]);

  // Check if custom style is provided to override default container styling
  const hasCustomStyle = !!style;
  const showError = touched && error;

  return (
    <View style={[hasCustomStyle ? { position: 'relative' } : styles.container, containerStyle]}>
      {label && !hasCustomStyle && <Text style={styles.label}>{label}</Text>}
      <View style={[
        hasCustomStyle ? undefined : styles.inputContainer,
        !hasCustomStyle && isFocused && styles.focused,
        !hasCustomStyle && showError && styles.error,
      ]}>
        {leftIcon && hasCustomStyle && (
          <View style={styles.leftIconContainer}>
            <Text style={styles.leftIcon}>{leftIcon}</Text>
          </View>
        )}
        <TextInput
          style={[
            hasCustomStyle ? style : styles.input,
            leftIcon && hasCustomStyle ? { paddingLeft: 45 } : {},
            showError && hasCustomStyle ? styles.customInputError : {},
          ]}
          secureTextEntry={secureTextEntry && !isPasswordVisible}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChangeText={handleChangeText}
          placeholderTextColor="#999999"
          {...props}
        />
        {showPasswordToggle && secureTextEntry && (
          <TouchableOpacity
            style={hasCustomStyle ? styles.customEyeButton : styles.eyeButton}
            onPress={togglePasswordVisibility}
            activeOpacity={0.7}
          >
            <Text style={styles.eyeText}>
              {isPasswordVisible ? '👁️' : '👁️'}
            </Text>
          </TouchableOpacity>
        )}
      </View>
      {showError && (
        <Text style={hasCustomStyle ? styles.customErrorText : styles.errorText}>
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333333',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E1E1E1',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  focused: {
    borderColor: '#007AFF',
  },
  error: {
    borderColor: '#FF3B30',
  },
  input: {
    flex: 1,
    height: 50,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#333333',
  },
  leftIconContainer: {
    position: 'absolute',
    left: 16,
    top: '50%',
    transform: [{ translateY: -10 }],
    zIndex: 1,
  },
  leftIcon: {
    fontSize: 16,
    color: '#666666',
  },
  eyeButton: {
    padding: 16,
  },
  customEyeButton: {
    position: 'absolute',
    right: 16,
    top: '50%',
    transform: [{ translateY: -10 }],
    zIndex: 1,
    padding: 4,
  },
  eyeText: {
    fontSize: 16,
    color: '#666666',
  },
  errorText: {
    fontSize: 12,
    color: '#FF3B30',
    marginTop: 4,
  },
  customInputError: {
    borderColor: '#FF3B30',
    borderWidth: 1,
  },
  customErrorText: {
    fontSize: 12,
    color: '#FF3B30',
    marginTop: 4,
    marginLeft: 4,
  },
});

export default Input;