/* eslint-disable */
// import React from 'react'
// import { createRoot } from 'react-dom/client'

// import DeckGL from '@deck.gl/react'
// import { MapView } from '@deck.gl/core'
// import { TileLayer } from '@deck.gl/geo-layers'
// import { BitmapLayer, PathLayer } from '@deck.gl/layers'

// const INITIAL_VIEW_STATE = {
//   latitude: 47.65,
//   longitude: 7,
//   zoom: 4.5,
//   maxZoom: 20,
//   maxPitch: 89,
//   bearing: 0,
// }

// const COPYRIGHT_LICENSE_STYLE = {
//   position: 'absolute',
//   right: 0,
//   bottom: 0,
//   backgroundColor: 'hsla(0,0%,100%,.5)',
//   padding: '0 5px',
//   font: '12px/20px Helvetica Neue,Arial,Helvetica,sans-serif',
// }

// const LINK_STYLE = {
//   textDecoration: 'none',
//   color: 'rgba(0,0,0,.75)',
//   cursor: 'grab',
// }

// /* global window */
// const devicePixelRatio =
//   (typeof window !== 'undefined' && window.devicePixelRatio) || 1

// // function getTooltip({ tile }) {
// //   if (tile) {
// //     const { x, y, z } = tile.index
// //     return `tile: x: ${x}, y: ${y}, z: ${z}`
// //   }
// //   return null
// // }

// function Testing(showBorder = false, onTilesLoad) {
//   const tileLayer = new TileLayer({
//     // https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames#Tile_servers
//     data: ['https://test-dynamic-maps-osm.target.com/tile/{z}/{x}/{y}.png'],

//     // Since these OSM tiles support HTTP/2, we can make many concurrent requests
//     // and we aren't limited by the browser to a certain number per domain.
//     maxRequests: 20,

//     pickable: true,
//     onViewportLoad: onTilesLoad,
//     // autoHighlight: showBorder,
//     highlightColor: [60, 60, 60, 40],
//     // https://wiki.openstreetmap.org/wiki/Zoom_levels
//     minZoom: 0,
//     maxZoom: 19,
//     tileSize: 256,
//     zoomOffset: devicePixelRatio === 1 ? -1 : 0,
//     renderSubLayers: (props) => {
//       const [[west, south], [east, north]] = props.tile.boundingBox
//       const { data, ...otherProps } = props

//       return [
//         new BitmapLayer(otherProps, {
//           image: data,
//           bounds: [west, south, east, north],
//         }),
//         false &&
//           new PathLayer({
//             id: `${props.id}-border`,
//             data: [
//               [
//                 [west, north],
//                 [west, south],
//                 [east, south],
//                 [east, north],
//                 [west, north],
//               ],
//             ],
//             getPath: (d) => d,
//             getColor: [255, 0, 0],
//             widthMinPixels: 4,
//           }),
//       ]
//     },
//   })

//   return (
//     <DeckGL
//       layers={[tileLayer]}
//       views={new MapView({ repeat: true })}
//       initialViewState={INITIAL_VIEW_STATE}
//       controller={true}
//       // getTooltip={getTooltip}
//     >
//       <div style={COPYRIGHT_LICENSE_STYLE}>
//         {'© '}
//         <a
//           style={LINK_STYLE}
//           href="http://www.openstreetmap.org/copyright"
//           target="blank"
//         >
//           OpenStreetMap contributors
//         </a>
//       </div>
//     </DeckGL>
//   )
// }

// export default Testing
// import { PMTiles } from 'protomaps-leaflet';
// import { MapContainer, TileLayer } from 'react-leaflet';



// function Testing() {
//   const pmtilesUrl = 'https://build.protomaps.com/20231030.pmtiles';
//   return (
//     <MapContainer center={[51.505, -0.09]} zoom={13}>
//          <PMTiles url={pmtilesUrl} />
//          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
//        </MapContainer>
//   )
// }

// export default Testing




import React, { useEffect } from "react";
import Map from "react-map-gl/maplibre";
import layers from "protomaps-themes-base";

function Testing() {
  // useEffect(() => {
  //   let protocol = new Protocol();
  //   maplibregl.addProtocol("pmtiles", protocol.tile);
  //   return () => {
  //     maplibregl.removeProtocol("pmtiles");
  //   };
  // }, [])
  return (
    <Map
    style={{ width: '100vw', height: '100vh' }} 
        initialViewState={ {
          longitude: -74.006,
          latitude: 40.7128,
          zoom: 19,
        } }
        mapStyle={ {
          version: 8,
          sources: {
            protomaps: {
              type: "vector",
              tiles: [
                "https://api.protomaps.com/tiles/v3/{z}/{x}/{y}.mvt?key=1003762824b9687f",
              ],
              maxzoom: 6
            },
          },
          glyphs:
            "https://protomaps.github.io/basemaps-assets/fonts/{fontstack}/{range}.pbf",
          layers: layers("protomaps", "light"),
        } }
        attributionControl={false}
      />
  )
}

export default Testing
