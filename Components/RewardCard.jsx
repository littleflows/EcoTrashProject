import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import AppIcon from './AppIcon';

const RewardCard = ({ item, onRedeem }) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 14,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#EDF2F0',
        elevation: 1,
      }}
    >
      {/* Kiri: Ikon + Nama Reward + Harga Poin */}
      <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, gap: 12 }}>
        <View
          style={{
            width: 46,
            height: 46,
            borderRadius: 12,
            backgroundColor: '#E6F7F0',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <AppIcon name={item.iconName} size={22} color="#0E9F6E" />
        </View>

        <View style={{ flex: 1, paddingRight: 8 }}>
          <Text style={{ fontSize: 14.5, fontWeight: '700', color: '#111827', lineHeight: 20 }}>
            {item.title}
          </Text>
          <Text style={{ fontSize: 13, fontWeight: '600', color: '#0E9F6E', marginTop: 4 }}>
            {item.pointsLabel}
          </Text>
        </View>
      </View>

      {/* Kanan: Tombol Tukarkan */}
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onRedeem}
        style={{
          backgroundColor: '#10B981',
          paddingHorizontal: 16,
          paddingVertical: 9,
          borderRadius: 10,
        }}
      >
        <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '700' }}>
          Tukarkan
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default RewardCard;