# Demo Reservas

## Arranque

```bash
cd web
npm install
npm run dev
```

Abre http://localhost:3000

## Login demo

- Usuario: `huesped`
- Contraseña: `demo123`

Tras entrar verás la lista de apartamentos. Al seleccionar uno:
- Calendario estilo Airbnb con fechas ocupadas
- Formulario de reserva

## Campos de reserva

- documento de identidad
- nombre y apellido
- id_apartamento
- fecha llegada / fecha salida
- cantidad de huéspedes
- mobiliario adicional
- motivo

Cortesías:
- **Aniversario** → par de botellas de vino
- **Cumpleaños** → pancarta de Feliz Cumpleaños

## Supabase

SQL listo en `supabase/migrations/001_init.sql`.
La demo actual guarda reservas en memoria del servidor (se reinicia al reiniciar `next dev`).
