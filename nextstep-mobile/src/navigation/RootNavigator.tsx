import React, { useEffect, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { useAuth } from '../context/AuthContext'
import LoginScreen from '../screens/LoginScreen'
import UserAgreementScreen from '../screens/UserAgreementScreen'
import AppNavigator from './AppNavigator'
import { colors } from '../constants/colors'

const AGREEMENT_KEY = 'nextstep_agreement_accepted'

type AuthStackParamList = {
  Login: undefined
}

const AuthStack = createNativeStackNavigator<AuthStackParamList>()

function AuthNavigator(): React.JSX.Element {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name="Login" component={LoginScreen} />
    </AuthStack.Navigator>
  )
}

function SplashView(): React.JSX.Element {
  return (
    <View className="flex-1 items-center justify-center bg-[#0D1117]">
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  )
}

export default function RootNavigator(): React.JSX.Element {
  const { token, isLoading } = useAuth()
  const [hasAgreed, setHasAgreed] = useState(false)
  const [agreementLoaded, setAgreementLoaded] = useState(false)

  useEffect(() => {
    async function checkAgreement(): Promise<void> {
      if (!token) {
        setAgreementLoaded(true)
        return
      }
      try {
        const val = await AsyncStorage.getItem(AGREEMENT_KEY)
        setHasAgreed(val === 'true')
      } catch {
        setHasAgreed(false)
      } finally {
        setAgreementLoaded(true)
      }
    }
    void checkAgreement()
  }, [token])

  async function handleAgree(): Promise<void> {
    try {
      await AsyncStorage.setItem(AGREEMENT_KEY, 'true')
    } finally {
      setHasAgreed(true)
    }
  }

  if (isLoading || !agreementLoaded) return <SplashView />

  if (token === null) return <AuthNavigator />

  if (!hasAgreed) {
    return <UserAgreementScreen onAgree={() => void handleAgree()} />
  }

  return <AppNavigator />
}

