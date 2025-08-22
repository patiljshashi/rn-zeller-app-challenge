
import React, { useState, useContext } from 'react';
import { View, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomText from '@/components/CustomText';
import CustomTextInput from '@/components/CustomTextInput';
import SegmentControl from '@/components/SegmentControl';
import FONT_SIZES from '@/constants/fontSizes';
import STRINGS from '@/constants/strings';
import { CustomersContext } from '@/context/UsersContext';
import { RootStackParamList } from '@/navigation/RootNavigator';
import COLORS from '@/theme/colors';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import CloseButton from '@/components/CloseButton';


type Props = NativeStackScreenProps<RootStackParamList, 'AddUser'>;

const AddUserScreen: React.FC<Props> = ({ navigation }) => {
  const { addCustomer } = useContext(CustomersContext);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'Admin' | 'Manager'>('Admin');

  const handleGoBack = () => {
    navigation.goBack();
  };

  const handleCreate = async () => {
    if (!firstName.trim() || !lastName.trim() || !email.trim()) {
      return Alert.alert('Please fill all fields');
    }

    
    await addCustomer({
      id: Date.now().toString(),
      name: `${firstName} ${lastName}`,
      email,
      role,
    });

    handleGoBack();
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
           <CloseButton onPress={() => handleGoBack()} />
          <CustomText style={styles.title}>{STRINGS.newUser}</CustomText>
          <View style={styles.titleWidth} />
        </View>

        <CustomTextInput
          value={firstName}
          onChangeText={setFirstName}
          placeholder={STRINGS.firstName}
        />

        <CustomTextInput
          value={lastName}
          onChangeText={setLastName}
          placeholder={STRINGS.lastName}
        />

        <CustomTextInput
          value={email}
          onChangeText={setEmail}
          placeholder={STRINGS.email}
          keyboardType="email-address"
        />

        {/* Role Selector */}
        <CustomText style={styles.roleLabel}>{STRINGS.userRole}</CustomText>
        <SegmentControl
          values={['Admin', 'Manager']}
          selected={role}
          onChange={(val) => setRole(val as 'Admin' | 'Manager')}
        />

        {/* Create Button */}
        <TouchableOpacity style={styles.createBtn} onPress={handleCreate}>
          <CustomText style={styles.createText}>
            {STRINGS.createUser}
          </CustomText>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default AddUserScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  container: { flex: 1, backgroundColor: COLORS.white, padding: 20 },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  blue: { fontSize: FONT_SIZES['2xl'], color: COLORS.blue },
  title: { fontSize: FONT_SIZES.xl, fontWeight: 'bold', color: COLORS.black },
  titleWidth: {
    width: 24,
  },

  roleLabel: { marginBottom: 8, fontWeight: '600', fontSize: FONT_SIZES.md, color: COLORS.black },
  createBtn: {
    backgroundColor: COLORS.blue,
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 'auto',
  },
  createText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
  },
});
