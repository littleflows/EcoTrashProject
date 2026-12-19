import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import AppIcon from './AppIcon';

const TABS = [
  { key: 'beranda', label: 'Beranda', icon: 'home' },
  { key: 'panduan', label: 'Panduan', icon: 'guide' },
  { key: 'jemput', label: 'Jemput', icon: 'truck' },
  { key: 'poin', label: 'Poin', icon: 'trophy' },
];

const BottomNavbar = ({ halamanAktif, onGantiHalaman }) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
        paddingVertical: 10,
        paddingBottom: 14,
      }}
    >
      {TABS.map((tab) => {
        const aktif = halamanAktif === tab.key;
        const warna = aktif ? '#0E9F6E' : '#6B7280';

        return (
          <TouchableOpacity
            key={tab.key}
            activeOpacity={0.7}
            onPress={() => onGantiHalaman(tab.key)}
            style={{
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
            }}
          >
            <AppIcon name={tab.icon} size={22} color={warna} />
            <Text
              style={{
                fontSize: 12,
                color: warna,
                fontWeight: aktif ? '700' : '500',
              }}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default BottomNavbar;