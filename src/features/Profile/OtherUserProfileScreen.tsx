import Avatar from '@/shared/components/Avatar';
import { LoadingIndicator } from '@/shared/components/LoadingIndicator';
import { useTheme } from '@/shared/hooks/useTheme';
import { COLORS } from '@/shared/ui/theme/colors';
import { ColorScheme } from '@/shared/ui/theme/colorScheme';
import { TEXT_TRANSFORMS } from '@/shared/ui/theme/textTransform';
import { typography } from '@/shared/ui/theme/typography';
import { Stack, useLocalSearchParams } from 'expo-router';
import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useUserById } from '../Friends/hooks/useUserById';

export const OtherUserProfileScreen = () => {
    const { id, name } = useLocalSearchParams();
    const { theme } = useTheme();
    const { data, isLoading, error, isError } = useUserById(Number(id));
    const address = data?.address;

    const containerStyle = useMemo(() => {
        const style = StyleSheet.flatten([
            styles.mainContainer,
            { backgroundColor: ColorScheme[theme].backgroundColor },
        ]);
        return style;
    }, [theme]);

    const styleAddressRowText = StyleSheet.flatten([styles.addressElemTitle, { color: ColorScheme[theme].textColor }]);
    if (isLoading) {
        return <LoadingIndicator />;
    }
    if (isError) {
        return (
            <View style={[containerStyle, { gap: 15, backgroundColor: ColorScheme[theme].backgroundColor }]}>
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
                        color: ColorScheme[theme].textColor,
                    },
                    headerStyle: {
                        backgroundColor: ColorScheme[theme].backgroundColor,
                    },
                }}
            />
            <View style={styles.profileContainer}>
                <Avatar style={{ backgroundColor: ColorScheme[theme].textColor }} />
                <View>
                    <Text style={[typography.h2, { color: ColorScheme[theme].textColor }]}>{data?.name}</Text>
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
                </View>
            </View>
            <Text style={[typography.h2, styles.addressHeader, { color: ColorScheme[theme].textColor }]}>Address</Text>
            <View style={styles.addressContainer}>
                <View style={[styles.addressRow]}>
                    <Text style={[typography.h4, styleAddressRowText]}>City:</Text>
                    <Text style={{ color: ColorScheme[theme].textColor }}>{address?.city}</Text>
                </View>

                <View style={[styles.addressRow]}>
                    <Text style={[typography.h4, styleAddressRowText]}>Street:</Text>
                    <Text style={{ color: ColorScheme[theme].textColor }}>{address?.street}</Text>
                </View>

                <View style={[styles.addressRow]}>
                    <Text style={[typography.h4, styleAddressRowText]}>Zipcode:</Text>
                    <Text style={{ color: ColorScheme[theme].textColor }}>{address?.zipcode}</Text>
                </View>
            </View>
        </View>
    );
};
const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        justifyContent: 'center',
        padding: 10,
    },
    profileContainer: {
        flex: 1,
        paddingHorizontal: 20,
        gap: 20,
        alignSelf: 'flex-start',
        flexDirection: 'row',
        justifyContent: 'center',
    },
    addressContainer: {
        flex: 6,
        padding: 10,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: COLORS.purple,
        gap: 10,
    },
    addressHeader: {
        alignSelf: 'flex-start',
    },
    addressRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    addressElemTitle: {
        paddingRight: 10,
    },
});
