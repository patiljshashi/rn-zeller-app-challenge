import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { Customer, addCustomerToDB, getAllCustomersFromDB, updateCustomerInDB, deleteCustomerFromDB } from '@/db/sqlite';
import { client } from '@/graphql/client';
import { LIST_ZELLER_CUSTOMERS } from '@/graphql/queries';

export type CustomersContextType = {
  customers: Customer[];
  refreshing: boolean;
  addCustomer: (customer: Customer) => Promise<void>;
  updateCustomer: (customer: Customer) => Promise<void>;
  deleteCustomer: (id: string) => Promise<void>;
  refreshCustomers: () => Promise<void>;
};

export const CustomersContext = createContext<CustomersContextType>({
  customers: [],
  refreshing: false,
  addCustomer: async () => {},
  updateCustomer: async () => {},
  deleteCustomer: async () => {},
  refreshCustomers: async () => {},
});

export const CustomersProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        await fetchAndStoreUsers(); // ✅ only on init
      } catch (err) {
        console.error('Failed to initialize customers', err);
      }
    })();
  }, []);

  // Fetch from GraphQL and store in SQLite
  const fetchAndStoreUsers = async () => {
    try {
      const { data } = await client.query({
        query: LIST_ZELLER_CUSTOMERS,
        fetchPolicy: 'network-only',
      });

      const fetchedCustomers: Customer[] = data?.listZellerCustomers?.items ?? [];

      for (const customer of fetchedCustomers) {
        await addCustomerToDB(customer); // insert or replace
      }

      const all = await getAllCustomersFromDB();
      setCustomers(all);
    } catch (err) {
      console.error("GraphQL fetch failed, falling back to DB:", err);
      const all = await getAllCustomersFromDB();
      setCustomers(all);
    }
  };
  
  const addCustomer = async (customer: Customer) => {
    await addCustomerToDB(customer);
    setCustomers(prev => [...prev, customer]);
  };

  const updateCustomer = async (customer: Customer) => {
    await updateCustomerInDB(customer);
    setCustomers(prev => prev.map(c => (c.id === customer.id ? customer : c)));
  };

  const deleteCustomer = async (id: string) => {
    await deleteCustomerFromDB(id);
    setCustomers(prev => prev.filter(c => c.id !== id));
  };

  // ✅ On pull-to-refresh, re-fetch from API and sync SQLite
  const refreshCustomers = async () => {
    setRefreshing(true);
    await fetchAndStoreUsers();
    setRefreshing(false);
  };

  return (
    <CustomersContext.Provider
      value={{ customers, refreshing, addCustomer, updateCustomer, deleteCustomer, refreshCustomers }}
    >
      {children}
    </CustomersContext.Provider>
  );
};
