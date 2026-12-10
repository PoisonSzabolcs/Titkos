import KepFeltoltes from './components/KepFeltoltes'
import { useState } from 'react';
import {SelectableItem} from './components/SelectedItem';



function App() {



  const options = [
    {
      value: '172.16.15.111',
      content: (
        <div>
          <p>Szabolcs</p>
        </div>
      ),
    },
    {
      value: '172.16.9.116',
      content: (
        <div>
          <p>Sanyi</p>
        </div>
      ),
    },
    {
      value: '172.16.9.115',
      content: (
        <div>
          <p>Zsolti</p>
        </div>
      ),
    },
    {
      value: '172.16.15.85',
      content: (
        <div>
          <p>Csabi</p>
        </div>
      ),
    },
  ];

  const [selectedValue, setSelectedValue] = useState(null);

  const handleSelect = (value) => {
    setSelectedValue((prev) => (prev === value ? null : value));
  };



 

  //const selectedOption = options.find((opt) => opt.value === selectedValue);

  return (
    <>
      <main className='oldal'>
      <h1>Fájl továbbító</h1>
      <div className="ketoldal">
          <div className="app-container">
      <h2>Válassz egy opciót</h2>

      <ul className="selectable-list" role="listbox">
        {options.map((option) => (
          <SelectableItem
            key={option.value}
            item={option}
            isSelected={selectedValue === option.value}
            onSelect={handleSelect}
          />
        ))}
      </ul>

      
    </div>

      
      <KepFeltoltes targetIp={selectedValue} />
      </div>
      

      
    </main>
    
    </>
    
  )
}

export default App
