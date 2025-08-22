import React from 'react';
import { render, fireEvent, waitFor, act } from '@testing-library/react-native';
import { useQuery } from '@apollo/client';
import STRINGS from '@/constants/strings';
import { CustomersContext } from '@/context/UsersContext';
import CustomersScreen from '@/screens/CustomersScreen';

// Mock navigation
const mockNavigate = jest.fn();
const navigation = { navigate: mockNavigate } as any;

// Mock react-native
jest.mock('react-native', () => {
  const ReactNative = jest.requireActual('react-native');
  const ReactModule = jest.requireActual('react'); // Use a different name
  ReactNative.RefreshControl = jest.fn((props) => {
    return ReactModule.createElement(ReactNative.View, null, props.children);
  });
  return ReactNative;
});

// Mock @apollo/client
jest.mock('@apollo/client', () => ({
  ...jest.requireActual('@apollo/client'),
  useQuery: jest.fn(),
}));

// Mock formatLabel utility
jest.mock('../../src/utils/utils', () => ({
  formatLabel: (val: string) => `Label: ${val}`,
}));

const mockCustomers = [
  { id: '1', name: 'Alice', role: 'Admin' },
  { id: '2', name: 'Bob', role: 'Manager' },
  { id: '3', name: 'Charlie', role: 'Admin' },
];

const mockContextValue = {
  customers: mockCustomers,
  refreshing: false,
  refreshCustomers: jest.fn().mockResolvedValue(undefined),
};

describe('CustomersScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useQuery as jest.Mock).mockReturnValue({ loading: false });
  });

  it('renders customer list grouped by first letter', () => {
    const { getByText } = render(
      <CustomersContext.Provider value={mockContextValue as any}>
        <CustomersScreen navigation={navigation} route={{} as any} />
      </CustomersContext.Provider>
    );
    expect(getByText('Alice')).toBeTruthy();
    expect(getByText('Bob')).toBeTruthy();
    expect(getByText('Charlie')).toBeTruthy();
  });

  it('filters customers by search text', async () => {
    const { getByPlaceholderText, queryByText } = render(
      <CustomersContext.Provider value={mockContextValue as any}>
        <CustomersScreen navigation={navigation} route={{} as any} />
      </CustomersContext.Provider>
    );
    await act(async () => {
      fireEvent.changeText(getByPlaceholderText(STRINGS.searchByName), 'bob');
    });
    await waitFor(() => {
      expect(queryByText('Bob')).toBeTruthy();
      expect(queryByText('Alice')).toBeNull();
      expect(queryByText('Charlie')).toBeNull();
    });
  });

  it('shows loading indicator when loading', () => {
    (useQuery as jest.Mock).mockReturnValue({ loading: true });
    const { getByTestId } = render(
      <CustomersContext.Provider value={{ ...mockContextValue, refreshing: false } as any}>
        <CustomersScreen navigation={navigation} route={{} as any} />
      </CustomersContext.Provider>
    );
    expect(getByTestId('ActivityIndicator')).toBeTruthy();
  });

  it('navigates to AddUser when FAB is pressed', async () => {
    const { getByText } = render(
      <CustomersContext.Provider value={mockContextValue as any}>
        <CustomersScreen navigation={navigation} route={{} as any} />
      </CustomersContext.Provider>
    );
    await act(async () => {
      fireEvent.press(getByText('+'));
    });
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('AddUser');
    });
  });

  it('navigates to EditUser when customer is pressed', async () => {
    const { getByText } = render(
      <CustomersContext.Provider value={mockContextValue as any}>
        <CustomersScreen navigation={navigation} route={{} as any} />
      </CustomersContext.Provider>
    );
    await act(async () => {
      fireEvent.press(getByText('Alice'));
    });
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('EditUser', {
        customer: mockCustomers[0],
      });
    });
  });

  it('shows empty message if no customers', () => {
    const emptyContext = { ...mockContextValue, customers: [] };
    const { getByText } = render(
      <CustomersContext.Provider value={emptyContext as any}>
        <CustomersScreen navigation={navigation} route={{} as any} />
      </CustomersContext.Provider>
    );
    expect(getByText(STRINGS.noUsers)).toBeTruthy();
  });
});