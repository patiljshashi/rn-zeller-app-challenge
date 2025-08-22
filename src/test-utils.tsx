import React, { ReactNode } from 'react';
import { render as rtlRender } from '@testing-library/react-native';
import { CustomersProvider } from './context/UsersContext';

// Wraps components with required providers (Context, Navigation, Theme, etc.)
function render(ui: React.ReactElement, { ...options } = {}) {
  return rtlRender(ui, {
    wrapper: ({ children }: { children: ReactNode }) => (
      <CustomersProvider>
        {children}
      </CustomersProvider>
    ),
    ...options,
  });
}

export * from '@testing-library/react-native';
export { render };
