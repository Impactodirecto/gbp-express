// IMPACTO DIRECTO DIGITAL S.L. - Gbp Express
// Layout.tsx - src/components/Layout.tsx
// [Inserción de la barra personalizada y control del header estándar]

import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import CustomTitleBar from "./CustomTitleBar";

export default function Layout() {
  const location = useLocation();
  const hideHeader = location.pathname === "/explorer";

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden">

      {/* Barra personalizada */}
      <CustomTitleBar />

      {/* Header general (oculto en Explorer) */}
      {!hideHeader && <Header />}

      <main className="flex-1 overflow-hidden bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
}
