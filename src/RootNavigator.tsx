import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './screens/HomeScreen';
import StackNavigationDemo from './components/Stack/StackNavigationDemo';
import TabNavigationDemo from './components/tab/TabNavigationDemo';
import DrawerNavigationDemo from './components/drawer/DrawerNavigationDemo';
import FlatList from './screens/FlatList';
import SectionListScreen from './screens/SectionListScreen';
import TouchableScreen from './screens/TouchableScreen';
import ModalDemo from './screens/ModalScreen';
import PullToRefreshInfinteScrollDemo from './screens/PullToRefreshScreen';
import ThemeDemo from './screens/ThemeScreen';
import BasicAnimationDemo from "./screens/BasicAnimation"
import InterpolateAnimationScreen from "./screens/InterpolateAnimation"
import CombineAnimationDemo from "./screens/CombineAnimation"
import GestureAnimationDemo from "./screens/GestureAnimation"
import ReanimatedCoreConcepts from "./screens/ReanimatedCoreConcepts"
import AdvanceReanimatedConcepts from "./screens/AdvanceReanimatedConcepts"
import GestureReanimatedDemo from "./screens/GestureReanimatedDemo"
import ReanimatedFormVaidation from "./screens/ReanimatedFormValidation"

export type RootStackParamList = {
  Home: undefined;
  StackDemo: undefined;
  TabDemo: undefined;
  DrawerDemo: undefined;
  FlatListDemo: undefined;
  SectionListDemo: undefined;
  TouchableDemo: undefined;
  ModalDemo: undefined;
  PullToRefreshInfinteScrollDemo: undefined;
  ThemeDemo: undefined;
  BasicAnimationDemo: undefined;
  InterpolateAnimationScreen: undefined;
  CombineAnimationDemo: undefined;
  GestureAnimationDemo: undefined;
  ReanimatedCoreConcepts: undefined;
  AdvanceReanimatedConcepts: undefined;
  GestureReanimatedDemo: undefined;
  ReanimatedFormVaidation: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();
const RootNavigator: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="StackDemo" component={StackNavigationDemo} />
      <Stack.Screen name="TabDemo" component={TabNavigationDemo} />
      <Stack.Screen name="DrawerDemo" component={DrawerNavigationDemo} />
      <Stack.Screen name="FlatListDemo" component={FlatList} />
      <Stack.Screen name="SectionListDemo" component={SectionListScreen} />
      <Stack.Screen name="TouchableDemo" component={TouchableScreen} />
      <Stack.Screen name="ModalDemo" component={ModalDemo} />
      <Stack.Screen
        name="PullToRefreshInfinteScrollDemo"
        component={PullToRefreshInfinteScrollDemo}
      />
      <Stack.Screen name="ThemeDemo" component={ThemeDemo} />
      <Stack.Screen name="BasicAnimationDemo" component={BasicAnimationDemo} />
      <Stack.Screen name="InterpolateAnimationScreen" component={InterpolateAnimationScreen} />
      <Stack.Screen name="CombineAnimationDemo" component={CombineAnimationDemo} />
      <Stack.Screen name="GestureAnimationDemo" component={GestureAnimationDemo} />
      <Stack.Screen name="ReanimatedCoreConcepts" component={ReanimatedCoreConcepts} />
      <Stack.Screen name="AdvanceReanimatedConcepts" component={AdvanceReanimatedConcepts} />
      <Stack.Screen name="GestureReanimatedDemo" component={GestureReanimatedDemo} />
      <Stack.Screen name="ReanimatedFormVaidation" component={ReanimatedFormVaidation} />
    </Stack.Navigator>
  );
};

export default RootNavigator;
