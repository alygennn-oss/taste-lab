import React, { useEffect, useState } from 'react';
import { Landing } from './Landing';
import { Quiz } from './Quiz';
import { Results } from './Results';
import { State, load, save, clear, startMode, upgrade, initialState } from './store';
import { Defs } from '../specimens/shared';
import { getDownloads } from './io';

export function App() {
  const [state, setStateRaw] = useState<State>(() => load());
  const setState = (s: State) => { setStateRaw(s); save(s); };
  useEffect(() => { getDownloads(); }, []);

  const restart = () => { clear(); setStateRaw(initialState()); };

  // Landing is a view, not a persisted phase: remember where the user was.
  const [view, setView] = useState<'auto' | 'landing'>('auto');
  const showLanding = view === 'landing' || state.phase === 'landing';

  return (
    <>
      <Defs />
      {showLanding ? (
        <Landing
          state={state}
          onStart={(m) => { setView('auto'); setState(startMode(m)); }}
          onResume={() => { setView('auto'); setState({ ...state, phase: 'quiz' }); }}
          onResults={() => { setView('auto'); setState({ ...state, phase: 'results' }); }}
        />
      ) : state.phase === 'quiz' ? (
        <Quiz state={state} setState={setState} onExit={() => setView('landing')} onRestart={() => { restart(); setView('auto'); }} />
      ) : (
        <Results state={state} setState={setState} onUpgrade={() => setState(upgrade(state))} onRestart={() => { restart(); setView('auto'); }} onHome={() => setView('landing')} />
      )}
    </>
  );
}
