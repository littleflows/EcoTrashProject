import React from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import AppIcon from './AppIcon';

const MenuCard = ({ title, iconName, onPress }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={{
        width: 105,
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        paddingVertical: 16,
        paddingHorizontal: 10,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#EDF2F0',
        elevation: 1,
      }}
    >
      <View
        style={{
          width: 44,
          height: 44,
          borderRadius: 22,
          backgroundColor: '#E6F7F0',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: 10,
        }}
      >
        <AppIcon name={iconName} size={22} color="#0E9F6E" />
      </View>

      <Text
        style={{
          fontSize: 12.5,
          fontWeight: '600',
          color: '#1F2937',
          textAlign: 'center',
          lineHeight: 17,
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default MenuCard;