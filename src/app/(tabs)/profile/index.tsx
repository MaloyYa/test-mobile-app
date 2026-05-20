import { Button } from '@/shared/components/Button';
import { useTheme } from '@/shared/hooks/useTheme';
import { COLORS } from '@/shared/ui/theme/colors';
import { ColorScheme } from '@/shared/ui/theme/colorScheme';
import { useState } from 'react';
import { Switch, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

export default function Index() {
    const { theme, toggleTheme } = useTheme();
    const fontSize = useSharedValue(1);
    const translateY = useSharedValue(0);
    const translateX = useSharedValue(0);
    const size = useSharedValue(50);
    const [s, setS] = useState<number>(fontSize.value);
    const decrementFontSize = () => {
        if (fontSize.value !== 1) {
            fontSize.value -= 1;
            setS((prev) => prev - 1);
        }
    };
    const incrementFontSize = () => {
        fontSize.value += 1;
        setS((prev) => prev + 1);
    };
    const animatedStyle = useAnimatedStyle(() => ({
        fontSize: fontSize.value,
    }));

    const decSize = () => {
        size.value = withSpring(size.value - 10);
    };
    const incSize = () => {
        size.value = withSpring(size.value + 10);
    };

    const translateYDecrement = () => {
        translateY.value = withSpring(translateY.value - 100);
    };
    const translateYincrement = () => {
        translateY.value = withSpring(translateY.value + 100);
    };
    const translateXDecrement = () => {
        translateX.value = withSpring(translateX.value - 100);
    };
    const translateXincrement = () => {
        translateX.value = withSpring(translateX.value + 100);
    };
    return (
        <View style={{ flex: 1, backgroundColor: theme === 'light' ? 'white' : 'black' }}>
            <View style={{ justifyContent: 'center', gap: 10 }}>
                <Button
                    title="Up"
                    onPress={translateYDecrement}
                />

                <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 5 }}>
                    <Button
                        title="<-"
                        onPress={translateXDecrement}
                    />
                    <Button
                        title="Down"
                        onPress={translateYincrement}
                    />
                    <Button
                        title="->"
                        onPress={translateXincrement}
                    />
                </View>
            </View>
            <View style={{ flexDirection: 'row', gap: 20, alignItems: 'center' }}>
                <Text style={{ color: ColorScheme[theme].textColor }}>Theme: {theme}</Text>
                <Switch
                    value={theme === 'dark'}
                    onValueChange={toggleTheme}
                />
            </View>

            <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center', justifyContent: 'center' }}>
                <Button
                    title="-"
                    onPress={decrementFontSize}
                />
                <Animated.Text style={[{ color: ColorScheme[theme].textColor }, animatedStyle]}>
                    Font Size: {s}
                </Animated.Text>
                <Button
                    title="+"
                    onPress={incrementFontSize}
                />
            </View>
            <Animated.View
                style={{
                    position: 'absolute',
                    width: size,
                    height: size,
                    borderRadius: size.value / 4,
                    backgroundColor: COLORS.purple,

                    transform: [
                        {
                            translateY,
                        },
                        {
                            translateX,
                        },
                    ],
                }}
            />
            <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 5 }}>
                <Button
                    title="Size-"
                    onPress={decSize}
                />
                <Button
                    title="Size+"
                    onPress={incSize}
                />
            </View>
        </View>
    );
}
