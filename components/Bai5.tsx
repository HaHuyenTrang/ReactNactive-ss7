import React, { useReducer, useState } from "react";
import { View, Text, TextInput, Button, FlatList, TouchableOpacity } from "react-native";

// Định nghĩa kiểu Todo
interface Todo {
    id: string;
    name: string;
    completed: boolean;
}

// Các loại action
type Action =
    | { type: "ADD_TODO"; payload: string }
    | { type: "TOGGLE_TODO"; payload: string }
    | { type: "DELETE_TODO"; payload: string };

// Reducer
function todoReducer(state: Todo[], action: Action): Todo[] {
    switch (action.type) {
        case "ADD_TODO":
            return [...state, { id: Date.now().toString(), name: action.payload, completed: false }];
        case "TOGGLE_TODO":
            return state.map((todo) =>
                todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo
            );
        case "DELETE_TODO":
            return state.filter((todo) => todo.id !== action.payload);
        default:
            return state;
    }
}

export default function Bai5() {
    const [todos, dispatch] = useReducer(todoReducer, []);
    const [text, setText] = useState("");
    return (
        <View style={{ padding: 20, marginTop: 50 }}>
            <Text style={{ fontSize: 20, marginBottom: 10 }}>Danh sách công việc</Text>
            <TextInput
                placeholder="Nhập công việc..."
                value={text}
                onChangeText={setText}
                style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
            />
            <Button
                title="Thêm"
                onPress={() => {
                    if (text.trim() !== "") {
                        dispatch({ type: "ADD_TODO", payload: text });
                        setText("");
                    }
                }}
            />

            <FlatList
                data={todos}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View
                        style={{
                            flexDirection: "row",
                            justifyContent: "space-between",
                            padding: 5,
                            borderBottomWidth: 1,
                        }}
                    >
                        {/*đổi trạng thái completed */}
                        <TouchableOpacity onPress={() => dispatch({ type: "TOGGLE_TODO", payload: item.id })}>
                            <Text style={{ textDecorationLine: item.completed ? "line-through" : "none" }}>
                                {item.name}
                            </Text>
                        </TouchableOpacity>

                        <Button
                            title="X"
                            color="red"
                            onPress={() => dispatch({ type: "DELETE_TODO", payload: item.id })}
                        />
                    </View>
                )}
            />
        </View>
    );
}
