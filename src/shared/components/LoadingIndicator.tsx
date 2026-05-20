import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { COLORS } from '../ui/theme/colors';
import { ColorScheme } from '../ui/theme/colorScheme';

export const LoadingIndicator = () => {
    const { theme } = useTheme();

    return (
        <View
            style={[
                styles.centerContainer,
                {
                    backgroundColor: ColorScheme[theme].backgroundColor,
                },
            ]}>
            <ActivityIndicator
                size="large"
                color={COLORS.purple}
            />
            <Text style={{ color: ColorScheme[theme].textColor }}>Loading...</Text>
        </View>
    );
};
const styles = StyleSheet.create({
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
