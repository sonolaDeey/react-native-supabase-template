import React from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/hooks/useAuth'

export default function HomeScreen() {
  const { user } = useAuth()

  async function handleSignOut() {
    await supabase.auth.signOut()
  }

  // Example: fetch data from Supabase
  // const { data } = await supabase.from('your_table').select('*')

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Dashboard</Text>
        <Text style={styles.subtitle}>Welcome, {user?.email}</Text>

        <View style={styles.card}>
          <Text style={styles.cardText}>
            Your Supabase client is ready. Query your tables with:
          </Text>
          <Text style={styles.code}>
            {'supabase.from("table").select("*")'}
          </Text>
        </View>

        <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: '#6b7280',
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardText: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 8,
  },
  code: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: '#2563eb',
    backgroundColor: '#eff6ff',
    padding: 8,
    borderRadius: 6,
  },
  signOutButton: {
    marginTop: 'auto',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  signOutText: {
    color: '#374151',
    fontWeight: '500',
    fontSize: 15,
  },
})
