import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: "center",
        gap: 10
    },

    box: {
        borderWidth: 1,
        borderColor: "#AAA",
        borderRadius: 8,
        overflow: "hidden",
    },

    title: {
        color: "#2296F3",
        fontSize: 24,
        fontWeight: "700",
        textAlign: "center",
        marginBottom: 10
    },

    result: {
        fontSize: 18,
        fontWeight: "700",
        textAlign: "center"
    },

    text: {
        fontSize: 15,
        textAlign: "center",
        padding: 10
    },

    input: {
        borderColor: "#000000",
        borderRadius: 8,
        borderWidth: 1,
        padding: 15,
        fontSize: 16,
        color: "#e026a2",
        backgroundColor: "#F8F8FF"
    }
})