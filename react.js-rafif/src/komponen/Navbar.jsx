export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-center items-center gap-10">
        
        <h1 className="text-xl font-bold">Rafif</h1>

        <ul className="flex gap-8 font-medium">
          <li>
            <a href="#home" className="hover:text-blue-600 transition">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-blue-600 transition">
              About
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:text-blue-600 transition">
              Catalog
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-blue-600 transition">
              Contact
            </a>
          </li>
        </ul>

      </div>
    </nav>
  );
}
