import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const location = useLocation();

  const isActive = (path: string) =>
    location.pathname === path
      ? "text-white font-semibold"
      : "text-gray-100 hover:text-white";

  return (
    <header
      className="h-16 w-full flex items-center justify-between px-6"
      style={{ backgroundColor: "#2C89A0" }}
    >
      {/* LOGO + NOMBRE */}
      <div className="flex items-center space-x-3 cursor-pointer">
        <img
          src="/images/GBP-Express-logo-cuadrado.png"
          alt="GBP Express"
          className="h-11 w-11"
        />
        <span className="text-white text-lg font-bold tracking-wide">
          GBP Express
        </span>
      </div>

      {/* NAVEGACIÓN PRINCIPAL */}
      <nav className="flex items-center space-x-8 text-sm">

        {/* PANEL */}
        <Link to="/panel" className={isActive("/panel")}>
          Panel
        </Link>

        {/* EXPLORER */}
        <Link to="/explorer" className={isActive("/explorer")}>
          Explorador
        </Link>

        {/* RESULTADOS */}
        <Link to="/resultados" className={isActive("/resultados")}>
          Resultados
        </Link>

      </nav>
    </header>
  );
}
