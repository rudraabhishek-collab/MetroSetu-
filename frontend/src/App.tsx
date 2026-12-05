import type { Station } from '@shared/types';
import { ShuttleDiscovery } from '@/features/shuttles/ShuttleDiscovery';

const DEFAULT_LINE: Station['line'] = 'pink';

export function App() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-6 px-4 py-8 sm:px-6">
      <header className="border-b border-slate-200 pb-4">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          MetroSetu Pune
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Commuter assistant for Pune Metro ({DEFAULT_LINE} line) last-mile transit.
        </p>
      </header>

      <ShuttleDiscovery />
    </main>
  );
}

export default App;
