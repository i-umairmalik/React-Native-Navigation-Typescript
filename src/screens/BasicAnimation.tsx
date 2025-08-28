import React, { useRef } from 'react';
import { Animated, Button, Easing, StyleSheet, Text, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

const BasicAnimationDemo = () => {
  const fadeAnimation = useRef(new Animated.Value(0)).current;
  const tanslateAnimation = useRef(new Animated.Value(0)).current;
  const ScaleAnimation = useRef(new Animated.Value(1)).current;
  const RotateAnimation = useRef(new Animated.Value(0)).current;
  const SpringAnimation = useRef(new Animated.Value(0)).current;
  const  BounceAnimation = useRef(new Animated.Value(0)).current;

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

  const handleTranslate = () => {
    Animated.timing(tanslateAnimation, {
      toValue: 100,
      duration: 1000,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      useNativeDriver: true,
    }).start();
  };

  const handleScale = () => {
    Animated.sequence([
      Animated.timing(ScaleAnimation, {
        toValue: 2,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(ScaleAnimation, {
        toValue: 2.5,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(ScaleAnimation, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleRotate = () => {
    Animated.timing(RotateAnimation, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start(() => {
      RotateAnimation.setValue(0);
    });
  };

  const handleSpring = () => {
    Animated.spring(SpringAnimation, {
      toValue: 100,
      friction: 5,
      tension: 40,
      useNativeDriver: true
    }).start(() => {
      SpringAnimation.setValue(0)
    })
  }
  const handleBounce = () => {
    Animated.sequence([
      Animated.spring(BounceAnimation, {toValue: -20, useNativeDriver: true}),
      Animated.spring(BounceAnimation, {toValue: 0, useNativeDriver: true}),
    ]).start()
  }

  const spin = RotateAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });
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
          />
          <View style={styles.btncontainer}>
            <Button title="FadeIn" onPress={handleFadeIn} />
            <Button title="FadeOut" onPress={handleFadeOut} />
          </View>
        </View>

        {/* Translate Animation Demo*/}
        <View style={styles.FadeInContainer}>
          <Text style={styles.headerFadeText}>Translate Demo</Text>
          <Animated.View
            style={[
              styles.boxStyle,
              styles.translateBox,
              {
                transform: [
                  {
                    translateX: tanslateAnimation,
                  },
                ],
              },
            ]}
          />
          <View style={styles.btncontainer}>
            <Button title="Translate" onPress={handleTranslate} />
            {/* <Button title="FadeOut" onPress={handleFadeOut} /> */}
          </View>
        </View>

        {/* Scale Animation Demo*/}
        <View style={styles.FadeInContainer}>
          <Text style={styles.headerFadeText}>Scale Demo</Text>
          <Animated.View
            style={[
              styles.boxStyle,
              styles.scaleBox,
              {
                transform: [
                  {
                    scale: ScaleAnimation,
                  },
                ],
              },
            ]}
          />
          <View style={styles.btncontainer}>
            <Button title="Scale" onPress={handleScale} />
            {/* <Button title="FadeOut" onPress={handleFadeOut} /> */}
          </View>
        </View>
        {/* Rotate Animation Demo*/}
        <View style={styles.FadeInContainer}>
          <Text style={styles.headerFadeText}>Rotate Demo</Text>
          <Animated.View
            style={[
              styles.boxStyle,
              styles.scaleBox,
              {
                transform: [
                  {
                    rotate: spin,
                  },
                ],
              },
            ]}
          />
          <View style={styles.btncontainer}>
            <Button title="Rotate" onPress={handleRotate} />
            {/* <Button title="FadeOut" onPress={handleFadeOut} /> */}
          </View>
        </View>
        {/* Sprint Animation Demo*/}
        <View style={styles.FadeInContainer}>
          <Text style={styles.headerFadeText}>Sprint Demo</Text>
          <Animated.View
            style={[
              styles.boxStyle,
              styles.springBox,
              {
                transform: [
                  {
                    translateX: SpringAnimation,
                  },
                ],
              },
            ]}
          />
          <View style={styles.btncontainer}>
            <Button title="Sprint" onPress={handleSpring} />
            {/* <Button title="FadeOut" onPress={handleFadeOut} /> */}
          </View>
        </View>

         {/* Bounce Animation Demo*/}
        <View style={styles.FadeInContainer}>
          <Text style={styles.headerFadeText}>Bounce Demo</Text>
          <Animated.View
            style={[
              styles.boxStyle,
              styles.BounceBox,
              {
                transform: [
                  {
                    translateY: BounceAnimation,
                  },
                ],
              },
            ]}
          />
          <View style={styles.btncontainer}>
            <Button title="Bounce" onPress={handleBounce} />
            {/* <Button title="FadeOut" onPress={handleFadeOut} /> */}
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
    borderRadius: 5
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
  translateBox: {
    backgroundColor: '#e6ef44ff',
  },
  scaleBox: {
    backgroundColor: '#1ba95dff',
  },
  springBox: {
    backgroundColor: '#e11678ff',
  },
  BounceBox: {
    backgroundColor: '#b42a2aff',
  },
});

export default BasicAnimationDemo;
