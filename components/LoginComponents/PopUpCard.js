import { View, Text, StyleSheet, Dimensions } from "react-native";
import ArrowButton from "../ArrowButton";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;
const referenceHeight = 840;

const scaleHeight = screenHeight / referenceHeight;

const PopupCard = ({ header, message, buttonText, onClick }) => {
    return (
        <View style={styles.card}>
            <Text style={styles.heading}>{header}</Text>
            <View style={styles.subheadingContainer}>
                <Text style={styles.subheading}>{message}</Text>
            </View>
            <View style={styles.buttonContainer}>
                <ArrowButton text={buttonText} onClick={onClick} />
            </View>
        </View>
    );
};

export default PopupCard;

const styles = StyleSheet.create({
    card: {
        alignItems: "center",
        backgroundColor: "white",
        width: "80%",
        borderRadius: scaleHeight * 30,
        paddingVertical: scaleHeight * 20,
        paddingHorizontal: scaleHeight * 12,
    },
    heading: {
        fontSize: scaleHeight * 40,
        alignSelf: "center",
        fontWeight: "bold",
    },
    subheadingContainer: {
        marginTop: scaleHeight * 70,
        marginBottom: scaleHeight * 30,
    },
    headingContainer: {
        marginTop: scaleHeight * 20,
    },
    subheading: {
        alignSelf: "center",
        color: "green",
        fontSize: scaleHeight * 18,
        paddingHorizontal: scaleHeight * 12,
    },
    id: {
        fontWeight: "bold",
    },
    imageContainer: {
        alignSelf: "center",
    },
    buttonContainer: {
        marginTop: scaleHeight * 30,
        width: "100%",
        alignItems: "center",
    },
});
