import { StackNavigationProp } from '@react-navigation/stack';
import {
  StyleSheet,
  Text,
  View,
  Button,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { RootStackParamList } from '../RootNavigator';
import { FontAwesome6 } from '@react-native-vector-icons/fontawesome6';

const topics = [
  {
    id: 1,
    title: 'Flat List Demo',
    screen: 'FlatListDemo',
  },
  {
    id: 2,
    title: 'Section List Demo',
    screen: 'SectionListDemo',
  },
  {
    id: 3,
    title: 'Touchable Screen Demo',
    screen: 'TouchableDemo',
  },
  {
    id: 4,
    title: 'Modal Screen Demo',
    screen: 'ModalDemo',
  },
  {
    id: 5,
    title: 'Pull To Refresh and Infinte Scroll',
    screen: 'PullToRefreshInfinteScrollDemo',
  },
  {
    id: 6,
    title: 'Theme Demo',
    screen: 'ThemeDemo',
  },

  {
    id: 7,
    title: 'Basic Animation Demo',
    screen: 'BasicAnimationDemo',
  },

  {
    id: 8,
    title: 'Interpolate Animation Demo',
    screen: 'InterpolateAnimationScreen',
  },
  {
    id: 9,
    title: 'Combine Animation Demo',
    screen: 'CombineAnimationDemo',
  },
  {
    id: 10,
    title: 'Gesture Animation Demo',
    screen: 'GestureAnimationDemo',
  },
  {
    id: 11,
    title: 'ReanimatedCoreConcepts Animation Demo',
    screen: 'ReanimatedCoreConcepts',
  },
  {
    id: 12,
    title: 'AdvanceReanimatedConcepts Animation Demo',
    screen: 'AdvanceReanimatedConcepts',
  },
  {
    id: 13,
    title: 'GestureReanimatedDemo Animation Demo',
    screen: 'GestureReanimatedDemo',
  },
  {
    id: 14,
    title: 'Reanimated Form Vaidation',
    screen: 'ReanimatedFormVaidation',
  },
];

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

type Props = {
  navigation: HomeScreenNavigationProp;
};
const HomeScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>HomeScreen</Text>
      <FontAwesome6 name="comments" />

      <Button
        title="Stack Navigation Demo"
        onPress={() => navigation.navigate('StackDemo')}
      />
      <Button
        title="Tab Navigation Demo"
        onPress={() => navigation.navigate('TabDemo')}
      />
      <Button
        title="Drawer Navigation Demo"
        onPress={() => navigation.navigate('DrawerDemo')}
      />

      <FlatList
        data={topics}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate(item.screen as keyof RootStackParamList)
            }
            style={styles.topicButton}
          >
            <Text style={styles.topicText}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,

    padding: 20,
  },
  text: {
    fontWeight: 'bold',
    fontSize: 25,
  },
  topicButton: {
    backgroundColor: '#e0e0e0',
    padding: 16,
    marginBottom: 8,
    borderRadius: 8,
  },
  topicText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
export default HomeScreen;

// import React from 'react';
// import { StyleSheet, Text, View } from 'react-native';

// const ThemeScreen = () => {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.header}>Theme Demo</Text>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 10,
//   },
//   header: {
//     fontSize: 20,
//     fontWeight: 'bold',
//   },
//   item: {
//     padding: 20,
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee',
//   },
//   itemText: {
//     fontSize: 20,
//     fontWeight: 'bold',
//   },
// });

// export default ThemeScreen;
