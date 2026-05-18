import { useTheme } from '@/core/providers/themeProvider';
import { usePosts } from '@/shared/hooks/usePosts';
import { COLORS } from '@/shared/ui/theme/colors';
import { useMemo } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Post } from '../components/Post';

export const PostScreen = () => {
    const { data, isError, error, isLoading } = usePosts();
    const width = useWindowDimensions().width;
    const { theme } = useTheme();

    const backgroundColor = useMemo(() => {
        return { backgroundColor: theme === 'light' ? COLORS.white : COLORS.dark };
    }, [theme]);

    if (isLoading) {
        return (
            <View style={[styles.centerContainer, backgroundColor]}>
                <ActivityIndicator
                    size="large"
                    color={COLORS.purple}
                />
                <Text style={{ marginTop: 10 }}>Загрузка...</Text>
            </View>
        );
    }

    if (isError) {
        return (
            <View style={[styles.centerContainer, backgroundColor]}>
                <Text style={{ color: 'red' }}>Ошибка: {error?.message}</Text>
            </View>
        );
    }

    return (
        <FlatList
            data={data ?? []}
            renderItem={({ item }) => <Post {...item} />}
            keyExtractor={(item) => String(item.id)}
            numColumns={2}
            columnWrapperStyle={{
                gap: 12,
                paddingHorizontal: 16,
                paddingTop: 16,
            }}
            contentContainerStyle={{
                paddingBottom: 20,
                backgroundColor: theme === 'light' ? COLORS.white : COLORS.dark,
            }}
            ListEmptyComponent={<Text style={styles.emptyText}>Список пуст</Text>}
        />
    );
};

const styles = StyleSheet.create({
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 40,
        color: '#888',
    },
});
