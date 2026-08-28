import { View, Image, StyleSheet } from "react-native";

const MultiStepper = ({ step }) => {
    return (
        <View style={styles.imageContainer}>
            {step == 1 && (
                <Image
                    source={require("../assets/step1.png")}
                    resizeMode="contain"
                    style={styles.image}
                />
            )}
            {step == 2 && (
                <Image
                    source={require("../assets/step2.png")}
                    style={styles.image}
                    resizeMode="contain"
                />
            )}
            {step == 3 && (
                <Image
                    source={require("../assets/step3.png")}
                    style={styles.image}
                    resizeMode="contain"
                />
            )}
            {step == 4 && (
                <Image
                    source={require("../assets/step4.png")}
                    style={styles.image}
                    resizeMode="contain"
                />
            )}
            {step == 5 && (
                <Image
                    source={require("../assets/step5.png")}
                    style={styles.image}
                    resizeMode="contain"
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    imageContainer: {
        alignItems: "center",
        width: "100%",
        height: "100%",
    },
    image: {
        width: "90%",
        height: "100%",
    },
});

export default MultiStepper;
