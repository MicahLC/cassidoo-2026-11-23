// import { useState } from 'react';

import HaterList from "./Haters.js";

function App() {
  return (
  <main className="min-h-screen bg-yellow-100 text-center">
    <h1 className="text-3xl font-bold text-center">Tables full of haters</h1>
    <h3 className="mx-8">Input a list of pairs of haters, where each hater can't be seated with the other. Once you've input all your haters, press the button to see if your group of haters can be seated at two tables or not.</h3>
    <HaterList />
  </main>
  );
}

export default App;
