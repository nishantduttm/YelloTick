import React from "react";
import { View, Text, StyleSheet, Pressable, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;
const referenceHeight = 840;

const scaleHeight = screenHeight / referenceHeight;

const Button = (props) => {
    return (
        <Pressable style={styles.container} onPress={props.onClick}>
            <LinearGradient
                colors={["#000000", "#CA1F3F", "#CA1F3F"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.button}
            >
                <Text style={styles.text}>{props.text}</Text>
            </LinearGradient>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        justifyContent: "center",
        marginTop: scaleHeight * 40,
        width: "100%",
    },
    text: {
        color: "white",
        fontSize: scaleHeight * 18,
        fontWeight: "bold",
    },
    button: {
        width: "70%",
        flexDirection: "row",
        color: "white",
        alignItems: "center",
        borderRadius: scaleHeight * 30,
        justifyContent: "space-around",
        padding: scaleHeight * 5,
        height: scaleHeight * 50,
        borderWidth: scaleHeight * 2,
        borderColor: "white",
        paddingHorizontal: scaleHeight * 20,
    },
    iconContainer: {
        backgroundColor: "white",
        borderRadius: scaleHeight * 28,
        padding: scaleHeight * 4,
        width: scaleHeight * 50,
        alignItems: "center",
        position: "absolute",
        left: 0,
    },
});

export default Button;
