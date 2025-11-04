import { Text } from 'react-native';
import { TextInput } from 'react-native-web';
export default function Button({ title }) {
    return (

            <TextInput className="mb-1 w-[90%] p-5 h-1 border-2 border-gray-400 rounded-xl" placeholder={title}></TextInput>

    );
}
