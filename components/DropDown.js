import React from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Input,
    Dimensions
} from "react-native";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;
const referenceHeight = 840;

const scaleHeight = screenHeight / referenceHeight;

const DropDown = (props) => {
    return (
        <View style={styles.businessmenuList}>
            <View style={styles.tooltipArrow}></View>
            <ScrollView style={styles.scrollContainer}>
                {props.categories.map((category) => (
                    <TouchableOpacity style={styles.categoryItem}>
                        <Text>{category}</Text>
                        <View style={styles.radioBtnDiv}>
                            <Input
                                type="radio"
                                name="selectcategory"
                                value={category}
                            />
                        </View>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    businessmenuList: {
        position: "absolute",
        right: -7,
        top: "50%",
        zIndex: 6,
        backgroundColor: "white",
        borderRadius: "15%",
        height: scaleHeight * 284,
    },
    tooltipArrow: {
        position: "absolute",
        right: 30,
        top: -14,
        borderRightWidth: 15,
        borderLeftWidth: 15,
        borderBottomWidth: 15,
        borderRightColor: "transparent",
        borderLeftColor: "transparent",
        borderBottomColor: "white",
    },
    scrollContainer: {
        backgroundColor: "white",
        padding: 10,
        width: scaleHeight * 200,
        height: scaleHeight * 190,
        marginTop: "1rem",
        borderRadius: "16px 16px 30px 36px",
    },
    categoryItem: {
        width: "85%",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottomWidth: 1,
        borderBottomColor: "darkgray",
    },
    radioBtnDiv: {
        height: scaleHeight * 20,
        width: scaleHeight * 20,
        borderRadius: scaleHeight * 10,
        backgroundColor: "white",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: scaleHeight * 5,
    },
});

export default DropDown;
