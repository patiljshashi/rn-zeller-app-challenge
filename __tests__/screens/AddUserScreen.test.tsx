import React from 'react';
import { Alert } from 'react-native';
import STRINGS from '@/constants/strings';
import { CustomersContext } from '@/context/UsersContext';
import AddUserScreen from '@/screens/AddUserScreen';
import { render, fireEvent, waitFor } from '@testing-library/react-native';

const mockGoBack = jest.fn();
const mockAddCustomer = jest.fn();

const navigation = { goBack: mockGoBack } as any;

// Mock customers.ts to prevent real database calls
jest.mock('../../src/db/sqlite', () => ({
    getAllCustomersFromDB: jest.fn().mockResolvedValue([]),
    addCustomerToDB: jest.fn().mockResolvedValue(undefined),
    updateCustomerInDB: jest.fn().mockResolvedValue(undefined),
    deleteCustomerFromDB: jest.fn().mockResolvedValue(undefined),
  }));
  
const mockContextValue = {
    addCustomer: mockAddCustomer,
  };
  
  const renderScreen = () =>
    render(
      <CustomersContext.Provider value={mockContextValue as any}>
        <AddUserScreen navigation={navigation} route={{} as any} />
      </CustomersContext.Provider>
    );

describe('AddUserScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders all input fields and buttons', () => {
    const { getByPlaceholderText, getByText } = renderScreen();
    expect(getByPlaceholderText(STRINGS.firstName)).toBeTruthy();
    expect(getByPlaceholderText(STRINGS.lastName)).toBeTruthy();
    expect(getByPlaceholderText(STRINGS.email)).toBeTruthy();
    expect(getByText(STRINGS.createUser)).toBeTruthy();
    expect(getByText(STRINGS.userRole)).toBeTruthy();
  });

  it('shows alert if fields are empty on create', () => {
    const { getByText } = renderScreen();
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    fireEvent.press(getByText(STRINGS.createUser));
    expect(alertSpy).toHaveBeenCalled();
    alertSpy.mockRestore();
  });

  it('calls addCustomer and goBack on valid input', async () => {
    const { getByPlaceholderText, getByText } = renderScreen();
    fireEvent.changeText(getByPlaceholderText(STRINGS.firstName), 'John');
    fireEvent.changeText(getByPlaceholderText(STRINGS.lastName), 'Doe');
    fireEvent.changeText(getByPlaceholderText(STRINGS.email), 'john@doe.com');
    fireEvent.press(getByText(STRINGS.createUser));
    await waitFor(() => {
      expect(mockAddCustomer).toHaveBeenCalledWith(
        expect.objectContaining({
          name: 'John Doe',
          email: 'john@doe.com',
          role: 'Admin',
        })
      );
      expect(mockGoBack).toHaveBeenCalled();
    });
  });

  it('changes role when segment control is pressed', () => {
    const { getByText, getByPlaceholderText } = renderScreen();
    fireEvent.press(getByText('Manager'));
    fireEvent.changeText(getByPlaceholderText(STRINGS.firstName), 'Jane');
    fireEvent.changeText(getByPlaceholderText(STRINGS.lastName), 'Smith');
    fireEvent.changeText(getByPlaceholderText(STRINGS.email), 'jane@smith.com');
    fireEvent.press(getByText(STRINGS.createUser));
    expect(mockAddCustomer).toHaveBeenCalledWith(
      expect.objectContaining({ role: 'Manager' })
    );
  });

  it('calls navigation.goBack when close button is pressed', () => {
    const { getByTestId } = renderScreen();
    fireEvent.press(getByTestId('close-button'));
    expect(mockGoBack).toHaveBeenCalled();
  });
});