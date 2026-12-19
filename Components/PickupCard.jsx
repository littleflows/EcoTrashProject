import React from 'react';
import { View, Text } from 'react-native';
import AppIcon from './AppIcon';

const PickupCard = ({ category, weight, items, schedule, status }) => {
  return (
    <View
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#EDF2F0',
        elevation: 1,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 12,
        }}
      >
        <Text style={{ fontSize: 15.5, fontWeight: '700', color: '#111827' }}>
          {category} • {weight} kg
        </Text>

        <View
          style={{
            backgroundColor: '#FEF3C7',
            paddingHorizontal: 12,
            paddingVertical: 4,
            borderRadius: 14,
          }}
        >
          <Text style={{ color: '#B45309', fontSize: 12, fontWeight: '600' }}>
            {status}
          </Text>
        </View>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 }}>
        <AppIcon name="package" size={16} color="#6B7280" />
        <Text style={{ fontSize: 13.5, color: '#4B5563' }}>{items}</Text>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 }}>
        <AppIcon name="calendar" size={16} color="#6B7280" />
        <Text style={{ fontSize: 13.5, color: '#4B5563' }}>{schedule}</Text>
      </View>
    </View>
  );
};

export default PickupCard;