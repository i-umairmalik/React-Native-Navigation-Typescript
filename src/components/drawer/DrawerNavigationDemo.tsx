import {
  createDrawerNavigator,
  DrawerNavigationProp,
} from '@react-navigation/drawer';
import { View, Text, Button } from 'react-native';

type DrawerParamsList = {
  DrawerScreen1: undefined;
  DrawerScreen2: undefined;
};

const Drawer = createDrawerNavigator<DrawerParamsList>();

type DrawerScreen1Props = {
  navigation: DrawerNavigationProp<DrawerParamsList, 'DrawerScreen1'>;
};

const DrawerScreen1: React.FC<DrawerScreen1Props> = ({ navigation }) => {
  return (
    <View>
      <Text>Drawer Screen 1</Text>
      <Button title="Open Drawer" onPress={() => navigation.openDrawer()} />
    </View>
  );
};

type DrawerScree2Props = {
  navigation: DrawerNavigationProp<DrawerParamsList, 'DrawerScreen2'>;
};

const DrawerScreen2: React.FC<DrawerScree2Props> = ({ navigation }) => {
  return (
    <View>
      <Text>Drawer Screen 2</Text>
      <Button title="Open Drawer" onPress={() => navigation.openDrawer()} />
    </View>
  );
};

const DrawerNavigationDemo: React.FC = () => {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="DrawerScreen1" component={DrawerScreen1} />
      <Drawer.Screen name="DrawerScreen2" component={DrawerScreen2} />
    </Drawer.Navigator>
  );
};

export default DrawerNavigationDemo;
