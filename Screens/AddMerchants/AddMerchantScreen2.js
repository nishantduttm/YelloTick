import {
    View,
    StyleSheet,
    Text,
    Image,
    Pressable,
    Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { faPowerOff, faShareNodes } from "@fortawesome/free-solid-svg-icons";
import { showToast } from "../../utils/ToastUtils";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;
const referenceHeight = 840;
const scaleHeight = screenHeight / referenceHeight;

const MenuOptions = ({ style, onLogout }) => {
    return (
        <View style={[menuStyle.menuContainer, style]}>
            <View style={[menuStyle.itemContainer]}>
                <Text style={menuStyle.itemText}>Share Report</Text>
                <FontAwesomeIcon
                    icon={faShareNodes}
                    color="#CA1F3F"
                    size={25}
                />
            </View>
            <Pressable
                style={[menuStyle.itemContainer, { borderBottomWidth: 0 }]}
                onPress={() => {
                    onLogout();
                }}
            >
                <Text style={menuStyle.itemText}>Logout</Text>
                <FontAwesomeIcon icon={faPowerOff} color="#CA1F3F" size={25} />
            </Pressable>
            <Image source={require("../../assets/bottomimgeline.png")} />
        </View>
    );
};

const menuStyle = StyleSheet.create({
    menuContainer: {
        borderRadius: 20,
        backgroundColor: "white",
    },
    itemContainer: {
        flexDirection: "row",
        borderBottomWidth: 0.2,
        borderColor: "grey",
        paddingTop: 25 * scaleHeight,
        paddingBottom: 10 * scaleHeight,
        justifyContent: "space-around",
    },
    itemText: {
        color: "#CA1F3F",
        fontWeight: "bold",
    },
});

const AddMerchantScreen2 = (props) => {
    const [isMenuOpened, setIsMenuOpened] = useState(false);
    return (
        <LinearGradient
            colors={["#CA1F3F", "#98010C"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.rootContainer}
        >
            <View style={styles.heading}>
                <Pressable
                    style={styles.toggleIconDiv}
                    onPress={() => {
                        setIsMenuOpened((prev) => !prev);
                    }}
                >
                    <Image
                        style={styles.icon1}
                        source={require("../../assets/HamburgerIcon.png")}
                        resizeMode="contain"
                    />
                </Pressable>
                <View style={styles.textContainer}>
                    <Text style={styles.text}>Onboarding In Progress</Text>
                </View>
                <Pressable
                    style={styles.bellIconDiv}
                    onPress={props.onNotificationClicked}
                >
                    <Image
                        style={styles.icon}
                        source={require("../../assets/whitebellicon.png")}
                        resizeMode="contain"
                    />
                </Pressable>
            </View>
            <View style={styles.inputContainer}>{props.children}</View>
            {isMenuOpened && (
                <MenuOptions
                    style={styles.menuItem}
                    onLogout={props.onLogout}
                />
            )}
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    rootContainer: {
        flex: 1,
        width: "100%",
        paddingTop: 30 * scaleHeight,
    },
    inputContainer: {
        flex: 1,
        backgroundColor: "white",
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        textAlign: "center",
        width: "100%",
        top: 20 * scaleHeight,
        // paddingHorizontal: 20,
    },
    toggleBarIcon: {
        elevation: 2,
    },
    heading: {
        flexDirection: "row",
        marginTop: 10 * scaleHeight,
        marginBottom: 0,
        paddingHorizontal: 20 * scaleHeight,
        justifyContent: "space-between",
        alignItems: "center",
    },
    textContainer: {
        marginTop: 5 * scaleHeight,
    },
    text: {
        color: "white",
        fontWeight: "bold",
        fontSize: 20 * scaleHeight,
    },
    toggleIconDiv: {
        borderRadius: 100 * scaleHeight,
        justifyContent: "center",
        alignItems: "center",
        height: 65 * scaleHeight,
        width: 65 * scaleHeight,
    },
    bellIconDiv: {
        alignItems: "center",
        justifyContent: "center",
        elevation: 10,
        backgroundColor: "black",
        padding: 8 * scaleHeight,
        borderRadius: 100,
        shadowOffset: { height: 0, width: 1 },
        shadowOpacity: 0.8,
        shadowRadius: 1,
        shadowColor: "black",
        marginTop: 10 * scaleHeight,
        height: 50 * scaleHeight,
        width: 50 * scaleHeight,
    },
    icon: {
        // height: 30,
        // width: 30,
        height: "100%",
        width: "100%",
    },
    icon1: {
        // height: 30,
        // width: 30,
        height: "100%",
        width: "100%",
    },
    menuItem: {
        position: "absolute",
        top: 120 * scaleHeight,
        left: 10 * scaleHeight,
        elevation: 20,
    },
});

export default AddMerchantScreen2;
