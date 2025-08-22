import React from 'react';
import { Alert } from 'react-native';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import EditUserScreen from '@/screens/EditUserScreen';
import { CustomersContext } from '@/context/UsersContext';
import STRINGS from '@/constants/strings';

// Mocks
const mockGoBack = jest.fn();
const mockUpdateCustomer = jest.fn();
const mockDeleteCustomer = jest.fn();

const navigation = { goBack: mockGoBack } as any;

const customer = {
  id: '1',
  name: 'John Doe',
  email: 'john@doe.com',
  role: 'Admin' as 'Admin' | 'Manager',
};

const renderScreen = () =>
  render(
    <CustomersContext.Provider
      value={{
        updateCustomer: mockUpdateCustomer,
        deleteCustomer: mockDeleteCustomer,
      } as any}
    >
      <EditUserScreen
        navigation={navigation}
        route={{ params: { customer } } as any}
      />
    </CustomersContext.Provider>
  );

describe('EditUserScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders customer details correctly', () => {
    const { getByDisplayValue } = renderScreen();
    expect(getByDisplayValue('John Doe')).toBeTruthy();
    expect(getByDisplayValue('john@doe.com')).toBeTruthy();
  });

  it('updates customer and navigates back on save', async () => {
    const { getByText, getByDisplayValue } = renderScreen();

    fireEvent.changeText(getByDisplayValue('John Doe'), 'Jane Doe');
    fireEvent.press(getByText(STRINGS.saveChanges));

    await waitFor(() => {
      expect(mockUpdateCustomer).toHaveBeenCalledWith(
        expect.objectContaining({
          id: '1',
          name: 'Jane Doe',
          email: 'john@doe.com',
          role: 'Admin',
        })
      );
      expect(mockGoBack).toHaveBeenCalled();
    });
  });

  it('shows validation alert when fields are empty', () => {
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    const { getByText, getByDisplayValue } = renderScreen();

    fireEvent.changeText(getByDisplayValue('John Doe'), '');
    fireEvent.press(getByText(STRINGS.saveChanges));

    expect(alertSpy).toHaveBeenCalledWith(
      STRINGS.validation,
      STRINGS.validatioMsg
    );

    alertSpy.mockRestore();
  });

  it('calls deleteCustomer when delete is confirmed', async () => {
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation((_title, _msg, buttons) => {
      // simulate pressing "Delete"
      const deleteButton = buttons?.find((b) => b.text === STRINGS.delete);
      deleteButton?.onPress?.();
    });

    const { getByText } = renderScreen();
    fireEvent.press(getByText(STRINGS.delete));

    await waitFor(() => {
      expect(mockDeleteCustomer).toHaveBeenCalledWith('1');
      expect(mockGoBack).toHaveBeenCalled();
    });

    alertSpy.mockRestore();
  });

  it('goes back when close button is pressed', () => {
    const { getByTestId } = renderScreen();
    fireEvent.press(getByTestId('close-button'));
    expect(mockGoBack).toHaveBeenCalled();
  });
});
