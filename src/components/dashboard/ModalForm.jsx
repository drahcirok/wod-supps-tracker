import { useState } from 'react'
import { X } from 'lucide-react'
import Button from '../ui/Button'
import Input from '../ui/Input'
import Select from '../ui/Select'
import Toggle from '../ui/Toggle'

const tipoWodOptions = [
  { value: 'AMRAP', label: 'AMRAP' },
  { value: 'EMOM', label: 'EMOM' },
  { value: 'For Time', label: 'For Time' },
  { value: 'Fuerza', label: 'Fuerza' },
]

export default function ModalForm({ isOpen, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    fecha: new Date().toISOString().split('T')[0],
    tipo_wod: 'AMRAP',
    descripcion: '',
    score_o_peso: '',
    tomo_creatina: false,
    tomo_proteina: false,
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleToggle = (field) => (value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: Llamar a supabase.from('entrenamientos').insert(formData)
    onSubmit(formData)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold text-gray-800">Registrar nuevo WOD</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <Input
            label="Fecha"
            type="date"
            name="fecha"
            value={formData.fecha}
            onChange={handleChange}
            required
          />

          <Select
            label="Tipo de WOD"
            name="tipo_wod"
            options={tipoWodOptions}
            value={formData.tipo_wod}
            onChange={handleChange}
            required
          />

          <Input
            label="Descripción"
            name="descripcion"
            placeholder="Ej: 21-15-9 thrusters y pull-ups"
            value={formData.descripcion}
            onChange={handleChange}
            required
          />

          <Input
            label="Score / Peso"
            name="score_o_peso"
            placeholder="Ej: 5 rondas + 3, 85kg, 22:30"
            value={formData.score_o_peso}
            onChange={handleChange}
            required
          />

          <div className="border-t pt-4 space-y-3">
            <Toggle
              enabled={formData.tomo_creatina}
              onChange={handleToggle('tomo_creatina')}
              label="¿Tomó creatina?"
            />
            <Toggle
              enabled={formData.tomo_proteina}
              onChange={handleToggle('tomo_proteina')}
              label="¿Tomó proteína?"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button variant="secondary" onClick={onClose}>Cancelar</Button>
            <Button type="submit">Guardar</Button>
          </div>
        </form>
      </div>
    </div>
  )
}