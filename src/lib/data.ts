import type { Apartamento, MotivoReserva, MobiliarioAdicional } from "./types";

export const APARTAMENTOS: Apartamento[] = [
  {
    id: "apt-01",
    nombre: "Loft Centro Histórico",
    ciudad: "Caracas",
    descripcion:
      "Espacio luminoso a pocas cuadras de plazas y cafés. Ideal para estancias cortas o escapadas de fin de semana.",
    capacidad: 4,
    precio_noche: 48,
    imagen_url:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
    amenities: ["Wifi", "Cocina", "Escritorio", "A/C"],
  },
  {
    id: "apt-02",
    nombre: "Casa con patio",
    ciudad: "Valencia",
    descripcion:
      "Casa amplia con patio privado, perfecta para familias o celebraciones íntimas.",
    capacidad: 6,
    precio_noche: 72,
    imagen_url:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
    amenities: ["Wifi", "Patio", "Parqueadero", "Lavadora"],
  },
  {
    id: "apt-03",
    nombre: "Studio minimal",
    ciudad: "Maracaibo",
    descripcion:
      "Studio compacto y moderno para 1–2 personas, con excelente iluminación natural.",
    capacidad: 2,
    precio_noche: 39,
    imagen_url:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
    amenities: ["Wifi", "Cocina", "TV"],
  },
  {
    id: "apt-04",
    nombre: "Suite terraza",
    ciudad: "Barquisimeto",
    descripcion:
      "Suite con terraza y vista abierta. Ideal para aniversarios y celebraciones especiales.",
    capacidad: 3,
    precio_noche: 55,
    imagen_url:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80",
    amenities: ["Wifi", "Terraza", "Cocina", "A/C"],
  },
];

export const MOTIVO_OPTIONS: {
  value: MotivoReserva;
  label: string;
  cortesia: string | null;
}[] = [
  {
    value: "aniversario",
    label: "Aniversario",
    cortesia: "Par de botellas de vino de cortesía",
  },
  {
    value: "cumpleanos",
    label: "Cumpleaños",
    cortesia: "Pancarta de Feliz Cumpleaños",
  },
  { value: "negocios", label: "Negocios", cortesia: null },
  { value: "vacaciones", label: "Vacaciones", cortesia: null },
  { value: "otro", label: "Otro", cortesia: null },
];

export const MOBILIARIO_OPTIONS: {
  value: MobiliarioAdicional;
  label: string;
}[] = [
  { value: "cuna", label: "Cuna" },
  { value: "silla_bebe", label: "Silla de bebé" },
  { value: "escritorio_extra", label: "Escritorio extra" },
  { value: "sofa_cama", label: "Sofá cama" },
  { value: "ninguno", label: "Ninguno" },
];

export function getApartamento(id: string) {
  return APARTAMENTOS.find((a) => a.id === id);
}

export function getCortesia(motivo: MotivoReserva) {
  return MOTIVO_OPTIONS.find((m) => m.value === motivo)?.cortesia ?? null;
}

/** Demo credentials — perfil huésped */
export const DEMO_USERS = {
  huesped: {
    username: "huesped",
    password: "demo123",
    nombre: "Huésped Demo",
    perfil: "huesped" as const,
  },
};
