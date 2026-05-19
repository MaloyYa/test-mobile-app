import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
type AvatarProps = {
    style?: StyleProp<ViewStyle>;
};
const Avatar = ({ style }: AvatarProps) => {
    return <View style={[styles.avatar, style]} />;
};
const styles = StyleSheet.create({
    avatar: {
        height: 50,
        width: 50,
        borderRadius: 25,
    },
});
export default Avatar;
