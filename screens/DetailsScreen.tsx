import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, Dimensions, SafeAreaView } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { DetailsScreenProps } from '../navigation/types';
import { useCrypto } from '../context/CryptoContext';

const screenWidth = Dimensions.get('window').width;

const DetailsScreen: React.FC<DetailsScreenProps> = ({ route }) => {
  const { cryptoId } = route.params;
  const { cryptos, isFavorite, addFavorite, removeFavorite } = useCrypto();
  const [imageError, setImageError] = useState(false);

  const crypto = cryptos.find((c) => c.id === cryptoId);

  if (!crypto) {
    return (
      <SafeAreaView className="flex-1 bg-slate-900 justify-center items-center">
        <Text className="text-white text-lg">Cryptocurrency not found</Text>
      </SafeAreaView>
    );
  }

  const favorite = isFavorite(crypto.id);

  const chartData = {
    labels: ['', '', '', '', '', '', ''],
    datasets: [
      {
        data: crypto.priceHistory || [crypto.price],
        color: (opacity = 1) => crypto.percentageChange >= 0 ? `rgba(74, 222, 128, ${opacity})` : `rgba(239, 68, 68, ${opacity})`,
        strokeWidth: 2,
      },
    ],
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-900">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <View className="p-4">
          {/* MAIN CARD */}
          <View className="bg-slate-800 rounded-3xl p-6 border border-slate-700">
            {/* Icon and Name Section */}
            <View className="items-center mb-6">
              <View className="w-24 h-24 rounded-full bg-slate-900 justify-center items-center mb-4 border-2 border-slate-600 overflow-hidden">
                {crypto.iconUrl && !imageError ? (
                  <Image
                    source={{ uri: crypto.iconUrl }}
                    style={{ width: 80, height: 80 }}
                    resizeMode="contain"
                    onError={() => {
                      console.log("Image failed to load:", crypto.iconUrl);
                      setImageError(true);
                    }}
                  />
                ) : (
                  <Text className="text-white text-4xl font-bold">
                    {crypto.symbol.charAt(0)}
                  </Text>
                )}
              </View>
              <Text className="text-white text-3xl font-bold text-center">{crypto.name}</Text>
              <Text className="text-slate-400 text-lg text-center mt-1">{crypto.symbol}</Text>
            </View>

            {/* Current Price */}
            <View className="bg-slate-900 rounded-2xl p-4 my-3 border border-slate-700">
              <Text className="text-slate-400 text-sm mb-2">Current Price</Text>
              <Text className="text-white text-4xl font-bold">${crypto.price.toFixed(2)}</Text>
            </View>

            {/* Price Chart */}
            <View className="bg-slate-900 rounded-2xl p-4 my-3 border border-slate-700 overflow-hidden">
              <Text className="text-slate-400 text-sm mb-3">24h Price Trend</Text>
              <LineChart
                data={chartData}
                width={screenWidth - 64}
                height={200}
                chartConfig={{
                  backgroundColor: '#0f172a',
                  backgroundGradientFrom: '#0f172a',
                  backgroundGradientTo: '#0f172a',
                  color: (opacity = 1) => `rgba(148, 163, 184, ${opacity})`,
                  labelColor: (opacity = 1) => `rgba(148, 163, 184, ${opacity})`,
                  strokeWidth: 2,
                  propsForDots: {
                    r: '5',
                    strokeWidth: '2',
                    stroke: '#1e293b',
                  },
                  propsForLabels: {
                    fontSize: 12,
                  },
                }}
                bezier
                style={{ borderRadius: 12 }}
              />
            </View>

            {/* 24h Change and Status */}
            <View className="flex-row justify-between gap-3">
              <View className="bg-slate-900 rounded-2xl p-4 flex-1 border border-slate-700">
                <Text className="text-slate-400 text-sm mb-2">24h Change</Text>
                <Text
                  className={`text-2xl font-bold ${
                    crypto.percentageChange >= 0 ? 'text-green-400' : 'text-red-400'
                  }`}
                >
                  {crypto.percentageChange >= 0 ? '+' : ''}
                  {crypto.percentageChange.toFixed(2)}%
                </Text>
              </View>

              <View className="bg-slate-900 rounded-2xl p-4 flex-1 border border-slate-700">
                <Text className="text-slate-400 text-sm mb-2">Status</Text>
                <Text className="text-white text-lg font-bold">
                  {favorite ? '⭐ Favorite' : '☆ Add'}
                </Text>
              </View>
            </View>

            {/* ACTION BUTTON - inside card, separated with mt-8 */}
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => favorite ? removeFavorite(crypto.id) : addFavorite(crypto.id)}
              className={`mt-8 rounded-2xl ${favorite ? 'bg-amber-500' : 'bg-blue-600'}`}
              style={{
                marginTop: '5%',
                backgroundColor: favorite ? '#f59e0b' : '#2563eb',
                height: 64,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text className="text-white font-bold text-xl">
                {favorite ? 'Remove from Favorites' : 'Add to Favorites'}
              </Text>
            </TouchableOpacity>
          </View>
          {/* END OF CARD */}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DetailsScreen;