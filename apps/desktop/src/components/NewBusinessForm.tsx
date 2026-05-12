/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* NewBusinessForm.tsx - apps/web/src/components/NewBusinessForm.tsx */
/* Formulario de alta provisional de negocio en captación */

interface Props {
  lat: number
  lng: number
  onSubmit: (data: any) => void
  onCancel: () => void
}

export default function NewBusinessForm({ lat, lng, onSubmit, onCancel }: Props) {
  return (
    <div style={{ padding: "12px" }}>
      <div>
        <label>Nombre del negocio</label>
        <input type="text" />
      </div>

      <div>
        <label>Dirección aproximada</label>
        <input type="text" />
      </div>

      <div>
        <label>Categoría / actividad</label>
        <input type="text" />
      </div>

      <div>
        <label>Teléfono</label>
        <input type="text" />
      </div>

      <div>
        <label>¿Dispone de web?</label>
        <select>
          <option value="yes">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div style={{ marginTop: 12 }}>
        <button onClick={() => onSubmit({ lat, lng })}>Guardar</button>
        <button onClick={onCancel}>Cancelar</button>
      </div>
    </div>
  )
}
