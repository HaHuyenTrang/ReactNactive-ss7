import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function Bai1() {
    // gt ban đầu = 0
    const [count, setCount] = useState(0);

    return (
        <View style={styles.container}>
            <Text style={styles.number}>Giá trị: {count}</Text>

            <View style={styles.buttonGroup}>
                <Button title="Tăng" onPress={() => setCount(count + 1)} />
                <Button title="Giảm" onPress={() => setCount(count - 1)} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    number: {
        fontSize: 30,
        marginBottom: 20,
    },
    buttonGroup: {
        flexDirection: "row",
        gap: 10,
    },
});
