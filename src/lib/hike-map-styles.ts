import type { LayerSpecification, StyleSpecification } from 'maplibre-gl';

export const mapStyles = {
  light: 'https://tiles.openfreemap.org/styles/liberty',
  dark: 'https://tiles.openfreemap.org/styles/fiord',
} as const;

export function withMountainRelief(style: StyleSpecification, theme: keyof typeof mapStyles): StyleSpecification {
  const dark = theme === 'dark';
  const layers = style.layers.filter(layer => layer.type !== 'raster');
  const relief: LayerSpecification = {
    id: 'mountain-relief',
    type: 'hillshade',
    source: 'elevation',
    paint: {
      'hillshade-exaggeration': dark ? 0.54 : 0.43,
      'hillshade-shadow-color': dark ? '#08131b' : '#536754',
      'hillshade-highlight-color': dark ? '#afc6ba' : '#fff8dc',
      'hillshade-accent-color': dark ? '#344c4a' : '#738774',
    },
  };
  // Shade the land before drawing roads, rivers, and labels.
  const foreground = layers.findIndex(layer => layer.type === 'line' || layer.type === 'symbol');
  layers.splice(foreground < 0 ? layers.length : foreground, 0, relief);
  layers.push({
    id: 'named-summits',
    type: 'symbol',
    source: 'openmaptiles',
    'source-layer': 'mountain_peak',
    minzoom: 9,
    filter: ['has', 'name'],
    layout: {
      'symbol-sort-key': ['coalesce', ['get', 'rank'], 100],
      'text-field': ['concat', '▲ ', ['coalesce', ['get', 'name:en'], ['get', 'name']]],
      'text-font': ['Noto Sans Regular'],
      'text-size': ['interpolate', ['linear'], ['zoom'], 9, 10, 14, 12],
      'text-max-width': 11,
      'text-padding': 4,
    },
    paint: {
      'text-color': dark ? '#bfcdb7' : '#435943',
      'text-halo-color': dark ? '#18312e' : '#eef2e8',
      'text-halo-width': 1.2,
    },
  });

  return {
    ...style,
    sources: {
      ...style.sources,
      elevation: {
        type: 'raster-dem',
        url: 'https://tiles.mapterhorn.com/tilejson.json',
        encoding: 'terrarium',
        tileSize: 512,
      },
    },
    layers,
  };
}
