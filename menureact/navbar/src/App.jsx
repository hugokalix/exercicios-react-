import React, { useEffect, useState } from 'react'
import Navbar from './Components/Navbar/Navbar'

const App = () => {
  // 1. Puxa o tema que está salvo no navegador do usuário (se houver)
  const current_theme = localStorage.getItem('current_theme');

  // 2. Inicia o estado. Se tiver tema salvo, usa ele. Se for a primeira vez, usa 'light'
  const [theme, setTheme] = useState(current_theme ? current_theme : 'light');

  // 3. Toda vez que a variável 'theme' mudar, atualiza a informação salva no navegador
  useEffect(() => {
    localStorage.setItem('current_theme', theme);
  }, [theme]);

  return (
    // 4. O segredo do CSS: Isso vai renderizar <div className="container light"> ou <div className="container dark">
    <div className={`container ${theme}`}>
      <Navbar theme={theme} setTheme={setTheme} />
    </div>
  )
}

export default App