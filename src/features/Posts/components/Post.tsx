import { useTheme } from '@/core/providers/themeProvider';
import { TPost } from '@/shared/types/Post';
import { COLORS } from '@/shared/ui/theme/colors';
import { BOX_SHADOW } from '@/shared/ui/theme/shadow';

import { typography } from '@/shared/ui/theme/typography';
import { Link } from 'expo-router';
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export const Post = (post: Partial<TPost>) => {
    const { theme } = useTheme();

    const textColor = useMemo(() => {
        if (theme === 'dark') {
            return { color: COLORS.white };
        } else {
            return {
                color: COLORS.dark,
            };
        }
    }, [theme]);

    return (
        <Link
            href={`/posts/${post.id}`}
            asChild
            style={{ borderRadius: 8 }}>
            <View
                style={
                    (styles.mainContainer,
                    {
                        boxShadow: BOX_SHADOW[theme],
                    })
                }>
                <Text style={[styles.text, textColor, typography.h2]}>{post.title}</Text>
                <Text style={[styles.text, textColor, typography.p]}>{post.body}</Text>
            </View>
        </Link>
    );
};
const styles = StyleSheet.create({
    mainContainer: {
        padding: 10,
        gap: 10,
        flex: 1,

        backgroundColor: COLORS.transparent,
    },
    text: {
        textAlign: 'justify',
        textAlignVertical: 'center',
    },
});
