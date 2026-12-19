import React from 'react';
import { View, Text } from 'react-native';

const DetailSampahCard = ({ judulKategori, daftarItem }) => {
  return (
    <View
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        padding: 18,
        marginTop: 10,
        borderWidth: 1,
        borderColor: '#EDF2F0',
        elevation: 1,
      }}
    >
      <Text
        style={{
          fontSize: 16,
          fontWeight: '700',
          color: '#111827',
          marginBottom: 14,
        }}
      >
        Detail {judulKategori}
      </Text>

      {daftarItem.map((barang, index) => {
        const bukanTerakhir = index < daftarItem.length - 1;

        return (
          <View
            key={barang.id}
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingVertical: 12,
              borderBottomWidth: bukanTerakhir ? 1 : 0,
              borderBottomColor: '#F3F4F6',
            }}
          >
            <Text style={{ fontSize: 14, color: '#374151', fontWeight: '500' }}>
              {barang.nama}
            </Text>
            <Text style={{ fontSize: 14, color: '#0E9F6E', fontWeight: '700' }}>
              {barang.poin}
            </Text>
          </View>
        );
      })}
    </View>
  );
};

export default DetailSampahCard;