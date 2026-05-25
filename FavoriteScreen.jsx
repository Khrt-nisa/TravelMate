import { View, Text, StyleSheet, FlatList } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import DestinationCard from "../components/DestinationCard";

export default function FavoriteScreen() {
  const favoriteData = [
    {
      title: "Bali",
      location: "Indonesia",
      rating: "4.9",
      image: require("../../assets/images/pantaibali.jpg"),
    },
    {
      title: "Bromo",
      location: "Malang",
      rating: "4.8",
      image: require("../../assets/images/bromo.jpg"),
    },
    {
      title: "Ijen",
      location: "Banyuwangi",
      rating: "4.7",
      image: require("../../assets/images/ijen.jpg"),
    },
    {
      title: "Raja Ampat",
      location: "Papua",
      rating: "5.0",
      image: require("../../assets/images/rajaampat.jpg"),
    },
  ];

  return (
    <View style={styles.container}>

      {/* TITLE */}
      <View style={styles.titleRow}>
        <Ionicons
          name="heart"
          size={22}
          color="#ef4444"
        />

        <Text style={styles.title}>
          Favorite Destinasi
        </Text>
      </View>

      <FlatList
        data={favoriteData}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <DestinationCard item={item} full />
        )}

        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons
              name="heart-dislike-outline"
              size={60}
              color="gray"
            />

            <Text style={styles.empty}>
              Belum ada favorit
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: "#fff",
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    margin: 10,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
  },

  emptyContainer: {
    alignItems: "center",
    marginTop: 50,
  },

  empty: {
    textAlign: "center",
    marginTop: 10,
    color: "gray",
    fontSize: 16,
  },
});