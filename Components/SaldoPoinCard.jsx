import React from 'react';
import { View, Text } from 'react-native';
import AppIcon from './AppIcon';

const SaldoPoinCard = ({ points }) => {
  return (
    <View
      style={{
        backgroundColor: '#1E293B',
        borderRadius: 18,
        padding: 20,
        marginBottom: 24,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        elevation: 3,
      }}
    >
      <View>
        <Text style={{ color: '#CBD5E1', fontSize: 13, fontWeight: '500', marginBottom: 6 }}>
          Saldo Poin Tersedia
        </Text>
        <Text style={{ color: '#10B981', fontSize: 28, fontWeight: '800' }}>
          {points} Poin
        </Text>
      </View>

      <AppIcon name="medal" size={46} />
    </View>
  );
};

export default SaldoPoinCard;