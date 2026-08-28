import { useState } from "react";
import { View, Text, Input, StyleSheet, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { RadioButtonInput } from "react-native-simple-radio-button";
import { faIndianRupeeSign } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;
const referenceHeight = 840;

const scaleHeight = screenHeight / referenceHeight;

const SubscriptionCard = ({
    title,
    price,
    primaryColor,
    secondaryColor,
    onSelected,
    idx,
    selectedIdx,
}) => {
    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[primaryColor, secondaryColor]}
                style={styles.container1}
            >
                <View style={styles.heading}>
                    <Text style={styles.title}>{title}</Text>
                    <RadioButtonInput
                        obj={{ value: idx }}
                        idx={idx}
                        isSelected={selectedIdx == idx}
                        onPress={() => {
                            onSelected(idx);
                        }}
                        buttonInnerColor={primaryColor}
                        buttonOuterColor={primaryColor}
                        buttonSize={16 * scaleHeight}
                        buttonStyle={{ backgroundColor: "white" }}
                        buttonWrapStyle={{}}
                    />
                </View>
                <View style={styles.priceContainer}>
                    <FontAwesomeIcon
                        icon={faIndianRupeeSign}
                        color="white"
                        size={22 * scaleHeight}
                    />
                    <Text
                        style={{
                            color: "white",
                            fontSize: 30 * scaleHeight,
                            fontWeight: "900",
                        }}
                    >
                        {" "}
                        {price}
                        <Text style={{ fontSize: 10 * scaleHeight }}>
                            {" "}
                            + Taxes
                        </Text>
                    </Text>
                </View>
                <View style={styles.termandco}>
                    <View
                        style={[
                            styles.button,
                            {
                                backgroundColor:
                                    idx == selectedIdx
                                        ? primaryColor
                                        : secondaryColor,
                            },
                        ]}
                    >
                        <Text style={styles.buttonText}>View Details</Text>
                    </View>
                    <Text style={{ color: primaryColor }}>**T&C Apply</Text>
                </View>
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        justifyContent: "center",
        marginTop: 5 * scaleHeight,
        marginBottom: 5 * scaleHeight,
        marginHorizontal: scaleHeight * 30,
    },
    container1: {
        padding: scaleHeight * 5,
        borderRadius: scaleHeight * 25,
        elevation: 10,
        padding: scaleHeight * 5,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "black",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 1,
        shadowRadius: 3.84,
    },
    heading: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        width: "90%",
        marginLeft: scaleHeight * 20,
        marginRight: scaleHeight * 20,
        marginTop: 5 * scaleHeight,
    },
    taxes: {
        fontSize: scaleHeight * 12,
    },
    termandco: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
        marginTop: scaleHeight * 10,
        marginBottom: scaleHeight * 10,
        paddingHorizontal: scaleHeight * 10,
    },
    button: {
        padding: scaleHeight * 5,
        paddingVertical: scaleHeight * 6,
        borderRadius: scaleHeight * 20,
        paddingHorizontal: scaleHeight * 30,
    },
    buttonText: {
        color: "white",
        fontSize: scaleHeight * 14,
        fontWeight: "bold",
    },
    title: {
        color: "white",
        fontSize: scaleHeight * 12,
        fontWeight: "bold",
    },
    priceContainer: {
        flexDirection: "row",
        marginVertical: scaleHeight * 14,
        alignItems: "center",
    },
});

export default SubscriptionCard;
