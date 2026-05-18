import { useTheme } from '@/core/providers/themeProvider';
import { Stack } from 'expo-router';
import React, { useMemo } from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../ui/theme/colors';

export const ThemedLayout = () => {
    const { theme } = useTheme();

    const backgroundColor = useMemo(() => {
        return theme === 'light' ? COLORS.white : COLORS.dark;
    }, [theme]);

    return (
        <>
            <StatusBar barStyle={theme === 'light' ? 'dark-content' : 'light-content'} />
            <SafeAreaView style={{ flex: 1, backgroundColor }}>
                <Stack>
                    <Stack.Screen
                        name="(tabs)"
                        options={{
                            headerShown: false,

                            contentStyle: { backgroundColor },
                        }}
                    />
                </Stack>
            </SafeAreaView>
        </>
    );
};
