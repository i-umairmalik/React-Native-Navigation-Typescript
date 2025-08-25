import { StackNavigationProp } from '@react-navigation/stack';
import React from 'react';
import { Button, Text, View } from 'react-native';
import { StackParamsList } from './StackNavigationDemo';
import { useNavigation } from '@react-navigation/native';

type StackScreen1NavigationProp = StackNavigationProp<
  StackParamsList,
  'StackScreen1'
>;

const StackScreen1 = () => {
  const navigation = useNavigation<StackScreen1NavigationProp>();
  return (
    <View>
      <Text>Stack screen 1</Text>
      <Button
        onPress={() => navigation.navigate('StackScreen2', { itemId: 78 })}
        title="Go to Stack Screen 2"
      />
    </View>
  );
};

export default StackScreen1;
