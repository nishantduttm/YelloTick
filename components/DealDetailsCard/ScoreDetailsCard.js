import { Pressable, StyleSheet, Text, View, Dimensions } from "react-native";
import React, { useState } from "react";
import CalendarPicker from "react-native-calendar-picker";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import {
    faArrowCircleLeft,
    faArrowCircleRight,
} from "@fortawesome/free-solid-svg-icons";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;
const referenceHeight = 840;

const scaleHeight = screenHeight / referenceHeight;

const ScoreDetailsCard = ({ score }) => {
    const [selectedDate, setSelectedDate] = useState(new Date());
    return (
        <View style={styles.container}>
            <View style={styles.titleCotainer}>
                <Text style={styles.title}>Your Score</Text>
            </View>
            <View style={styles.subtitle1Container}>
                <Text style={styles.subtitle1Text}>
                    {" "}
                    Voila! You acheived a good score.
                </Text>
            </View>
            <View style={styles.scoreContainer}>
                <Text style={styles.scoreText}>{score}</Text>
            </View>
            <View style={styles.subtitle2Container}>
                <Text style={styles.subtitle2Text}>
                    {" "}
                    Add more merchants to acheive you goal.
                </Text>
            </View>
            <View style={styles.buttonContainer}>
                <Pressable style={styles.button}>
                    <Text style={styles.buttonText}>Access Monthly Report</Text>
                </Pressable>
            </View>
        </View>
    );
};

export default ScoreDetailsCard;

const styles = StyleSheet.create({
    container: {
        backgroundColor: "white",
        borderRadius: 30 * scaleHeight,
        height: 340 * scaleHeight,
        width: 340 * scaleHeight,
    },
    titleCotainer: {
        alignItems: "center",
        justifyContent: "center",
        marginTop: 35 * scaleHeight,
    },
    title: {
        color: "#CA1F3F",
        fontSize: 40 * scaleHeight,
        fontWeight: "bold",
    },
    button: {
        width: "70%",
        backgroundColor: "black",
        borderRadius: 20 * scaleHeight,
        alignItems: "center",
        padding: 8 * scaleHeight,
    },
    buttonText: {
        color: "white",
        fontSize: 20 * scaleHeight,
    },
    subtitle1Container: {
        alignItems: "center",
        marginTop: 10 * scaleHeight,
    },
    subtitle2Container: {
        alignItems: "center",
        marginVertical: 10 * scaleHeight,
    },
    subtitle1Text: {
        fontSize: 15 * scaleHeight,
        fontWeight: "bold",
    },
    subtitle2Text: {
        color: "grey",
    },
    scoreContainer: {
        alignItems: "center",
        justifyContent: "center",
        marginVertical: 25 * scaleHeight,
    },
    scoreText: {
        fontSize: 48 * scaleHeight,
        fontWeight: "bold",
        color: "#FFC40C",
    },
    buttonContainer: {
        alignItems: "center",
        marginTop: 10 * scaleHeight,
    },
});
