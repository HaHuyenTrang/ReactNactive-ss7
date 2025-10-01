import React, { useState, useEffect } from "react";
import { View, TextInput, Text, StyleSheet } from "react-native";
import useDebounce from "../hooks/useDebounce";
export default function Bai8() {
    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search, 500);

    useEffect(() => {
        if (debouncedSearch) {
            console.log("Gọi API tìm kiếm với:", debouncedSearch);
            // Gọi API tìm kiếm ở đây
        }
    }, [debouncedSearch]);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Tìm kiếm</Text>
            <TextInput
                style={styles.input}
                placeholder="Nhập từ khóa..."
                value={search}
                onChangeText={setSearch}
            />
            <Text style={styles.result}>Giá trị nhập: {search}</Text>
            <Text style={styles.result}>Giá trị debounce: {debouncedSearch}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        marginTop: 50,
    },
    title: {
        fontSize: 20,
        marginBottom: 10,
        fontWeight: "bold",
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 6,
        padding: 10,
        marginBottom: 20,
    },
    result: {
        marginTop: 10,
        fontSize: 16,
    },
});
