export interface MountainHike {
  name: string;
  latitude: number;
  longitude: number;
  elevationMetres: number;
  hikedOn?: string;
  postUrl?: string;
}

export const mountainHikes: MountainHike[] = [
  {
    // Summit waypoint and elevation in the Flatiron and Needle Peak GPX.
    // https://sonnybou.ca/ssbou2025/flatironneedle.html
    name: 'Flatiron Peak',
    latitude: 49.56542,
    longitude: -121.15369,
    elevationMetres: 1903,
    hikedOn: '2026-05-31',
    postUrl: '/posts/needle-peak',
  },
  {
    // Summit waypoint and elevation published by Hope Cascades & Canyons.
    // https://tourismhcc.ca/listings/needle-peak
    name: 'Needle Peak',
    latitude: 49.57124,
    longitude: -121.12513,
    elevationMetres: 2092,
    hikedOn: '2026-05-31',
    postUrl: '/posts/needle-peak',
  },
  {
    // https://cdnrockiesdatabases.ca/peaks/763
    name: 'Mount Lawrence Grassi',
    latitude: 51.0531,
    longitude: -115.392,
    elevationMetres: 2685,
  },
  {
    // https://www.peakbagger.com/peak.aspx?pid=-33974
    // https://albertaparks.ca/media/6496194/spray-valley-pp-trail-map-north.pdf
    name: "Miner's Peak",
    latitude: 51.05889,
    longitude: -115.3975,
    elevationMetres: 2473,
  },
  {
    // https://www.albertaparks.ca/media/6496038/2019-bow-valley-map.pdf
    name: 'Ha Ling Peak',
    latitude: 51.06417,
    longitude: -115.39972,
    elevationMetres: 2408,
  },
  {
    // https://peakbagger.com/peak.aspx?pid=138698
    name: 'East End of Rundle',
    latitude: 51.080649,
    longitude: -115.421181,
    elevationMetres: 2567,
  },
  {
    // https://peakbagger.com/peak.aspx?pid=30695
    name: 'Grotto Mountain',
    latitude: 51.087907,
    longitude: -115.267587,
    elevationMetres: 2726,
  },
  {
    // https://cdnrockiesdatabases.ca/peaks/752
    name: 'Mount Lady MacDonald',
    latitude: 51.1222,
    longitude: -115.3171,
    elevationMetres: 2606,
  },
  {
    // https://geonames.nrcan.gc.ca/search-place-names/unique?id=IAFIB
    // https://hikealberta.ca/trail/mount_lougheed_route/
    name: 'Mount Lougheed',
    latitude: 50.96556,
    longitude: -115.2625,
    elevationMetres: 3107,
  },
  {
    // Banff-side hiking summit: https://publications.gc.ca/collections/collection_2012/pc/R64-391-2012-eng.pdf
    name: 'Mount Rundle',
    latitude: 51.14778,
    longitude: -115.49444,
    elevationMetres: 2949,
  },
  {
    // https://cdnrockiesdatabases.ca/peaks/219
    name: 'Cascade Mountain',
    latitude: 51.2286,
    longitude: -115.563,
    elevationMetres: 2998,
  },
  {
    // https://cdnrockiesdatabases.ca/peaks/1425
    name: 'Tunnel Mountain',
    latitude: 51.1769,
    longitude: -115.555,
    elevationMetres: 1692,
  },
  {
    // Main summit: https://cdnrockiesdatabases.ca/peaks/1342
    name: 'Sulphur Mountain',
    latitude: 51.1233,
    longitude: -115.556,
    elevationMetres: 2451,
  },
  {
    // https://cdnrockiesdatabases.ca/peaks/1554
    name: 'Mount Yamnuska',
    latitude: 51.1244,
    longitude: -115.118,
    elevationMetres: 2240,
  },
  {
    // https://cdnrockiesdatabases.ca/peaks/1376
    name: 'Mount Temple',
    latitude: 51.3508,
    longitude: -116.206,
    elevationMetres: 3543,
  },
  {
    // https://cdnrockiesdatabases.ca/peaks/70
    name: 'Mount Babel',
    latitude: 51.3061,
    longitude: -116.163,
    elevationMetres: 3101,
  },
  {
    // https://geonames.nrcan.gc.ca/search-place-names/unique?id=IAPCD
    // https://cdnrockiesdatabases.ca/peaks/1512
    name: 'Whistlers Peak',
    latitude: 52.826944,
    longitude: -118.132778,
    elevationMetres: 2464,
  },
  {
    // https://cdnrockiesdatabases.ca/peaks/675
    name: 'Indian Ridge',
    latitude: 52.8106,
    longitude: -118.159,
    elevationMetres: 2752,
  },
  {
    // https://www.geoweb.dnv.org/products/maps/singles/24x36_Topo_SeymourArea.pdf
    name: 'Mount Seymour',
    latitude: 49.39333,
    longitude: -122.94444,
    elevationMetres: 1452,
  },
  {
    // https://www.peakbagger.com/peak.aspx?pid=34098
    name: 'West Lion',
    latitude: 49.457831,
    longitude: -123.186184,
    elevationMetres: 1654,
  },
  {
    // https://www.peakbagger.com/peak.aspx?pid=35804
    name: 'Saint Marks Summit',
    latitude: 49.428188,
    longitude: -123.206156,
    elevationMetres: 1356,
  },
  {
    // https://www.peakbagger.com/peak.aspx?pid=31211
    name: 'Brunswick Mountain',
    latitude: 49.487418,
    longitude: -123.197173,
    elevationMetres: 1788,
  },
  {
    // Viewpoint location from OpenStreetMap, elevation from the SRTM 30 m terrain model.
    // https://www.openstreetmap.org/node/3564769397
    name: 'Tunnel Bluffs',
    latitude: 49.49002,
    longitude: -123.2374,
    elevationMetres: 668,
  },
  {
    // Third Peak: https://www.peakbagger.com/peak.aspx?pid=27627
    name: 'Stawamus Chief',
    latitude: 49.68602,
    longitude: -123.134933,
    elevationMetres: 702,
  },
  {
    // https://apps.gov.bc.ca/pub/bcgnws/names/15270.html
    // https://quickdrawpublications.com/wp-content/uploads/page%20samples/SH-Page-Sample1.pdf
    name: 'Panorama Ridge (Garibaldi)',
    latitude: 49.95389,
    longitude: -123.01389,
    elevationMetres: 2133,
  },
  {
    // North summit: https://www.peakbagger.com/peak.aspx?pid=34101
    name: 'Golden Ears',
    latitude: 49.362861,
    longitude: -122.507363,
    elevationMetres: 1716,
  },
  {
    // https://apps.gov.bc.ca/pub/bcgnws/names/1723.html
    name: 'Edge Peak',
    latitude: 49.35611,
    longitude: -122.49806,
    elevationMetres: 1680,
  },
  {
    // https://apps.gov.bc.ca/pub/bcgnws/names/39496.html
    // https://www.geoweb.dnv.org/products/maps/singles/24x36_Topo_SeymourArea.pdf
    name: 'Dog Mountain',
    latitude: 49.37373,
    longitude: -122.9703,
    elevationMetres: 1054,
  },
  {
    // https://geonames.nrcan.gc.ca/search-place-names/unique?id=IAFVE
    // https://parks.canada.ca/pn-np/ab/jasper/visit/accessible.aspx
    name: 'Mount Edith Cavell',
    latitude: 52.667222,
    longitude: -118.056667,
    elevationMetres: 3363,
  },
  {
    // https://mapcarta.com/N1690018369
    name: 'West Crown (Beauty Peak)',
    latitude: 49.4042,
    longitude: -123.1009,
    elevationMetres: 1401,
  },
  {
    // https://www.peakbagger.com/peak.aspx?pid=34096
    name: 'Goat Mountain',
    latitude: 49.403762,
    longitude: -123.079013,
    elevationMetres: 1401,
  },
  {
    // https://mapcarta.com/N9156620028
    name: 'Goat Ridge Peak',
    latitude: 49.4026,
    longitude: -123.0598,
    elevationMetres: 1269,
  },
  {
    // https://www.peakbagger.com/peak.aspx?pid=50849
    name: 'Little Goat Mountain',
    latitude: 49.398096,
    longitude: -123.083263,
    elevationMetres: 1323,
  },
  {
    // https://www.peakbagger.com/peak.aspx?pid=30397
    name: 'Dam Mountain',
    latitude: 49.394268,
    longitude: -123.081144,
    elevationMetres: 1349,
  },
  {
    // https://www.peakbagger.com/peak.aspx?pid=882
    name: 'Grouse Mountain',
    latitude: 49.386138,
    longitude: -123.076554,
    elevationMetres: 1231,
  },
  {
    // https://mapcarta.com/N10007060631
    name: 'Senate Peak',
    latitude: 49.3851,
    longitude: -123.057,
    elevationMetres: 1146,
  },
  {
    // South summit: https://www.peakbagger.com/peak.aspx?pid=66136
    name: 'Mount Fromme',
    latitude: 49.383434,
    longitude: -123.056196,
    elevationMetres: 1178,
  },
];
