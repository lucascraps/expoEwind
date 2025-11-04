import { Text, TouchableOpacity } from 'react-native';
export default function Button({ title, onPress }) {
    return (
        <TouchableOpacity
            className=""
            onPress={onPress}
        >
            <Text className="font-bold ml-1}">
                {title}

            </Text>
        </TouchableOpacity>
    );
}
