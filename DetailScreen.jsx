import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function DetailScreen({ route }) {
  const { item } = route.params;

  return (
    <View style={styles.container}>

      <Image source={item.image} style={styles.image} />

      <View style={styles.content}>

        <Text style={styles.title}>{item.title}</Text>

        <Text style={styles.location}>{item.location}</Text>

        <Text style={styles.desc}>{item.description}</Text>

        <Text style={styles.price}>
          Rp 299.000 / pax
        </Text>

        <TouchableOpacity style={styles.button}>
          <Ionicons name="airplane" size={20} color="white" />
          <Text style={styles.btnText}>Book Now</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  image: {
    width: "100%",
    height: 250,
  },

  content: {
    padding: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
  },

  location: {
    color: "#64748b",
    marginBottom: 10,
  },

  desc: {
    marginBottom: 15,
  },

  price: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#4f46e5",
    marginBottom: 20,
  },

  button: {
    flexDirection: "row",
    backgroundColor: "#4f46e5",
    padding: 15,
    borderRadius: 12,
    justifyContent: "center",
    gap: 10,
  },

  btnText: {
    color: "white",
    fontWeight: "bold",
  },
});