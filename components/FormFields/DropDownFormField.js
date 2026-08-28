import React, { useState } from "react";
import { StyleSheet, View, Text, Image, Dimensions } from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import AntDesign from "@expo/vector-icons/AntDesign";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;
const referenceHeight = 840;

const scaleHeight = screenHeight / referenceHeight;

const DropDownFormField = (props) => {
    const [value, setValue] = useState("");
    let placeHolder = `${props.placeholder}${props.error ? " (Required)" : ""}`;
    const renderItem = (item) => {
        return (
            <View>
                {item._index < props.data.length - 1 && (
                    <View style={styles.item}>
                        <Text style={styles.textItem}>{item.label}</Text>
                        {value == item.value && (
                            <View style={styles.upperCircle}>
                                <View style={styles.outerCircle}>
                                    <View style={styles.innerCircle}></View>
                                </View>
                            </View>
                        )}
                        {value !== item.value && (
                            <View style={styles.upperCircle}>
                                <View style={styles.outerCircle}></View>
                            </View>
                        )}
                    </View>
                )}
                {item._index == props.data.length - 1 && (
                    <View style={{}}>
                        <View
                            style={{
                                flexDirection: "row",
                                marginHorizontal: 6,
                                alignItems: "center",
                            }}
                        >
                            <Text style={styles.lastTextItem}>
                                {item.label}
                            </Text>
                            {value == item.value && (
                                <View style={styles.upperCircle}>
                                    <View style={styles.outerCircle}>
                                        <View style={styles.innerCircle}></View>
                                    </View>
                                </View>
                            )}
                            {value !== item.value && (
                                <View style={styles.upperCircle}>
                                    <View style={styles.outerCircle}></View>
                                </View>
                            )}
                        </View>

                        <Image
                            source={require("../../assets/dropdownline.png")}
                            resizeMode="cover"
                            style={{ width: "100%", height: 60 * scaleHeight }}
                        />
                    </View>
                )}
            </View>
        );
    };

    return (
        <View style={styles.dropdown}>
            <Dropdown
                placeholderStyle={[
                    styles.placeholderStyle,
                    { color: props.error ? "rgba(255, 0, 0, 0.5)" : "grey" },
                ]}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                data={props.data}
                search={false}
                maxHeight={scaleHeight * 300}
                labelField="label"
                valueField="value"
                placeholder={placeHolder}
                searchPlaceholder="Search..."
                value={value}
                onChange={(item) => {
                    setValue(item.value);
                    props.onChange(props.fieldName, item.value);
                }}
                containerStyle={{
                    borderRadius: 20 * scaleHeight,
                    backgroundColor: "white",
                }}
                renderItem={renderItem}
                renderRightIcon={() => (
                    <View
                        style={{
                            flexDirection: "row",
                            alignItems: "center",
                        }}
                    >
                        <Image
                            style={{ marginRight: scaleHeight * 5 }}
                            source={require("../../assets/required.png")}
                        />
                        <View
                            style={{
                                backgroundColor: "white",
                                elevation: 20,
                                borderRadius: 20,
                                height: scaleHeight * 30,
                                width: scaleHeight * 30,
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            <Image
                                source={require("../../assets/DoubleDown.png")}
                            />
                        </View>
                    </View>
                )}
            />
        </View>
    );
};

export default DropDownFormField;

const styles = StyleSheet.create({
    dropdown: {
        backgroundColor: "white",
        marginVertical: scaleHeight * 10,
        borderRadius: scaleHeight * 30,
        paddingVertical: scaleHeight * 8,
        paddingHorizontal: scaleHeight * 20,
        width: "80%",
        alignSelf: "center",
    },
    icon: {
        marginRight: scaleHeight * 5,
    },
    item: {
        flexDirection: "row",
        borderBottomWidth: 0.2 * scaleHeight,
        borderColor: "#EEEEEE",
        paddingTop: 10 * scaleHeight,
        paddingBottom: 10 * scaleHeight,
        justifyContent: "space-around",
        marginHorizontal: 6 * scaleHeight,
        marginLeft: 10 * scaleHeight,
    },
    textItem: {
        flex: 1,
        fontSize: scaleHeight * 16,
        paddingLeft: 10 * scaleHeight,
        paddingTop: 10 * scaleHeight,
        fontWeight: "bold",
    },
    placeholderStyle: {
        fontSize: scaleHeight * 15,
    },
    selectedTextStyle: {
        fontSize: scaleHeight * 15,
    },
    iconStyle: {
        width: scaleHeight * 20,
        height: scaleHeight * 20,
    },
    inputSearchStyle: {
        height: scaleHeight * 24,
        fontSize: scaleHeight * 16,
    },
    lastTextItem: {
        flex: 1,
        fontSize: scaleHeight * 16,
        paddingLeft: 10 * scaleHeight,
        paddingTop: 7 * scaleHeight,
        paddingBottom: 7 * scaleHeight,
        marginLeft: 5 * scaleHeight,
        paddingTop: 25 * scaleHeight,
        fontWeight: "bold",
    },
    image: {
        width: "100%",
        borderWidth: 1,
    },
    innerCircle: {
        height: 10 * scaleHeight,
        width: 10 * scaleHeight,
        backgroundColor: "#CA1F3F",
        borderRadius: 5 * scaleHeight,
    },
    outerCircle: {
        height: 17 * scaleHeight,
        width: 17 * scaleHeight,
        borderColor: "#CA1F3F",
        borderWidth: 2 * scaleHeight,
        borderRadius: 10 * scaleHeight,
        alignItems: "center",
        justifyContent: "center",
    },
    upperCircle: {
        alignItems: "center",
        justifyContent: "center",
        height: 24 * scaleHeight,
        width: 24 * scaleHeight,
        borderRadius: 16 * scaleHeight,
        elevation: 1 * scaleHeight,
        backgroundColor: "white",
    },
});
