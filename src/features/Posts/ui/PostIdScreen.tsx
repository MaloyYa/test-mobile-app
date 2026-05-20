import { useTheme } from '@/shared/hooks/useTheme';
import { ColorScheme } from '@/shared/ui/theme/colorScheme';
import { typography } from '@/shared/ui/theme/typography';
import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { CommentList } from '../components/CommentList';

export const PostIdScreen = () => {
    const { id, title, body } = useLocalSearchParams<{
        id: string;
        title?: string;
        body?: string;
    }>();
    const postId = parseInt(id as string, 10);
    const { theme } = useTheme();

    return (
        <View
            style={[
                styles.mainContainer,
                {
                    backgroundColor: ColorScheme[theme].backgroundColor,
                },
            ]}>
            <Stack.Screen
                options={{
                    headerShown: true,
                    headerTitle: String(title).length > 24 ? String(title).slice(0, 22).padEnd(25, '.') : String(title),
                    headerBackTitle: 'Go posts',

                    headerTitleStyle: {
                        color: ColorScheme[theme].textColor,
                    },
                    headerStyle: {
                        backgroundColor: ColorScheme[theme].backgroundColor,
                    },
                }}
            />
            <View>
                <Text style={[typography.h2, { color: ColorScheme[theme].textColor }]}>{title}</Text>
                <Text
                    style={[
                        typography.p,
                        { color: ColorScheme[theme].textColor, textAlign: 'justify', marginBottom: 10 },
                    ]}>
                    {body}
                </Text>
            </View>
            <CommentList id={postId} />
        </View>
    );
};
const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        padding: 10,
    },
});
