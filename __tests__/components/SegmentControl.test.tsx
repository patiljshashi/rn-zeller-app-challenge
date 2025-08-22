import React, { act } from 'react';
import SegmentControl from '../../src/components/SegmentControl';
import { fireEvent, render, waitFor } from '../../src/test-utils';

// Mock customers.ts to prevent real database calls
jest.mock('../../src/db/sqlite', () => ({
  getAllCustomersFromDB: jest.fn().mockResolvedValue([]),
  addCustomerToDB: jest.fn().mockResolvedValue(undefined),
  updateCustomerInDB: jest.fn().mockResolvedValue(undefined),
  deleteCustomerFromDB: jest.fn().mockResolvedValue(undefined),
}));

// Mock theme colors
jest.mock('../../src/theme/colors', () => ({
  grayLight: '#eee',
  grayDark: '#222',
  lightBlue: '#cdf',
  blue: '#00f',
}));

// Mock formatLabel utility
jest.mock('../../src/utils/utils', () => ({
  formatLabel: (val: string) => `Label: ${val}`,
}));

describe('SegmentControl', () => {
  const values = ['All', 'Admin', 'Manager'];
  const setup = (selected = 'All', onChange = jest.fn()) =>
    render(
      <SegmentControl values={values} selected={selected} onChange={onChange} />
    );

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, 'log').mockImplementation(() => {});
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(async () => {
    jest.spyOn(console, 'log').mockRestore();
    jest.spyOn(console, 'error').mockRestore();
    await Promise.resolve(); // Flush microtask queue
  });

  it('renders all values as buttons with formatted labels', () => {
    const { getByText } = setup();
    values.forEach((val) => {
      expect(getByText(`Label: ${val}`)).toBeTruthy();
    });
  });

  it('highlights the selected value with active styles', () => {
    const { getByText } = setup('Admin');
    const selectedButton = getByText('Label: Admin');
    expect(selectedButton.props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ color: '#00f', fontWeight: '600' }),
      ])
    );
  });

  it('calls onChange with correct value when a button is pressed', async () => {
    const onChange = jest.fn();
    const { getByText } = setup('All', onChange);
    await act(async () => {
      fireEvent.press(getByText('Label: Manager'));
    });
    await waitFor(() => {
      expect(onChange).toHaveBeenCalledWith('Manager');
    });
  });

  it('applies correct styles for active/inactive buttons and text', () => {
    const { getByText } = setup('Manager');
    const active = getByText('Label: Manager');
    const inactive = getByText('Label: All');
    expect(active.props.style).toEqual(
      expect.arrayContaining([expect.objectContaining({ color: '#00f' })])
    );
    expect(inactive.props.style).toEqual(
      expect.arrayContaining([expect.objectContaining({ color: '#222' })])
    );
  });

  it('handles case-insensitive selection', () => {
    const { getByText } = setup('Admin');
    const selectedButton = getByText('Label: Admin');
    expect(selectedButton.props.style).toEqual(
      expect.arrayContaining([expect.objectContaining({ color: '#00f' })])
    );
  });

  it('matches snapshot', () => {
    const { toJSON } = setup('All');
    expect(toJSON()).toMatchSnapshot();
  });
});