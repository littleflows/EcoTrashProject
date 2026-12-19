import React, { useState, useEffect } from 'react';
import { View, Text, FlatList } from 'react-native';
import { Q } from '@nozbe/watermelondb';
import database from '../Database';
import KategoriCard from '../Components/KategoriCard';
import DetailSampahCard from '../Components/DetailSampahCard';

const PanduanPage = ({ pindahHalaman }) => {
  const [daftarKategori, setDaftarKategori] = useState([]);
  const [kategoriAktifSlug, setKategoriAktifSlug] = useState('anorganik');
  const [daftarItemDetail, setDaftarItemDetail] = useState([]);

  // Ambil daftar kategori dari WatermelonDB
  useEffect(() => {
    const catSub = database
      .get('waste_categories')
      .query()
      .observe()
      .subscribe((rows) => {
        setDaftarKategori(rows);
      });

    return () => {
      catSub.unsubscribe();
    };
  }, []);

  // Ambil detail item sesuai kategori yang dipilih dari WatermelonDB
  useEffect(() => {
    const itemSub = database
      .get('waste_items')
      .query(Q.where('category_slug', kategoriAktifSlug))
      .observe()
      .subscribe((rows) => {
        setDaftarItemDetail(rows);
      });

    return () => {
      itemSub.unsubscribe();
    };
  }, [kategoriAktifSlug]);

  const kategoriDipilih = daftarKategori.find((item) => item.slug === kategoriAktifSlug);

  const renderHeader = () => (
    <View style={{ marginBottom: 18 }}>
      <Text style={{ fontSize: 24, fontWeight: '700', color: '#111827' }}>
        Panduan Sampah
      </Text>
      <Text style={{ fontSize: 13.5, color: '#6B7280', marginTop: 4 }}>
        Kategori Sampah Lokal
      </Text>
    </View>
  );

  const renderFooter = () => {
    if (!kategoriDipilih) {
      return null;
    }

    return (
      <DetailSampahCard
        judulKategori={kategoriDipilih.title}
        daftarItem={daftarItemDetail}
      />
    );
  };

  return (
    <FlatList
      data={daftarKategori}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={renderHeader}
      ListFooterComponent={renderFooter}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingHorizontal: 20,
        paddingTop: 18,
        paddingBottom: 24,
      }}
      renderItem={({ item }) => (
        <KategoriCard
          item={item}
          aktif={item.slug === kategoriAktifSlug}
          onPress={() => setKategoriAktifSlug(item.slug)}
        />
      )}
    />
  );
};

export default PanduanPage;