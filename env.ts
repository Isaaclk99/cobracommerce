export type Currency = 'USD'|'MMK';

export const DEFAULT_CURRENCY: Currency = 'USD';

export const FX_RATES: Record<Currency, number> = {
  USD: 1,
  MMK: 2100, // placeholder
};

export const APP_NAME = 'E-Commerce Starter';
