import React from 'react';
import { render, screen } from '@testing-library/react-native';
import CustomText from '../../src/components/CustomText';
import COLORS from '../../src/theme/colors';

describe('CustomText', () => {
  it('renders children', () => {
    render(<CustomText>Test Text</CustomText>);
    expect(screen.getByText('Test Text')).toBeTruthy();
  });

  it('renders with default props', () => {
    render(<CustomText>Default</CustomText>);
    const el = screen.getByText('Default');
    expect(el.props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ fontSize: 16, lineHeight: 22 }), // body
        expect.objectContaining({ color: COLORS.white }),
        expect.objectContaining({ fontWeight: '400' }), // regular
      ])
    );
  });

  it.each([
    ['title', 22, 28],
    ['subtitle', 18, 24],
    ['body', 16, 22],
    ['caption', 13, 18],
  ])('renders %s variant with correct styles', (variant, fontSize, lineHeight) => {
    render(<CustomText variant={variant as any}>Variant</CustomText>);
    const el = screen.getByText('Variant');
    expect(el.props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ fontSize, lineHeight }),
      ])
    );
  });

  it('applies custom color', () => {
    render(<CustomText color="#123456">Color</CustomText>);
    const el = screen.getByText('Color');
    expect(el.props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ color: '#123456' }),
      ])
    );
  });

  it.each([
    ['regular', '400'],
    ['medium', '500'],
    ['bold', '700'],
  ])('applies %s weight', (weight, fontWeight) => {
    render(<CustomText weight={weight as any}>Weight</CustomText>);
    const el = screen.getByText('Weight');
    expect(el.props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ fontWeight }),
      ])
    );
  });

  it('applies custom style prop', () => {
    render(<CustomText style={{ marginTop: 10 }}>Styled</CustomText>);
    const el = screen.getByText('Styled');
    expect(el.props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ marginTop: 10 }),
      ])
    );
  });

  it('passes additional TextProps', () => {
    render(<CustomText numberOfLines={2} testID="custom-text">Props</CustomText>);
    const el = screen.getByTestId('custom-text');
    expect(el.props.numberOfLines).toBe(2);
  });

  it('matches snapshot', () => {
    const { toJSON } = render(<CustomText>Snapshot</CustomText>);
    expect(toJSON()).toMatchSnapshot();
  });
});