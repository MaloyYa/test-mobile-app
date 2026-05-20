import { LoadingIndicator } from '@/shared/components/LoadingIndicator';
import { useTheme } from '@/shared/hooks/useTheme';
import { ColorScheme } from '@/shared/ui/theme/colorScheme';
import { AxiosError } from 'axios';
import { useCallback, useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Post } from '../components/Post';
import { usePosts } from '../hooks/usePosts';

export const PostScreen = () => {
    const { data, isError, error, isLoading, refetch } = usePosts();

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

    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        try {
            await refetch();
        } catch (error) {
            if (error instanceof AxiosError) {
                console.log(error.message);
            }
        } finally {
            setRefreshing(false);
        }
    }, []);

    const { theme } = useTheme();

    if (isLoading || refreshing) {
        return <LoadingIndicator />;
    }

    if (isError) {
        return (
            <View style={[styles.centerContainer, { backgroundColor: ColorScheme[theme].backgroundColor }]}>
                <Text style={{ color: 'red' }}>Error: {error?.message}</Text>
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
            contentContainerStyle={[styles.contentContainer, { backgroundColor: ColorScheme[theme].backgroundColor }]}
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
