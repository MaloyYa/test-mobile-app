import { Stack, useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

export const PostIdScreen = () => {
    const { id } = useLocalSearchParams();
    return (
        <View>
            <Stack screenOptions={{ headerShown: true, headerTitle: `Post ID ${id}` }} />
            <View>
                <Text>{id}</Text>
            </View>
        </View>
    );
};
