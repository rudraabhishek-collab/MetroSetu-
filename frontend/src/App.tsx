import type { Station } from '@shared/types';

const DEFAULT_LINE: Station['line'] = 'pink';

export function App() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-4 text-center">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
        MetroSetu Pune
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        Foundation ready for Pune Metro commuter modules ({DEFAULT_LINE} line).
      </p>
    </main>
  );
}

export default App;
