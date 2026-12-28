import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

export default function HistoryScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lịch sử cảnh báo</Text>
      <View style={styles.card}>
        <Text style={styles.itemTitle}>Chưa có dữ liệu cảnh báo thật</Text>
        <Text style={styles.itemSub}>Các sự kiện từ SQLite sẽ hiển thị tại đây.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 24, paddingTop: 64 },
  title: { fontSize: 24, fontWeight: 'bold', color: COLORS.textPrimary, marginBottom: 20 },
  card: { backgroundColor: COLORS.surface, padding: 18, borderRadius: 12 },
  itemTitle: { color: COLORS.textPrimary, fontSize: 16, fontWeight: 'bold', marginBottom: 6 },
  itemSub: { color: COLORS.textSecondary, fontSize: 14 },
});