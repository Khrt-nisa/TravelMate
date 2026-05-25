import React, { useRef, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import API from "../api/api";

export default function EditProfileScreen() {

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [bio, setBio] = useState("");

  const [loading, setLoading] = useState(false);

  const emailRef = useRef();

  const passwordRef = useRef();

  const bioRef = useRef();

  const saveProfile = async () => {

    bioRef.current.blur();

    if (
      name.trim() === "" ||
      email.trim() === "" ||
      password.trim() === "" ||
      bio.trim() === ""
    ) {

      Alert.alert(
        "Gagal 😢",
        "Semua field harus diisi!"
      );

      return;
    }

    try {

      setLoading(true);

      await API.post("/destinations", {

        title: name,

        location: email,

        rating: "5.0",

        description: bio,

        image:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",

      });

      Alert.alert(
        "Berhasil 🎉",
        "Data berhasil ditambahkan"
      );

      // RESET FORM
      setName("");
      setEmail("");
      setPassword("");
      setBio("");

    } catch (error) {

      console.log(error);

      Alert.alert(
        "Error",
        "Gagal menyimpan data"
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <ScrollView style={styles.container}>

      {/* TITLE */}
      <View style={styles.titleRow}>

        <Ionicons
          name="create"
          size={24}
          color="#4f46e5"
        />

        <Text style={styles.title}>
          {" "}Edit Profile
        </Text>

      </View>

      {/* NAMA */}
      <View style={styles.inputContainer}>

        <Ionicons
          name="person"
          size={20}
          color="gray"
          style={styles.icon}
        />

        <TextInput
          placeholder="Masukkan nama"
          style={styles.input}
          value={name}
          onChangeText={setName}
          maxLength={30}
          blurOnSubmit={false}
          onSubmitEditing={() => {
            emailRef.current.focus();
          }}
        />

      </View>

      {/* EMAIL */}
      <View style={styles.inputContainer}>

        <Ionicons
          name="mail"
          size={20}
          color="gray"
          style={styles.icon}
        />

        <TextInput
          ref={emailRef}
          placeholder="Masukkan email"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          maxLength={50}
          blurOnSubmit={false}
          onSubmitEditing={() => {
            passwordRef.current.focus();
          }}
        />

      </View>

      {/* PASSWORD */}
      <View style={styles.inputContainer}>

        <Ionicons
          name="lock-closed"
          size={20}
          color="gray"
          style={styles.icon}
        />

        <TextInput
          ref={passwordRef}
          placeholder="Masukkan password"
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry={true}
          maxLength={20}
          blurOnSubmit={false}
          onSubmitEditing={() => {
            bioRef.current.focus();
          }}
        />

      </View>

      {/* BIO */}
      <View
        style={[
          styles.inputContainer,
          styles.bioContainer,
        ]}
      >

        <Ionicons
          name="document-text"
          size={20}
          color="gray"
          style={styles.bioIcon}
        />

        <TextInput
          ref={bioRef}
          placeholder="Ceritakan tentang perjalananmu..."
          style={[
            styles.input,
            styles.bioInput,
          ]}
          value={bio}
          onChangeText={setBio}
          multiline={true}
          numberOfLines={4}
          maxLength={150}
          blurOnSubmit={true}
        />

      </View>

      {/* BUTTON */}
      <TouchableOpacity
        style={styles.button}
        onPress={saveProfile}
        disabled={loading}
      >

        {loading ? (

          <ActivityIndicator
            color="white"
          />

        ) : (

          <>

            <Ionicons
              name="save"
              size={18}
              color="white"
            />

            <Text style={styles.buttonText}>
              {" "}Simpan
            </Text>

          </>

        )}

      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: "#f1f5f9",

    borderRadius: 10,

    marginBottom: 15,

    paddingHorizontal: 10,
  },

  icon: {
    marginRight: 8,
  },

  bioIcon: {
    marginRight: 8,
    marginTop: 12,
  },

  input: {
    flex: 1,
    padding: 12,
  },

  bioContainer: {
    alignItems: "flex-start",
  },

  bioInput: {
    height: 100,
    textAlignVertical: "top",
  },

  button: {
    backgroundColor: "#4f46e5",

    padding: 15,

    borderRadius: 10,

    alignItems: "center",
    justifyContent: "center",

    flexDirection: "row",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },

});