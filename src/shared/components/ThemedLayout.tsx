import { Stack } from 'expo-router';
import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../hooks/useTheme';
import { ColorScheme } from '../ui/theme/colorScheme';

export const ThemedLayout = () => {
    const { theme } = useTheme();

    return (
        <>
            <StatusBar barStyle={theme === 'light' ? 'dark-content' : 'light-content'} />
            <SafeAreaView style={{ flex: 1, backgroundColor: ColorScheme[theme].backgroundColor }}>
                <Stack>
                    <Stack.Screen
                        name="(tabs)"
                        options={{
                            headerShown: false,

                            contentStyle: { backgroundColor: ColorScheme[theme].backgroundColor },
                        }}
                    />
                </Stack>
            </SafeAreaView>
        </>
    );
};
