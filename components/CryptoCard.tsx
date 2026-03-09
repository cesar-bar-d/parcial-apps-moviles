import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { Cryptocurrency } from '../context/CryptoContext';

interface CryptoCardProps {
  crypto: Cryptocurrency;
}

type CryptoCardNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

const CryptoCard: React.FC<CryptoCardProps> = ({ crypto }) => {
  const navigation = useNavigation<CryptoCardNavigationProp>();

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('Details', { cryptoId: crypto.id })}
      className="bg-slate-800 rounded-2xl p-4 my-2 mx-4 flex-row justify-between items-center shadow-lg border border-slate-700"
    >
      <View className="flex-row items-center flex-1">
        <View className="w-12 h-12 rounded-full bg-slate-900 justify-center items-center mr-3 border border-slate-600">
          {crypto.iconUrl ? (
            <Image
              source={{ uri: crypto.iconUrl }}
              className="w-10 h-10 rounded-full"
            />
          ) : (
            <Text className="text-white text-2xl font-bold">
              {crypto.symbol.charAt(0)}
            </Text>
          )}
        </View>
        <View className="flex-1">
          <Text className="text-white text-lg font-bold">{crypto.name}</Text>
          <Text className="text-slate-400">{crypto.symbol}</Text>
        </View>
      </View>
      <View className="items-end">
        <Text className="text-white text-lg font-bold">${crypto.price.toFixed(2)}</Text>
        <Text className={crypto.percentageChange >= 0 ? 'text-green-400' : 'text-red-400'}>
          {crypto.percentageChange >= 0 ? '+' : ''}{crypto.percentageChange.toFixed(2)}%
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default CryptoCard;