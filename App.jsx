import React from"react";
import EventList from "./components/EventList";

function App(){
  return(
    <div style={{ fontfamily:"Arial",padding:"20px"}}>
      <h1>Daftar Event Kampus </h1>
      <h3>ISI DAFTAR</h3>
      <EventList/>
    </div>
  );
}

export default App;