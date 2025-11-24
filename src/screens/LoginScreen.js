import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function LoginScreen() {
  const navigation = useNavigation();

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>
        <Image
          source={require('../assets/SplashImg.png')}
          style={styles.logo}
        />

        <View style={styles.formContainer}>
          <Text style={styles.label}>Email</Text>
          <TextInput placeholder="Email address" style={styles.input} />

          <Text style={styles.label}>Password</Text>
          <TextInput placeholder="Password" secureTextEntry style={styles.input} />

          <TouchableOpacity style={styles.forgotContainer}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.loginBtn}>
            <Text style={styles.loginText}>Login</Text>
          </TouchableOpacity>

          <View style={styles.dividerOuter}>
            <View style={styles.fullLine} />
            <View style={styles.dividerContainer}>
              <Text style={styles.noAccountText}>Don't have an account?</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.activateBtn} onPress={() => navigation.navigate('Signup')}>
            <Text style={styles.activateText}>Activate Now</Text>
          </TouchableOpacity>

          <View style={styles.versionContainer}>
            <Text style={styles.versionText}>App ver 1.0</Text>
          </View>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: '#ffe7d9',
  },
  logo: {
    marginTop: 113,
  },
  formContainer: {
    width: '100%',
    flex: 1,
    marginTop: 100,
    backgroundColor: '#fff',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 20,
  },
  label: {
    fontFamily: 'Inter_24pt-Medium',
    fontSize: 16,
    fontWeight: '500',
    marginTop: 25,
  },
  input: {
    backgroundColor: '#F1F2F3',
    color: '#6B6D79',
    paddingLeft: 16,
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginTop: 12,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  forgotContainer: {
    alignSelf: 'flex-end',
    marginTop: 15,
  },
  forgotText: {
    fontFamily: 'Inter_24pt-Medium',
    fontSize: 14,
    fontWeight: '500',
  },
  loginBtn: {
    backgroundColor: '#ff6e4e',
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 32,
  },
  loginText: {
    color: '#fff',
    fontFamily: 'Inter_24pt-Medium',
    fontWeight: '500',
  },
dividerOuter: {
  width: '100%', 
  height: 20,
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: 16,
  position: 'relative',
},
fullLine: {
  position: 'absolute',
  top: '50%',
  width: '100%',
  height: 2,
  backgroundColor: '#E3E3E3',
  zIndex: 1,
},
dividerContainer: {
  width: 173, 
  height: 20,
  backgroundColor: '#F5F5F5',
  justifyContent: 'center',
  alignItems: 'center',
  alignSelf: 'center', 
  zIndex: 2,
},
  noAccountText: {
    color: '#BABCBF',
    fontSize: 14,
    fontFamily: 'Inter_24pt-Medium',
    fontWeight: '500',
  },
  activateBtn: {
    borderColor: '#ff6e4e',
    borderWidth: 1,
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  activateText: {
    color: '#ff6e4e',
    fontFamily: 'Inter_24pt-Medium',
    fontWeight: '500',
  },
  versionContainer: {
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 32,
  },
  versionText: {
    fontFamily: 'Inter_24pt-Medium',
    fontWeight: '500',
    fontSize: 14,
  },
});
