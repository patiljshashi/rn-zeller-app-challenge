import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import COLORS from '@/theme/colors';
import { formatLabel } from '@/utils/utils';

type Props = {
  values: string[];
  selected: string;
  onChange: (val: string) => void;
};

const SegmentControl: React.FC<Props> = ({ values, selected, onChange }) => {
  return (
    <View style={styles.container}>
      {values.map((val, idx) => {
        const label = formatLabel(val);
        return (
          <TouchableOpacity
            key={val}
            style={[
              styles.button,
              selected.toLowerCase() === val.toLowerCase() &&
                styles.buttonActive,
              idx === 0 ? styles.left : styles.right,
            ]}
            onPress={() => onChange(val)}
          >
            <Text
              style={[
                styles.text,
                selected.toLowerCase() === val.toLowerCase() &&
                  styles.textActive,
              ]}
            >
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginVertical: 12,
    overflow: 'hidden',
    backgroundColor: COLORS.grayLight,
    borderRadius: 25,
  },
  button: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: COLORS.grayLight,
  },
  buttonActive: {
    backgroundColor: COLORS.lightBlue,
    borderColor: COLORS.blue,
    borderWidth: 1,
  },
  text: {
    color: COLORS.grayDark,
    fontWeight: '500',
  },
  textActive: {
    color: COLORS.blue,
    fontWeight: '600',
  },
  left: {
    borderRadius: 25,
  },
  right: {
    borderRadius: 25,
  },
});

export default SegmentControl;
