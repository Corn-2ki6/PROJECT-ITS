import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { COLORS, AI_THRESHOLDS } from '../constants/theme';

export default function SettingsScreen() {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [vibrateEnabled, setVibrateEnabled] = useState(true);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cài đặt</Text>

      <Text style={styles.section}>CÀI ĐẶT CẢNH BÁO</Text>
      <View style={styles.row}>
        <Text style={styles.label}>Âm thanh cảnh báo</Text>
        <Switch value={soundEnabled} onValueChange={setSoundEnabled} trackColor={{ true: COLORS.safe }} />
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Rung cảnh báo</Text>
        <Switch value={vibrateEnabled} onValueChange={setVibrateEnabled} trackColor={{ true: COLORS.safe }} />
      </View>

      <Text style={styles.section}>THÔNG SỐ THUẬT TOÁN</Text>
      <View style={styles.card}>
        <Text style={styles.info}>• Mục tiêu tốc độ: {AI_THRESHOLDS.targetFps} FPS</Text>
        <Text style={styles.info}>• Ngưỡng nhắm mắt / ngáp: {AI_THRESHOLDS.eyeYawnFrames} frame</Text>
        <Text style={styles.info}>• Ngưỡng gục đầu: {AI_THRESHOLDS.headNodFrames} frame</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 24, paddingTop: 64 },
  title: { fontSize: 24, fontWeight: 'bold', color: COLORS.textPrimary, marginBottom: 24 },
  section: { fontSize: 13, color: COLORS.textSecondary, marginBottom: 10, marginTop: 12 },
  row: { backgroundColor: COLORS.surface, padding: 16, borderRadius: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  label: { color: COLORS.textPrimary, fontSize: 16 },
  card: { backgroundColor: COLORS.surface, padding: 18, borderRadius: 12 },
  info: { color: COLORS.textPrimary, fontSize: 15, marginBottom: 6 },
});