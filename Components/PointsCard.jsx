import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import AppIcon from './AppIcon';

const PointsCard = ({ points, weightKg, onPressExchange }) => {
  return (
    <View
      style={{
        backgroundColor: '#0E9F6E',
        borderRadius: 18,
        padding: 20,
        marginBottom: 24,
        overflow: 'hidden',
        position: 'relative',
        elevation: 3,
      }}
    >
      <View style={{ position: 'absolute', right: -10, top: 10 }}>
        <AppIcon name="leaf" size={125} color="rgba(255,255,255,0.12)" />
      </View>

      <Text style={{ color: '#D1FAE5', fontSize: 13, fontWeight: '500', marginBottom: 6 }}>
        Total Poin Daur Ulang
      </Text>

      <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
        <Text style={{ color: '#FFFFFF', fontSize: 34, fontWeight: '800' }}>
          {points}
        </Text>
        <Text style={{ color: '#FFFFFF', fontSize: 18, fontWeight: '700' }}>
          {' '}Poin
        </Text>
      </View>

      <Text style={{ color: '#ECFDF5', fontSize: 13, marginTop: 4 }}>
        Terkumpul: {weightKg} kg
      </Text>

      <View style={{ alignItems: 'flex-end', marginTop: 14 }}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={onPressExchange}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#FFFFFF',
            paddingHorizontal: 14,
            paddingVertical: 8,
            borderRadius: 20,
            gap: 6,
          }}
        >
          <Text style={{ color: '#111827', fontSize: 13, fontWeight: '700' }}>
            Tukar Poin
          </Text>
          <AppIcon name="arrowRight" size={16} color="#111827" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PointsCard;