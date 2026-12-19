import React from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import AppIcon from './AppIcon';

const KategoriCard = ({ item, aktif, onPress }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: aktif ? '#F0FDF9' : '#FFFFFF',
        borderRadius: 16,
        padding: 14,
        marginBottom: 12,
        borderWidth: aktif ? 1.5 : 1,
        borderColor: aktif ? '#0E9F6E' : '#EDF2F0',
        elevation: aktif ? 2 : 1,
      }}
    >
      {/* Kiri: Ikon + Judul + Subjudul */}
      <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, gap: 12 }}>
        <View
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            backgroundColor: item.iconBg,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <AppIcon name={item.iconName} size={22} color={item.iconColor} />
        </View>

        <View style={{ flex: 1, paddingRight: 8 }}>
          <Text style={{ fontSize: 15.5, fontWeight: '700', color: '#111827' }}>
            {item.title}
          </Text>
          <Text style={{ fontSize: 12.5, color: '#6B7280', marginTop: 2 }}>
            {item.subtitle}
          </Text>
        </View>
      </View>

      {/* Kanan: Badge Poin */}
      <View
        style={{
          backgroundColor: aktif ? '#109856' : item.badgeBg,
          paddingHorizontal: 11,
          paddingVertical: 6,
          borderRadius: 20,
        }}
      >
        <Text
          style={{
            fontSize: 11.5,
            fontWeight: '700',
            color: aktif ? '#FFFFFF' : item.badgeColor,
          }}
        >
          {item.rangePoin}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default KategoriCard;