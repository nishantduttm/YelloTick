import { View, StyleSheet, Text, Image, Pressable, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import {
    faShareNodes,
    faPowerOff,
    faHome,
    faAdd,
} from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import NextButton from "../components/NextButton";
import Loader from "../components/Loader";
import { FlatList } from "react-native";
import { generateLightColorHex } from "../utils/common-utils";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;
const referenceHeight = 840;

const scaleHeight = screenHeight / referenceHeight;

const NotificationItem = ({ text }) => {
    return (
        <View style={NotificationItemStyle.notificationContainer}>
            <View
                style={[
                    NotificationItemStyle.notificationColor,
                    { backgroundColor: generateLightColorHex() },
                ]}
            />
            <Text style={NotificationItemStyle.notificationText}>{text}</Text>
        </View>
    );
};

const NotificationItemStyle = StyleSheet.create({
    notificationContainer: {
        elevation: scaleHeight * 10,
        alignItems: "center",
        marginVertical: 10,
        flexDirection: "row",
        marginHorizontal: scaleHeight * 5,
        paddingVertical: scaleHeight * 15,
        paddingHorizontal: scaleHeight * 20,
        width: "70%",
        borderRadius: scaleHeight * 30,
        alignSelf: "center",
        backgroundColor: "white",
    },
    notificationColor: {
        height: scaleHeight * 14,
        width: scaleHeight * 14,
        borderRadius: scaleHeight * 7,
    },
    notificationText: {
        fontSize: scaleHeight * 14,
        marginLeft: scaleHeight * 15,
    },
});

const MenuOptions = ({ style, onLogout }) => {
    return (
        <View style={[menuStyle.menuContainer, style]}>
            <View style={[menuStyle.itemContainer]}>
                <Text style={menuStyle.itemText}>View Profile</Text>
                <FontAwesomeIcon
                    icon={faShareNodes}
                    color="#CA1F3F"
                    size={25}
                />
            </View>
            <Pressable
                style={[menuStyle.itemContainer, { borderBottomWidth: 0 }]}
                onPress={onLogout}
            >
                <Text style={menuStyle.itemText}>Logout</Text>
                <FontAwesomeIcon icon={faPowerOff} color="#CA1F3F" size={25} />
            </Pressable>
            <View></View>
            <Image source={require("../assets/bottomimgeline.png")} />
        </View>
    );
};

const menuStyle = StyleSheet.create({
    menuContainer: {
        borderRadius: scaleHeight * 20,
        backgroundColor: "white",
    },
    itemContainer: {
        flexDirection: "row",
        borderBottomWidth: 0.2,
        borderColor: "grey",
        paddingTop: scaleHeight * 25,
        paddingBottom: scaleHeight * 10,
        justifyContent: "space-around",
    },
    itemText: {
        color: "#CA1F3F",
        fontWeight: "bold",
    },
});

const NotificationScreen = ({
    screenIndex,
    onGotoHomeClicked,
    onAddMerchantClicked,
    onLogout,
}) => {
    const [isMenuOpened, setIsMenuOpened] = useState(false);
    const data = [
        { id: 1, text: "New Merchant Added" },
        { id: 2, text: "New Merchant Added In List" },
        { id: 3, text: "New Merchant Added In List" },
        { id: 4, text: "New Merchant Added In List" },
        { id: 5, text: "New Merchant Added In List" },
        { id: 6, text: "New Merchant Added In List" },
        { id: 7, text: "New Merchant Added" },
        { id: 8, text: "New Merchant Added In List" },
        { id: 9, text: "New Merchant Added In List" },
        { id: 10, text: "New Merchant Added In List" },
        { id: 11, text: "New Merchant Added In List" },
        { id: 12, text: "New Merchant Added In List" },
    ];
    return (
        <LinearGradient
            colors={["#CA1F3F", "#98001C"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.rootContainer}
        >
            <View style={styles.heading}>
                <View style={styles.iconContainer}>
                    <Pressable
                        style={styles.toggleIconDiv}
                        onPress={() => {
                            setIsMenuOpened((prev) => !prev);
                        }}
                    >
                        <Image
                            style={styles.icon}
                            source={require("../assets/HamburgerIcon.png")}
                            resizeMode="contain"
                        />
                    </Pressable>
                </View>
                <View style={styles.headingText}>
                    <Text style={styles.mainHeading}>Notifications</Text>
                    <Text style={styles.subHeading}>Important Updates!</Text>
                </View>
            </View>
            <View style={styles.inputContainer}>
                <View style={styles.notificationContainer}>
                    <FlatList
                        data={data}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <NotificationItem text={item.text} />
                        )}
                    />
                </View>
            </View>
            {isMenuOpened && (
                <MenuOptions style={styles.menuItem} onLogout={onLogout} />
            )}
            <View style={styles.bottomCard}>
                <Pressable
                    style={styles.homeButton}
                    onPress={onGotoHomeClicked}
                >
                    <FontAwesomeIcon
                        icon={faHome}
                        color="white"
                        size={30}
                        style={{ marginTop: 25 }}
                    />
                </Pressable>
                <Pressable style={styles.logoutButton} onPress={onLogout}>
                    <FontAwesomeIcon
                        icon={faPowerOff}
                        color="white"
                        size={30}
                        style={{ marginTop: 25 }}
                    />
                </Pressable>
            </View>
            <Pressable
                style={styles.addButtonContainer}
                onPress={onAddMerchantClicked}
            >
                <View style={styles.addButton}>
                    <FontAwesomeIcon
                        icon={faAdd}
                        color="#CA1F3F"
                        size={40}
                        style={{
                            elevation: 10,
                        }}
                    />
                </View>
            </Pressable>
            <Loader text="" isVisible={false} />
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    rootContainer: {
        flex: 1,
        width: "100%",
    },
    inputContainer: {
        // flex: 3,
        backgroundColor: "white",
        borderTopLeftRadius: scaleHeight * 40,
        borderTopRightRadius: scaleHeight * 40,
        textAlign: "center",
        width: "100%",
        height: "100%",
        flex: 1,
        position: "absolute",
        top: scaleHeight * 140,
        // paddingHorizontal: 20,
    },
    toggleBarIcon: {
        elevation: 1,
    },
    heading: {
        flexDirection: "row",
        marginTop: scaleHeight * 40,
        marginBottom: 0,
        paddingHorizontal: scaleHeight * 20,
        marginLeft: scaleHeight * 10,
        alignItems: "center",
    },
    textContainer: {
        marginTop: scaleHeight * 5,
    },
    text: {
        color: "white",
        fontWeight: "bold",
        fontSize: scaleHeight * 20,
    },
    toggleIconDiv: {
        borderRadius: scaleHeight * 100,
        height: scaleHeight *  65,
        width: scaleHeight * 65,
        justifyContent: "center",
        alignItems: "center",
        marginTop: scaleHeight * 5,
    },
    iconContainer: {
        // position: "absolute",
        // left: 10,
        marginTop: scaleHeight * 20,
        marginRight: scaleHeight * 10,
    },
    icon: {
        height: "100%",
        width: "100%",
    },
    goodMorningText: {
        color: "white",
        fontSize: scaleHeight * 20,
    },
    name: {
        color: "white",
        fontSize: 20,
        fontWeight: "bold",
    },
    addButtonContainer: {
        flexDirection: "row",
        marginTop: scaleHeight * 40,
        justifyContent: "flex-end",
        marginRight: scaleHeight * 20,
        borderRadius: scaleHeight * 14,
    },
    plusIcon: {
        borderRadius: scaleHeight * 28,
        elevation: scaleHeight * 20,
        padding: scaleHeight * 10,
        backgroundColor: "white",
    },
    menuItem: {
        position: "absolute",
        top: scaleHeight * 100,
        left: scaleHeight * 20,
        elevation: 10,
    },
    bottomCard: {
        backgroundColor: "black",
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        position: "absolute",
        bottom: 0,
        top: scaleHeight * 750,
        width: "100%",
        justifyContent: "space-around",
        flexDirection: "row",
    },
    homeButtonContainer: {
        // position: "absolute",
        // top: 250,
        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        marginHorizontal: scaleHeight * 30,
        justifyContent: "space-around",
    },
    menuCard: {
        flex: 1,
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 3,
        justifyContent: "center",
        alignItems: "center",
        elevation: 5,
        borderColor: "black",
        borderWidth: 4,
    },
    headingText: {
        flexDirection: "column",
        marginTop: scaleHeight * 10,
        marginLeft: scaleHeight * 10,
    },
    mainHeading: {
        fontSize: scaleHeight * 30,
        fontWeight: "bold",
        color: "white",
    },
    subHeading: {
        color: "white",
        fontSize: 17,
    },
    addButtonContainer: {
        backgroundColor: "#f7f5f5",
        borderRadius: scaleHeight * 50,
        padding: scaleHeight * 8,
        height: scaleHeight * 90,
        width: scaleHeight * 90,
        alignItems: "center",
        justifyContent: "center",
        position: "absolute",
        top: scaleHeight * 710,
        alignSelf: "center",
    },
    homeButton: {},
    logoutButton: {},
    addButton: {
        backgroundColor: "white",
        borderRadius: scaleHeight * 35,
        padding: 8,
        height: scaleHeight * 70,
        width: scaleHeight * 70,
        alignItems: "center",
        justifyContent: "center",
        elevation: 10,
    },
    notificationContainer: {
        height: "70%",
        marginTop: scaleHeight * 30,
    },
});

export default NotificationScreen;
