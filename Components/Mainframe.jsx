import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomNavbar from './BottomNavBar';

const MainFrame = ({ children, halamanAktif, onGantiHalaman, tampilkanNavbar = true }) => {
  return (
    <SafeAreaView
      edges={['left', 'right']}
      style={{
        flex: 1,
        backgroundColor: '#F8FAF9',
      }}
    >
      <View style={{ flex: 1 }}>{children}</View>

      {tampilkanNavbar && (
        <BottomNavbar
          halamanAktif={halamanAktif}
          onGantiHalaman={onGantiHalaman}
        />
      )}
    </SafeAreaView>
  );
};

export default MainFrame;