import React, { useState } from 'react'
import { Image, KeyboardAvoidingView, Platform, Text, View } from 'react-native'
import { useAuth } from '../context/AuthContext'
import { colors } from '../constants/colors'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'

export default function LoginScreen(): React.JSX.Element {
  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleLogin(): Promise<void> {
    if (!email.trim() || !password.trim()) {
      setError('Please enter your email and password.')
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      await login(email.trim(), password)
      // RootNavigator re-renders automatically when token is set in AuthContext
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Login failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-[#0D1117]"
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View className="flex-1 justify-center px-5">
        <View className="mb-10 items-center">
          <Image
            source={require('../../assets/logo.jpg')}
            style={{ width: 120, height: 60, resizeMode: 'contain', marginBottom: 12 }}
          />
          <Text className="text-[36px] font-bold text-[#00C896] tracking-[-0.5px]">NextStep</Text>
          <Text className="text-[15px] text-[#8B949E] mt-2">Your academic companion</Text>
        </View>

        <View>
          <Input
            label="Email"
            value={email}
            onChangeText={(v) => { setEmail(v); setError(null) }}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            editable={!isLoading}
            returnKeyType="next"
            testID="email-input"
          />

          <Input
            label="Password"
            value={password}
            onChangeText={(v) => { setPassword(v); setError(null) }}
            placeholder="Enter your password"
            secureTextEntry
            editable={!isLoading}
            returnKeyType="done"
            onSubmitEditing={() => void handleLogin()}
            error={error}
            testID="password-input"
          />

          <Button
            label="Log In"
            onPress={() => void handleLogin()}
            isLoading={isLoading}
            testID="login-button"
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  )
}
