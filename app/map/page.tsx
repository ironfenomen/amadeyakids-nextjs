"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useRef, useState } from "react";
import styles from "./map.module.css";

function readNumber(params: URLSearchParams, key: string, min: number, max: number) {
  const value = Number(params.get(key));
  return Number.isFinite(value) && value >= min && value <= max ? value : null;
}

export default function MapPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [routeUrl, setRouteUrl] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    let disposed = false;
    let map: import("maplibre-gl").Map | undefined;

    async function initialize() {
      const params = new URLSearchParams(window.location.search);
      const longitude = readNumber(params, "lon", -180, 180);
      const latitude = readNumber(params, "lat", -85, 85);
      const markerLongitude = readNumber(params, "markerLon", -180, 180);
      const markerLatitude = readNumber(params, "markerLat", -85, 85);
      const zoom = readNumber(params, "zoom", 1, 21);

      if (
        longitude === null || latitude === null || markerLongitude === null ||
        markerLatitude === null || zoom === null || !containerRef.current
      ) {
        setError(true);
        return;
      }

      setRouteUrl(
        `https://yandex.ru/maps/?rtext=~${markerLatitude}%2C${markerLongitude}&rtt=auto`
      );

      try {
        const maplibre = await import("maplibre-gl");
        if (disposed || !containerRef.current) return;
        maplibre.setWorkerUrl(
          new URL("maplibre-gl/dist/maplibre-gl-worker.mjs", import.meta.url).toString()
        );

        map = new maplibre.Map({
          container: containerRef.current,
          style: "https://tiles.openfreemap.org/styles/bright",
          center: [longitude, latitude],
          zoom,
          cooperativeGestures: true,
        });

        map.addControl(new maplibre.NavigationControl({ showCompass: false }), "top-right");
        new maplibre.Marker({ color: "#1e78b7" })
          .setLngLat([markerLongitude, markerLatitude])
          .addTo(map);

        const title = params.get("title") || "Медицинский центр Амадея";
        const address = params.get("address") || "Ставрополь";
        new maplibre.Popup({ closeButton: false, closeOnClick: false, offset: 24 })
          .setLngLat([markerLongitude, markerLatitude])
          .setText(`${title} · ${address}`)
          .addTo(map);

        map.once("load", () => {
          if (!disposed) {
            setError(false);
            document.title = `${title} — карта проезда`;
          }
        });
        map.on("error", () => {
          if (!disposed && !map?.isStyleLoaded()) setError(true);
        });
      } catch {
        if (!disposed) setError(true);
      }
    }

    void initialize();
    return () => {
      disposed = true;
      map?.remove();
    };
  }, []);

  return (
    <main className={styles.viewport}>
      <div ref={containerRef} className={styles.map} aria-label="Интерактивная карта" />
      {routeUrl && (
        <a className={styles.route} href={routeUrl} target="_blank" rel="noopener noreferrer">
          Построить маршрут
        </a>
      )}
      {error && <p className={styles.error}>Не удалось загрузить карту. Попробуйте открыть маршрут.</p>}
    </main>
  );
}
