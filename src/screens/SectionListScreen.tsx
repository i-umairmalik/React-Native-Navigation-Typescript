import React from 'react';
import { StyleSheet, Text, View, SectionList } from 'react-native';

const SECTION_DATA = [
  {
    title: 'Men',
    data: ['Men Tshirt 1', 'Men Tshirt 2', 'Men Jeans'],
  },
  {
    title: 'Women',
    data: ['Women Tshirt 1', 'Women Tshirt 2', 'Women Jeans'],
  },
  {
    title: 'Kid',
    data: ['Kid Tshirt 1', 'Kid Tshirt 2', 'Kid Jeans'],
  },
   {
    title: 'Watches',
    data: ['Watches 1', 'Watches 2', 'Watches 3'],
  },
   {
    title: 'Shoes',
    data: ['Shoes 1', 'Shoes 2', 'Shoes 3'],
  },
];

const SectionListScreen: React.FC = () => {
  const handleRenderItem = ({ item }: { item: string }) => {
    return (
      <View style={styles.sectionContainer}>
        <Text style={styles.sectionText}>{item}</Text>
      </View>
    );
  };

  const renderSectionHeader = ({
    section: { title },
  }: {
    section: { title: string };
  }) => {
    return (
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionHeaderText}>{title}</Text>
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <Text style={styles.text}> Section List</Text>
      <SectionList
        sections={SECTION_DATA}
        renderItem={handleRenderItem}
        renderSectionHeader={renderSectionHeader}
        keyExtractor={(item, index) => item + index}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  sectionContainer: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eeeeee',
  },
  sectionText: {},
  sectionHeader: {
    backgroundColor: '#f0f0f0',
    padding: 5
  },
  sectionHeaderText: {
    fontSize: 20,
    fontWeight: "bold"
  },
});

export default SectionListScreen;
