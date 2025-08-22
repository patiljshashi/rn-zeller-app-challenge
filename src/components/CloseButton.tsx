import React from 'react';
import { Image, StyleSheet, TouchableOpacity } from 'react-native';

type CloseButtonProps = {
    onPress: () => void;
  };

const CloseButton = ({ onPress }: CloseButtonProps) => {
  return (
    <TouchableOpacity testID="close-button" onPress={onPress}>
      <Image
        source={require('../assets/images/close.png')}
        style={styles.closeIcon}
        resizeMode="contain"
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  closeIcon: {
    width: 40,
    height: 40,
  },
});

export default CloseButton;
