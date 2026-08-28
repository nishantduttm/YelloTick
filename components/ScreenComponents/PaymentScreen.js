import { LinearGradient } from "expo-linear-gradient";
import { View, Text, Image, StyleSheet, Pressable, Dimensions } from "react-native";
import * as Clipboard from "expo-clipboard";
import NextButton from "../NextButton";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;
const referenceHeight = 840;

const scaleHeight = screenHeight / referenceHeight;

const PaymentScreen = (props) => {
    const onPressHandler = async () => {
        await Clipboard.setStringAsync("yellowtick@okhdfcbank");
    };
    return (
        <View style={styles.rootContainer}>
            <LinearGradient colors={["#EEEEEE", "#FFFFFF"]} style={styles.card}>
                <View style={styles.textContainer}>
                    <Text style={styles.subheading}>
                        Thank you for choosing us
                    </Text>
                    <Text style={styles.heading}>We welcome you onboard!</Text>
                </View>
                <Image
                    style={styles.imageContainer}
                    source={require("../../assets/yellotickmainlogo.png")}
                />
                <Image
                    source={require("../../assets/scan.png")}
                    style={styles.image}
                    resizeMode="contain"
                />
                <Text style={styles.subheading}>
                    Scan to pay with any UPI App.
                </Text>
                <View style={styles.upiIdContainer}>
                    <Text style={styles.heading}>
                        UPI ID: yellowtick@okhdfcbank
                    </Text>
                    <Pressable onPress={onPressHandler} style={styles.copyIcon}>
                        <Image source={require("../../assets/copyicon.png")} />
                    </Pressable>
                </View>
            </LinearGradient>
            <NextButton
                color="black"
                title="Collect Payment"
                onClick={() => {
                    props.onSubmit({});
                }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    rootContainer: {
        flex: 1,
    },
    card: {
        // flex:1,
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        textAlign: "center",
        position: "relative",
        width: "100%",
        height: "75%",
        top: 5 * scaleHeight,
        paddingHorizontal: 20 * scaleHeight ,
    },
    image: {
        alignSelf: "center",
        marginTop: 10 * scaleHeight,
        height:150 * scaleHeight
    },
    textContainer: {
        marginTop: 10 * scaleHeight,
    },
    subheading: {
        fontSize: 16 * scaleHeight,
        alignSelf: "center",
        marginTop: 10 * scaleHeight,
    },
    heading: {
        fontSize: 20 * scaleHeight,
        fontWeight: "800",
        alignSelf: "center",
        marginTop: 5 * scaleHeight,
    },
    imageContainer: {
        height: 40 * scaleHeight,
        width: 200 * scaleHeight,
        marginTop: 40 * scaleHeight,
        alignSelf: "center",
    },
    upiIdContainer: {
        flexDirection: "row",
        marginTop: 40 * scaleHeight,
        marginLeft:80 * scaleHeight,
        width: "100%",
    },
    copyIcon: {
        backgroundColor: "white",
        elevation: 10,
        borderRadius: 36,
        padding: 13 * scaleHeight,
        shadowColor: "black",
        marginLeft:10,
        shadowOffset: { height: 1, width: 1 },
    },
});

export default PaymentScreen;
