// App.tsx
import 'react-native-get-random-values'; 
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { ApolloProvider } from '@apollo/client';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { CustomersProvider } from '@/context/UsersContext';
import { client } from '@/graphql/client';
import RootNavigator from '@/navigation/RootNavigator';


const App = () => {
  return (
    <SafeAreaProvider>
      <ApolloProvider client={client}>
        <CustomersProvider>
          <NavigationContainer>
            <RootNavigator />
          </NavigationContainer>
        </CustomersProvider>
      </ApolloProvider>
    </SafeAreaProvider>
  );
};

export default App;
