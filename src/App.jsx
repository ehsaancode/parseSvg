import React, { useState, useEffect } from 'react';
import SvgComponent from './SvgComponent';


// Usage in App.js
function App() {
  const svgUrl = 'https://raw.githubusercontent.com/ehsaancode/prescripto/main/frontend/src/assets/arrow_icon.svg';
  return <SvgComponent url={svgUrl} color='blue' />;
}

export default App;