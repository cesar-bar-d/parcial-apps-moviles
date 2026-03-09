import React, { useState } from 'react';
import { View, FlatList, TextInput, SafeAreaView } from 'react-native';
import { useCrypto } from '../context/CryptoContext';
import CryptoCard from '../components/CryptoCard';
import FavoritesCard from '../components/FavoritesCard';
import { HomeScreenProps } from '../navigation/types';

const HomeScreen: React.FC<HomeScreenProps> = () => {
  const { cryptos } = useCrypto();
  const [search, setSearch] = useState('');

  const filteredCryptos = cryptos.filter((crypto) =>
    crypto.name.toLowerCase().includes(search.toLowerCase()) ||
    crypto.symbol.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView className="flex-1 bg-slate-900">
      <View className="px-4 py-3">
        <View className="mx-4 bg-slate-800 rounded-full px-4 py-3 border border-slate-700">
          <TextInput
            placeholder="Search cryptos..."
            placeholderTextColor="#64748b"
            value={search}
            onChangeText={setSearch}
            className="text-white text-base"
          />
        </View>
      </View>
      <FlatList
        data={filteredCryptos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CryptoCard crypto={item} />}
        ListHeaderComponent={<FavoritesCard />}
        scrollEnabled={true}
        contentContainerStyle={{ paddingBottom: 24, paddingTop: 16 }}
      />
    </SafeAreaView>
  );
};

export default HomeScreen;