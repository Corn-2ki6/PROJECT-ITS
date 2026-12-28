import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS } from '../constants/theme';
import PrimaryButton from '../components/PrimaryButton';
import { RootStackParamList } from '../navigation/AppNavigator';

export default function HomeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SafetyDriver</Text>
      <Text style={styles.subtitle}>Giám sát & cảnh báo ngủ gật</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Thống kê hôm nay (Số liệu minh họa)</Text>
        <Text style={styles.cardText}>• Số phiên lái xe: 2</Text>
        <Text style={styles.cardText}>• Cảnh báo buồn ngủ: 0</Text>
      </View>

      <PrimaryButton
        title="Bắt đầu giám sát"
        onPress={() => navigation.navigate('CameraPermission')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 24, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', color: COLORS.textPrimary, textAlign: 'center' },
  subtitle: { fontSize: 15, color: COLORS.textSecondary, textAlign: 'center', marginBottom: 32 },
  card: { backgroundColor: COLORS.surface, padding: 20, borderRadius: 12, marginBottom: 24 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.textPrimary, marginBottom: 10 },
  cardText: { fontSize: 14, color: COLORS.textSecondary, marginBottom: 4 },
});