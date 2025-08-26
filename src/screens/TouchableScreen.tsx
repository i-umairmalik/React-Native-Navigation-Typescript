import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

const TouchableScreen = () => {
  const [count, setCount] = useState(0);
  return (
    <View style={styles.container}>
      <Text style={styles.text}>TouchableScreen Demo</Text>
      <TouchableWithoutFeedback onPress={() => setCount(count + 1)}>
        <View style={styles.btn}>
          <Text style={styles.btnText}>Touchable Without Feedback {count}</Text>
        </View>
      </TouchableWithoutFeedback>

      <Pressable
        style={({ pressed }) => [
          styles.btn,
          {
            backgroundColor: pressed ? '#7e2323ff' : 'rgba(111, 83, 17, 1)',
          },
        ]}
      >
        {({ pressed }) => (
          <Text style={styles.btnText}>
            {pressed ? 'Pressed Now' : 'Pressed'}
          </Text>
        )}
      </Pressable>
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
  btn: {
    padding: 10,
    backgroundColor: '#0e6b0eff',
    borderRadius: 5,
    marginBottom: 10,
    minWidth: 250,
    alignItems: 'center',
  },
  btnText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
});

export default TouchableScreen;
