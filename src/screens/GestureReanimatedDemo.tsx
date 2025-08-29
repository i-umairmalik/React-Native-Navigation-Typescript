import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  GestureHandlerRootView,
  GestureDetector,
  Gesture,
} from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

const GestureReanimatedDemo = () => {
  const offset = useSharedValue({ x: 0, y: 0 });
  const start = useSharedValue({ x: 0, y: 0 });
  const popupPosition = useSharedValue({ x: 0, y: 0 });
  const popupAlpha = useSharedValue(0);
  const animatedStyles = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: offset.value.x },
        { translateY: offset.value.y },
      ],
    };
  });

  const animatedPopupStyles = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: popupPosition.value.x },
        { translateY: popupPosition.value.y },
      ],
      opacity: popupAlpha.value,
    };
  });
  const dragGesture = Gesture.Pan()
    .onStart(_e => {
      popupAlpha.value = withTiming(0);
    })
    .onUpdate(e => {
      offset.value = {
        x: e.translationX + start.value.x,
        y: e.translationY + start.value.y,
      };
    })
    .onEnd(() => {
      start.value = {
        x: offset.value.x,
        y: offset.value.y,
      };
    });
  const longPressGesture = Gesture.LongPress().onStart(_event => {
    popupPosition.value = { x: offset.value.x, y: offset.value.y };
    popupAlpha.value = withTiming(1);
  });

  const composed = Gesture.Race(dragGesture, longPressGesture);
  return (
    <GestureHandlerRootView style={styles.container}>
      <View>
        <Text style={styles.header}>GestureReanimatedDemo Demo</Text>
        <Text style={styles.subHeader}>Track the below box and release it</Text>
      </View>
      <Animated.View >
        <Popup style={animatedPopupStyles} />
        <GestureDetector gesture={composed}>
          <Component style={animatedStyles} />
        </GestureDetector>
      </Animated.View>
    </GestureHandlerRootView>
  );
};

// ---------------- Popup Component ----------------
const Popup = ({ style }: { style?: any }) => {
  return (
    <Animated.View style={[styles.popup, style]}>
      <Text style={styles.popupText}>⭐ Popup Shown!</Text>
    </Animated.View>
  );
};

// ---------------- Draggable Component ----------------
const Component = ({ style }: { style?: any }) => {
  return (
    <Animated.View style={[styles.box, style]}>
      <Text style={styles.boxText}>Hold me 👆</Text>
    </Animated.View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    alignItems: 'center',
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  subHeader: {
    fontSize: 15,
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
  box: {
    width: 150,
    height: 150,
    backgroundColor: '#323fb0ff',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 18,
    marginTop: 20,
  },
  boxText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  btnContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    flexWrap: 'wrap',
  },
  btn: {
    padding: 10,
    margin: 10,
    borderRadius: 5,
    backgroundColor: '#0ebc05',
  },
  btnText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  popup: {
    position: 'absolute',
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#222',
  },
  popupText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default GestureReanimatedDemo;
