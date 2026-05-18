import { useTheme } from '@/core/providers/themeProvider';
import React from 'react';
import { Pressable, PressableProps, StyleSheet, Text } from 'react-native';
import { typography } from '../ui/theme/typography';

type TButton = PressableProps & {
    title: string;
};

export const Button = ({ title, ...props }: TButton) => {
    const { theme } = useTheme();
    const styles = StyleSheet.create({
        button: {
            backgroundColor: 'transparent',
            maxWidth: '60%',
            alignSelf: 'center',
            padding: 4,
            borderColor: theme === 'light' ? 'transparent' : 'white',
            borderWidth: 2,
            borderRadius: 6,
            shadowOpacity: 1,
            shadowOffset: {
                width: 2,
                height: 10,
            },
            boxShadow: '5px 0px 3px purple',
            shadowRadius: 10,
            shadowColor: theme === 'light' ? 'gray' : '#b31ace',
        },
        text: {
            color: theme === 'light' ? 'black' : 'white',
        },
    });
    return (
        <Pressable
            style={[styles.button]}
            {...props}>
            <Text style={[styles.text, typography.h2]}>{title}</Text>
        </Pressable>
    );
};
