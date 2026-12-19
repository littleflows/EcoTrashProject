import React, { useState, useEffect } from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { seedDatabase } from './Database';
import MainFrame from './Components/Mainframe';
import HomePage from './Pages/HomePage';
import PanduanPage from './Pages/PanduanPage';
import JemputPage from './Pages/JemputPage';
import PoinPage from './Pages/PoinPage';
import FormJadwalPage from './Pages/FormJadwalPage';

const App = () => {
  const [halamanAktif, setHalamanAktif] = useState('beranda');
  const [jadwalEdit, setJadwalEdit] = useState({});
  const [dbSiap, setDbSiap] = useState(false);

  useEffect(() => {
    const siapkanDb = async () => {
      await seedDatabase();
      setDbSiap(true);
    };
    siapkanDb();
  }, []);

  const bukaTambahJadwal = () => {
    setJadwalEdit({});
    setHalamanAktif('formJadwal');
  };

  const bukaEditJadwal = (item: any) => {
    setJadwalEdit(item);
    setHalamanAktif('formJadwal');
  };

  const tampilkanHalaman = () => {
    if (!dbSiap) {
      return <></>;
    }
    if (halamanAktif === 'beranda') {
      return <HomePage pindahHalaman={setHalamanAktif} />;
    }
    if (halamanAktif === 'panduan') {
      return <PanduanPage pindahHalaman={setHalamanAktif} />;
    }
    if (halamanAktif === 'jemput') {
      return (
        <JemputPage
          onTambahJadwal={bukaTambahJadwal}
          onEditJadwal={bukaEditJadwal}
        />
      );
    }
    if (halamanAktif === 'poin') {
      return <PoinPage pindahHalaman={setHalamanAktif} />;
    }
    if (halamanAktif === 'formJadwal') {
      return (
        <FormJadwalPage
          jadwalEdit={jadwalEdit}
          onKembali={() => setHalamanAktif('jemput')}
        />
      );
    }
    return <HomePage pindahHalaman={setHalamanAktif} />;
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#F8FAF9' }}>
        <MainFrame
          halamanAktif={halamanAktif}
          onGantiHalaman={setHalamanAktif}
          tampilkanNavbar={halamanAktif !== 'formJadwal'}
        >
          {tampilkanHalaman()}
        </MainFrame>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default App;