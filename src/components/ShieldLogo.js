import React from 'react';
import logo from '../assets/ind-oceanx-main-logo.png';

export default function IndOceanxMainLogo({ style }) {
  return (
    <img src={logo} alt="IND-OCEANX Logo" style={style || { width: 120, height: 'auto', display: 'block', margin: '0 auto' }} />
  );
}
