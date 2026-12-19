import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert } from 'react-native';
import database from '../Database';
import AppIcon from '../Components/AppIcon';

const JemputPage = ({ onTambahJadwal, onEditJadwal }) => {
  const [daftarJemput, setDaftarJemput] = useState([]);

  useEffect(() => {
    const pickupSub = database
      .get('pickups')
      .query()
      .observe()
      .subscribe((rows) => {
        setDaftarJemput(rows);
      });

    return () => {
      pickupSub.unsubscribe();
    };
  }, []);

  const handleHapus = (item) => {
  Alert.alert(
    'Hapus Jadwal',
    `Yakin ingin menghapus jadwal ${item.category} (${item.items})?`,
    [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: async () => {
          await database.write(async () => {
            await item.destroyPermanently();
          });
        },
      },
    ]
  );
};

  const renderHeader = () => (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 18,
      }}
    >
      <View>
        <Text style={{ fontSize: 24, fontWeight: '700', color: '#111827' }}>
          Jadwal Jemput
        </Text>
        <Text style={{ fontSize: 13.5, color: '#6B7280', marginTop: 4 }}>
          Kelola penjemputan sampah Anda
        </Text>
      </View>

      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onTambahJadwal}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: '#10B981',
          paddingHorizontal: 14,
          paddingVertical: 9,
          borderRadius: 12,
          gap: 6,
        }}
      >
        <AppIcon name="plus" size={16} color="#FFFFFF" />
        <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '700' }}>
          Tambah
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <FlatList
      data={daftarJemput}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={renderHeader}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 18, paddingBottom: 24 }}
      renderItem={({ item }) => (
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
              marginBottom: 10,
            }}
          >
            <Text style={{ fontSize: 15.5, fontWeight: '700', color: '#111827' }}>
              {item.category} • {item.weight} kg
            </Text>

            <View
              style={{
                backgroundColor: '#FEF3C7',
                paddingHorizontal: 10,
                paddingVertical: 4,
                borderRadius: 12,
              }}
            >
              <Text style={{ color: '#B45309', fontSize: 12, fontWeight: '600' }}>
                {item.status}
              </Text>
            </View>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 }}>
            <AppIcon name="package" size={16} color="#6B7280" />
            <Text style={{ fontSize: 13.5, color: '#4B5563' }}>{item.items}</Text>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 }}>
            <AppIcon name="calendar" size={16} color="#6B7280" />
            <Text style={{ fontSize: 13.5, color: '#4B5563' }}>{item.schedule}</Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: 12,
              paddingTop: 10,
              borderTopWidth: 1,
              gap: 8,
              borderTopColor: '#F3F4F6',
            }}
          >
            <Text style={{ fontSize: 13, fontWeight: '700', color: '#0E9F6E' }}>
              {item.estimatedPoints || ''}
            </Text>

            <TouchableOpacity
             activeOpacity={0.8}
             onPress={() => handleHapus(item)}
             style={{
               flexDirection: 'row',
               alignItems: 'center',
               backgroundColor: '#FEE2E2',
               paddingHorizontal: 10,
               paddingVertical: 6,
               borderRadius: 8,
               gap: 4,
             }}
           >
             <AppIcon name="trash" size={14} color="#DC2626" />
             <Text style={{ fontSize: 12.5, fontWeight: '700', color: '#DC2626' }}>
               Hapus
             </Text>
           </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => onEditJadwal(item)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: '#E6F7F0',
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 8,
                gap: 5,
              }}
            >
              <AppIcon name="edit" size={14} color="#0E9F6E" />
              <Text style={{ fontSize: 12.5, fontWeight: '700', color: '#0E9F6E' }}>
                Edit Jadwal
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    />
  );
};

export default JemputPage;