
import React, { useState, useContext } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CustomText from '@/components/CustomText';
import CustomTextInput from '@/components/CustomTextInput';
import SegmentControl from '@/components/SegmentControl';
import FONT_SIZES from '@/constants/fontSizes';
import STRINGS from '@/constants/strings';
import { CustomersContext } from '@/context/UsersContext';
import { Customer } from '@/db/sqlite';
import { RootStackParamList } from '@/navigation/RootNavigator';
import COLORS from '@/theme/colors';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import CloseButton from '@/components/CloseButton';
type Props = NativeStackScreenProps<RootStackParamList, 'EditUser'>;

const EditUserScreen: React.FC<Props> = ({ route, navigation }) => {
  const { customer } = route.params;
  const { updateCustomer, deleteCustomer } = useContext(CustomersContext);

  const [name, setName] = useState(customer.name);
  const [email, setEmail] = useState(customer.email);
  const [role, setRole] = useState<'Admin' | 'Manager'>(customer.role);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!name.trim() || !email.trim()) {
      Alert.alert(STRINGS.validation, STRINGS.validatioMsg);
      return;
    }

    setLoading(true);
    try {
      const updatedCustomer: Customer = { ...customer, name, email, role };
      await updateCustomer(updatedCustomer);
      navigation.goBack();
    } catch (err) {
      console.error(err);
      Alert.alert(STRINGS.error, STRINGS.errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoBack = () => {
    navigation.goBack();
  };

  const handleDelete = () => {
    Alert.alert(STRINGS.delete, STRINGS.deleteUser, [
      { text: STRINGS.cancel },
      {
        text: STRINGS.delete,
        style: 'destructive',
        onPress: async () => {
          deleteCustomer(customer.id);
          handleGoBack();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <CloseButton onPress={() => handleGoBack()}/>
          <CustomText variant="title" weight="bold">
            {STRINGS.edit}
          </CustomText>
          <View style={styles.titleWidth} />
        </View>

        <CustomText variant="body" weight="bold" style={styles.label}>
          {STRINGS.fullName}
        </CustomText>
        <CustomTextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
        />

        <CustomText variant="body" weight="bold" style={styles.label}>
          {STRINGS.email}
        </CustomText>
        <CustomTextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <CustomText variant="body" weight="bold" style={styles.label}>
          {STRINGS.role}
        </CustomText>
        <SegmentControl
          values={['Admin', 'Manager']}
          selected={role}
          onChange={(val) => setRole(val as 'Admin' | 'Manager')}
        />

        <TouchableOpacity onPress={handleSave} disabled={loading}>
          <CustomText
            variant="body"
            color={COLORS.blue}
            style={styles.saveButton}
          >
            {loading ? STRINGS.save : STRINGS.saveChanges}
          </CustomText>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleDelete}>
          <CustomText
            variant="body"
            color={COLORS.error}
            style={styles.deleteButton}
          >
            {STRINGS.delete}
          </CustomText>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default EditUserScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  container: { flex: 1, padding: 16, backgroundColor: COLORS.white },

  label: {
    marginTop: 16,
    fontSize: FONT_SIZES.sm,
    color: COLORS.black,
  },

  titleWidth: {
    width: 24,
  },
  input: {
    borderBottomWidth: 1,
    borderColor: COLORS.input,
    paddingVertical: 8,
    fontSize: FONT_SIZES.md,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },

  saveButton: {
    marginTop: 24,
    textAlign: 'center',
  },
  deleteButton: {
    marginTop: 16,
    textAlign: 'center',
  },
});
