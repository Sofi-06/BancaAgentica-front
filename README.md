# Fincrew · frontend

Dashboard financiero hecho con React y Vite. Inicio, Agentes, Presupuesto, Aprobaciones, conversación y Actividad siguen las referencias visuales y se adaptan a escritorio, tableta y móvil.

## Ejecutar

```bash
npm install
npm run dev
```

Para generar la versión de producción: `npm run build`.

## Organización

```text
public/images/                 Imágenes del monedero y perfil
src/
  components/
    Navbar/                    Barra lateral y menú móvil
    Topbar/                    Saludo, fecha y notificaciones
    AgentList/                 Lista reutilizable de agentes
    ActivityList/              Lista reutilizable de movimientos
    ApprovalCard/              Tarjeta de aprobación
    FinanceIcon/               Iconos de las vistas financieras
    StatusBadge/               Indicadores de estado
  data/dashboard.js            Datos de ejemplo del inicio
  data/finance.js              Datos de ejemplo de las demás vistas
  pages/
    Home/                      Dashboard principal y acciones rápidas
    Agentes/
    ChatAgente/                Conversación con Savings Agent
    Aprobaciones/
    Presupuesto/
    Actividad/
    Configuracion/
    NotFound/
  styles/global.css            Estilos comunes
  App.jsx                      Rutas y estado compartido
  main.jsx                     Entrada de React
```

Cada componente y página tiene su archivo JSX y CSS en la misma carpeta. Las cifras, agentes y movimientos son datos de ejemplo. Los formularios y decisiones modifican el estado local de la interfaz; no procesan dinero ni se conectan a un servicio externo.

`dist/assets` contiene los archivos CSS y JS generados por Vite al compilar. Las imágenes originales que usa la aplicación están en `public/images`.
