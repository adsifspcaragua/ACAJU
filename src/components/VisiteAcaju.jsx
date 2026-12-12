"use client";

import React, { useState, useEffect } from "react";
import "leaflet/dist/leaflet.css";

const ESTATISTICAS_PADRAO = [
  {
    numero: "25+",
    descricao: "ANOS DE ATUAÇÃO",
  },
  {
    numero: "14+",
    descricao: "TONELADAS DE LIXO COLETADAS",
  },
  {
    numero: "2",
    descricao: "CERTIFICAÇÕES FEDERAIS",
  },
  {
    numero: "47+",
    descricao: "AÇÕES ECOEDUCATIVAS REALIZADAS AO LONGO DE 20 ANOS",
  },
];

const LOCALIZACAO_ACAJU = {
  rua: "R. Izamira Pinto Santana, 560",
  bairroCidade: "Porto Novo — Caraguatatuba, SP",
  cep: "CEP 11667-220",
  position: [-23.69519, -45.43639],
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=R.+Izamira+Pinto+Santana,+560+-+Porto+Novo,+Caraguatatuba+-+SP,+11667-220",
  openStreetMapUrl:
    "https://www.openstreetmap.org/?mlat=-23.69519&mlon=-45.43639#map=16/-23.69519/-45.43639",
};

export default function VisiteAcaju({
  estatisticas = ESTATISTICAS_PADRAO,
  localizacao = LOCALIZACAO_ACAJU,
}) {
  const [hoveredMapsBtn, setHoveredMapsBtn] = useState(false);
  const [hoveredExpandBtn, setHoveredExpandBtn] = useState(false);
  const [leafletModules, setLeafletModules] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function loadLeaflet() {
      const L = (await import("leaflet")).default;
      const reactLeaflet = await import("react-leaflet");

      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl:
          "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
        iconUrl:
          "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
        shadowUrl:
          "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
      });

      const greenMarkerIcon = new L.Icon({
        iconUrl:
          "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png",
        shadowUrl:
          "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41],
      });

      if (isMounted) {
        setLeafletModules({
          MapContainer: reactLeaflet.MapContainer,
          TileLayer: reactLeaflet.TileLayer,
          Marker: reactLeaflet.Marker,
          Popup: reactLeaflet.Popup,
          greenMarkerIcon,
        });
      }
    }

    loadLeaflet();

    return () => {
      isMounted = false;
    };
  }, []);

  const MapContainer = leafletModules?.MapContainer;
  const TileLayer = leafletModules?.TileLayer;
  const Marker = leafletModules?.Marker;
  const Popup = leafletModules?.Popup;
  const greenMarkerIcon = leafletModules?.greenMarkerIcon;

  return (
    <div style={styles.wrapper}>
      <section style={styles.statsSection} aria-label="Números da ACAJU">
        <div style={styles.statsContainer}>
          {estatisticas.map((item, index) => (
            <div key={index} style={styles.statItem}>
              <span style={styles.statNumber}>{item.numero}</span>
              <span style={styles.statLabel}>{item.descricao}</span>
            </div>
          ))}
        </div>
      </section>

      <section style={styles.visitSection}>
        <div style={styles.visitContainer}>
          <span style={styles.eyebrow}>ONDE ESTAMOS</span>
          <h2 style={styles.title}>Visite a ACAJU</h2>

          <div style={styles.card}>
            <div style={styles.mapColumn}>
              {leafletModules ? (
                <MapContainer
                  center={localizacao.position}
                  zoom={15}
                  style={styles.mapContainer}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Marker position={localizacao.position} icon={greenMarkerIcon}>
                    <Popup>
                      <strong>Sede da ACAJU</strong>
                      <br />
                      {localizacao.rua}
                      <br />
                      {localizacao.bairroCidade}
                    </Popup>
                  </Marker>
                </MapContainer>
              ) : (
                <div
                  style={{
                    ...styles.mapContainer,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#6e6666",
                    fontSize: "14px",
                  }}
                >
                  Carregando mapa...
                </div>
              )}

              <a
                href={localizacao.openStreetMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHoveredExpandBtn(true)}
                onMouseLeave={() => setHoveredExpandBtn(false)}
                style={{
                  ...styles.expandMapBtn,
                  backgroundColor: hoveredExpandBtn ? "#690404" : "#8b0a0a",
                }}
              >
                Ver maior →
              </a>
            </div>

            <div style={styles.infoColumn}>
              <span style={styles.addressLabel}>ENDEREÇO</span>

              <div style={styles.addressRow}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="#c8232c"
                  style={styles.pinIcon}
                  aria-hidden="true"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />
                </svg>

                <div style={styles.addressDetails}>
                  <strong style={styles.streetText}>{localizacao.rua}</strong>
                  <span style={styles.cityText}>{localizacao.bairroCidade}</span>
                  <span style={styles.cepText}>{localizacao.cep}</span>
                </div>
              </div>

              <a
                href={localizacao.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHoveredMapsBtn(true)}
                onMouseLeave={() => setHoveredMapsBtn(false)}
                style={{
                  ...styles.googleMapsBtn,
                  backgroundColor: hoveredMapsBtn ? "#690404" : "#8b0a0a",
                }}
              >
                Abrir no Google Maps →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const styles = {
  wrapper: {
    width: "100%",
    fontFamily: "'Poppins', sans-serif",
  },
  statsSection: {
    width: "100%",
    backgroundColor: "#ffffff",
    padding: "56px 24px 64px 24px",
    boxSizing: "border-box",
  },
  statsContainer: {
    maxWidth: "980px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
    gap: "32px",
    textAlign: "center",
    alignItems: "start",
  },
  statItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  statNumber: {
    color: "#8b0a0a",
    fontSize: "40px",
    fontWeight: "700",
    lineHeight: "1.1",
    marginBottom: "10px",
  },
  statLabel: {
    color: "#8b0a0a",
    fontSize: "11px",
    fontWeight: "600",
    letterSpacing: "0.8px",
    textTransform: "uppercase",
    lineHeight: "1.45",
    maxWidth: "210px",
  },
  visitSection: {
    width: "100%",
    backgroundColor: "#f6f2eb",
    padding: "64px 24px 80px 24px",
    boxSizing: "border-box",
  },
  visitContainer: {
    maxWidth: "980px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  eyebrow: {
    color: "#8b0a0a",
    fontSize: "11px",
    fontWeight: "700",
    letterSpacing: "1.8px",
    textTransform: "uppercase",
    marginBottom: "8px",
  },
  title: {
    color: "#241e1e",
    fontSize: "30px",
    fontWeight: "600",
    margin: "0 0 40px 0",
    textAlign: "center",
  },
  card: {
    width: "100%",
    backgroundColor: "#ffffff",
    display: "flex",
    flexWrap: "wrap",
    boxShadow: "0 6px 24px rgba(0, 0, 0, 0.06)",
    overflow: "hidden",
  },
  mapColumn: {
    position: "relative",
    flex: "1 1 440px",
    minHeight: "310px",
    backgroundColor: "#e5e3df",
  },
  mapContainer: {
    width: "100%",
    height: "100%",
    minHeight: "310px",
    zIndex: 1,
  },
  expandMapBtn: {
    position: "absolute",
    bottom: "10px",
    right: "10px",
    zIndex: 1000,
    backgroundColor: "#8b0a0a",
    color: "#ffffff",
    fontSize: "11px",
    fontWeight: "600",
    textDecoration: "none",
    padding: "6px 12px",
    borderRadius: "2px",
    transition: "background-color 0.2s ease",
  },
  infoColumn: {
    flex: "1 1 380px",
    padding: "44px 48px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    boxSizing: "border-box",
  },
  addressLabel: {
    color: "#8b0a0a",
    fontSize: "11px",
    fontWeight: "700",
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    marginBottom: "16px",
  },
  addressRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
    marginBottom: "28px",
  },
  pinIcon: {
    flexShrink: 0,
    marginTop: "3px",
  },
  addressDetails: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  streetText: {
    color: "#241e1e",
    fontSize: "16px",
    fontWeight: "700",
    lineHeight: "1.4",
  },
  cityText: {
    color: "#4a4343",
    fontSize: "14px",
    fontWeight: "400",
    lineHeight: "1.4",
  },
  cepText: {
    color: "#6e6666",
    fontSize: "13px",
    fontWeight: "400",
    lineHeight: "1.4",
  },
  googleMapsBtn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#8b0a0a",
    color: "#ffffff",
    fontSize: "13px",
    fontWeight: "600",
    textDecoration: "none",
    padding: "13px 24px",
    borderRadius: "2px",
    transition: "background-color 0.25s ease",
  },
};