import React, { useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import SearchIcon from "@expo/vector-icons/Ionicons";

const Searchbar = ({ handleSearch }: any) => {
  const [text, onChangeText] = useState("");

  return (
    <View style={styles.searchbar}>
      <SearchIcon name="search-outline" size={24} />

      <TextInput
        placeholder="Enter a book name..."
        style={styles.input}
        placeholderTextColor="#11181C"
        value={text}
        onChangeText={onChangeText}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  searchbar: {
    backgroundColor: "#fff",
    borderWidth: 2,
    padding: 10,
    borderRadius: 10,
    margin: "auto",
    gap: 5,
    flexDirection: "row",
    alignItems: "center",
    width: "90%",
  },
  input: {
    fontSize: 17,
    color: "#11181C",
    width: "100%",
  },
  buttonLabel: {
    color: "#ECEDEE",
  },
});

export default Searchbar;
