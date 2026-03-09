import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Cryptocurrency {
  id: string;
  name: string;
  symbol: string;
  price: number;
  percentageChange: number;
  iconUrl?: string;
  priceHistory?: number[]; // 24h price data points
}

interface CryptoContextType {
  cryptos: Cryptocurrency[];
  favorites: string[];
  addFavorite: (id: string) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

const CryptoContext = createContext<CryptoContextType | undefined>(undefined);

export const CryptoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cryptos, setCryptos] = useState<Cryptocurrency[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const mockData: Cryptocurrency[] = [
      { 
        id: '1', 
        name: 'Bitcoin', 
        symbol: 'BTC', 
        price: 45230.50, 
        percentageChange: 5.2,
        iconUrl: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png',
        priceHistory: [42800, 43100, 43500, 44000, 44500, 45000, 45230.50],
      },
      { 
        id: '2', 
        name: 'Ethereum', 
        symbol: 'ETH', 
        price: 2580.75, 
        percentageChange: -2.1,
        iconUrl: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png',
        priceHistory: [2635, 2620, 2610, 2600, 2590, 2585, 2580.75],
      },
      { 
        id: '3', 
        name: 'Cardano', 
        symbol: 'ADA', 
        price: 0.98, 
        percentageChange: 3.8,
        iconUrl: 'https://assets.coingecko.com/coins/images/975/large/cardano.png',
        priceHistory: [0.90, 0.92, 0.94, 0.96, 0.97, 0.98, 0.98],
      },
      { 
        id: '4', 
        name: 'Solana', 
        symbol: 'SOL', 
        price: 142.30, 
        percentageChange: -1.5,
        iconUrl: 'https://assets.coingecko.com/coins/images/4128/large/solana.png',
        priceHistory: [145, 144.5, 143.8, 143, 142.8, 142.5, 142.30],
      },
      { 
        id: '5', 
        name: 'Ripple', 
        symbol: 'XRP', 
        price: 2.45, 
        percentageChange: 7.3,
        iconUrl: 'https://assets.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png',
        priceHistory: [2.25, 2.28, 2.32, 2.38, 2.41, 2.43, 2.45],
      },
    ];
    setCryptos(mockData);
  }, []);

  const addFavorite = (id: string) => {
    setFavorites((prev) => [...new Set([...prev, id])]);
  };

  const removeFavorite = (id: string) => {
    setFavorites((prev) => prev.filter((fav) => fav !== id));
  };

  const isFavorite = (id: string) => favorites.includes(id);

  return (
    <CryptoContext.Provider value={{ cryptos, favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </CryptoContext.Provider>
  );
};

export const useCrypto = () => {
  const context = useContext(CryptoContext);
  if (!context) {
    throw new Error('useCrypto must be used within CryptoProvider');
  }
  return context;
};
