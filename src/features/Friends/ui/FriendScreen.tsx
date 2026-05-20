import { LoadingIndicator } from '@/shared/components/LoadingIndicator';
import { useTheme } from '@/shared/hooks/useTheme';
import { COLORS } from '@/shared/ui/theme/colors';
import { ColorScheme } from '@/shared/ui/theme/colorScheme';
import { Stack } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { UserCard } from '../components/UserCard';
import { useUsers } from '../hooks/useUsers';

export const FriendScreen = () => {
    const { data, isError, isLoading, error } = useUsers();
    const { theme } = useTheme();

    if (isLoading) {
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
        <View style={[styles.mainContainer, { backgroundColor: ColorScheme[theme].backgroundColor }]}>
            <Stack.Screen
                options={{
                    headerShown: true,
                    headerTitle: 'Friends',

                    headerTitleStyle: {
                        color: ColorScheme[theme].textColor,
                    },
                    headerStyle: {
                        backgroundColor: ColorScheme[theme].backgroundColor,
                    },
                }}
            />
            <FlatList
                data={data ?? []}
                renderItem={({ item }) => <UserCard {...item} />}
                initialNumToRender={6}
                keyExtractor={(item) => String(item.id)}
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
        paddingVertical: 10,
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
