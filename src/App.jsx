import { useState } from 'react';
import { Topics } from './components/Topics'

import { CardsIcon, TableIcon } from './components/Icons'

export default function App() {
  const [activePage, setActivePage] = useState('homepage');

  // const [students, setStudents] = useState([
  //     { id: 1, name: 'Student 1', topic: 'this-that/these-those'},
  //     { id: 2, name: 'Student 2', topic: 'pronouns (he-him-his)'},
  //     { id: 3, name: 'Student 3', topic: 'Present Perfect (have + V3)'},
  // ]);

  if (activePage == 'homepage') {
    return (
      <main className="split-screen">

        <section className="split-side" onClick={()=> setActivePage('completion')}>
          <span>completion (Craft)</span>
          <div className="icons">
            <CardsIcon />
          </div>
        </section>
        
        <section className="split-side" onClick={()=> setActivePage('topics')}>
          <span>current topics</span>
          <div className="icons">
            <TableIcon />
          </div>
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
        <h1>completion (Craft)</h1>

        {/* <Topics 
          onBack={() => setActivePage('homepage')}
        /> */}
        <div className="ice-slab"></div>
      </main>
       
    );
    
  }

}