import React, { useEffect, useState } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import { StyleSheet, Text, View } from "react-native";

// Helper to programmatically set map view
const SetMapView = ({ coords, zoom }: { coords: [number, number]; zoom: number }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(coords, zoom);
  }, [coords, zoom, map]);
  return null;
};

export default function LocateMealWeb() {
  const indiaCoords: [number, number] = [20.5937, 78.9629]; // Default center
  const [userCoords, setUserCoords] = useState<[number, number] | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      // Watch position continuously
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          setUserCoords([position.coords.latitude, position.coords.longitude]);
        },
        (error) => {
          console.error("Error watching location:", error);
        },
        {
          enableHighAccuracy: true,
          maximumAge: 1000, // cache duration in ms
          timeout: 5000,
        }
      );

      // Cleanup when component unmounts
      return () => navigator.geolocation.clearWatch(watchId);
    }
  }, []);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>LOCATE MEALS</Text>
        <Text style={styles.subtitle}>Find available food nearby</Text>
      </View>

      {/* Map */}
      <MapContainer style={{ flex: 1, width: "100%" }}>
        {/* Default view */}
        <SetMapView coords={userCoords || indiaCoords} zoom={userCoords ? 13 : 5} />

        {/* Tiles */}
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {/* India network marker */}
        <Marker position={indiaCoords}>
          <Popup>HungerConnect Network Coverage</Popup>
        </Marker>

        {/* Live user marker */}
        {userCoords && (
          <Marker position={userCoords}>
            <Popup>Your Current Location</Popup>
          </Marker>
        )}
      </MapContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0a0a0a" },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    alignItems: "center",
    backgroundColor: "#16213e",
  },
  title: { fontSize: 32, fontWeight: "bold", color: "#00d4ff", letterSpacing: 2 },
  subtitle: { fontSize: 16, color: "#ffffff", opacity: 0.8, marginTop: 5 },
});
