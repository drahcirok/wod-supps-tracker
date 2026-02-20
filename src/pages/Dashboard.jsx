// src/pages/Dashboard.jsx
import { useState, useEffect } from 'react'
import Layout from '../components/layout/Layout'
import StatsCards from '../components/dashboard/StatsCards'
import DataTable from '../components/dashboard/DataTable'
import ModalForm from '../components/dashboard/ModalForm'
import Button from '../components/ui/Button'
import { Plus } from 'lucide-react'
import useToast from '../hooks/useToast'
import { supabase } from '../lib/supabase'

export default function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [entrenamientos, setEntrenamientos] = useState([]) 
  const { showToast } = useToast()

  const fetchEntrenamientos = async () => {
    const { data, error } = await supabase
      .from('Entrenamientos') 
      .select('*')
      .order('fecha', { ascending: false }) 

    if (error) {
      console.error("Error al cargar:", error)
      showToast('Error al cargar historial', 'error')
    } else {
      setEntrenamientos(data)
    }
  }

  useEffect(() => {
    fetchEntrenamientos()
  }, [])

  const handleNewEntry = async (formData) => {
    const { error } = await supabase
      .from('Entrenamientos') 
      .insert([
        {
          fecha: formData.fecha,
          tipo_wod: formData.tipo_wod,
          descripcion: formData.descripcion,
          score_o_peso: formData.score_o_peso,
          tomo_creatina: formData.tomo_creatina,
          tomo_proteina: formData.tomo_proteina
        }
      ])

    if (error) {
      console.error("Error al insertar:", error)
      showToast('Error al guardar el WOD', 'error')
    } else {
      showToast('¡WOD registrado correctamente! 💪', 'success')
      fetchEntrenamientos() 
    }
  }

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <Button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2">
          <Plus size={18} />
          Registrar WOD
        </Button>
      </div>
      
      {/* CORRECCIÓN: Le pasamos los datos a las tarjetas */}
      <StatsCards entrenamientos={entrenamientos} />
      
      <DataTable data={entrenamientos} />
      
      <ModalForm
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleNewEntry}
      />
    </Layout>
  )
}