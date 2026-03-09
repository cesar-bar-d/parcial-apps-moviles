import React from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useCrypto } from '../context/CryptoContext';

type FavoritesCardNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

const FavoritesCard: React.FC = () => {
  const { cryptos, favorites } = useCrypto();
  const navigation = useNavigation<FavoritesCardNavigationProp>();

  const favoriteCryptos = cryptos.filter((c) => favorites.includes(c.id));

  return (
    <View className="mx-4 mb-4 bg-slate-800 rounded-3xl p-4 border border-slate-700">
      <View className="flex-row items-center mb-3">
        <Text className="text-amber-400 text-lg mr-2">⭐</Text>
        <Text className="text-white text-lg font-bold">Favorites</Text>
        {favoriteCryptos.length > 0 && (
          <View className="ml-2 bg-amber-500 rounded-full px-2 py-0.5">
            <Text className="text-white text-xs font-bold">{favoriteCryptos.length}</Text>
          </View>
        )}
      </View>

      {favoriteCryptos.length === 0 ? (
        <View className="items-center py-4">
          <Text className="text-slate-500 text-base">No favorites yet</Text>
          <Text className="text-slate-600 text-sm mt-1">Open a coin and tap "Add to Favorites"</Text>
        </View>
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View className="flex-row gap-3">
            {favoriteCryptos.map((crypto) => (
              <TouchableOpacity
                key={crypto.id}
                onPress={() => navigation.navigate('Details', { cryptoId: crypto.id })}
                activeOpacity={0.8}
                className="bg-slate-900 rounded-2xl p-3 border border-slate-700 items-center"
                style={{ width: 100 }}
              >
                <View className="w-12 h-12 rounded-full bg-slate-800 justify-center items-center mb-2 border border-slate-600 overflow-hidden">
                  {crypto.iconUrl ? (
                    <Image
                      source={{ uri: crypto.iconUrl }}
                      style={{ width: 40, height: 40 }}
                      resizeMode="contain"
                    />
                  ) : (
                    <Text className="text-white text-xl font-bold">
                      {crypto.symbol.charAt(0)}
                    </Text>
                  )}
                </View>
                <Text className="text-white text-sm font-bold text-center" numberOfLines={1}>
                  {crypto.symbol}
                </Text>
                <Text className="text-slate-400 text-xs text-center mt-0.5" numberOfLines={1}>
                  ${crypto.price < 1 ? crypto.price.toFixed(4) : crypto.price.toFixed(2)}
                </Text>
                <Text
                  className={`text-xs font-semibold mt-0.5 ${
                    crypto.percentageChange >= 0 ? 'text-green-400' : 'text-red-400'
                  }`}
                >
                  {crypto.percentageChange >= 0 ? '+' : ''}
                  {crypto.percentageChange.toFixed(2)}%
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
};

export default FavoritesCard;
