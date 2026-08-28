import {
    Text,
    StyleSheet,
    View,
    Image,
    Pressable,
    Dimensions,
} from "react-native";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import {
    faUserCheck,
    faEye,
    faAnglesRight,
    faPlus,
    faIdBadge,
} from "@fortawesome/free-solid-svg-icons";
import { showToast } from "../utils/ToastUtils";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;
const referenceHeight = 840;
const scaleHeight = screenHeight / referenceHeight;

const propMapping = {
    markAttendance: {
        text: "Mark Attendance",
        image: require("../assets/verify.png"),
    },
    viewProfile: {
        text: "View Profile",
        image: require("../assets/eye.png"),
    },
    addMerchant: {
        text: "Add Merchant",
        image: require("../assets/plus.png"),
    },
    punchIn: {
        icon: faIdBadge,
        text: "Punch In",
    },
    punchOut: {
        icon: faIdBadge,
        text: "Punch Out",
    },
};

const NavigationItem = ({ type, onClick, disabled, disabledMessage }) => {
    let icon = propMapping[type].icon;
    let image = propMapping[type].image;
    const containerStyle = disabled
        ? [styles.container, styles.disabled]
        : styles.container;
    return (
        <Pressable
            style={containerStyle}
            onPress={
                disabled
                    ? () => {
                          showToast(disabledMessage);
                      }
                    : onClick
            }
        >
            <View style={styles.iconContainer}>
                {icon && (
                    <FontAwesomeIcon
                        icon={icon}
                        color="white"
                        size={25 * scaleHeight}
                    />
                )}
                {image && (
                    <Image
                        source={image}
                        resizeMode="contain"
                        style={{
                            height: 40 * scaleHeight,
                            width: 40 * scaleHeight,
                        }}
                    />
                )}
            </View>
            <View style={styles.textContainer}>
                <Text style={{ fontWeight: "600", fontSize: 16 * scaleHeight, marginLeft:21}}>
                    {propMapping[type].text}
                </Text>
            </View>
            <View style={styles.angleContainer}>
                <FontAwesomeIcon
                    icon={faAnglesRight}
                    color="white"
                    size={16 * scaleHeight}
                />
            </View>
        </Pressable>
    );
};

export default NavigationItem;

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginVertical: 10 * scaleHeight,
        alignSelf:"center"
    },
    iconContainer: {
        padding: 15 * scaleHeight,
        backgroundColor: "#CA1F3F",
        borderRadius: 24 * scaleHeight,
        borderColor: "white",
        borderWidth: 8 * scaleHeight,
        elevation: 10,
        zIndex: 3,
    },
    textContainer: {
        position: "relative",
        left: -17 * scaleHeight,
        backgroundColor: "white",
        padding: 20 * scaleHeight,
        borderRadius: 18 * scaleHeight,
        width: "50%",
    },
    angleContainer: {
        position: "relative",
        left: -32 * scaleHeight,
        backgroundColor: "black",
        borderRadius: 24 * scaleHeight,
        padding: 8 * scaleHeight,
    },
    disabled: {
        opacity: 0.9,
    },
});
