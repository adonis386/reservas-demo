export type MotivoReserva =
  | "aniversario"
  | "cumpleanos"
  | "negocios"
  | "vacaciones"
  | "otro";

export type MobiliarioAdicional =
  | "cuna"
  | "silla_bebe"
  | "escritorio_extra"
  | "sofa_cama"
  | "ninguno";

export interface Apartamento {
  id: string;
  nombre: string;
  ciudad: string;
  descripcion: string;
  capacidad: number;
  precio_noche: number;
  imagen_url: string;
  amenities: string[];
}

export interface Reserva {
  id: string;
  documento_identidad: string;
  nombre_apellido: string;
  id_apartamento: string;
  fecha_llegada: string; // YYYY-MM-DD
  fecha_salida: string; // YYYY-MM-DD
  cantidad_huespedes: number;
  mobiliario_adicional: MobiliarioAdicional[];
  motivo: MotivoReserva;
  cortesia?: string | null;
  created_at: string;
}

export interface ReservaInput {
  documento_identidad: string;
  nombre_apellido: string;
  id_apartamento: string;
  fecha_llegada: string;
  fecha_salida: string;
  cantidad_huespedes: number;
  mobiliario_adicional: MobiliarioAdicional[];
  motivo: MotivoReserva;
}

export interface SessionUser {
  username: string;
  nombre: string;
  perfil: "huesped" | "admin";
}
