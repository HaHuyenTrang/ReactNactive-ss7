import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Bai2() {
    // State lưu trữ thời gian hiện tại
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        // Thiết lập interval: mỗi giây cập nhật lại state
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        // Cleanup function: hủy interval khi component bị unmount
        return () => {
            clearInterval(timer);
        };
    }, []); // [] đảm bảo chỉ chạy 1 lần khi component mount

    return (
        <View style={styles.container}>
            <Text style={styles.title}>🕒 Đồng hồ số</Text>
            <Text style={styles.time}>
                {time.toLocaleTimeString()}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    title: {
        fontSize: 24,
        marginBottom: 20,
        fontWeight: "bold",
    },
    time: {
        fontSize: 36,
        color: "green",
    },
});
