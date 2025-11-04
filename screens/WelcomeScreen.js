import { View, Text } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Button from '../components/Button';
import ButtonSM from '../components/ButtonSM';

export default function WelcomeScreen({ navigation }) {
  return (
    <View className="flex-1 items-center justify-center bg-gray-100">
      <View className="bg-white p-8 rounded-lg shadow-lg">

        <View className="items-center mb-5 mt-5">
          <MaterialCommunityIcons name="ship-wheel" size={300} color="darkblue" />
        </View>
        <Text className="text-blue-700 text-center text-[50px]">
          Welcome To
        </Text>

        <Text className="text-[15px] mb-[50px] text-center">
          Create an account and access thousand of cool stuffs.
        </Text>

        <Button
          title="Get Started"
          onPress={() => navigation.navigate('Login')}
        />
        <View className="flex-row mt-5 justify-center mb-10">
          <Text>Do you have an account? </Text>
          <ButtonSM
            title="Log in" />
        </View>
      </View>
    </View>
  );
}
