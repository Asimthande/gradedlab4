import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import styles from './styles';

export default function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [messageColor, setMessageColor] = useState('black');

  function updateUsername(text) {
    setUsername(text);
  }

  function updatePassword(text) {
    setPassword(text);
  }

  function validateLogin() {
    if (username === '' || password === '') {
      setMessage('Please enter both username and password');
      setMessageColor('red');
    } else if (username === 'gradedlab' && password === 'gradedlab') {
      setMessage('Login successful!');
      setMessageColor('green');
    } else {
      setMessage('Invalid credentials. Try again.');
      setMessageColor('red');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome, please log in</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={updateUsername}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry={true}
        value={password}
        onChangeText={updatePassword}
      />
      
      <Button
        title="Login"
        onPress={validateLogin}
      />
      
      <Text style={[styles.message, {color: messageColor}]}>
        {message}
      </Text>
    </View>
  );
}