import React, { useState } from 'react'
import { View, ActivityIndicator } from 'react-native'
import { useAuth } from '@/hooks/useAuth'
import LoginScreen from '@/screens/LoginScreen'
import SignupScreen from '@/screens/SignupScreen'
import HomeScreen from '@/screens/HomeScreen'

type AuthScreen = 'login' | 'signup'

export default function Navigation() {
  const { session, loading } = useAuth()
  const [authScreen, setAuthScreen] = useState<AuthScreen>('login')

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    )
  }

  if (!session) {
    return authScreen === 'login' ? (
      <LoginScreen onNavigateToSignup={() => setAuthScreen('signup')} />
    ) : (
      <SignupScreen onNavigateToLogin={() => setAuthScreen('login')} />
    )
  }

  return <HomeScreen />
}
