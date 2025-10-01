import React, { useRef } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";

export default function Bai3() {
    // Tạo tham chiếu đến TextInput
    const inputRef = useRef<TextInput>(null);

    // Hàm focus vào ô nhập liệu
    const handleFocus = () => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    };

    return (
        <View style={styles.container}>
            <TextInput
                ref={inputRef} // Gắn ref vào TextInput
                style={styles.input}
                placeholder="Nhập nội dung..."
            />
            <Button title="Focus vào ô nhập liệu" onPress={handleFocus} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    input: {
        width: "100%",
        borderWidth: 1,
        borderColor: "gray",
        borderRadius: 5,
        padding: 10,
        marginBottom: 20,
    },
});
