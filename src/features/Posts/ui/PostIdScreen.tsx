import { useTheme } from '@/shared/hooks/useTheme';
import { COLORS } from '@/shared/ui/theme/colors';
import { typography } from '@/shared/ui/theme/typography';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useMemo } from 'react';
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
    const backgroundColor = useMemo(() => {
        return theme === 'light' ? COLORS.white : COLORS.dark;
    }, [theme]);
    const textColor = useMemo(() => {
        return theme === 'light' ? COLORS.dark : COLORS.white;
    }, [theme]);

    return (
        <View
            style={[
                styles.mainContainer,
                {
                    backgroundColor: backgroundColor,
                },
            ]}>
            <Stack.Screen
                options={{
                    headerShown: true,
                    headerTitle: String(title).length > 24 ? String(title).slice(0, 22).padEnd(25, '.') : String(title),
                    headerBackTitle: 'Go posts',

                    headerTitleStyle: {
                        color: textColor,
                    },
                    headerStyle: {
                        backgroundColor: backgroundColor,
                    },
                }}
            />
            <View>
                <Text style={[typography.h2, { color: textColor }]}>{title}</Text>
                <Text style={[typography.p, { color: textColor, textAlign: 'justify', marginBottom: 10 }]}>{body}</Text>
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
