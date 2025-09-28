import React from 'react';
import logo from '../assets/ind-oceanx-logo.png';

export default function IndOceanxLogo({ style }) {
  return (
    <img src={logo} alt="IND-OCEANX Logo" style={style || { width: 120, height: 'auto', display: 'block', margin: '0 auto' }} />
  );
}
