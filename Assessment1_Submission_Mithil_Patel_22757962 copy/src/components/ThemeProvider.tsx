"use client";
import { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";
type Ctx = { theme: Theme; setTheme: (t: Theme) => void; compact: boolean; setCompact: (v:boolean)=>void };
const ThemeContext = createContext<Ctx | null>(null);

function getCookie(name:string) {
  if (typeof document === "undefined") return null;
  const hit = document.cookie.split("; ").find(x => x.startsWith(name + "="));
  return hit ? decodeURIComponent(hit.split("=").slice(1).join("=")) : null;
}
function setCookie(name:string, value:string) {
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=31536000; SameSite=Lax`;
}

export function ThemeProvider({children}:{children:React.ReactNode}) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [compact, setCompactState] = useState(false);
  useEffect(() => {
    const saved = getCookie("pcb-theme");
    const savedCompact = getCookie("pcb-compact");
    if (saved === "dark" || saved === "light") setThemeState(saved);
    if (savedCompact === "1") setCompactState(true);
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  useEffect(() => { document.documentElement.dataset.compact = compact ? "true" : "false"; }, [compact]);
  const setTheme = (t:Theme) => { setThemeState(t); setCookie("pcb-theme", t); };
  const setCompact = (v:boolean) => { setCompactState(v); setCookie("pcb-compact", v ? "1" : "0"); };
  return <ThemeContext.Provider value={{theme,setTheme,compact,setCompact}}>{children}</ThemeContext.Provider>;
}
export function useTheme(){ const c=useContext(ThemeContext); if(!c) throw new Error("useTheme must be used inside ThemeProvider"); return c; }
