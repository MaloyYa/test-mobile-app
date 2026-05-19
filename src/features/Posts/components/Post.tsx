import { useTheme } from '@/shared/hooks/useTheme';
import { TPost } from '@/shared/types/Post';
import { COLORS } from '@/shared/ui/theme/colors';
import { BOX_SHADOW } from '@/shared/ui/theme/shadow';

import { typography } from '@/shared/ui/theme/typography';
import { Link } from 'expo-router';
import { memo, useMemo } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

export const Post = memo((post: Partial<TPost>) => {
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

    const containerStyle = useMemo(() => {
        const style = StyleSheet.flatten([
            styles.mainContainer,
            {
                boxShadow: BOX_SHADOW[theme],
            },
        ]);
        return style;
    }, [theme]);

    return (
        <Link
            href={{
                pathname: `/posts/[id]`,
                params: {
                    id: Number(post.id),
                    body: post.body,
                    title: post.title,
                },
            }}
            style={{ borderRadius: 8 }}
            asChild>
            <Pressable style={containerStyle}>
                <Text
                    style={[styles.text, textColor, typography.h2]}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    {post.title}
                </Text>
                <Text
                    style={[styles.text, textColor, typography.p]}
                    numberOfLines={3}
                    ellipsizeMode="tail">
                    {post.body}
                </Text>
            </Pressable>
        </Link>
    );
});
const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        padding: 12,
        borderRadius: 12,
        minHeight: 130,
        marginBottom: 16,
        gap: 10,
    },
    text: {
        textAlign: 'justify',
        textAlignVertical: 'center',
    },
});
