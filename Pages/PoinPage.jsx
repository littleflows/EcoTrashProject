import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Alert } from 'react-native';
import database from '../Database';
import SaldoPoinCard from '../Components/SaldoPoinCard';
import RewardCard from '../Components/RewardCard';

const PoinPage = ({ pindahHalaman }) => {
  const [userRecord, setUserRecord] = useState(null);
  const [saldoPoin, setSaldoPoin] = useState('0');
  const [daftarReward, setDaftarReward] = useState([]);

  useEffect(() => {
    const userSub = database
      .get('users')
      .query()
      .observe()
      .subscribe((rows) => {
        if (rows.length > 0) {
          setUserRecord(rows[0]);
          setSaldoPoin(rows[0].points);
        }
      });

    const rewardSub = database
      .get('rewards')
      .query()
      .observe()
      .subscribe((rows) => {
        setDaftarReward(rows);
      });

    return () => {
      userSub.unsubscribe();
      rewardSub.unsubscribe();
    };
  }, []);

  const handleTukarkan = async (reward) => {
    if (!userRecord) {
      return;
    }

    const angkaSaldo = parseInt(saldoPoin.replace(/\./g, ''), 10) || 0;

    if (angkaSaldo < reward.pointsCost) {
      Alert.alert('Poin Tidak Cukup', 'Saldo poin Anda belum mencukupi untuk menukar reward ini.');
      return;
    }

    const sisaSaldo = angkaSaldo - reward.pointsCost;
    const formatSaldo = sisaSaldo.toLocaleString('id-ID');

    await database.write(async () => {
      await userRecord.update((u) => {
        u.points = formatSaldo;
      });
    });

    Alert.alert(
      'Penukaran Berhasil',
      `Anda berhasil menukarkan ${reward.title.replace('\n', ' ')} seharga ${reward.pointsLabel}.`
    );
  };

  const renderHeader = () => (
    <View>
      <View style={{ marginBottom: 18 }}>
        <Text style={{ fontSize: 24, fontWeight: '700', color: '#111827' }}>
          Poin & Reward
        </Text>
        <Text style={{ fontSize: 13.5, color: '#6B7280', marginTop: 4 }}>
          Tukarkan poin hasil daur ulang
        </Text>
      </View>

      <SaldoPoinCard points={saldoPoin} />

      <Text
        style={{
          fontSize: 17,
          fontWeight: '700',
          color: '#111827',
          marginBottom: 14,
        }}
      >
        Katalog Reward
      </Text>
    </View>
  );

  return (
    <FlatList
      data={daftarReward}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={renderHeader}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingHorizontal: 20,
        paddingTop: 18,
        paddingBottom: 24,
      }}
      renderItem={({ item }) => (
        <RewardCard
          item={item}
          onRedeem={() => handleTukarkan(item)}
        />
      )}
    />
  );
};

export default PoinPage;