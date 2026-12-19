import React from 'react';
import { View, Text } from 'react-native';
import AppIcon from './AppIcon';

const HeaderBar = ({ userName, appName}) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 18,
      }}
    >
      <Text style={{ fontSize: 21, fontWeight: '700', color: '#111827' }}>
        Halo, {userName}!
      </Text>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: '#109856',
          paddingHorizontal: 12,
          paddingVertical: 6,
          borderRadius: 20,
          gap: 6,
        }}
      >
        <AppIcon name="leaf" size={14} color="#FFFFFF" />
        <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '600' }}>
          {appName}
        </Text>
      </View>
    </View>
  );
};

export default HeaderBar;