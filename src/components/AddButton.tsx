import React from 'react';
import { Image, StyleSheet, TouchableOpacity } from 'react-native';

import COLORS from '@/theme/colors';

type AddButtonProps = {
  onPress: () => void;
};

const AddButton = ({ onPress }: AddButtonProps) => {
  return (
    <TouchableOpacity style={styles.fab} onPress={onPress}>
      <Image
        source={require('../assets/images/plus.png')}
        style={styles.addIcon}
        resizeMode="contain"
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    backgroundColor: COLORS.blue,
    borderRadius: 10,
    width: 56,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: COLORS.black,
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  addIcon: {
    width: 40,
    height: 40,
  },
});

export default AddButton;
