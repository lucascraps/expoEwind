import { View, Text, TouchableOpacity } from 'react-native';
import Button from '../components/Button';
import TextPuto from '../components/TextPuto'
import ButtonSM from '../components/ButtonSM'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';


export default function SignupScreen({ navigation }) {
    return (
        <View className="flex-1 items-center justify-center bg-gray-100">
            <View className="bg-white p-8 rounded-lg shadow-lg">

                <View className="items-center mb-20 mt-5">
                    <MaterialCommunityIcons name="ship-wheel" size={100} color="darkblue" />
                </View>

                <Text className="text-blue-700 text-center text-[30px] ">
                    Sign Up Now
                </Text>

                <Text className="text-[15px] mb-[50px] text-center">
                    Please fill the details and create account
                </Text>

                <View className="items-center w-full">
                    <TextPuto
                        title="Name" />
                    <TextPuto
                        title="Email" />
                    <TextPuto
                        title="Password" />
                    <TouchableOpacity className="self-end mb-10">
                        <Text className="">
                            Forgot Password
                        </Text>
                    </TouchableOpacity>
                </View>


                <Button
                    title="Log In"
                />
                <View className="flex-row mt-5 justify-center mb-10">
                    <Text>Don't have an account? </Text>
                    <ButtonSM
                        title="Sign Up"
                        onPress={() => navigation.navigate('Signup')} />
                </View>

                <View className="justify-center items-center">
                    <Text>Or connect with</Text>
                    <View className="flex-row mt-5 mb-10 gap-2">
                        <FontAwesome5 name="facebook" size={24} color="blue" />
                        <FontAwesome5 name="twitter" size={24} color="blue" />
                        <FontAwesome5 name="linkedin" size={24} color="blue" />
                    </View>

                </View>


            </View>
        </View>
    );
}
