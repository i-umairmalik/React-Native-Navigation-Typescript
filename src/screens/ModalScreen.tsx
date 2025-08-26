import React, { useState } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const ModalScreen = () => {
  const [shwoModal, setShowModal] = useState(false);
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Modal Component</Text>
      <TouchableOpacity
        onPress={() => setShowModal(!shwoModal)}
        style={styles.btn}
      >
        <Text style={styles.btnText}>Show Modal</Text>
      </TouchableOpacity>

      <Modal
      animationType='slide'
      visible={shwoModal}
      onRequestClose={() => setShowModal(false)}
      transparent={true}
      >
        <View style={styles.centerView}>
          <View style={styles.modalView}>
            <Text>Modal Component</Text>
            <TouchableOpacity
              onPress={() => setShowModal(!shwoModal)}
              style={styles.btn}
            >
              <Text style={styles.btnText}>Close Modal</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  header: {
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
    marginTop: 20,
  },
  btnText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  centerView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgb(0,0,0,0.5)',
  },
  modalView: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: " #000",
    shadowOffset: {
        width: 0,
        height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5
  },
});
export default ModalScreen;
