import './Task4.css';
import React from 'react';

export function Task4(props)
{
  const [icon,setImage] = React.useState('sun.svg')
  const [theme,setTheme] = React.useState('Dark')

function Click()
{
  const them = (theme =='Dark'? 'Light':'Dark')
  const icone = (icon == 'sun.svg' ? 'moon.svg':'sun.svg')
  setImage(icone);
  setTheme(them);
}


  return <div className={theme}>
    <button onClick={Click}>
        <img src={icon}/>
      </button>
  
  </div>;
}

