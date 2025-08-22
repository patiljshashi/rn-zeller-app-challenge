import SQLite, { SQLiteDatabase } from 'react-native-sqlite-storage';

SQLite.DEBUG(true);
SQLite.enablePromise(true);

export type Customer = {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Manager';
};

let db: SQLiteDatabase | null = null;

// Ensure DB is open and table exists
const getDB = async (): Promise<SQLiteDatabase> => {
  if (db) return db;
  db = await SQLite.openDatabase({ name: 'zeller.db', location: 'default' });
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS customers (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      role TEXT NOT NULL
    );
  `);
  console.log('SQLite DB initialized');
  return db;
};

// Fetch all customers
export const getAllCustomersFromDB = async (): Promise<Customer[]> => {
  try {
    const database = await getDB();
    const [results] = await database.executeSql('SELECT * FROM customers');
    const customers: Customer[] = [];
    for (let i = 0; i < results.rows.length; i++) {
      customers.push(results.rows.item(i));
    }
    return customers;
  } catch (err) {
    console.error('Failed to fetch customers', err);
    return [];
  }
};

// Add a customer
export const addCustomerToDB = async (customer: Customer): Promise<void> => {
  const database = await getDB();
  await database.executeSql(
    'INSERT OR REPLACE INTO customers (id, name, email, role) VALUES (?, ?, ?, ?)',
    [customer.id, customer.name, customer.email, customer.role],
  );
};

// Update a customer
export const updateCustomerInDB = async (customer: Customer): Promise<void> => {
  const database = await getDB();
  await database.executeSql(
    'UPDATE customers SET name = ?, email = ?, role = ? WHERE id = ?',
    [customer.name, customer.email, customer.role, customer.id],
  );
};

// Delete a customer
export const deleteCustomerFromDB = async (id: string): Promise<void> => {
  const database = await getDB();
  await database.executeSql('DELETE FROM customers WHERE id = ?', [id]);
};
