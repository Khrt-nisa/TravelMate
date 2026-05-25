import React, { useState, useRef } from "react";
import {
  Text,
  StyleSheet,
  View,
  ScrollView,
  Animated,
  TextInput,
  Image,
  StatusBar,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import Header from "../components/Header";
import CategoryList from "../components/CategoryList";
import DestinationCard from "../components/DestinationCard";

export default function HomeScreen() {
  const scrollY = useRef(new Animated.Value(0)).current;

  const [data] = useState([
    {
      title: "Pantai Bali",
      location: "Bali",
      rating: "4.9",
      description: "Pantai indah dengan sunset terbaik",
      image: require("../../assets/images/pantaibali.jpg"),
    },
    {
      title: "Gunung Bromo",
      location: "Malang",
      rating: "4.8",
      description: "Gunung dengan sunrise epik",
      image: require("../../assets/images/bromo.jpg"),
    },
  ]);

  const [trending] = useState([
    {
      title: "Gunung Ijen",
      location: "Banyuwangi",
      rating: "4.9",
      description: "Blue fire fenomena alam",
      image: require("../../assets/images/ijen.jpg"),
    },
    {
      title: "Raja Ampat",
      location: "Papua",
      rating: "5.0",
      description: "Diving terbaik dunia",
      image: require("../../assets/images/rajaampat.jpg"),
    },
  ]);

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#4f46e5" barStyle="light-content" />

      <Animated.ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <View style={styles.headerContainer}>
          <Header />

          {/* SEARCH */}
          <View style={styles.searchBox}>
            <Ionicons name="search" size={20} color="#94a3b8" />

            <TextInput
              placeholder="Mau ke mana hari ini?"
              placeholderTextColor="#94a3b8"
              style={styles.searchInput}
            />

            <Ionicons
              name="notifications-outline"
              size={22}
              color="#0ea5e9"
            />
          </View>
        </View>

        {/* MENU */}
        <View style={styles.menuContainer}>
          {[
            { name: "airplane", label: "Pesawat", color: "#38bdf8" },
            { name: "bed", label: "Hotel", color: "#2563eb" },
            { name: "restaurant", label: "Kuliner", color: "#f97316" },
            { name: "car", label: "Transport", color: "#22c55e" },
          ].map((item, i) => (
            <View style={styles.menuItem} key={i}>
              <View
                style={[
                  styles.menuIcon,
                  { backgroundColor: item.color },
                ]}
              >
                <Ionicons name={item.name} size={22} color="white" />
              </View>

              <Text style={styles.menuText}>{item.label}</Text>
            </View>
          ))}
        </View>

        {/* KATEGORI */}
        <View style={styles.sectionRow}>
          <Ionicons name="grid" size={18} color="#2563eb" />
          <Text style={styles.section}>Kategori</Text>
        </View>

        <CategoryList />

        {/* PROMO */}
        <View style={styles.sectionRow}>
          <Ionicons name="pricetag" size={18} color="#2563eb" />
          <Text style={styles.section}>Promo Spesial</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingLeft: 15,
            paddingRight: 20, // 🔥 FIX PENTING BIAR TIDAK HILANG
          }}
        >
          <View style={styles.promoCard}>
            <Image
              source={require("../../assets/images/pantaibali.jpg")}
              style={styles.promoImage}
            />

            <View style={styles.promoContent}>
              <Text style={styles.promoTitle}>
                Diskon Liburan Bali
              </Text>

              <Text style={styles.promoDesc}>
                Hemat hingga 50%
              </Text>
            </View>
          </View>

          <View style={styles.promoCard}>
            <Image
              source={require("../../assets/images/bromo.jpg")}
              style={styles.promoImage}
            />

            <View style={styles.promoContent}>
              <Text style={styles.promoTitle}>
                Trip Gunung Bromo
              </Text>

              <Text style={styles.promoDesc}>
                Mulai Rp 299rb
              </Text>
            </View>
          </View>
        </ScrollView>

        {/* REKOMENDASI */}
        <View style={styles.sectionRow}>
          <Ionicons name="compass" size={18} color="#2563eb" />
          <Text style={styles.section}>Rekomendasi</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingLeft: 15,
            paddingRight: 20, // 🔥 FIX PENTING
          }}
        >
          {data.map((item, index) => (
            <DestinationCard key={index} item={item} />
          ))}
        </ScrollView>

        {/* TRENDING */}
        <View style={styles.sectionRow}>
          <Ionicons name="flame" size={18} color="#ef4444" />
          <Text style={styles.section}>Trending</Text>
        </View>

        {trending.map((item, index) => (
          <DestinationCard key={index} item={item} full />
        ))}

        <View style={{ height: 40 }} />
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eef2f7",
  },

  headerContainer: {
    backgroundColor: "#4f46e5",
    paddingBottom: 80,
  },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",

    marginHorizontal: 18,
    marginTop: -35,

    paddingHorizontal: 16,
    borderRadius: 30,
    height: 55,

    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,

    gap: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
  },

  menuContainer: {
    flexDirection: "row",
    justifyContent: "space-around",

    backgroundColor: "white",
    marginHorizontal: 15,
    marginTop: 15,

    paddingVertical: 18,
    borderRadius: 20,

    elevation: 5,
  },

  menuItem: {
    alignItems: "center",
    flex: 1,
  },

  menuIcon: {
    width: 54,
    height: 54,
    borderRadius: 27,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },

  menuText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#334155",
  },

  sectionRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 24,
    marginBottom: 12,
    marginHorizontal: 15,
    gap: 6,
  },

  section: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0f172a",
  },

  promoCard: {
    width: 240,
    backgroundColor: "white",
    borderRadius: 20,
    overflow: "hidden",
    marginRight: 12,
    elevation: 4,
  },

  promoImage: {
    width: "100%",
    height: 130,
  },

  promoContent: {
    padding: 12,
  },

  promoTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#0f172a",
  },

  promoDesc: {
    marginTop: 4,
    color: "#64748b",
    fontSize: 13,
  },
});