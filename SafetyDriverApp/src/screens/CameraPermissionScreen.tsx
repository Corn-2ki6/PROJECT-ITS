import React, { useEffect } from 'react';
import { StyleSheet, Text, View, Alert, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCameraPermissions } from 'expo-camera';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../constants/theme';
import PrimaryButton from '../components/PrimaryButton';

export default function CameraPermissionScreen() {
  const navigation = useNavigation<any>();
  const [permission, requestPermission] = useCameraPermissions();

  // Nếu đã cấp quyền trước đó thì vào thẳng Monitoring
  useEffect(() => {
    if (permission?.granted) {
      navigation.replace('Monitoring');
    }
  }, [permission, navigation]);

  const handleRequestPermission = async () => {
    const result = await requestPermission();
    if (result.granted) {
      navigation.replace('Monitoring');
    } else if (!result.canAskAgain) {
      Alert.alert(
        'Chưa có quyền Camera',
        'Vui lòng vào Cài đặt của iPhone và bật quyền Camera cho Expo Go / SafetyDriver.',
        [
          { text: 'Hủy', style: 'cancel' },
          { text: 'Mở Cài đặt', onPress: () => Linking.openSettings() },
        ]
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.iconWrapper}>
        <Ionicons name="camera" size={56} color={COLORS.primary} />
      </View>

      <Text style={styles.title}>Cấp quyền Camera trước</Text>
      <Text style={styles.subtitle}>
        SafetyDriver cần quyền truy cập camera trước để nhận diện khuôn mặt và cảnh báo buồn ngủ theo thời gian thực.
      </Text>

      <View style={styles.noteBox}>
        <Ionicons name="shield-checkmark" size={20} color={COLORS.success} />
        <Text style={styles.noteText}>
          Hình ảnh chỉ được xử lý cục bộ trên thiết bị, không lưu trữ hay gửi ra bên ngoài.
        </Text>
      </View>

      <View style={{ width: '100%' }}>
        <PrimaryButton
          title="Cho phép & Bắt đầu"
          onPress={handleRequestPermission}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  iconWrapper: {
    width: 108,
    height: 108,
    borderRadius: 54,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  noteBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: 14,
    borderRadius: 12,
    marginBottom: 32,
    gap: 10,
  },
  noteText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  button: {
    width: '100%',
  },
});