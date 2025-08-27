import React, { useRef } from 'react';
import { Animated, Button, StyleSheet, Text, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

const BasicAnimationDemo = () => {
  const fadeAnimation = useRef(new Animated.Value(0)).current;

  const handleFadeIn = () => {
    Animated.timing(fadeAnimation, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  };
  const handleFadeOut = () => {
    Animated.timing(fadeAnimation, {
      toValue: 0,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.headerText}>Basic Animation Demo</Text>
      <View style={styles.demoContainer}>
        {/* Fade Animation Demo*/}
        <View style={styles.FadeInContainer}>
          <Text style={styles.headerFadeText}>Fade In & Fade Out Demo</Text>
          <Animated.View
            style={[
              styles.boxStyle,
              styles.fadeBox,
              { opacity: fadeAnimation },
            ]}
          ></Animated.View>
          <View style={styles.btncontainer}>
            <Button title="FadeIn" onPress={handleFadeIn} />
            <Button title="FadeOut" onPress={handleFadeOut} />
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
    padding: 10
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
    marginTop:10,
    padding: 10,
    width: '100%',
    borderColor: '#8a5959ff',
    borderWidth: 2,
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
  fadeBox: {
    backgroundColor: '#3498db',
  },
});

export default BasicAnimationDemo;
