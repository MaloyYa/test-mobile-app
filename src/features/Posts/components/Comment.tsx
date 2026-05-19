import { useTheme } from '@/shared/hooks/useTheme';
import { TComment } from '@/shared/types/Comment';
import { COLORS } from '@/shared/ui/theme/colors';
import { BOX_SHADOW } from '@/shared/ui/theme/shadow';
import { typography } from '@/shared/ui/theme/typography';
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export const Comment = ({ body, name }: TComment) => {
    const { theme } = useTheme();
    const backgroundColor = useMemo(() => {
        return { backgroundColor: theme === 'light' ? COLORS.white : COLORS.dark };
    }, [theme]);
    const textColor = useMemo(() => {
        return theme === 'light' ? COLORS.dark : COLORS.white;
    }, [theme]);
    const boxShadow = useMemo(() => {
        return theme === 'light' ? BOX_SHADOW.light : BOX_SHADOW.dark;
    }, [theme]);
    return (
        <View style={[styles.mainContainer, backgroundColor, { boxShadow: boxShadow }]}>
            <Text style={[typography.h4, { color: textColor }]}>{name}</Text>
            <Text style={[typography.p, { color: textColor }]}>{body}</Text>
        </View>
    );
};
const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        gap: 8,
        padding: 5,
        borderRadius: 8,
    },
});
