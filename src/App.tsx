import React from 'react';
import Button from './components/Button';
import ButtonDanger from './components/ButtonDanger';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>NTS Design System</h1>
      <div className="button-showcase">
        <section>
          <h2>Button - Primary</h2>
          <div className="button-group">
            <Button variant="Primary" state="Default" size="Medium" label="Button" />
            <Button variant="Primary" state="Hover" size="Medium" label="Button" />
            <Button variant="Primary" state="Disabled" size="Medium" label="Button" />
          </div>
        </section>
        <section>
          <h2>Button - Neutral</h2>
          <div className="button-group">
            <Button variant="Neutral" state="Default" size="Medium" label="Button" />
            <Button variant="Neutral" state="Hover" size="Medium" label="Button" />
            <Button variant="Neutral" state="Disabled" size="Medium" label="Button" />
          </div>
        </section>
        <section>
          <h2>Button - Subtle</h2>
          <div className="button-group">
            <Button variant="Subtle" state="Default" size="Medium" label="Button" />
            <Button variant="Subtle" state="Hover" size="Medium" label="Button" />
            <Button variant="Subtle" state="Disabled" size="Medium" label="Button" />
          </div>
        </section>
        <section>
          <h2>Button - Small Size</h2>
          <div className="button-group">
            <Button variant="Primary" state="Default" size="Small" label="Button" />
            <Button variant="Neutral" state="Default" size="Small" label="Button" />
            <Button variant="Subtle" state="Default" size="Small" label="Button" />
          </div>
        </section>
        <section>
          <h2>Button Danger</h2>
          <div className="button-group">
            <ButtonDanger variant="Primary" state="Default" size="Medium" label="Button" />
            <ButtonDanger variant="Subtle" state="Default" size="Medium" label="Button" />
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;

