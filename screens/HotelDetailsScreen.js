
import React from "react";
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function HotelDetailsScreen({ route, navigation }) {
    const hotel = route?.params?.hotel ?? null;
    if (!hotel) {
        return (
            <View style={styles.center}>
                <Text style={styles.empty}>No hotel data provided.</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            <Image source={hotel.image} style={styles.image} />
            <View style={styles.body}>
                <Text style={styles.name}>{hotel.name}</Text>
                <View style={styles.meta}>
                    <View style={styles.rating}>
                        <Ionicons name="star" size={16} color="#FFD700" />
                        <Text style={styles.ratingText}>{hotel.rating.toFixed(1)}</Text>
                    </View>
                    <Text style={styles.location}>
                        <Ionicons name="location-outline" size={14} color="#666" /> {hotel.location}
                    </Text>
                </View>

                <Text style={styles.price}>${hotel.price} / night</Text>

                <Text style={styles.sectionTitle}>About this place</Text>
                <Text style={styles.paragraph}>
                    {hotel.short} — enjoy excellent service, comfortable beds and modern amenities.
                </Text>

                <TouchableOpacity
                    style={styles.bookBtn}
                    onPress={() => navigation.navigate("Booking", { hotel })}
                >
                    <Text style={styles.bookText}>Book Now</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff" },
    image: { width: "100%", height: 260 },
    body: { padding: 16 },
    name: { fontSize: 22, fontWeight: "700", color: "#000", marginBottom: 6 },
    meta: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
    rating: { flexDirection: "row", alignItems: "center" },
    ratingText: { marginLeft: 6, fontWeight: "600" },
    location: { color: "#666", fontSize: 13 },
    price: { fontSize: 18, fontWeight: "700", marginTop: 4, color: "#000" },
    sectionTitle: { fontSize: 16, fontWeight: "700", marginTop: 16, marginBottom: 8 },
    paragraph: { color: "#444", lineHeight: 20 },
    bookBtn: { backgroundColor: "#000", paddingVertical: 14, borderRadius: 8, marginTop: 20, alignItems: "center" },
    bookText: { color: "#fff", fontWeight: "700", fontSize: 16 },
    center: { flex: 1, justifyContent: "center", alignItems: "center" },
    empty: { color: "#666" },
});
