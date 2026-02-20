import { Calendar, Zap, TrendingUp } from 'lucide-react'

// Recibimos los entrenamientos como parámetro
export default function StatsCards({ entrenamientos = [] }) {
  
  // 1. Calcular WODs de los últimos 7 días
  const hace7Dias = new Date();
  hace7Dias.setDate(hace7Dias.getDate() - 7);
  const wodsSemana = entrenamientos.filter(wod => new Date(wod.fecha) >= hace7Dias).length;

  // 2. Calcular Racha de Creatina
  let rachaCreatina = 0;
  for (const wod of entrenamientos) {
    if (wod.tomo_creatina) {
      rachaCreatina++;
    } else {
      break; // Corta la cuenta al primer día que no tomaste
    }
  }

  // 3. Último PR (Busca el último entrenamiento que marcaste como "Fuerza")
  const ultimoEntrenoFuerza = entrenamientos.find(wod => wod.tipo_wod === 'Fuerza');
  const ultimoPRText = ultimoEntrenoFuerza 
    ? `${ultimoEntrenoFuerza.score_o_peso}` 
    : 'Sin registros';

  // Inyectamos las variables calculadas en las tarjetas
  const stats = [
    {
      title: 'WODs últimos 7 días',
      value: wodsSemana.toString(),
      icon: Calendar,
      color: 'bg-blue-500',
    },
    {
      title: 'Racha de Creatina',
      value: `${rachaCreatina} días`,
      icon: Zap,
      color: 'bg-green-500',
    },
    {
      title: 'Último PR (Fuerza)',
      value: ultimoPRText,
      icon: TrendingUp,
      color: 'bg-purple-500',
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      {stats.map((stat) => (
        <div key={stat.title} className="bg-white rounded-lg shadow p-6 flex items-center">
          <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center text-white mr-4 flex-shrink-0`}>
            <stat.icon size={24} />
          </div>
          <div className="overflow-hidden">
            <p className="text-sm text-gray-500 truncate">{stat.title}</p>
            <p className="text-2xl font-semibold text-gray-800 truncate">{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  )
}