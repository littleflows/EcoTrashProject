import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  FlatList,
  Alert,
} from 'react-native';
import database from '../Database';
import AppIcon from '../Components/AppIcon';

const KATEGORI_LIST = [
  { id: 'Organik', label: 'Organik', rate: 150 },
  { id: 'Anorganik', label: 'Anorganik', rate: 400 },
  { id: 'E-Waste', label: 'E-Waste', rate: 2000 },
];

const FormJadwalPage = ({ jadwalEdit, onKembali }) => {
  const modeEdit = Boolean(jadwalEdit && jadwalEdit.id);

  const [kategori, setKategori] = useState('Anorganik');
  const [detailSampah, setDetailSampah] = useState('');
  const [berat, setBerat] = useState('');
  const [tanggal, setTanggal] = useState('20 Des 2026');
  const [jam, setJam] = useState('09:00 WIB');
  const [alamat, setAlamat] = useState('');

  // Mengisi form otomatis jika sedang dalam mode Edit Jadwal
  useEffect(() => {
    if (jadwalEdit && jadwalEdit.id) {
      setKategori(jadwalEdit.category || 'Anorganik');
      setDetailSampah(jadwalEdit.items || '');
      setBerat(jadwalEdit.weight || '');
      setTanggal(jadwalEdit.pickupDate || '20 Des 2026');
      setJam(jadwalEdit.pickupTime || '09:00 WIB');
      setAlamat(jadwalEdit.address || '');
    } else {
      setKategori('Anorganik');
      setDetailSampah('');
      setBerat('');
      setTanggal('20 Des 2026');
      setJam('09:00 WIB');
      setAlamat('');
    }
  }, [jadwalEdit]);

  // Hitung estimasi poin otomatis dari kategori & berat
  const hitungEstimasiPoin = () => {
    const angkaBerat = parseFloat(berat.replace(',', '.')) || 0;
    const itemKategori = KATEGORI_LIST.find((k) => k.id === kategori);
    const tarif = itemKategori ? itemKategori.rate : 400;
    const total = Math.round(angkaBerat * tarif);
    return `+${total.toLocaleString('id-ID')} Poin`;
  };

  const handleSimpan = async () => {
    if (!detailSampah.trim() || !berat.trim() || !tanggal.trim() || !jam.trim() || !alamat.trim()) {
      Alert.alert('Data Belum Lengkap', 'Mohon lengkapi semua kolom jadwal penjemputan.');
      return;
    }

    const estimasiTeks = hitungEstimasiPoin();
    const jadwalGabung = `${tanggal.trim()}, ${jam.trim()}`;

    await database.write(async () => {
      if (modeEdit) {
        await jadwalEdit.update((record) => {
          record.category = kategori;
          record.items = detailSampah.trim();
          record.weight = berat.trim();
          record.pickupDate = tanggal.trim();
          record.pickupTime = jam.trim();
          record.schedule = jadwalGabung;
          record.address = alamat.trim();
          record.estimatedPoints = estimasiTeks;
        });
      } else {
        await database.get('pickups').create((record) => {
          record.category = kategori;
          record.items = detailSampah.trim();
          record.weight = berat.trim();
          record.pickupDate = tanggal.trim();
          record.pickupTime = jam.trim();
          record.schedule = jadwalGabung;
          record.address = alamat.trim();
          record.estimatedPoints = estimasiTeks;
          record.status = 'Menunggu';
        });
      }
    });

    Alert.alert(
      'Berhasil',
      modeEdit ? 'Jadwal jemput berhasil diperbarui.' : 'Jadwal jemput baru disimpan ke WatermelonDB.'
    );
    onKembali();
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAF9' }}>
      {/* Header Atas */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: '#FFFFFF',
          paddingHorizontal: 20,
          paddingVertical: 14,
          borderBottomWidth: 1,
          borderBottomColor: '#EDF2F0',
          gap: 14,
        }}
      >
        <TouchableOpacity onPress={onKembali} activeOpacity={0.7} style={{ padding: 4 }}>
          <AppIcon name="arrowLeft" size={22} color="#111827" />
        </TouchableOpacity>

        <View>
          <Text style={{ fontSize: 18, fontWeight: '700', color: '#111827' }}>
            {modeEdit ? 'Edit Jadwal Jemput' : 'Tambah Jadwal Jemput'}
          </Text>
          <Text style={{ fontSize: 12.5, color: '#6B7280', marginTop: 2 }}>
            {modeEdit ? 'Perbarui di WatermelonDB' : 'Simpan ke WatermelonDB'}
          </Text>
        </View>
      </View>

      {/* Isi Form */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, paddingBottom: 30 }}
      >
        {/* Kategori Sampah */}
        <Text style={{ fontSize: 13.5, fontWeight: '600', color: '#111827', marginBottom: 10 }}>
          Kategori Sampah
        </Text>

        <FlatList
          data={KATEGORI_LIST}
          keyExtractor={(item) => item.id}
          horizontal
          scrollEnabled={false}
          contentContainerStyle={{ gap: 10, marginBottom: 18 }}
          renderItem={({ item }) => {
            const aktif = kategori === item.id;
            return (
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setKategori(item.id)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: aktif ? '#10B981' : '#FFFFFF',
                  borderWidth: 1,
                  borderColor: aktif ? '#10B981' : '#D1D5DB',
                  borderRadius: 20,
                  paddingHorizontal: 14,
                  paddingVertical: 8,
                  gap: 6,
                }}
              >
                {aktif && <AppIcon name="check" size={14} color="#FFFFFF" />}
                <Text
                  style={{
                    fontSize: 13.5,
                    fontWeight: aktif ? '700' : '500',
                    color: aktif ? '#FFFFFF' : '#374151',
                  }}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          }}
        />

        {/* Detail Sampah */}
        <Text style={{ fontSize: 13.5, fontWeight: '600', color: '#111827', marginBottom: 8 }}>
          Detail Sampah
        </Text>
        <TextInput
          value={detailSampah}
          onChangeText={setDetailSampah}
          placeholder="Botol Plastik PET & Kardus"
          placeholderTextColor="#9CA3AF"
          style={{
            backgroundColor: '#FFFFFF',
            borderWidth: 1,
            borderColor: '#D1D5DB',
            borderRadius: 12,
            paddingHorizontal: 14,
            paddingVertical: 11,
            fontSize: 14,
            color: '#111827',
            marginBottom: 18,
          }}
        />

        {/* Estimasi Berat & Estimasi Poin */}
        <View style={{ flexDirection: 'row', gap: 12, marginBottom: 18 }}>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 13.5, fontWeight: '600', color: '#111827', marginBottom: 8 }}>
              Estimasi Berat
            </Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: '#FFFFFF',
                borderWidth: 1,
                borderColor: '#D1D5DB',
                borderRadius: 12,
                paddingHorizontal: 14,
              }}
            >
              <TextInput
                value={berat}
                onChangeText={setBerat}
                placeholder="4.5"
                placeholderTextColor="#9CA3AF"
                keyboardType="numeric"
                style={{
                  flex: 1,
                  paddingVertical: 11,
                  fontSize: 14,
                  color: '#111827',
                }}
              />
              <Text style={{ fontSize: 14, color: '#374151', fontWeight: '500' }}>kg</Text>
            </View>
          </View>

          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 13.5, fontWeight: '600', color: '#111827', marginBottom: 8 }}>
              Estimasi Poin
            </Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: '#E6F7F0',
                borderWidth: 1,
                borderColor: '#A7F3D0',
                borderRadius: 12,
                paddingHorizontal: 12,
                paddingVertical: 12,
                gap: 6,
              }}
            >
              <AppIcon name="coin" size={18} color="#0E9F6E" />
              <Text style={{ fontSize: 13.5, fontWeight: '700', color: '#0E9F6E' }}>
                {hitungEstimasiPoin()}
              </Text>
            </View>
          </View>
        </View>

        {/* Tanggal Jemput & Jam */}
        <View style={{ flexDirection: 'row', gap: 12, marginBottom: 18 }}>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 13.5, fontWeight: '600', color: '#111827', marginBottom: 8 }}>
              Tanggal Jemput
            </Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: '#FFFFFF',
                borderWidth: 1,
                borderColor: '#D1D5DB',
                borderRadius: 12,
                paddingHorizontal: 12,
                gap: 8,
              }}
            >
              <AppIcon name="calendar" size={17} color="#6B7280" />
              <TextInput
                value={tanggal}
                onChangeText={setTanggal}
                placeholder="20 Des 2026"
                placeholderTextColor="#9CA3AF"
                style={{
                  flex: 1,
                  paddingVertical: 11,
                  fontSize: 13.5,
                  color: '#111827',
                }}
              />
            </View>
          </View>

          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 13.5, fontWeight: '600', color: '#111827', marginBottom: 8 }}>
              Jam
            </Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: '#FFFFFF',
                borderWidth: 1,
                borderColor: '#D1D5DB',
                borderRadius: 12,
                paddingHorizontal: 12,
                gap: 8,
              }}
            >
              <AppIcon name="clock" size={17} color="#6B7280" />
              <TextInput
                value={jam}
                onChangeText={setJam}
                placeholder="09:00 WIB"
                placeholderTextColor="#9CA3AF"
                style={{
                  flex: 1,
                  paddingVertical: 11,
                  fontSize: 13.5,
                  color: '#111827',
                }}
              />
            </View>
          </View>
        </View>

        {/* Alamat Penjemputan */}
        <Text style={{ fontSize: 13.5, fontWeight: '600', color: '#111827', marginBottom: 8 }}>
          Alamat Penjemputan
        </Text>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'flex-start',
            backgroundColor: '#FFFFFF',
            borderWidth: 1,
            borderColor: '#D1D5DB',
            borderRadius: 12,
            paddingHorizontal: 12,
            paddingTop: 12,
            paddingBottom: 12,
            minHeight: 84,
            gap: 8,
          }}
        >
          <View style={{ marginTop: 2 }}>
            <AppIcon name="mapPin" size={18} color="#6B7280" />
          </View>
          <TextInput
            value={alamat}
            onChangeText={setAlamat}
            placeholder="Jl. Majapahit No. 24, Sidoarjo"
            placeholderTextColor="#9CA3AF"
            multiline
            style={{
              flex: 1,
              fontSize: 14,
              color: '#111827',
              padding: 0,
              textAlignVertical: 'top',
            }}
          />
        </View>
      </ScrollView>

      {/* Footer Tombol Simpan & Batal */}
      <View
        style={{
          backgroundColor: '#FFFFFF',
          paddingHorizontal: 20,
          paddingTop: 16,
          paddingBottom: 22,
          borderTopWidth: 1,
          borderTopColor: '#EDF2F0',
        }}
      >
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleSimpan}
          style={{
            backgroundColor: '#10B981',
            borderRadius: 12,
            paddingVertical: 14,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: '#FFFFFF', fontSize: 15, fontWeight: '700' }}>
            {modeEdit ? 'Simpan Perubahan' : 'Simpan Jadwal'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onKembali}
          style={{ marginTop: 14, alignItems: 'center' }}
        >
          <Text style={{ color: '#4B5563', fontSize: 14, fontWeight: '600' }}>
            Batal
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default FormJadwalPage;