import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  TextInput,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";

export default function BookingScreen({ route, navigation }) {
  const { hotel } = route.params || {};
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [rooms, setRooms] = useState("1");
  const [showCheckInPicker, setShowCheckInPicker] = useState(false);
  const [showCheckOutPicker, setShowCheckOutPicker] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(true); 

  const calcDays = () => {
    if (checkIn && checkOut) {
      const diff = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
      return diff > 0 ? diff : 0;
    }
    return 0;
  };

  const totalCost = () => {
    const nights = calcDays();
    const numRooms = parseInt(rooms) || 0;
    return nights * numRooms * hotel.price;
  };

  const handleConfirm = () => {
    if (!isAuthenticated) {
      Alert.alert("Not Logged In", "Please log in to make a booking.", [
        { text: "Go to Login", onPress: () => navigation.replace("Login") },
      ]);
      return;
    }

    if (!checkIn || !checkOut) {
      Alert.alert("Missing Details", "Please select both dates.");
      return;
    }

    if (checkOut <= checkIn) {
      Alert.alert("Invalid Dates", "Check-out must be after check-in.");
      return;
    }

    Alert.alert(
      "Booking Confirmed",
      `Your stay at ${hotel.name} is confirmed!\n\nRooms: ${rooms}\nCheck-in: ${checkIn.toDateString()}\nCheck-out: ${checkOut.toDateString()}\nTotal: $${totalCost()}`,
      [{ text: "OK", onPress: () => navigation.replace("Explore") }]
    );
  };

  if (!hotel) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>No hotel data provided.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Book {hotel.name}</Text>
      <Text style={styles.subText}>Rate: ${hotel.price}/night</Text>

      <TouchableOpacity
        style={styles.dateBtn}
        onPress={() => setShowCheckInPicker(true)}
      >
        <Text style={styles.dateBtnText}>
          {checkIn ? `Check-in: ${checkIn.toDateString()}` : "Select Check-in"}
        </Text>
      </TouchableOpacity>

      {showCheckInPicker && (
        <DateTimePicker
          value={checkIn || new Date()}
          mode="date"
          display="default"
          onChange={(e, selectedDate) => {
            setShowCheckInPicker(false);
            if (selectedDate) setCheckIn(selectedDate);
          }}
        />
      )}

      <TouchableOpacity
        style={styles.dateBtn}
        onPress={() => setShowCheckOutPicker(true)}
      >
        <Text style={styles.dateBtnText}>
          {checkOut
            ? `Check-out: ${checkOut.toDateString()}`
            : "Select Check-out"}
        </Text>
      </TouchableOpacity>

      {showCheckOutPicker && (
        <DateTimePicker
          value={checkOut || new Date()}
          mode="date"
          display="default"
          onChange={(e, selectedDate) => {
            setShowCheckOutPicker(false);
            if (selectedDate) setCheckOut(selectedDate);
          }}
        />
      )}

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Number of Rooms</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={rooms}
          onChangeText={setRooms}
        />
      </View>

      <View style={styles.summary}>
        <Text style={styles.totalText}>Total: ${totalCost()}</Text>
      </View>

      <TouchableOpacity
        style={[
          styles.confirmBtn,
          { backgroundColor: isAuthenticated ? "#000" : "#ccc" },
        ]}
        onPress={handleConfirm}
        disabled={!isAuthenticated}
      >
        <Text style={styles.confirmText}>Confirm Booking</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  error: { color: "red" },
  header: { fontSize: 22, fontWeight: "700", color: "#000" },
  subText: { color: "#555", marginBottom: 20 },
  dateBtn: {
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 8,
    padding: 12,
    marginVertical: 8,
  },
  dateBtnText: { color: "#000", fontWeight: "600" },
  inputContainer: { marginVertical: 10 },
  label: { color: "#000", fontWeight: "600", marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    color: "#000",
  },
  summary: { marginTop: 20, alignItems: "flex-end" },
  totalText: { fontSize: 18, fontWeight: "700", color: "#000" },
  confirmBtn: {
    marginTop: 30,
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: "center",
  },
  confirmText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
