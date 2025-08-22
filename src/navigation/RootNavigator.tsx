import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Customer } from '@/db/sqlite';
import AddUserScreen from '@/screens/AddUserScreen';
import EditUserScreen from '@/screens/EditUserScreen';
import CustomersScreen from '@/screens/CustomersScreen';

export type RootStackParamList = {
  CustomersList: undefined;
  AddUser: undefined;
  EditUser: { customer: Customer };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="CustomersList"
        component={CustomersScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="AddUser"
        component={AddUserScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="EditUser"
        component={EditUserScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default RootNavigator;
