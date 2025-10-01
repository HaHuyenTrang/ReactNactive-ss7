import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useNetInfo } from "@react-native-community/netinfo";

export default function Bai4() {
    // Lấy thông tin mạng
    const netInfo = useNetInfo();

    return (
        <View style={styles.container}>
            {/*  không có kết nối hiện thanh màu đỏ */}
            {!netInfo.isConnected && (
                <View style={styles.banner}>
                    <Text style={styles.bannerText}>Mất kết nối mạng</Text>
                </View>
            )}

            <Text style={styles.text}>
                Có kết nối: {netInfo.isConnected ? "Có" : "Không"}
            </Text>
            <Text style={styles.text}>
                Loại kết nối: {netInfo.type}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 50,
        alignItems: "center",
    },
    text: {
        fontSize: 18,
        marginVertical: 10,
    },
    banner: {
        backgroundColor: "red",
        width: "100%",
        padding: 10,
        position: "absolute",
        top: 0,
    },
    bannerText: {
        color: "white",
        textAlign: "center",
        fontWeight: "bold",
    },
});
