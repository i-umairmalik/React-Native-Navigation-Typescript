import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { StyleSheet, Text, View, Button } from 'react-native';
import { RootStackParamList } from '../RootNavigator';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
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
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10
  },
  text: {
    fontWeight: 'bold',
    fontSize: 25,
  },
});
export default HomeScreen;
