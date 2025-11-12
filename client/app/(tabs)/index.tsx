import React, { useEffect } from "react";
import Searchbar from "@/client/components/MySearchbar";
import { safeEdges } from "@/constants/safeEdges";
import {
  Keyboard,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SearchResults from "@/client/components/SearchResults";

export default function HomeScreen() {
  const handleSearch = async () => {};

  useEffect(() => {
    // fetch all books for filtered search
  }, []);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView style={styles.container} edges={safeEdges}>
        <Searchbar handleSearch={handleSearch} />

        <View style={styles.resultsContainer}>
          <SearchResults />
        </View>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  resultsContainer: {},
});
