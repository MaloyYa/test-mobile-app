import Avatar from '@/shared/components/Avatar';
import { useTheme } from '@/shared/hooks/useTheme';
import { COLORS } from '@/shared/ui/theme/colors';
import { TEXT_TRANSFORMS } from '@/shared/ui/theme/textTransform';
import { typography } from '@/shared/ui/theme/typography';
import { Stack, useLocalSearchParams } from 'expo-router';
import React, { useMemo } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useUserById } from '../Friends/hooks/useUserById';

export const ProfileScreen = () => {
    const { id, name } = useLocalSearchParams();
    const { theme } = useTheme();
    const { data, isLoading, error, isError } = useUserById(Number(id));

    const backgroundColor = useMemo(() => {
        return theme === 'light' ? COLORS.white : COLORS.dark;
    }, [theme]);

    const textColor = useMemo(() => {
        return theme === 'light' ? COLORS.dark : COLORS.white;
    }, [theme]);

    const containerStyle = useMemo(() => {
        const style = StyleSheet.flatten([styles.mainContainer, { backgroundColor }]);
        return style;
    }, [theme]);
    if (isLoading) {
        return (
            <View style={[containerStyle, { gap: 15, backgroundColor }]}>
                <ActivityIndicator
                    size={'small'}
                    color={COLORS.purple}
                />
                <Text>Loading profile...</Text>
            </View>
        );
    }
    if (isError) {
        return (
            <View style={[containerStyle, { gap: 15, backgroundColor }]}>
                <Text>Error: {error.message}</Text>
            </View>
        );
    }
    return (
        <View style={containerStyle}>
            <Stack.Screen
                options={{
                    headerShown: true,
                    headerTitle: String(name).length > 24 ? String(name).slice(0, 22).padEnd(25, '.') : String(name),
                    headerBackTitle: 'Friends',

                    headerTitleStyle: {
                        color: textColor,
                    },
                    headerStyle: {
                        backgroundColor: backgroundColor,
                    },
                }}
            />
            <View style={styles.profileContainer}>
                <Avatar style={{ backgroundColor: textColor }} />
                <View style={styles.infoContainer}>
                    <Text>{data?.name}</Text>
                    <Text
                        style={[
                            typography.p,
                            TEXT_TRANSFORMS.lowercase,
                            {
                                textDecorationLine: 'underline',
                                color: COLORS.purple,
                            },
                        ]}>
                        @{data?.username}
                    </Text>
                    <Text>
                        {' '}
                        <Text>City:</Text>
                        {data?.address.city}
                    </Text>
                </View>
            </View>
        </View>
    );
};
const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: 'red',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 10,
    },
    profileContainer: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    infoContainer: {},
});
