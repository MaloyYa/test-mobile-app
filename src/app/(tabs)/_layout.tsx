import { useTheme } from '@/core/providers/themeProvider';
import { COLORS } from '@/shared/ui/theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { useMemo } from 'react';

export default function TabLayout() {
    const { theme } = useTheme();
    const primaryColorIcon = useMemo(() => {
        return theme === 'dark' ? COLORS.white : COLORS.dark;
    }, [theme]);
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: COLORS.purple,
                tabBarStyle: {
                    backgroundColor: theme === 'light' ? COLORS.white : COLORS.dark,
                },
            }}>
            <Tabs.Screen
                name="home"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ focused }) => (
                        <Ionicons
                            size={24}
                            color={focused ? COLORS.purple : primaryColorIcon}
                            name={focused ? 'home-sharp' : 'home-outline'}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="posts"
                options={{
                    title: 'Posts',

                    tabBarIcon: ({ focused }) => (
                        <Ionicons
                            size={24}
                            color={focused ? COLORS.purple : primaryColorIcon}
                            name={focused ? 'reader' : 'reader-outline'}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',

                    tabBarIcon: ({ focused }) => (
                        <Ionicons
                            size={24}
                            color={focused ? COLORS.purple : primaryColorIcon}
                            name={focused ? 'person' : 'person-outline'}
                        />
                    ),
                }}
            />
        </Tabs>
    );
}
