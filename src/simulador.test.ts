import { test, expect } from 'vitest';
import { simularAhorro } from './simulador';

test('sin interés, el total es la suma de los aportes', () => {
  const r = simularAhorro(100000, 12, 0);
  expect(r.total).toBe(1200000);
  expect(r.interes).toBe(0);
  expect(r.serie).toHaveLength(13);
});

test('con interés el total supera lo aportado', () => {
  const r = simularAhorro(100000, 12, 12);
  expect(r.total).toBeGreaterThan(1200000);
  expect(r.interes).toBe(r.total - r.aportado);
});

test('valores negativos se tratan como cero', () => {
  const r = simularAhorro(-5, -3, -10);
  expect(r.total).toBe(0);
});
