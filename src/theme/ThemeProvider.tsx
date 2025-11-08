
import React, { createContext, useContext, useEffect, useState } from 'react'
type Theme = 'light'|'dark'
const ThemeContext = createContext<{theme:Theme; toggle:()=>void} | undefined>(undefined)
export function ThemeProvider({children}:{children:React.ReactNode}){
  const [theme,setTheme]=useState<Theme>(()=> (localStorage.getItem('sf_theme') as Theme) || 'light')
  useEffect(()=>{ if(theme==='dark') document.documentElement.classList.add('dark'); else document.documentElement.classList.remove('dark'); localStorage.setItem('sf_theme', theme) },[theme])
  return <ThemeContext.Provider value={{theme, toggle: ()=> setTheme(t=> t==='light'?'dark':'light')}}>{children}</ThemeContext.Provider>
}
export function useTheme(){ const ctx = useContext(ThemeContext); if(!ctx) throw new Error('useTheme must be used inside ThemeProvider'); return ctx }
