
import React from "react";
import "../assets/DetallesAlquier.css";

const mercadoLibreUrl =
  "https://listado.mercadolibre.com.uy/inmuebles/_CustId_1335317086";

function AlquilerList() {
  return (
    <section className="alquiler-ml-section">
      <div className="alquiler-ml-container">

        <div className="alquiler-ml-content">
          <span className="alquiler-ml-tag">
            PROPIEDADES EN ALQUILER
          </span>

          <h2>
            Encontrá tu próximo lugar
          </h2>

          <p>
            Explorá nuestras opciones de alquiler.
            Conocé casas y apartamentos disponibles
            y encontrá el espacio ideal para vos.
          </p>

          <a
            href={mercadoLibreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="alquiler-ml-button"
          >
            <span className="alquiler-ml-logo">
              M
            </span>

            <span className="alquiler-ml-button-text">
              <strong>Ver alquileres</strong>
              <small>En Mercado Libre</small>
            </span>

            <span className="alquiler-ml-arrow">
              ↗
            </span>
          </a>

          <span className="alquiler-ml-footer">
            <i className="fa fa-external-link-alt"></i>
            Serás redirigido a Mercado Libre
          </span>
        </div>

        <div className="alquiler-ml-image">
          <img
            src="/img/Alquiler-6.jpg"
            alt="Propiedades disponibles en alquiler"
          />

          <div className="alquiler-ml-image-overlay">
            <span>Descubrí nuestros alquileres</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default AlquilerList;
