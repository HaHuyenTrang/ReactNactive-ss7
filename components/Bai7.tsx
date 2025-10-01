import React from "react";
import { View, Text, FlatList, StyleSheet, useWindowDimensions } from "react-native";

const data = Array.from({ length: 10 }, (_, i) => `Item ${i + 1}`);

export default function Bai7() {
    const { width, height } = useWindowDimensions();

    // Xác định chế độ: portrait (dọc) hay landscape (ngang)
    const isPortrait = height >= width;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Chế độ: {isPortrait ? "Dọc (Portrait)" : "Ngang (Landscape)"}
            </Text>

            <FlatList
                data={data}
                key={isPortrait ? "v" : "h"} // thay đổi key khi đổi orientation
                numColumns={isPortrait ? 1 : 2} // portrait = 1 cột, landscape = 2 cột
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <Text style={styles.text}>{item}</Text>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 50,
        alignItems: "center",
    },
    title: {
        fontSize: 18,
        marginBottom: 20,
        fontWeight: "bold",
    },
    item: {
        flex: 1,
        margin: 10,
        padding: 20,
        backgroundColor: "#4CAF50",
        borderRadius: 8,
        alignItems: "center",
    },
    text: {
        color: "#fff",
        fontWeight: "bold",
    },
});
