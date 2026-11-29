# Fincrew · frontend

Dashboard financiero hecho con React y Vite. Inicio, Agentes, Presupuesto, Aprobaciones, conversación y Actividad siguen las referencias visuales y se adaptan a escritorio, tableta y móvil.

## Ejecutar

```bash
npm install
npm run dev
```

El inicio de sesión y el registro necesitan el backend local en `http://localhost:3000` durante el desarrollo. Las cuentas se guardan en la base SQLite del backend. Para usar otra URL, define `VITE_API_URL` con la base `/api/front` antes de iniciar Vite. El build de producción apunta a Render por defecto y requiere desplegar también la versión del backend que incluye las rutas de autenticación.

La recuperación de contraseña funciona desde «¿Olvidaste tu contraseña?» si el backend tiene configurado SMTP y `FRONTEND_URL`. El correo lleva a `/restablecer-contrasena` para elegir una contraseña nueva. Consulta `fincrew/README.md` para configurar el envío.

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
