/* eslint-disable */
// import React from 'react'
// import { MapContainer, TileLayer } from 'react-leaflet'
// import { DeckGL } from '@deck.gl/react'
// import { GeoJsonLayer } from '@deck.gl/layers'
// // import { MapLayer } from 'deck.gl-leaflet';
// import 'leaflet/dist/leaflet.css'

// function MyMapView() {
//   const [viewport, setViewport] = React.useState({
//     latitude: 37.78,
//     longitude: -122.45,
//     zoom: 12,
//     bearing: 0,
//     pitch: 0,
//   })

//   const geoJsonLayer = new GeoJsonLayer({
//     id: 'geojson-layer',
//     data: geojsonData,
//     filled: true,
//     pointRadiusMinPixels: 5,
//     pointRadiusMaxPixels: 10,
//     getPointRadius: 100,
//     getFillColor: [255, 0, 0, 200],
//     getLineColor: [0, 0, 0, 200],
//   })

//   return (
//     <DeckGL
//       initialViewState={viewport}
//       controller={true}
//       layers={[geoJsonLayer]}
//       onViewStateChange={(newViewState) => setViewport(newViewState.viewState)}
//     >
//       <Map
//         {...viewport}
//         width="100%"
//         height="100%"
//         mapStyle="https://a.tile.openstreetmap.org/{z}/{x}/{y}.png"
//         onViewportChange={setViewport}
//       />
//     </DeckGL>
//   )
// }
// export default MyMapView
