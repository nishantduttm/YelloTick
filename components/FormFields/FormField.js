import React from "react";
import {
    View,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Text,
    Image,
    Dimensions
} from "react-native";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { faStar, faImages } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;
const referenceHeight = 840;

const scaleHeight = screenHeight / referenceHeight;

const FormField = (props) => {
    const handleTextChange = (text) => {
        props.onChange(props.fieldName, text);
    };

    let placeHolder = `${props.placeHolder}${props.error ? " (Required)" : ""}`;
    return (
        <View style={styles.inputContainer1}>
            <View style={styles.input}>
                <TextInput
                    placeholder={placeHolder}
                    placeholderTextColor={
                        props.error ? "rgba(255, 0, 0, 0.5)" : "grey"
                    }
                    keyboardType={props.keyboardType}
                    maxLength={props.maxLength}
                    onChangeText={handleTextChange}
                    value={props.value}
                    fontSize={16}
                />
            </View>
            {props.required && (
                <View style={styles.imageContainer}>
                    <Image source={require("../../assets/required.png")} />
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    inputContainer1: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        width: "80%",
        alignSelf: "center",
        backgroundColor: "white",
        borderRadius: scaleHeight * 30,
        marginVertical: scaleHeight * 10,
        padding: scaleHeight * 8,
        paddingHorizontal: scaleHeight * 20,
    },
    input: {
        flex: 1,
        color: "white",
        borderBottomColor: "white",
        borderBottomWidth: 1,
        fontSize: scaleHeight * 15,
        color: "black",
    },
    star: {
        color: "#FFC40C",
        fontSize: scaleHeight * 15,
        marginRight: scaleHeight * 5,
    },
    imageIcon: {
        color: "white",
        fontSize: scaleHeight * 15,
        fontWeight: "400",
        position: "absolute",
        right: scaleHeight * 10,
    },
});

export default FormField;
