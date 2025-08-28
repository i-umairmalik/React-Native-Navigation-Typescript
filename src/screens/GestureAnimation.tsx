import React, { useRef } from 'react';
import {
  Animated,
  Button,
  PanResponder,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

const GestureAnimation: React.FC = () => {
  const pan = useRef(new Animated.ValueXY()).current;
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: Animated.event(
        [
          null,
          {
            dx: pan.x,
            dy: pan.y,
          },
        ],
        {
          useNativeDriver: false,
        },
      ),
      onPanResponderRelease: () => {
        Animated.spring(
            pan, {
                toValue: {x:0, y: 0},
                useNativeDriver: false
            }
        ).start()
      }
    }),
  ).current;


  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.headerText}>Gesture Animation Demo</Text>
      <Text style={styles.headerFadeText}>Drag The Box</Text>
      <Animated.View style={[styles.boxStyle, pan.getLayout()]}
      {...panResponder.panHandlers}
      >
        <Text style={styles.boxText}>Drag Me!</Text>
      </Animated.View>
      
      {/* <View style={styles.btncontainer}>
        <Button
          title="Move Rotate And Change Color"
          onPress={handleGestureAnimation}
        />
      </View> */}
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
    backgroundColor: '#23ba15ff',
  },
  boxText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});

export default GestureAnimation;
