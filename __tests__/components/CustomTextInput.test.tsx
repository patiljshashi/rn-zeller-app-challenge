import { render, fireEvent } from '@testing-library/react-native';
import React from 'react';
import CustomTextInput from '../../src/components/CustomTextInput';

describe('CustomTextInput', () => {
  it('renders with placeholder', () => {
    const { getByPlaceholderText } = render(
      <CustomTextInput placeholder="Enter text" />
    );
    expect(getByPlaceholderText('Enter text')).toBeTruthy();
  });

  it('renders with value', () => {
    const { getByDisplayValue } = render(
      <CustomTextInput value="Hello" onChangeText={() => {}} />
    );
    expect(getByDisplayValue('Hello')).toBeTruthy();
  });

  it('calls onChangeText when typing', () => {
    const onChangeText = jest.fn();
    const { getByPlaceholderText } = render(
      <CustomTextInput placeholder="Type here" onChangeText={onChangeText} />
    );
    fireEvent.changeText(getByPlaceholderText('Type here'), 'abc');
    expect(onChangeText).toHaveBeenCalledWith('abc');
  });

  it('supports secureTextEntry', () => {
    const { getByPlaceholderText } = render(
      <CustomTextInput placeholder="Password" secureTextEntry />
    );
    expect(getByPlaceholderText('Password').props.secureTextEntry).toBe(true);
  });

  it('passes additional props', () => {
    const { getByPlaceholderText } = render(
      <CustomTextInput placeholder="Email" keyboardType="email-address" />
    );
    expect(getByPlaceholderText('Email').props.keyboardType).toBe('email-address');
  });

  it('applies custom style', () => {
    const { getByPlaceholderText } = render(
      <CustomTextInput placeholder="Styled" style={{ marginTop: 10 }} />
    );
    expect(getByPlaceholderText('Styled').props.style).toEqual(
      expect.arrayContaining([expect.objectContaining({ marginTop: 10 })])
    );
  });

  it('matches snapshot', () => {
    const { toJSON } = render(
      <CustomTextInput placeholder="Snapshot" value="snap" />
    );
    expect(toJSON()).toMatchSnapshot();
  });
});