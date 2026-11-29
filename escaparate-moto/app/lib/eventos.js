import { supabase } from "./supabase";

// Origen de la visita: viene del parámetro ?ref= del enlace (p. ej. ?ref=instagram).
// Solo se aceptan etiquetas sencillas (letras, números, guion) para no guardar nada raro.
// Se recuerda durante la sesión para asociarlo a registro, primera moto, etc.
function origenActual() {
  try {
    const ref = (new URLSearchParams(window.location.search).get("ref") || "").trim().toLowerCase();
    if (/^[a-z0-9_-]{1,40}$/.test(ref)) {
      try {
        window.sessionStorage.setItem("crank_ref", ref);
      } catch (e) {
        /* sin almacenamiento */
      }
      return ref;
    }
    return window.sessionStorage.getItem("crank_ref") || null;
  } catch (e) {
    return null;
  }
}

// Registra un evento de uso (analítica mínima, sin cookies).
// Nunca lanza errores ni bloquea la app: si falla, se ignora.
export function registrar(evento, userId = null, unaVezPorSesion = false) {
  try {
    if (!supabase || typeof window === "undefined") return;
    const ruta = window.location.pathname.slice(0, 200);
    const clave = "ev_" + evento + ":" + ruta;
    if (unaVezPorSesion) {
      try {
        if (window.sessionStorage.getItem(clave)) return;
      } catch (e) {
        /* sin almacenamiento: se registra igualmente */
      }
    }
    Promise.resolve(supabase.from("eventos").insert({ evento, user_id: userId, ruta, origen: origenActual() }))
      .then(({ error }) => {
        if (!error && unaVezPorSesion) {
          try {
            window.sessionStorage.setItem(clave, "1");
          } catch (e) {
            /* ignorar */
          }
        }
      })
      .catch(() => {});
  } catch (e) {
    /* ignorar */
  }
}
