import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';
import { VehicleProvider } from './context/VehicleContext';
import { OrderProvider } from './context/OrderContext';
import { EmployeeProvider } from './context/EmployeeContext';
import { ActivityProvider } from './context/ActivityContext';
import { ServiceProvider } from './context/ServiceContext';
import AppRouter from './router/AppRouter';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ActivityProvider>
          <CartProvider>
            <OrderProvider>
              <EmployeeProvider>
                <ServiceProvider>
                  <VehicleProvider>
                    <AppRouter />
                  </VehicleProvider>
                </ServiceProvider>
              </EmployeeProvider>
            </OrderProvider>
          </CartProvider>
        </ActivityProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;