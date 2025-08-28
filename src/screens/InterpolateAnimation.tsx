import React, { useRef } from 'react';
import { Animated, Button, StyleSheet, Text, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

const InterpolateAnimation = () => {
  const animation = useRef(new Animated.Value(0)).current;

  const handleStartAnimation = () => {
    Animated.timing(animation, {
      toValue: 1,
      duration: 2500,
      useNativeDriver: false,
    }).start(() => animation.setValue(0));
  };

  const backgroundColor = animation.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ['#3ebbdbff', '#cce812', '#1248e8'],
  });

  const rotate = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  
  const borderRadius = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [4, 100],
  });
  const size = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [100, 200],
  });
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.headerText}>Basic Animation Demo</Text>
      <View style={styles.demoContainer}>
        <View style={styles.FadeInContainer}>
          <Text style={styles.headerFadeText}>Fade In & Fade Out Demo</Text>
          <Animated.View
            style={[
              styles.boxStyle,
              {
                backgroundColor,
                transform: [{ rotate }],
                borderRadius,
                width: size,
                height: size
              },
            ]}
          >
            <Text style={styles.boxText}>Interpolate Me!</Text>
          </Animated.View>
          <View style={styles.btncontainer}>
            <Button
              title="Start Animation Here"
              onPress={handleStartAnimation}
            />
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    padding: 10,
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  item: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  itemText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  demoContainer: {
    alignItems: 'center',
    marginBottom: 20,
    width: '100%',
  },
  FadeInContainer: {
    alignItems: 'center',
    marginTop: 10,
    padding: 10,
    width: '100%',
    borderColor: '#8a5959ff',
    borderWidth: 2,
    borderRadius: 5,
  },
  headerFadeText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  btncontainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 10,
  },
  boxStyle: {
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
    elevation: 5,
  },
  boxText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default InterpolateAnimation;
