
export default function Navbar(){ return (
  <header className="w-full py-5 bg-panel">
    <div className="container mx-auto px-6 flex items-center justify-between">
      <div className="flex items-center gap-3"><div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded"></div><span className="font-semibold">ZYXEN</span></div>
      <nav className="hidden md:flex gap-6 text-sm items-center"><a href="#about">About</a><a href="#work">Work</a><a href="#contact">Contact</a></nav>
    </div>
  </header>
)}
