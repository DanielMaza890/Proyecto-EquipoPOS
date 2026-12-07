# GastroStock-POS

Sistema local de punto de venta e inventario para cafeterías/restaurantes.

## Arquitectura del proyecto

```text
GastroStock-POS/
├── frontend/                 # React + Vite + Bootstrap + Vitest + jsdom
│   ├── src/
│   │   ├── components/       # Componentes visuales y pedidos
│   │   ├── context/          # Estado global y persistencia local
│   │   ├── data/             # Datos iniciales de demostración
│   │   ├── hooks/            # Hooks propios
│   │   ├── pages/            # Módulos del POS
│   │   ├── tests/            # Pruebas automatizadas
│   │   ├── utils/            # Moneda, inventario, fechas e impresión
│   │   └── services/         # Servicios del frontend
│   └── vite.config.js        # Proxy /api y configuración Vitest/jsdom
└── backend/                  # Node.js + Express + API REST
    ├── prisma/               # Archivos heredados de la etapa anterior
    └── server.js             # Servidor y endpoints REST
```

## Requisitos

- Node.js 20 o superior.
- npm.

## Instalación y ejecución

Abre dos terminales de PowerShell.

### Frontend

```powershell
cd "RUTA\GastroStock-POS\frontend"
npm install
npm run dev
```

Vite inicia normalmente en `http://localhost:5173`.

### Backend

En otra terminal:

```powershell
cd "RUTA\GastroStock-POS\backend"
npm install
Copy-Item .env.example .env
npm run dev
```

La API escucha en `http://localhost:4000`.

Endpoints:

- `GET /api/health`: confirma que Express está activo.
- `GET /api/inventario`: devuelve inventario de demostración.

Vite redirige las solicitudes `/api` al backend mediante el proxy configurado.

## Correcciones incluidas

1. **Edición de productos:** se puede cambiar y guardar el nombre y precio del producto.
2. **Productos agotados:** en el panel de pedidos se revisa la existencia de los ingredientes. Si no alcanza, se muestra como agotado/insuficiente y no se puede agregar.
3. **Descuento de inventario:** al pulsar **Enviar** el pedido a preparación, se validan y descuentan sus ingredientes. Si se cobra directamente, el descuento se hace durante el cobro. Un pedido ya reservado no vuelve a descontar.
4. **Importes `$NaN`:** la función de formato monetario controla valores vacíos o no numéricos y muestra `$0.00` en lugar de `NaN`.
5. **Ticket PDF desglosado:** cada renglón muestra nombre del producto, cantidad, precio unitario y subtotal de esa línea; al final aparece el total general. El botón Imprimir genera un PDF descargable.
6. **Corte de caja:** calcula exclusivamente los pagos registrados en la caja abierta y separa efectivo y tarjeta. El fondo inicial solo se suma al efectivo esperado, no a las ventas.
7. **Historial:** incluye pedidos generales, ventas cobradas y cortes anteriores con su detalle de pagos.
8. **Fecha y hora:** se muestra fecha y hora en la barra superior y en los registros históricos.
9. **Ingredientes:** cada tarjeta de producto en la toma de pedidos incluye el botón «Ver ingredientes», que abre el detalle de la receta. También se administran desde Productos y recetas.
10. **Acceso de configuración:** se quitó la segunda contraseña fija del panel avanzado. La administración de usuarios se habilita por el rol de dueño de la sesión.
11. **Usuarios:** el dueño puede agregar usuarios y editar nombre, usuario, rol, estado y contraseña.

## Validaciones y edición de datos

- En Inventario se puede editar el nombre y la categoría de cada insumo. Los botones de ajuste suman o restan exactamente una unidad por pulsación.
- Los campos numéricos filtran caracteres no numéricos y validan valores no negativos.
- Los clientes permiten editar nombre, teléfono y correo, además de agregar, editar y eliminar domicilios.
- El teléfono debe contener 10 dígitos; el correo, cuando se proporciona, debe tener formato válido.
- Los domicilios deben incluir una descripción suficiente, letras y un número de calle/exterior.
- Los nombres y etiquetas limitan caracteres no permitidos y longitudes excesivas.

## Pruebas automatizadas

Desde `frontend`:

```powershell
npm run test:run
```

Pruebas incluidas:

- `TablesPage.test.jsx`: visualización y selección de mesas.
- `CorteCajaPage.test.jsx`: detalle de pagos y diferencia de efectivo.
- `InventoryPage.test.jsx`: petición asíncrona a la API y recepción de datos.

Se utiliza Vitest, jsdom, React Testing Library y jest-dom. La prueba de inventario simula (`mock`) la respuesta HTTP para que no dependa de tener Express encendido durante la ejecución de las pruebas.

## Consideraciones importantes

- La persistencia actual de las pantallas se realiza en `localStorage` del navegador. Los cambios sobreviven a recargar la página en ese mismo navegador, pero todavía no se sincronizan entre distintas computadoras.
- El endpoint `/api/inventario` utiliza datos de demostración en memoria. La conexión de todos los módulos del POS con una base de datos del backend es una etapa posterior.
- Los usuarios y sus contraseñas son de demostración y se guardan localmente. No es autenticación segura para producción; en una versión productiva las contraseñas deben almacenarse con hash en el backend.
- Los tickets se generan como archivos PDF descargables mediante jsPDF.
- Los archivos Prisma/SQLite se conservaron como parte del trabajo previo, pero no son requisito para ejecutar el frontend y el servidor Express de esta versión.

## Credenciales de demostración

Las credenciales se entregan en un archivo TXT separado de este proyecto. El archivo de credenciales no está incluido en esta carpeta ni en el ZIP del código. La pantalla de inicio de sesión no muestra usuarios, contraseñas ni pistas de acceso.

## Perfiles de acceso de demostración

Las credenciales se entregan únicamente en el documento TXT independiente; no se muestran en la pantalla de inicio de sesión.

- **Administrador:** acceso total, incluida la identidad visual del sistema.
- **Dueño del negocio:** puede administrar usuarios y toda la operación, pero no puede cambiar el nombre del sistema, el logotipo ni la paleta de colores.
- **Trabajador:** acceso a los módulos de operación diaria; no administra usuarios ni el catálogo de productos.

En Productos y recetas, Admin y Dueño pueden agregar productos y categorías, editar nombre/precio/categoría y desactivar productos. Los productos inactivos dejan de aparecer en la toma de pedidos.

> Esta versión es una demostración local: las credenciales se validan en el frontend y se guardan en localStorage. Para uso real se debe implementar autenticación en el backend con contraseñas hasheadas y autorización por rol en cada endpoint.
