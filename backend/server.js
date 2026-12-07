const express = require('express')
const cors = require('cors')
const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '.env') })

const app = express()
const PORT = Number(process.env.PORT) || 4000

app.use(cors())
app.use(express.json())

// Endpoint básico para comprobar que el servidor está disponible.
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, message: 'API GastroStock funcionando' })
})

// Datos iniciales de demostración. Se conectarán a Prisma/SQLite en la siguiente etapa.
const inventarioDemo = [
  { id: 1, name: 'Café en grano', unit: 'g', stock: 2500, min: 500, group: 'Materia prima' },
  { id: 2, name: 'Leche entera', unit: 'ml', stock: 4000, min: 1000, group: 'Materia prima' },
  { id: 3, name: 'Vasos desechables', unit: 'pza', stock: 80, min: 100, group: 'Empaques y desechables' }
]

app.get('/api/inventario', (_req, res) => {
  res.json(inventarioDemo)
})

app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(500).json({ message: 'Error interno del servidor' })
})

app.listen(PORT, '0.0.0.0', () => {
  console.log(`API GastroStock disponible en http://localhost:${PORT}`)
})
