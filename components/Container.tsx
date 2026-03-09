import { SafeAreaView } from 'react-native-safe-area-context';

interface ContainerProps {
  children: React.ReactNode;
}

export const Container = ({ children }: ContainerProps) => {
  return <SafeAreaView className="flex flex-1">{children}</SafeAreaView>;
};
