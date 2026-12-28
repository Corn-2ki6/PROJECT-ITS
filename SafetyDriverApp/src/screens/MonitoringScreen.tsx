import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { COLORS, AI_THRESHOLDS } from '../constants/theme';

export default function MonitoringScreen() {
  const navigation = useNavigation<any>();
  const [permission] = useCameraPermissions();
  const [seconds, setSeconds] = useState(0);
  const [isSimAlert, setIsSimAlert] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  if (!permission?.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.infoText}>Chưa được cấp quyền camera.</Text>
        <TouchableOpacity
          style={styles.stopButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.stopText}>Quay lại</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing="front" />

      <View style={styles.overlayTop}>
        <View
          style={[
            styles.statusBadge,
            isSimAlert && styles.statusBadgeAlert,
          ]}
        >
          <View
            style={[
              styles.dot,
              { backgroundColor: isSimAlert ? COLORS.danger : COLORS.safe },
            ]}
          />
          <Text style={styles.statusText}>
            {isSimAlert
              ? 'Buồn ngủ (AI mô phỏng)'
              : 'Bình thường (AI mô phỏng)'}
          </Text>
        </View>

        <View style={styles.metricsBox}>
          <Text style={styles.metricText}>{formatTime(seconds)}</Text>
          <Text style={styles.fpsText}>
            {AI_THRESHOLDS.targetFps} FPS (mô phỏng)
          </Text>
        </View>
      </View>

      {isSimAlert && (
        <View style={styles.alertBanner}>
          <Ionicons name="warning" size={22} color={COLORS.textPrimary} />
          <Text style={styles.alertBannerText}>
            Cảnh báo thử nghiệm: Phát hiện dấu hiệu buồn ngủ (mô phỏng)
          </Text>
        </View>
      )}

      <View style={styles.overlayBottom}>
        <Text style={styles.hintText}>
          Giữ khuôn mặt ở giữa khung hình để hệ thống theo dõi
        </Text>

        <TouchableOpacity
          style={styles.simButton}
          onPress={() => setIsSimAlert((prev) => !prev)}
        >
          <Ionicons
            name={isSimAlert ? 'checkmark-circle' : 'warning'}
            size={20}
            color={COLORS.textPrimary}
          />
          <Text style={styles.simButtonText}>
            {isSimAlert ? 'Tắt cảnh báo mô phỏng' : 'Thử cảnh báo (AI mô phỏng)'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.stopButton}
          onPress={() => navigation.navigate('MainTabs')}
        >
          <Ionicons name="stop-circle" size={24} color={COLORS.textPrimary} />
          <Text style={styles.stopText}>Dừng giám sát</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  center: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  infoText: {
    color: COLORS.textPrimary,
    fontSize: 16,
    marginBottom: 20,
  },
  overlayTop: {
    position: 'absolute',
    top: 56,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(15,23,42,0.8)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 8,
    flexShrink: 1,
  },
  statusBadgeAlert: {
    borderWidth: 1,
    borderColor: COLORS.danger,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  statusText: {
    color: COLORS.textPrimary,
    fontWeight: '600',
    fontSize: 13,
  },
  metricsBox: {
    alignItems: 'flex-end',
    backgroundColor: 'rgba(15,23,42,0.8)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  metricText: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: 'bold',
  },
  fpsText: {
    color: COLORS.textSecondary,
    fontSize: 11,
    marginTop: 2,
  },
  alertBanner: {
    position: 'absolute',
    top: 122,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.danger,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 10,
  },
  alertBannerText: {
    color: COLORS.textPrimary,
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },
  overlayBottom: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
    alignItems: 'center',
    gap: 12,
  },
  hintText: {
    color: COLORS.textPrimary,
    fontSize: 13,
    textAlign: 'center',
    backgroundColor: 'rgba(15,23,42,0.75)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  simButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.warning,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 24,
    gap: 8,
  },
  simButtonText: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
  stopButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.danger,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 30,
    gap: 8,
    width: '100%',
  },
  stopText: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: 'bold',
  },
});