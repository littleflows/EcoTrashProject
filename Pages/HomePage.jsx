import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import database from '../Database';
import HeaderBar from '../Components/HeaderBar';
import PointsCard from '../Components/PointsCard';
import MenuCard from '../Components/MenuCard';
import PickupCard from '../Components/PickupCard';

const HomePage = ({ pindahHalaman }) => {
  const [namaUser, setNamaUser] = useState('');
  const [poin, setPoin] = useState('0');
  const [beratKg, setBeratKg] = useState('0');
  const [daftarMenu, setDaftarMenu] = useState([]);
  const [daftarJemput, setDaftarJemput] = useState([]);
  const [lihatSemua, setLihatSemua] = useState(false);

  useEffect(() => {
    setDaftarMenu([
      { id: '1', title: 'Panduan Sampah', iconName: 'guide', target: 'panduan' },
      { id: '2', title: 'Jadwal Jemput', iconName: 'truck', target: 'jemput' },
      { id: '3', title: 'Poin &\nReward', iconName: 'gift', target: 'poin' },
    ]);

    // Subscribe data user dari WatermelonDB
    const userSub = database
      .get('users')
      .query()
      .observeWithColumns(['name', 'points', 'weight_kg'])
      .subscribe((rows) => {
        if (rows.length > 0) {
          setNamaUser(rows[0].name);
          setPoin(rows[0].points);
          setBeratKg(rows[0].weightKg);
        }
      });

    // Subscribe data penjemputan dari WatermelonDB
    const pickupSub = database
      .get('pickups')
      .query()
      .observe()
      .subscribe((rows) => {
        setDaftarJemput(rows);
      });

    return () => {
      userSub.unsubscribe();
      pickupSub.unsubscribe();
    };
  }, []);

  const renderHeader = () => (
    <View>
      <HeaderBar userName={namaUser} appName="EcoTrash" />

      <PointsCard
        points={poin}
        weightKg={beratKg}
        onPressExchange={() => pindahHalaman('poin')}
      />

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 12,
        }}
      >
        <Text style={{ fontSize: 17, fontWeight: '700', color: '#111827' }}>
          Menu Utama
        </Text>
        <TouchableOpacity onPress={() => setLihatSemua(!lihatSemua)}>
          <Text style={{ fontSize: 13, color: '#6B7280', fontWeight: '500' }}>
            {lihatSemua ? 'Tutup' : 'Lihat Semua'}
          </Text>
        </TouchableOpacity>
      </View>

      {lihatSemua && (
        <Text style={{ fontSize: 12.5, color: '#0E9F6E', marginBottom: 10 }}>
          Pilih salah satu menu di bawah untuk berpindah halaman.
        </Text>
      )}

      <FlatList
        data={daftarMenu}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 12 }}
        renderItem={({ item }) => (
          <MenuCard
            title={item.title}
            iconName={item.iconName}
            onPress={() => pindahHalaman(item.target)}
          />
        )}
      />

      <Text
        style={{
          fontSize: 17,
          fontWeight: '700',
          color: '#111827',
          marginTop: 22,
          marginBottom: 12,
        }}
      >
        Daftar Jadwal Penjemputan
      </Text>
    </View>
  );

  return (
    <FlatList
      data={daftarJemput}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={renderHeader}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingHorizontal: 20,
        paddingTop: 14,
        paddingBottom: 24,
      }}
      renderItem={({ item }) => (
        <PickupCard
          category={item.category}
          weight={item.weight}
          items={item.items}
          schedule={item.schedule}
          status={item.status}
        />
      )}
    />
  );
};

export default HomePage;