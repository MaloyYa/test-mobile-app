import { Button } from '@/shared/components/Button';
import { useTheme } from '@/shared/hooks/useTheme';
import { Text, View } from 'react-native';

export default function Index() {
    const { theme, toggleTheme } = useTheme();
    return (
        <View style={{ flex: 1, backgroundColor: theme === 'light' ? 'white' : 'black' }}>
            <Text>It's Profile</Text>

            <Button
                title="Toggle Color Scheme"
                onPress={toggleTheme}
            />
        </View>
    );
}
