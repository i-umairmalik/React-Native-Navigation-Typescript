import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

// sample Data
const FLAT_DATA = Array.from({ length: 50 }, (_, index) => ({
  id: index.toString(),
  title: `Item ${index + 1}`,
}));

const FlatListDemo = () => {
  const handleRenderItem = ({
    item,
  }: {
    item: { id: string; title: string };
  }) => {
    return (
      <View style={styles.item}>
        <Text>{item.title}</Text>
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <Text style={styles.header}> I am FLat List</Text>
      <FlatList
        ListHeaderComponent={
          <Text style={styles.flatListHeader}>FlatList Header</Text>
        }
        keyExtractor={item => item.id}
        data={FLAT_DATA}
        renderItem={handleRenderItem}
        ListFooterComponent={<Text style={styles.flatListFooter}>Footer Component</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  item: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  flatListHeader: {
    fontSize: 40,
    fontWeight: 'bold',
  },
  flatListFooter:{
    fontSize: 40,
    fontWeight: "bold",
    color: "blue"
  }
});

export default FlatListDemo;
