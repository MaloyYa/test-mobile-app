import { useTheme } from '@/shared/hooks/useTheme';
import { COLORS } from '@/shared/ui/theme/colors';
import { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Post } from '../components/Post';
import { usePosts } from '../hooks/usePosts';

export const PostScreen = () => {
    const { data, isError, error, isLoading } = usePosts();
    const [refreshing, setRefreshing] = useState<boolean>(false);

    const width = useWindowDimensions().width;

    const numsColumns = useMemo(() => {
        if (width < 675) {
            return 1;
        } else if (width < 900) {
            return 2;
        } else if (width < 1220) {
            return 4;
        } else {
            return 5;
        }
    }, [width]);

    const onRefresh = useCallback(() => {
        setRefreshing(true);

        setTimeout(() => {
            setRefreshing(false);
        }, 2000);
    }, []);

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
            key={numsColumns}
            keyExtractor={(item) => String(item.id)}
            numColumns={numsColumns}
            refreshing={refreshing}
            onRefresh={onRefresh}
            initialNumToRender={10}
            maxToRenderPerBatch={5}
            columnWrapperStyle={
                numsColumns > 1
                    ? {
                          gap: 12,
                          paddingHorizontal: 8,
                          paddingVertical: 4,
                      }
                    : undefined
            }
            contentContainerStyle={[styles.contentContainer, backgroundColor]}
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
    contentContainer: {
        padding: 10,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 40,
        color: '#888',
    },
});
