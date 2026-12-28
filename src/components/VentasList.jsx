import React from "react";
import { Link } from "react-router-dom";
import "../assets/Ventas.css";
const mercadoLibreUrl =
  "https://listado.mercadolibre.com.uy/inmuebles/_CustId_1335317086";
function VentasList() {
  return (
    <section className="ventas-ml-section">
      <div className="ventas-ml-container">

        <div className="ventas-ml-content">
          <span className="ventas-ml-tag">
            PROPIEDADES EN VENTA
          </span>

          <h2>
            Encontrá tu próximo hogar
          </h2>

          <p>
            Conocé todas nuestras propiedades disponibles.
            Explorá casas, apartamentos y oportunidades
            inmobiliarias en nuestro catálogo de Mercado Libre.
          </p>

          <a
            href={mercadoLibreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ventas-ml-button"
          >
            <span className="ventas-ml-logo">
              M
            </span>

            <span className="ventas-ml-button-text">
              <strong>Ver propiedades</strong>
              <small>En Mercado Libre</small>
            </span>

            <span className="ventas-ml-arrow">
              ↗
            </span>
          </a>

          <span className="ventas-ml-footer">
            <i className="fa fa-external-link-alt"></i>
            Serás redirigido a Mercado Libre
          </span>
        </div>

        <div className="ventas-ml-image">
          <img
            src="/img/Casa-4-1.jpg"
            alt="Propiedades disponibles"
          />

          <div className="ventas-ml-image-overlay">
            <span>Descubrí nuestras propiedades</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default VentasList;