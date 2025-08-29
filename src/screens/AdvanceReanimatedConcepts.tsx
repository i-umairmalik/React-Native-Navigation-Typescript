import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDecay,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

const AdvanceReanimatedConcepts = () => {
  const translateX = useSharedValue(0);
  const rotation = useSharedValue(0);
  const scale = useSharedValue(1);

  const boxStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateX: translateX.value,
        },
        {
          scale: scale.value,
        },
        {
          rotate: `${rotation.value}deg`,
        },
      ],
    };
  });
  // timing animation
  const handleTimingAnimation = () => {
    translateX.value = withTiming(150, {
      duration: 1500,
      easing: Easing.out(Easing.exp),
    });
  };
  //   spring Animation
  const handleSpringAnimation = () => {
    scale.value = withSpring(1.5, {
      damping: 10,
      stiffness: 100,
    });
  };
  //   deacy animation
  const handleDecayAnimation = () => {
    translateX.value = withDecay({
      velocity: 200,
      deceleration: 0.998,
      clamp: [-300, 300],
      velocityFactor: 1,
      rubberBandEffect: true,
      rubberBandFactor: 0.6,
      //   reduceMotion: ReduceMotion.System,
    });
  };
  //   sequence animation
  const handleSequenceAnimation = () => {
    rotation.value = withSequence(
      withTiming(360, { duration: 1000 }),
      withTiming(0, { duration: 1000 }),
    );
  };

  const handleRepeatAnimation = () => {
    scale.value = 
    withRepeat(
      withTiming(1.5, { duration: 300 }),
      6,
      true,
      
    )
  
  };

  const handleDelayAnimation = () => {
    translateX.value = withDelay(1000, withSpring(200));
  };

  //   reset the animation
  const handleResetAnimation = () => {
    translateX.value = withTiming(0);
    scale.value = withTiming(1);
    rotation.value = withTiming(0);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>AdvanceReanimatedConcepts Demo</Text>
      <Animated.View style={[styles.box, boxStyle]}>
        <Animated.Text style={[styles.boxText]}>Animated Box</Animated.Text>
      </Animated.View>

      <View style={styles.btnContainer}>
        <Pressable style={styles.btn} onPress={handleTimingAnimation}>
          <Text style={styles.btnText}>Timing</Text>
        </Pressable>
        <Pressable style={styles.btn} onPress={handleSpringAnimation}>
          <Text style={styles.btnText}>Spring</Text>
        </Pressable>
        <Pressable style={styles.btn} onPress={handleDecayAnimation}>
          <Text style={styles.btnText}>Decay</Text>
        </Pressable>
        <Pressable style={styles.btn} onPress={handleSequenceAnimation}>
          <Text style={styles.btnText}>Sequence</Text>
        </Pressable>
        <Pressable style={styles.btn} onPress={handleRepeatAnimation}>
          <Text style={styles.btnText}>Repeat</Text>
        </Pressable>
        <Pressable style={styles.btn} onPress={handleDelayAnimation}>
          <Text style={styles.btnText}>Delay</Text>
        </Pressable>
        <Pressable style={styles.btn} onPress={handleResetAnimation}>
          <Text style={styles.btnText}>Reset</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: '#f0f0f0',
  },
  header: {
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
  box: {
    width: 150,
    height: 150,
    backgroundColor: '#1d31e4',
    justifyContent: 'center',
    alignItems: 'center',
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
});

export default AdvanceReanimatedConcepts;
