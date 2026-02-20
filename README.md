# WOD & Supps Tracker 🏋️‍♂️

**WOD & Supps Tracker** es una plataforma web de alto rendimiento diseñada para atletas de CrossFit. Permite el registro detallado de entrenamientos diarios (WODs) y el monitoreo de la suplementación (Creatina y Proteína), integrando métricas en tiempo real a través de un dashboard profesional.

Este proyecto fue desarrollado por **Richard**, estudiante de 4to semestre de Ingeniería en Software en la **PUCE Manabí**.

## 🚀 Stack Tecnológico

El proyecto emplea un stack moderno enfocado en la velocidad de desarrollo y escalabilidad:

* **Frontend**: [React.js](https://reactjs.org/) (v18+) con [Vite](https://vitejs.dev/) como entorno de compilación.
* **Estilos**: [Tailwind CSS v4](https://tailwindcss.com/) (motor de diseño de alto rendimiento sin configuración externa).
* **Iconografía**: [Lucide React](https://lucide.dev/) para una interfaz intuitiva.
* **Backend as a Service (BaaS)**: [Supabase](https://supabase.com/) con base de datos relacional **PostgreSQL**.
* **Arquitectura**: Separación de responsabilidades mediante Componentes, Hooks personalizados y Context API.

## 🛠️ Requisitos e Instalación

### Requisitos Previos
* **Node.js**: Versión 20.0.0 o superior.
* **NVM**: Recomendado para la gestión de versiones de Node.

### Instalación Pasos
1.  **Clonar el repositorio:**
    ```bash
    git clone [https://github.com/drahcirok/wod-supps-tracker.git](https://github.com/drahcirok/wod-supps-tracker.git)
    cd wod-supps-tracker
    ```

2.  **Instalar dependencias:**
    ```bash
    npm install
    npm install -D @tailwindcss/vite
    npm install lucide-react @supabase/supabase-js
    ```

3.  **Configurar Variables de Entorno:**
    Crea el archivo `src/lib/supabase.js` con tus credenciales:
    ```javascript
    import { createClient } from '@supabase/supabase-js'
    export const supabase = createClient('TU_URL', 'TU_ANON_KEY')
    ```

4.  **Ejecutar el servidor:**
    ```bash
    npm run dev
    ```

## 📋 Arquitectura de Base de Datos

El sistema utiliza una tabla optimizada en Supabase para el tracking de rendimiento:

* **Tabla**: `Entrenamientos`
* **Esquema**:
    * `id` (uuid): Identificador único.
    * `fecha` (date): Registro cronológico.
    * `tipo_wod` (text): Categoría (AMRAP, EMOM, For Time, Fuerza).
    * `descripcion` (text): Detalle técnico del entreno.
    * `score_o_peso` (text): Resultado o carga utilizada.
    * `tomo_creatina` (bool): Tracking de suplementación.
    * `tomo_proteina` (bool): Tracking de suplementación.

## ⚙️ Características Técnicas

* **Dashboard Dinámico**: Filtros en tiempo real para calcular WODs semanales y racha de suplementos.
* **Paginación del Lado del Cliente**: Gestión eficiente de grandes volúmenes de datos en la `DataTable`.
* **Estado Global**: Uso de `ToastContext` para notificaciones de éxito/error en toda la aplicación.
* **Diseño Robusto**: Layout tipo Dashboard con Sidebar colapsable y componentes UI reutilizables.
