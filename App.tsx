import './global.css'
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { CryptoProvider } from './context/CryptoContext';
import { RootNavigator } from './navigation/RootNavigator';

export default function App() {
  return (
    <CryptoProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </CryptoProvider>
  );
}
