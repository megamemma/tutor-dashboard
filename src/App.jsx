import { useState } from 'react';

export default function App() {
  const [activePage, setActivePage] = useState('homepage');

  if (activePage == 'homepage') {
    return (
      <main className="split-screen">

        <section className="split-side" onClick={()=> setActivePage('completion')}>
          <span>completion (Craft)</span>
        </section>
        <section className="split-side" onClick={()=> setActivePage('topics')}>
          <span>current topics</span>
        </section>

      </main>
    );
  } 

  if (activePage === 'completion') {
    return (
      <main className="completion">
        <button onClick={()=> setActivePage('homepage')}> back to main </button>
        <h1>completion (Craft)</h1>
      </main>
    )
  }

  if (activePage === 'topics') {
    return (
      <main className="topics">
        <button onClick={()=> setActivePage('homepage')}> back to main </button>
        <h1>current topics</h1>
      </main>
    )
  }

}