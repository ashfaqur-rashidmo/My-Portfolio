/** Applied before hydration so the saved theme never flashes. */
export function ThemeScript() {
  const script = `(()=>{try{const t=localStorage.getItem('portfolio-theme');const m=window.matchMedia('(prefers-color-scheme: dark)').matches;if(t==='dark'||(!t&&m)){document.documentElement.classList.add('dark')}}catch(e){}})();`;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
