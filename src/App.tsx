import { useMemo, useState } from 'react';
import { pesos, simularAhorro } from './simulador';

const PERFILES = [
  { id: 'conservador', nombre: 'Conservador', tasa: 30, nota: 'Plazo fijo y fondos de bajo riesgo' },
  { id: 'moderado', nombre: 'Moderado', tasa: 40, nota: 'Combinación de renta fija y variable' },
  { id: 'dinamico', nombre: 'Dinámico', tasa: 50, nota: 'Más rendimiento esperado, más variación' },
] as const;
type PerfilId = (typeof PERFILES)[number]['id'];

const SERVICIOS = [
  { t: 'Diagnóstico financiero', d: 'Vemos ingresos, gastos y deudas en una sola foto y detectamos dónde se va la plata.', i: 'M4 19h16M7 16V9m5 7V5m5 11v-4' },
  { t: 'Plan de ahorro e inversión', d: 'Un plan escrito con metas, montos y plazos que podés seguir mes a mes.', i: 'M4 17l5-5 4 4 7-8M15 8h5v5' },
  { t: 'Finanzas para tu pyme', d: 'Flujo de caja, precios y control de costos explicados sin vueltas.', i: 'M4 20V8l8-4 8 4v12M9 20v-6h6v6' },
  { t: 'Seguimiento mensual', d: 'Una reunión al mes para ajustar el plan y tomar decisiones con datos.', i: 'M8 3v3m8-3v3M4 9h16M5 6h14v14H5z' },
];

const PASOS = [
  { t: 'Primera reunión', d: '30 minutos online, sin cargo, para entender tu situación y lo que querés lograr.' },
  { t: 'Tu plan por escrito', d: 'En una semana recibís el diagnóstico y un plan claro, con números y prioridades.' },
  { t: 'Acompañamiento', d: 'Revisamos juntos cada mes y ajustamos cuando cambia algo en tu vida o en el mercado.' },
];

const FAQ = [
  { q: '¿Tengo que tener mucho dinero para empezar?', a: 'No. Trabajamos con cualquier monto: lo importante es ordenar lo que ya tenés y armar el hábito.' },
  { q: '¿Me dicen en qué invertir?', a: 'Te explicamos las opciones, sus riesgos y costos, y elegís con información. Las decisiones siempre son tuyas.' },
  { q: '¿Es todo online?', a: 'Sí. Las reuniones son por videollamada y compartimos el plan en un documento que podés ver desde el celular.' },
  { q: '¿Cuánto cuesta?', a: 'La primera reunión no tiene costo. Después te pasamos un presupuesto según lo que necesites.' },
];

function Icono({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

function Grafico({ serie, aportado }: { serie: number[]; aportado: number[] }) {
  const w = 520, h = 180, pad = 6;
  const max = Math.max(...serie, 1);
  const pts = (arr: number[]) =>
    arr.map((v, i) => `${pad + (i / Math.max(arr.length - 1, 1)) * (w - pad * 2)},${h - pad - (v / max) * (h - pad * 2)}`).join(' ');
  const linea = pts(serie);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-auto w-full" role="img" aria-label="Evolución del ahorro mes a mes">
      <defs>
        <linearGradient id="relleno" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3DDC97" stopOpacity=".35" />
          <stop offset="1" stopColor="#3DDC97" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`${pad},${h - pad} ${linea} ${w - pad},${h - pad}`} fill="url(#relleno)" />
      <polyline points={pts(aportado)} fill="none" stroke="#56677E" strokeWidth={2} strokeDasharray="5 5" />
      <polyline points={linea} fill="none" stroke="#3DDC97" strokeWidth={3} strokeLinejoin="round" />
    </svg>
  );
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [aporte, setAporte] = useState(150000);
  const [meses, setMeses] = useState(24);
  const [perfil, setPerfil] = useState<PerfilId>('moderado');
  const [abierta, setAbierta] = useState<number | null>(0);
  const [form, setForm] = useState({ nombre: '', email: '', motivo: 'Ordenar mis finanzas personales', mensaje: '' });
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [enviado, setEnviado] = useState(false);

  const tasa = PERFILES.find((p) => p.id === perfil)!.tasa;
  const res = useMemo(() => simularAhorro(aporte, meses, tasa), [aporte, meses, tasa]);
  const aportadoSerie = useMemo(() => res.serie.map((_, i) => aporte * i), [res.serie, aporte]);

  const quieroPlan = () => {
    setForm((f) => ({
      ...f,
      motivo: 'Armar un plan de ahorro',
      mensaje: `Quiero ahorrar ${pesos(aporte)} por mes durante ${meses} meses (perfil ${perfil}).`,
    }));
    document.getElementById('contacto')?.scrollIntoView();
  };

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (form.nombre.trim().length < 2) err.nombre = 'Escribí tu nombre.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) err.email = 'Revisá el correo: falta algo.';
    setErrores(err);
    if (Object.keys(err).length === 0) setEnviado(true);
  };

  const navLinks = [
    ['Servicios', '#servicios'],
    ['Simulador', '#simulador'],
    ['Cómo trabajamos', '#como'],
    ['Preguntas', '#faq'],
  ];

  return (
    <div className="min-h-screen bg-noche font-sans text-white">
      <div className="bg-menta/10 px-4 py-2 text-center text-xs text-menta">
        Sitio de muestra: nombre, cifras y textos son de ejemplo.
      </div>

      <header className="sticky top-0 z-20 border-b border-borde/60 bg-noche/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#" className="foco flex items-center gap-2 rounded text-lg font-extrabold tracking-tight">
            <span className="h-6 w-6 rounded-md bg-gradient-to-br from-menta to-mentaosc" />
            Brújula Finanzas
          </a>
          <nav className="hidden gap-7 text-sm text-niebla md:flex">
            {navLinks.map(([t, h]) => (
              <a key={h} href={h} className="foco rounded hover:text-white">{t}</a>
            ))}
          </nav>
          <a href="#contacto" className="foco hidden rounded-lg bg-menta px-4 py-2 text-sm font-bold text-noche hover:brightness-110 md:block">
            Agendar llamada
          </a>
          <button className="foco rounded-lg border border-borde px-3 py-2 text-sm md:hidden" aria-expanded={menu} aria-controls="menu-movil" onClick={() => setMenu((m) => !m)}>
            {menu ? 'Cerrar' : 'Menú'}
          </button>
        </div>
        {menu && (
          <nav id="menu-movil" className="border-t border-borde px-5 py-3 md:hidden">
            {[...navLinks, ['Contacto', '#contacto']].map(([t, h]) => (
              <a key={h} href={h} onClick={() => setMenu(false)} className="foco block rounded py-2 text-niebla">{t}</a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-12 md:grid-cols-2 md:pt-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-menta/25 bg-menta/10 px-3 py-1 text-xs text-menta">
              ● Asesoría financiera para pymes y familias
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
              Ordená tus números y <span className="text-menta">decidí con claridad</span>
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-niebla">
              Planificación, inversiones y control de gastos explicados en simple, con un plan a tu medida y seguimiento mes a mes.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#contacto" className="foco rounded-xl bg-menta px-5 py-3 font-bold text-noche hover:brightness-110">Quiero mi diagnóstico</a>
              <a href="#simulador" className="foco rounded-xl border border-borde px-5 py-3 text-white hover:border-gris">Probar el simulador</a>
            </div>
            <dl className="mt-8 flex gap-8 text-sm text-gris">
              <div><dt className="sr-only">Primera reunión</dt><dd><b className="block text-xl text-white">1ª reunión</b>sin cargo</dd></div>
              <div><dt className="sr-only">Modalidad</dt><dd><b className="block text-xl text-white">100%</b>online</dd></div>
              <div><dt className="sr-only">Plan</dt><dd><b className="block text-xl text-white">Plan</b>a medida</dd></div>
            </dl>
          </div>
          <div className="rounded-2xl border border-borde bg-panel p-5 shadow-2xl shadow-black/40">
            <p className="text-sm font-semibold text-gris">Si ahorrás {pesos(aporte)} por mes</p>
            <p className="mt-1 text-3xl font-extrabold tracking-tight">
              {pesos(res.total)} <span className="text-sm font-bold text-menta">en {meses} meses</span>
            </p>
            <div className="mt-3"><Grafico serie={res.serie} aportado={aportadoSerie} /></div>
            <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-noche/60 p-3"><span className="text-xs text-gris">Lo que aportás</span><b className="block">{pesos(res.aportado)}</b></div>
              <div className="rounded-xl bg-noche/60 p-3"><span className="text-xs text-gris">Lo que suma el rendimiento</span><b className="block text-menta">{pesos(res.interes)}</b></div>
            </div>
          </div>
        </section>

        <section id="servicios" className="scroll-mt-20 border-t border-borde/60 py-16">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-3xl font-extrabold tracking-tight">En qué te ayudamos</h2>
            <p className="mt-2 max-w-xl text-niebla">Cuatro servicios que se combinan según lo que necesites hoy.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICIOS.map((s) => (
                <article key={s.t} className="rounded-2xl border border-borde bg-panel p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-menta/15 text-menta"><Icono d={s.i} /></div>
                  <h3 className="mt-4 font-bold">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-niebla">{s.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="simulador" className="scroll-mt-20 bg-white py-16 text-noche">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-[380px_1fr]">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight">Simulá tu ahorro</h2>
              <p className="mt-2 text-slate-600">Movés los valores y ves al instante cuánto podrías juntar.</p>

              <label className="mt-6 block text-sm font-semibold" htmlFor="aporte">Aporte mensual: {pesos(aporte)}</label>
              <input id="aporte" type="range" min={20000} max={1000000} step={10000} value={aporte} onChange={(e) => setAporte(+e.target.value)} className="foco mt-2 w-full" />

              <label className="mt-5 block text-sm font-semibold" htmlFor="meses">Plazo: {meses} meses</label>
              <input id="meses" type="range" min={6} max={60} step={6} value={meses} onChange={(e) => setMeses(+e.target.value)} className="foco mt-2 w-full" />

              <fieldset className="mt-5">
                <legend className="text-sm font-semibold">Perfil</legend>
                <div className="mt-2 grid gap-2">
                  {PERFILES.map((p) => (
                    <label key={p.id} className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-sm ${perfil === p.id ? 'border-menta bg-menta/10' : 'border-slate-200'}`}>
                      <span><b>{p.nombre}</b><span className="block text-xs text-slate-500">{p.nota}</span></span>
                      <input type="radio" name="perfil" className="foco accent-[#1F7A5A]" checked={perfil === p.id} onChange={() => setPerfil(p.id)} />
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6">
              <p className="text-sm text-slate-500">Podrías llegar a</p>
              <p className="text-4xl font-extrabold tracking-tight" aria-live="polite">{pesos(res.total)}</p>
              <div className="mt-4 rounded-xl bg-noche p-4"><Grafico serie={res.serie} aportado={aportadoSerie} /></div>
              <div className="mt-3 flex gap-5 text-xs text-slate-500">
                <span className="flex items-center gap-2"><i className="h-0.5 w-5 bg-menta" /> Total con rendimiento</span>
                <span className="flex items-center gap-2"><i className="h-0.5 w-5 border-t-2 border-dashed border-slate-400" /> Solo aportes</span>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-slate-50 p-3"><span className="text-xs text-slate-500">Aportado</span><b className="block">{pesos(res.aportado)}</b></div>
                <div className="rounded-xl bg-slate-50 p-3"><span className="text-xs text-slate-500">Rendimiento</span><b className="block text-mentaosc">{pesos(res.interes)}</b></div>
                <div className="rounded-xl bg-slate-50 p-3"><span className="text-xs text-slate-500">Tasa de ejemplo</span><b className="block">{tasa}% anual</b></div>
              </div>
              <p className="mt-4 text-xs text-slate-500">Cálculo orientativo con tasas de ejemplo. No es una recomendación de inversión.</p>
              <button onClick={quieroPlan} className="foco mt-5 rounded-xl bg-noche px-5 py-3 font-bold text-white hover:bg-panel">Quiero armar este plan</button>
            </div>
          </div>
        </section>

        <section id="como" className="scroll-mt-20 py-16">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-3xl font-extrabold tracking-tight">Cómo trabajamos</h2>
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {PASOS.map((p, i) => (
                <li key={p.t} className="rounded-2xl border border-borde bg-panel p-5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-menta font-extrabold text-noche">{i + 1}</span>
                  <h3 className="mt-4 font-bold">{p.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-niebla">{p.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="faq" className="scroll-mt-20 border-t border-borde/60 py-16">
          <div className="mx-auto max-w-3xl px-5">
            <h2 className="text-3xl font-extrabold tracking-tight">Preguntas frecuentes</h2>
            <div className="mt-6 divide-y divide-borde rounded-2xl border border-borde bg-panel">
              {FAQ.map((f, i) => (
                <div key={f.q}>
                  <button className="foco flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold" aria-expanded={abierta === i} onClick={() => setAbierta(abierta === i ? null : i)}>
                    {f.q}<span className="text-menta" aria-hidden>{abierta === i ? '−' : '+'}</span>
                  </button>
                  {abierta === i && <p className="px-5 pb-4 text-sm leading-relaxed text-niebla">{f.a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="scroll-mt-20 bg-panel py-16">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight">Agendá tu primera reunión</h2>
              <p className="mt-3 text-niebla">Dejanos tus datos y te escribimos en menos de 24 horas hábiles para coordinar un horario.</p>
            </div>
            {enviado ? (
              <div className="rounded-2xl bg-white p-6 text-noche" role="status">
                <p className="text-2xl font-extrabold">¡Listo, {form.nombre.trim().split(' ')[0]}!</p>
                <p className="mt-2 text-slate-600">Recibimos tu consulta. En la versión final este formulario llega directo al correo del estudio.</p>
                <button className="foco mt-4 text-sm font-bold text-mentaosc underline" onClick={() => { setEnviado(false); setForm({ nombre: '', email: '', motivo: 'Ordenar mis finanzas personales', mensaje: '' }); }}>Enviar otra consulta</button>
              </div>
            ) : (
              <form onSubmit={enviar} noValidate className="rounded-2xl bg-white p-6 text-noche">
                <label className="block text-sm font-semibold" htmlFor="nombre">Nombre</label>
                <input id="nombre" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} aria-invalid={!!errores.nombre} aria-describedby="e-nombre" className="foco mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
                {errores.nombre && <p id="e-nombre" className="mt-1 text-sm text-red-600">{errores.nombre}</p>}

                <label className="mt-4 block text-sm font-semibold" htmlFor="email">Correo</label>
                <input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} aria-invalid={!!errores.email} aria-describedby="e-email" className="foco mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
                {errores.email && <p id="e-email" className="mt-1 text-sm text-red-600">{errores.email}</p>}

                <label className="mt-4 block text-sm font-semibold" htmlFor="motivo">¿Qué necesitás?</label>
                <select id="motivo" value={form.motivo} onChange={(e) => setForm({ ...form, motivo: e.target.value })} className="foco mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">
                  <option>Ordenar mis finanzas personales</option>
                  <option>Armar un plan de ahorro</option>
                  <option>Finanzas de mi pyme</option>
                  <option>Otra consulta</option>
                </select>

                <label className="mt-4 block text-sm font-semibold" htmlFor="mensaje">Mensaje (opcional)</label>
                <textarea id="mensaje" rows={3} value={form.mensaje} onChange={(e) => setForm({ ...form, mensaje: e.target.value })} className="foco mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />

                <button type="submit" className="foco mt-5 w-full rounded-xl bg-menta px-5 py-3 font-bold text-noche hover:brightness-110">Quiero mi reunión</button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-borde/60 py-8 text-center text-xs text-gris">
        Brújula Finanzas · Sitio de muestra hecho en React y publicado en Vercel. Nombre, cifras y textos de ejemplo.
      </footer>
    </div>
  );
}
