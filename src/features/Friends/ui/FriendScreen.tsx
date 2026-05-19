import { useTheme } from '@/shared/hooks/useTheme';
import { COLORS } from '@/shared/ui/theme/colors';
import { typography } from '@/shared/ui/theme/typography';
import { useMemo } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { UserCard } from '../components/UserCard';
import { useUsers } from '../hooks/useUsers';

export const FriendScreen = () => {
    const { data, isError, isLoading, error } = useUsers();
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
    return (
        <View style={[styles.mainContainer, backgroundColor]}>
            <Text style={[typography.h3, { color: textColor, textAlign: 'justify', marginBottom: 15 }]}>Friends:</Text>
            <FlatList
                data={data ?? []}
                renderItem={({ item }) => <UserCard {...item} />}
                initialNumToRender={6}
                keyExtractor={(item) => String(item)}
                maxToRenderPerBatch={5}
                contentContainerStyle={[{ padding: 5, gap: 20 }, { backgroundColor: COLORS.transparent }]}
                ListEmptyComponent={<Text style={styles.emptyText}>Comments not found</Text>}
            />
        </View>
    );
};
const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        padding: 10,
    },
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
