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
];

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

type Props = {
  navigation: HomeScreenNavigationProp;
};
const HomeScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>HomeScreen</Text>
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
