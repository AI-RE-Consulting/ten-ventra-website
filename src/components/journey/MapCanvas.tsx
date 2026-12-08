"use client";

import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import TILE_MANIFEST from "@/data/tileManifest.json";
import { cameraAt } from "@/lib/cameraPath";
import type { FallbackReason } from "@/lib/fallback";

const TILE_SOURCE = "https://api.mapbox.com/v4/mapbox.satellite";
const OWN_TILES = new Set<string>(TILE_MANIFEST);

// Mapbox's preload (jumpTo with preloadOnly) loads each tile and then drops it,
// so all it leaves behind is the browser's HTTP cache: scrolled fast, every view
// re-requests its tiles and shows blur or black until they decode again. This
// keeps each preloaded tile in the map's own memory cache instead, ready to
// draw. It reaches into Mapbox internals (checked against 3.28); if they change
// it does nothing and the journey behaves as it did before.
function keepPreloadedTiles(map: mapboxgl.Map) {
  try {
    type Tile = { uses: number; timeAdded?: number; tileID: { key: number }; hasData(): boolean; getExpiryTimeout(): number };
    type Done = (err?: Error | null) => void;
    const cache = (
      map as unknown as {
        style: {
          getOwnSourceCache(id: string): {
            _tiles: Record<number, unknown>;
            _cache: { has(id: unknown): boolean; add(id: unknown, tile: Tile, timeout: number): void };
            _loadTile(tile: Tile, done: Done): void;
          };
        };
      }
    ).style.getOwnSourceCache("mapbox");
    const load = cache._loadTile.bind(cache);
    cache._loadTile = (tile, done) =>
      load(tile, (err) => {
        done(err);
        // A tile the map is showing is in _tiles and already looked after.
        const loose = tile.uses === 0 && !cache._tiles[tile.tileID.key];
        if (!err && loose && tile.hasData() && !cache._cache.has(tile.tileID)) {
          // Mapbox fades a tile in from the time it was added; without one the
          // tile draws as nothing. Long ago means fully faded in.
          tile.timeAdded = 1;
          cache._cache.add(tile.tileID, tile, tile.getExpiryTimeout());
        }
      });
  } catch {
    // Internals moved: fall back to Mapbox's own behaviour.
  }
}

interface MapCanvasProps {
  onReady: (map: mapboxgl.Map) => void;
  onFail: (reason: FallbackReason) => void;
}

export default function MapCanvas({ onReady, onFail }: MapCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const callbacks = useRef({ onReady, onFail });

  useEffect(() => {
    callbacks.current = { onReady, onFail };
  });

  useEffect(() => {
    if (!containerRef.current) return;
    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN ?? "";
    mapboxgl.prewarm();

    const start = cameraAt(0);
    // The journey always flies the same path, so the imagery it needs is a
    // fixed set of tiles. Those are served from this site (public/tiles, built
    // by scripts/capture-tiles.mjs) so they load fast and cache for good.
    const style: mapboxgl.MapOptions["style"] = {
      version: 8,
      sources: {
        mapbox: {
          type: "raster",
          tiles: [`${window.location.origin}/tiles/{z}/{x}/{y}.webp`],
          // Drawn larger than the 256px images: a view needs under half as
          // many tiles, with no visible loss of sharpness at these altitudes.
          tileSize: 384,
          maxzoom: 16,
          attribution: "© Mapbox © Maxar",
        },
      },
      layers: [
        { id: "background", type: "background", paint: { "background-color": "rgb(4,7,14)" } },
        { id: "satellite", type: "raster", source: "mapbox" },
      ],
    };
    let map: mapboxgl.Map;
    try {
      map = new mapboxgl.Map({
        container: containerRef.current,
        style,
        projection: "globe",
        interactive: false,
        center: start.center,
        zoom: start.zoom,
        bearing: start.bearing,
        pitch: start.pitch,
        // By default Mapbox keeps only a few screens' worth of tiles in memory.
        // The journey holds its whole path (see keepPreloadedTiles); a phone's
        // path is under half the size of a desktop's.
        minTileCacheSize: window.matchMedia("(max-width: 767px)").matches ? 280 : 720,
        maxTileCacheSize: 4096,
        attributionControl: false,
        // A screen shape the capture did not cover can need a tile that is
        // not in the local set; that one comes from the source service.
        transformRequest: (url, type) => {
          const m = type === "Tile" ? /\/tiles\/(\d+\/\d+\/\d+)\.webp$/.exec(url) : null;
          if (m && !OWN_TILES.has(m[1])) return { url: `${TILE_SOURCE}/${m[1]}.webp?access_token=${mapboxgl.accessToken}` };
          return { url };
        },
      });
      // Mapbox ToS requires attribution; the compact control collapses it to
      // an expandable (i) so it stays compliant without the full text bar.
      map.addControl(new mapboxgl.AttributionControl({ compact: true }), "bottom-right");
    } catch {
      callbacks.current.onFail("map-error");
      return;
    }

    let loaded = false;
    // Hidden tabs freeze rAF, so the map can't render; keep re-arming the
    // watchdog until the tab is actually visible for a full window.
    let timeout = 0;
    const armWatchdog = () => {
      timeout = window.setTimeout(() => {
        if (loaded) return;
        if (document.hidden) {
          armWatchdog();
          return;
        }
        callbacks.current.onFail("map-timeout");
      }, 8000);
    };
    armWatchdog();

    map.on("style.load", () => {
      map.setFog({
        "horizon-blend": 0.02,
        color: "rgb(186, 210, 235)",
        "high-color": "rgb(36, 92, 223)",
        "space-color": "#000000",
        "star-intensity": 0.12,
      });
      map.setPaintProperty("satellite", "raster-fade-duration", 180);
    });

    map.on("error", (e) => {
      const err = e.error as { status?: number; message?: string } | undefined;
      const refused = err?.status === 401 || err?.status === 403;
      // Before the first draw, any refusal or failed request for the style means
      // there will be no map; afterwards a failed tile is just a missing tile.
      if (refused || /unauthorized|access token|forbidden/i.test(err?.message ?? "") || (!loaded && !err?.status)) {
        window.clearTimeout(timeout);
        callbacks.current.onFail("map-error");
      }
    });

    map.once("load", () => {
      loaded = true;
      window.clearTimeout(timeout);
      keepPreloadedTiles(map);
      const container = map.getContainer();
      container.style.transition = "opacity 700ms ease";
      container.style.opacity = "1";
      callbacks.current.onReady(map);
    });

    return () => {
      window.clearTimeout(timeout);
      map.remove();
    };
  }, []);

  return (
    <div className="fixed inset-0">
      <div ref={containerRef} className="h-full w-full" style={{ opacity: 0 }} />
    </div>
  );
}
