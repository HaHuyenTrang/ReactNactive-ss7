import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { useTheme } from "./ThemeContext";
import ChildComponent from "./ChildComponent";

const Bai6 = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <View
            style={[
                styles.container,
                { backgroundColor: theme === "light" ? "#f5f5f5" : "#000" },
            ]}
        >
            <Text style={{ color: theme === "light" ? "#000" : "#fff", fontSize: 20 }}>
                Ứng dụng đổi theme
            </Text>
            <Button title="Đổi theme" onPress={toggleTheme} />
            <ChildComponent />
        </View>
    );
};

// 
export default Bai6;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
});
