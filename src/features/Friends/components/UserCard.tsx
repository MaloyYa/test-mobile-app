import Avatar from '@/shared/components/Avatar';
import { useTheme } from '@/shared/hooks/useTheme';
import { TUser } from '@/shared/types/User';
import { COLORS } from '@/shared/ui/theme/colors';
import { BOX_SHADOW } from '@/shared/ui/theme/shadow';
import { TEXT_TRANSFORMS } from '@/shared/ui/theme/textTransform';
import { typography } from '@/shared/ui/theme/typography';
import { Link } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export const UserCard = ({ name, id, username, address }: TUser) => {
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
    const containterStyle = useMemo(() => {
        const style = StyleSheet.flatten([styles.mainContainter, { boxShadow: boxShadow }]);
        return style;
    }, [theme]);

    return (
        <Link
            href={{
                pathname: `/friends/[id]`,
                params: {
                    id,
                    name,
                },
            }}
            asChild>
            <Pressable style={containterStyle}>
                <Avatar style={{ backgroundColor: textColor }} />
                <View style={styles.infoContainer}>
                    <Text style={[typography.p, { color: textColor }]}>{name}</Text>
                    <Text
                        style={[
                            typography.p,
                            TEXT_TRANSFORMS.lowercase,
                            { color: COLORS.purple, textDecorationLine: 'underline' },
                        ]}>
                        @{username}
                    </Text>

                    <Text style={[typography.p, { color: textColor, textTransform: 'capitalize' }]}>
                        <Text style={{ fontWeight: 700 }}>City:</Text> {address.city}
                    </Text>
                </View>
            </Pressable>
        </Link>
    );
};
const styles = StyleSheet.create({
    mainContainter: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20,
        padding: 10,
        borderRadius: 8,
    },

    infoContainer: {
        gap: 6,
    },
});
