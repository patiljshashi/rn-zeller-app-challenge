

import React, { useContext, useState, useEffect } from 'react';
import {
  View,
  SectionList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery } from '@apollo/client';
import CustomTextInput from '@/components/CustomTextInput';
import CustomText from '@/components/CustomText';
import SegmentControl from '@/components/SegmentControl';
import { formatLabel } from '@/utils/utils';
import COLORS from '@/theme/colors';
import STRINGS from '@/constants/strings';
import FONT_SIZES from '@/constants/fontSizes';
import { RootStackParamList } from '@/navigation/RootNavigator';
import { LIST_ZELLER_CUSTOMERS } from '@/graphql/queries';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CustomersContext } from '@/context/UsersContext';
import AddButton from '@/components/AddButton';

type Props = NativeStackScreenProps<RootStackParamList, 'CustomersList'>;

const ROLES = ['All', 'Admin', 'Manager'];

const CustomersScreen: React.FC<Props> = ({ navigation }) => {
  const { loading } = useQuery(LIST_ZELLER_CUSTOMERS);
  const { customers, refreshing, refreshCustomers } =
    useContext(CustomersContext);
  const [selectedRole, setSelectedRole] = useState<'All' | 'Admin' | 'Manager'>(
    'All',
  );
  const [searchText, setSearchText] = useState('');
  const [filteredCustomers, setFilteredCustomers] = useState<any[]>([]);

  // Group customers by first letter of name
  const groupCustomers = (list: any[]) => {
    const grouped: { [key: string]: any[] } = {};
    list.forEach((c) => {
      const firstLetter = c.name.charAt(0).toUpperCase();
      if (!grouped[firstLetter]) {
        grouped[firstLetter] = [];
      }
      grouped[firstLetter].push(c);
    });

    return Object.keys(grouped)
      .sort()
      .map((letter) => ({
        title: letter,
        data: grouped[letter],
      }));
  };

  useEffect(() => {
    let list = customers;

    // 🔎 Apply search filter
    if (searchText) {
      list = list.filter((c: any) =>
        c.name.toLowerCase().includes(searchText.toLowerCase()),
      );
    }

    // 🧑‍💼 Apply role filter
    if (selectedRole !== 'All') {
      list = list.filter(
        (c: any) => c.role?.toLowerCase() === selectedRole.toLowerCase(),
      );
    }

    setFilteredCustomers(groupCustomers(list));
  }, [searchText, customers, selectedRole]);

  if (loading && !refreshing) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator testID='ActivityIndicator' size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        {/* Header */}
        <CustomText style={styles.header}>{STRINGS.userListTitle}</CustomText>

        {/* Search Bar */}
        <CustomTextInput
          style={styles.searchInput}
          value={searchText}
          onChangeText={setSearchText}
          placeholder={STRINGS.searchByName}
        />

        {/* Role Selector */}
        <SegmentControl
          values={ROLES}
          selected={selectedRole}
          onChange={(val) =>
            setSelectedRole(val as 'All' | 'Admin' | 'Manager')
          }
        />

        {/* Customer List */}
        <SectionList
          sections={filteredCustomers}
          keyExtractor={(item, index) => item.id + index}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.item}
              onPress={() =>
                navigation.navigate('EditUser', { customer: item })
              }
            >
              <View style={styles.avatar}>
                <CustomText style={styles.avatarText}>
                  {item.name.charAt(0)}
                </CustomText>
              </View>

              <View style={styles.itemLeft}>
                <CustomText style={styles.name}>{item.name}</CustomText>
              </View>

              {/* Role on right */}
              <CustomText style={styles.role}>
                {formatLabel(item.role)}
              </CustomText>
            </TouchableOpacity>
          )}
          renderSectionHeader={({ section: { title } }) => (
            <CustomText style={styles.sectionHeader}>{title}</CustomText>
          )}
          ListEmptyComponent={
            <CustomText>{STRINGS.noUsers}</CustomText>
          }
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={refreshCustomers}
            />
          }
          showsVerticalScrollIndicator={false}
        />

        {/* Floating Add Button */}
        <AddButton onPress={() => navigation.navigate('AddUser')} />
      </View>
    </SafeAreaView>
  );
};

export default CustomersScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  container: { flex: 1, padding: 16, backgroundColor: COLORS.white },
  header: { fontSize: FONT_SIZES['2xl'], fontWeight: '700', marginBottom: 16, color: COLORS.black },
  searchInput: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: FONT_SIZES.md,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.grayLight,
  },
  sectionHeader: {
    padding: 8,
    fontWeight: '600',
    fontSize: FONT_SIZES.md,
    backgroundColor: COLORS.white,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grayLight,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.lightBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: FONT_SIZES.md,
  },
  itemLeft: {
    flex: 1,
    flexDirection: 'column',
  },
  name: { fontSize: FONT_SIZES.md, fontWeight: '500', color: COLORS.black },
  role: { fontSize: FONT_SIZES.sm, fontWeight: '500', marginLeft: 8 , color: COLORS.black},
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    backgroundColor: COLORS.blue,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 10,
    elevation: 3,
  },
  fabText: { color: COLORS.white, fontWeight: 'bold', fontSize: FONT_SIZES.md },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
