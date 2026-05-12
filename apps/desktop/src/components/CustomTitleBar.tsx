// IMPACTO DIRECTO DIGITAL S.L. - Gbp Express
// CustomTitleBar.tsx - src/components/CustomTitleBar.tsx
// [Barra superior personalizada con botones de minimizar, maximizar y cerrar]

import { appWindow } from "@tauri-apps/api/window";

export default function CustomTitleBar() {
  return (
    <div
      className="w-full h-10 bg-[#1d7a88] text-white flex items-center justify-end select-none"
      data-tauri-drag-region
    >
      {/* Minimizar */}
      <button
        onClick={() => appWindow.minimize()}
        className="w-10 h-full flex items-center justify-center hover:bg-[#16636b]"
      >
        ─
      </button>

      {/* Maximizar / Restaurar */}
      <button
        onClick={() => appWindow.toggleMaximize()}
        className="w-10 h-full flex items-center justify-center hover:bg-[#16636b]"
      >
        □
      </button>

      {/* Cerrar */}
      <button
        onClick={() => appWindow.close()}
        className="w-10 h-full flex items-center justify-center hover:bg-red-600"
      >
        ✕
      </button>
    </div>
  );
}
