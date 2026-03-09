import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Home: undefined;
  Details: {
    cryptoId: string;
  };
};

export type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

export type DetailsScreenProps = NativeStackScreenProps<RootStackParamList, 'Details'>;
