import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "./ThemeContext";

const ChildComponent = () => {
    const { theme } = useTheme();

    return (
        <View
            style={[
                styles.box,
                { backgroundColor: theme === "light" ? "#fff" : "#333" },
            ]}
        >
            <Text style={{ color: theme === "light" ? "#000" : "#fff" }}>
                Đây là component con ({theme} mode)
            </Text>
        </View>
    );
};

export default ChildComponent;

const styles = StyleSheet.create({
    box: {
        marginTop: 20,
        padding: 20,
        borderRadius: 8,
    },
});
