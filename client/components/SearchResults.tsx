import { View, Text, FlatList } from "react-native";
import React from "react";

const renderItem = ({ item }: any) => {
  return (
    <View>
      <Text>{item.name}</Text>
    </View>
  );
};

const SearchResults = ({ list }: any) => {
  return <FlatList data={list} renderItem={renderItem} />;
};

export default SearchResults;
