import React from 'react';
import { Text, View, Button } from 'react-native';
import { StackParamsList } from './StackNavigationDemo';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';

type StackScreen2NavigationProp = StackNavigationProp<
  StackParamsList,
  'StackScreen2'
>;

type StackScreenRouteProp = RouteProp<StackParamsList, 'StackScreen2'>

const StackScreen2 = () => {
    const navigation = useNavigation<StackScreen2NavigationProp>();
    const route = useRoute<StackScreenRouteProp>();
  return (
    <View>
      <Text>Stack screen 2</Text>
      <Text>
        Item ID: {route.params.itemId}
      </Text>
      <Button onPress={() => navigation.goBack()} title="Go Back to Stack Screen 1" />
    </View>
  );
};

export default StackScreen2;
