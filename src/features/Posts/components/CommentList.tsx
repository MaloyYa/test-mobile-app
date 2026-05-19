import { useTheme } from '@/shared/hooks/useTheme';
import { COLORS } from '@/shared/ui/theme/colors';
import { typography } from '@/shared/ui/theme/typography';
import { useMemo } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { useComments } from '../hooks/useComments';
import { Comment } from './Comment';

export const CommentList = ({ id }: { id: number }) => {
    const { data, isLoading, error, isError } = useComments(id);
    const { theme } = useTheme();
    const backgroundColor = useMemo(() => {
        return { backgroundColor: theme === 'light' ? COLORS.white : COLORS.dark };
    }, [theme]);
    const textColor = useMemo(() => {
        return theme === 'light' ? COLORS.dark : COLORS.white;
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

    console.log(data);
    console.log(isError, error);
    return (
        <>
            <Text style={[typography.h3, { color: textColor, textAlign: 'justify' }]}>Comments:</Text>
            <FlatList
                data={data ?? []}
                renderItem={({ item }) => <Comment {...item} />}
                initialNumToRender={6}
                keyExtractor={(item) => String(item.id)}
                maxToRenderPerBatch={5}
                contentContainerStyle={[{ padding: 5, gap: 20 }, backgroundColor]}
                ListEmptyComponent={<Text style={styles.emptyText}>Comments not found</Text>}
            />
        </>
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
