export interface ResultadoAhorro {
  aportado: number;
  interes: number;
  total: number;
  serie: number[];
}

/**
 * Ahorro con aporte mensual y tasa anual nominal capitalizada mensualmente.
 * El aporte se hace al inicio de cada mes.
 */
export function simularAhorro(aporteMensual: number, meses: number, tasaAnual: number, inicial = 0): ResultadoAhorro {
  const aporte = Math.max(0, aporteMensual);
  const n = Math.max(0, Math.round(meses));
  const r = Math.max(0, tasaAnual) / 100 / 12;
  let saldo = Math.max(0, inicial);
  const serie: number[] = [saldo];
  for (let i = 0; i < n; i++) {
    saldo = (saldo + aporte) * (1 + r);
    serie.push(saldo);
  }
  const aportado = Math.max(0, inicial) + aporte * n;
  const total = Math.round(saldo);
  return { aportado, interes: total - aportado, total, serie };
}

export const pesos = (n: number) =>
  '$ ' + Math.round(n).toLocaleString('es-AR');
