import { Pressable, StyleSheet, Text, View, Dimensions } from "react-native";
import React, { useEffect, useState } from "react";
import CalendarPicker from "react-native-calendar-picker";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import {
    faArrowCircleLeft,
    faArrowCircleRight,
    faAngleLeft,
    faAngleRight,
} from "@fortawesome/free-solid-svg-icons";
import { getAttendence } from "../../utils/ApiUtils";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;
const referenceHeight = 840;

const scaleHeight = screenHeight / referenceHeight;

const AttendenceCard = () => {
    const [selectedDate, setSelectedDate] = useState(new Date());

    const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());

    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

    const [attendenceDates, setAttendanceDates] = useState([]);

    const [customDatesStyles, setCustomDatesStyle] = useState([]);

    useEffect(() => {
        getAttendence(
            selectedMonth + 1,
            selectedYear,
            (resp) => {
                setAttendanceDates(resp["dates"]);
            },
            () => {}
        );
    }, [selectedMonth, selectedYear]);

    useEffect(() => {
        const nDays = new Date(selectedYear, selectedMonth + 1, 0).getDate();
        const dateArray = Array.from({ length: nDays }, (_, i) => {
            const date = new Date(selectedYear, selectedMonth, i + 1);
            const isPresent = attendenceDates.some(
                (attendenceDate) => new Date(attendenceDate).getDate() === i + 1
            );
            return {
                date,
                style: isPresent ? { backgroundColor: "#CA1F3F" } : null,
                textStyle: isPresent
                    ? { color: "white", fontWeight: "bold" }
                    : null,
            };
        });
        setCustomDatesStyle(dateArray);
    }, [attendenceDates]);

    return (
        <View style={styles.container}>
            <View style={styles.titleCotainer}>
                <Text style={styles.title}>Attendance</Text>
            </View>
            <View style={styles.calenderContainer}>
                <CalendarPicker
                    dayLabelsWrapper={{
                        backgroundColor: "#CA1F3F",
                    }}
                    height={200 * scaleHeight}
                    width={300 * scaleHeight}
                    customDayHeaderStyles={() => {
                        return {
                            textStyle: {
                                color: "white",
                                fontWeight: "bold",
                            },
                            style: {},
                        };
                    }}
                    previousComponent={
                        <View
                            style={{
                                backgroundColor: "black",
                                borderRadius: 21 * scaleHeight,
                                padding: 2 * scaleHeight,
                            }}
                        >
                            <FontAwesomeIcon
                                icon={faAngleLeft}
                                color="white"
                                size={18 * scaleHeight}
                            />
                        </View>
                    }
                    nextComponent={
                        <View
                            style={{
                                backgroundColor: "black",
                                borderRadius: 21 * scaleHeight,
                                padding: 2 * scaleHeight,
                            }}
                        >
                            <FontAwesomeIcon
                                icon={faAngleRight}
                                color="white"
                                size={18 * scaleHeight}
                            />
                        </View>
                    }
                    headerWrapperStyle={{ width: "60%" }}
                    monthTitleStyle={{
                        fontSize: 20 * scaleHeight,
                        fontWeight: "bold",
                    }}
                    todayBackgroundColor="black"
                    yearTitleStyle={{
                        fontSize: 20 * scaleHeight,
                        fontWeight: "bold",
                    }}
                    selectedStartDate={selectedDate}
                    onDateChange={(date) => setSelectedDate(date)}
                    onMonthChange={(date) => {
                        setSelectedMonth(date.getMonth());
                        setSelectedYear(date.getFullYear());
                    }}
                    selectedDayStyle={{
                        backgroundColor: "#CA1F3F",
                    }}
                    selectedDayTextColor="white"
                    customDatesStyles={customDatesStyles}
                />
            </View>
            <View style={styles.buttonContainer}>
                <Pressable style={styles.button}>
                    <Text style={styles.buttonText}>Select Date</Text>
                </Pressable>
            </View>
        </View>
    );
};

export default AttendenceCard;

const styles = StyleSheet.create({
    container: {
        backgroundColor: "white",
        borderRadius: 30 * scaleHeight,
        height: 350 * scaleHeight,
        width: 350 * scaleHeight,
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
    buttonContainer: {
        justifyContent: "center",
        alignItems: "center",
        flex: 1,
        marginTop: 20 * scaleHeight,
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
        fontSize: 25 * scaleHeight,
    },
    calenderContainer: {
        flex: 1,
        marginTop: 20 * scaleHeight,
        marginBottom: 80 * scaleHeight,
    },
    calender: {},
});
