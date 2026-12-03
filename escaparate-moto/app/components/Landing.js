"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { NOMBRE } from "../config";
import { registrar } from "../lib/eventos";

export default function Landing() {
  const [conSesion, setConSesion] = useState(false);

  // Quien vuelve de un correo de Supabase (confirmación, recuperar contraseña)
  // pasa directo al muro conservando los datos de la URL. Quien ya tiene sesión
  // ve la landing igualmente, con el botón cambiado.
  useEffect(() => {
    registrar("visita_landing", null, true);
    const h = window.location.hash || "";
    if (/access_token|refresh_token|type=|error=/.test(h) || /[?&]code=/.test(window.location.search)) {
      window.location.replace("/muro" + window.location.search + h);
      return;
    }
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) setConSesion(true);
    });
  }, []);

  return (
    <>
      <header className="cabecera">
        <a className="logo" href="/">
          {NOMBRE}
        </a>
        <nav className="menu" aria-label="Principal">
          <a href="/muro">Muro</a>
          <a href="/muro">Entrar</a>
        </nav>
      </header>
      <main className="principal landing">
        <h1 className="landing-titulo">Tu garaje, tus marcas, tu inspiración.</h1>
        <p className="landing-sub">
          Crea tu garaje en menos de un minuto, descubre marcas con su historia e inspírate con otros motoristas.
        </p>
        <p className="landing-acciones">
          {conSesion ? (
            <a className="enlace-tienda" href="/muro">
              Ir a mi muro
            </a>
          ) : (
            <>
              <a className="enlace-tienda" href="/muro?crear=1">
                Crea tu garaje gratis
              </a>
              <a className="enlace-marca" href="/muro">
                Ver el muro
              </a>
            </>
          )}
        </p>

        <section className="landing-pasos" aria-labelledby="pasos-titulo">
          <h2 id="pasos-titulo">Build your garage</h2>
          <ol>
            <li>
              <b>1. Crea tu cuenta</b>
              <span>Usuario, correo y contraseña. Te mandamos un correo para confirmarla.</span>
            </li>
            <li>
              <b>2. Añade tu moto</b>
              <span>Marca, modelo y año. La foto es opcional.</span>
            </li>
            <li>
              <b>3. Comparte tu garaje</b>
              <span>Tienes un enlace propio para enseñárselo a quien quieras.</span>
            </li>
          </ol>
        </section>

        <div className="landing-bloques">
          <section>
            <h2>Descubre marcas</h2>
            <p>Fichas con origen, historia y fuentes de las marcas de motos, ropa, cascos y componentes.</p>
          </section>
          <section>
            <h2>Inspírate</h2>
            <p>Un muro de motos y estilos para ver ideas, guardar lo que te gusta y seguir tus marcas favoritas.</p>
          </section>
          <section>
            <h2>Enseña tu garaje</h2>
            <p>Crea tu perfil, añade tus motos y comparte fotos con la comunidad.</p>
          </section>
        </div>
      </main>
    </>
  );
}
