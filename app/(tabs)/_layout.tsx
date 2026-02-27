    import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import MapView, { Marker } from "react-native-maps";

export default function HomeScreen() {
  const [price, setPrice] = useState(12);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Parkway</Text>

      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 34.4139,
          longitude: -119.8489,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        <Marker
          coordinate={{ latitude: 34.4139, longitude: -119.8489 }}
          onPress={() => setPrice(12)}
        />
        <Marker
          coordinate={{ latitude: 34.4165, longitude: -119.845 }}
          onPress={() => setPrice(18)}
        />
      </MapView>

      <View style={styles.bottomCard}>
        <Text style={styles.price}>${price}/hr</Text>
        <Text style={styles.sub}>0.2 mi • 4.8 ⭐</Text>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Reserve Spot</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    fontSize: 24,
    fontWeight: "700",
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 10,
    backgroundColor: "#fff",
  },
  map: { flex: 1 },
  bottomCard: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "#fff",
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  price: { fontSize: 22, fontWeight: "700" },
  sub: { color: "#777", marginTop: 4 },
  button: {
    marginTop: 15,
    backgroundColor: "#000",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "600" },
});
