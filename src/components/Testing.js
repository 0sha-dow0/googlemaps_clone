/* eslint-disable */
// // import React from 'react'
// // import { createRoot } from 'react-dom/client'

// // import DeckGL from '@deck.gl/react'
// // import { MapView } from '@deck.gl/core'
// // import { TileLayer } from '@deck.gl/geo-layers'
// // import { BitmapLayer, PathLayer } from '@deck.gl/layers'

// // const INITIAL_VIEW_STATE = {
// //   latitude: 47.65,
// //   longitude: 7,
// //   zoom: 4.5,
// //   maxZoom: 20,
// //   maxPitch: 89,
// //   bearing: 0,
// // }

// // const COPYRIGHT_LICENSE_STYLE = {
// //   position: 'absolute',
// //   right: 0,
// //   bottom: 0,
// //   backgroundColor: 'hsla(0,0%,100%,.5)',
// //   padding: '0 5px',
// //   font: '12px/20px Helvetica Neue,Arial,Helvetica,sans-serif',
// // }

// // const LINK_STYLE = {
// //   textDecoration: 'none',
// //   color: 'rgba(0,0,0,.75)',
// //   cursor: 'grab',
// // }

// // /* global window */
// // const devicePixelRatio =
// //   (typeof window !== 'undefined' && window.devicePixelRatio) || 1

// // // function getTooltip({ tile }) {
// // //   if (tile) {
// // //     const { x, y, z } = tile.index
// // //     return `tile: x: ${x}, y: ${y}, z: ${z}`
// // //   }
// // //   return null
// // // }

// // function Testing(showBorder = false, onTilesLoad) {
// //   const tileLayer = new TileLayer({
// //     // https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames#Tile_servers
// //     data: ['https://test-dynamic-maps-osm.target.com/tile/{z}/{x}/{y}.png'],

// //     // Since these OSM tiles support HTTP/2, we can make many concurrent requests
// //     // and we aren't limited by the browser to a certain number per domain.
// //     maxRequests: 20,

// //     pickable: true,
// //     onViewportLoad: onTilesLoad,
// //     // autoHighlight: showBorder,
// //     highlightColor: [60, 60, 60, 40],
// //     // https://wiki.openstreetmap.org/wiki/Zoom_levels
// //     minZoom: 0,
// //     maxZoom: 19,
// //     tileSize: 256,
// //     zoomOffset: devicePixelRatio === 1 ? -1 : 0,
// //     renderSubLayers: (props) => {
// //       const [[west, south], [east, north]] = props.tile.boundingBox
// //       const { data, ...otherProps } = props

// //       return [
// //         new BitmapLayer(otherProps, {
// //           image: data,
// //           bounds: [west, south, east, north],
// //         }),
// //         false &&
// //           new PathLayer({
// //             id: `${props.id}-border`,
// //             data: [
// //               [
// //                 [west, north],
// //                 [west, south],
// //                 [east, south],
// //                 [east, north],
// //                 [west, north],
// //               ],
// //             ],
// //             getPath: (d) => d,
// //             getColor: [255, 0, 0],
// //             widthMinPixels: 4,
// //           }),
// //       ]
// //     },
// //   })

// //   return (
// //     <DeckGL
// //       layers={[tileLayer]}
// //       views={new MapView({ repeat: true })}
// //       initialViewState={INITIAL_VIEW_STATE}
// //       controller={true}
// //       // getTooltip={getTooltip}
// //     >
// //       <div style={COPYRIGHT_LICENSE_STYLE}>
// //         {'© '}
// //         <a
// //           style={LINK_STYLE}
// //           href="http://www.openstreetmap.org/copyright"
// //           target="blank"
// //         >
// //           OpenStreetMap contributors
// //         </a>
// //       </div>
// //     </DeckGL>
// //   )
// // }

// // export default Testing
// // import { PMTiles } from 'protomaps-leaflet';
// // import { MapContainer, TileLayer } from 'react-leaflet';

// // function Testing() {
// //   const pmtilesUrl = 'https://build.protomaps.com/20231030.pmtiles';
// //   return (
// //     <MapContainer center={[51.505, -0.09]} zoom={13}>
// //          <PMTiles url={pmtilesUrl} />
// //          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
// //        </MapContainer>
// //   )
// // }

// // export default Testing

// import React, { useEffect } from "react";
// import Map from "react-map-gl/maplibre";
// import layers from "protomaps-themes-base";

// function Testing() {
//   // useEffect(() => {
//   //   let protocol = new Protocol();
//   //   maplibregl.addProtocol("pmtiles", protocol.tile);
//   //   return () => {
//   //     maplibregl.removeProtocol("pmtiles");
//   //   };
//   // }, [])
//   return (
//     <Map
//     style={{ width: '100vw', height: '100vh' }}
//         initialViewState={ {
//           longitude: -74.006,
//           latitude: 40.7128,
//           zoom: 19,
//         } }
//         mapStyle={ {
//           version: 8,
//           sources: {
//             protomaps: {
//               type: "vector",
//               tiles: [
//                 "https://api.protomaps.com/tiles/v3/{z}/{x}/{y}.mvt?key=1003762824b9687f",
//               ],
//               // maxzoom: 6
//             },
//           },
//           glyphs:
//             "https://protomaps.github.io/basemaps-assets/fonts/{fontstack}/{range}.pbf",
//           layers: layers("protomaps", "light"),
//         } }
//         attributionControl={false}
//       />
//   )
// }

// export default Testing

// import React, { useEffect } from 'react';
// import maplibregl from 'maplibre-gl';
// import { PMTiles, Protocol } from 'pmtiles';
// import 'maplibre-gl/dist/maplibre-gl.css';

// const Testing = () => {
//     useEffect(() => {
//       console.log("here in the new file ")
//         const protocol = new Protocol();
//         maplibregl.addProtocol('pmtiles', protocol.tile);

//         const PMTILES_URL = 'https://build.protomaps.com/20231030.pmtiles';
//         const p = new PMTiles(PMTILES_URL);

//         protocol.add(p);

//         p.getHeader().then(h => {
//             const map = new maplibregl.Map({
//                 container: 'map', // id of the element in the DOM
//                 zoom: h.maxZoom - 2,
//                 center: [h.centerLon, h.centerLat],
//                 style: {
//                     version: 8,
//                     sources: {
//                         'example_source': {
//                             type: 'vector',
//                             url: `pmtiles://https://build.protomaps.com/20231030.pmtiles`,
//                             attribution: '© <a href="https://openstreetmap.org">OpenStreetMap</a>'
//                         }
//                     },
//                     // layers: [
//                     //     {
//                     //         'id': 'buildings',
//                     //         'source': 'example_source',
//                     //         'source-layer': 'landuse',
//                     //         'type': 'fill',
//                     //         'paint': {
//                     //             'fill-color': 'steelblue'
//                     //         }
//                     //     },
//                     //     {
//                     //         'id': 'roads',
//                     //         'source': 'example_source',
//                     //         'source-layer': 'roads',
//                     //         'type': 'line',
//                     //         'paint': {
//                     //             'line-color': 'black'
//                     //         }
//                     //     },
//                     //     {
//                     //         'id': 'mask',
//                     //         'source': 'example_source',
//                     //         'source-layer': 'mask',
//                     //         'type': 'fill',
//                     //         'paint': {
//                     //             'fill-color': 'white'
//                     //         }
//                     //     }
//                     // ]
//                 }
//             });
//         });
//     }, []);

//     return <div id="map" style={{ width: '100%', height: '100vh' }}>hell</div>;
// };

// export default Testing;

import React, { useEffect, useState } from 'react'
import maplibregl from 'maplibre-gl'
import { PMTiles, Protocol } from 'pmtiles'
import 'maplibre-gl/dist/maplibre-gl.css'
// import '@maplibre/maplibre-gl-directions/dist/maplibre-gl-directions.css'
import MaplibreDirections from '@maplibre/maplibre-gl-directions'
import * as PTB from 'protomaps-themes-base'
import layers from 'protomaps-themes-base'
import dummyGeoJosn from '/Users/Z00BLW1/locations/osm_maps/osmdynamicmapsclientcode/src/assets/testData/na-airports.geojson'
import OSRMTextInstructions from 'osrm-text-instructions'
import {
  ArrowLeft,
  ArrowRight,
  RotateLeft,
  RotateRight,
  ExitToApp,
  CheckCircle,
  Straighten,
  Search,
} from '@mui/icons-material'
import axios from 'axios'
import LayersIcon from '@mui/icons-material/Layers'
import {
  TextField,
  Button,
  IconButton,
  Paper,
  Typography,
  Sea,
  Divider,
  Container,
  Box,
  Tooltip,
  FormControlLabel,
  Switch,
} from '@mui/material'
import DirectionsIcon from '@mui/icons-material/Directions'

function Testing() {
  const [map, setMap] = useState(null)
  const [address, setAddress] = useState('')
  const [marker, setMarker] = useState(null)
  const [markers, setMarkers] = useState([])
  const [locationDetails, setLocationDetails] = useState(false)
  const [locationDataReceived, setLocationDataReceived] = useState(false)
  const [airportLayerVisible, setAirportLayerVisible] = useState(false)
  const [toggleRouteLayer, setToggleRouteLayer] = useState(false)
  const [routeVisible, setRouteVisible] = useState(false)
  const startPoint = [12.4924, 41.8902] // Example: Rome, Italy
  const stops = [
    { coords: [11.2558, 43.7696], label: 'Stop 1' }, // Example: Florence, Italy
    { coords: [10.4017, 43.7228], label: 'Stop 2' }, // Example: Pisa, Italy
    { coords: [7.6869, 45.0703], label: 'Stop 3' }, // Example: Turin, Italy
  ]
  const destinationPoint = [2.3522, 48.8566]
  const [totalTime, setTotalTime] = useState(0)
  const [totalDistance, setTotalDistance] = useState(0)

  const [routeDetails, setRouteDetails] = useState([])
  const longitude1 = -74.006 // Example longitude for start point
  const latitude1 = 40.7128 // Example latitude for start point
  const longitude2 = -73.935242 // Example longitude for end point
  const latitude2 = 40.73061

  const instructions = new OSRMTextInstructions('v5', 'en')
  // const [routeLayer, setRouteLayer] = useState(null)

  //   const handleMapClick = () => {
  //     if (map) {
  //         map.on('click', async (e) => {
  //             const { lng, lat } = e.lngLat;
  //             console.log(`Clicked location: Longitude: ${lng}, Latitude: ${lat}`);

  //             // Call reverse geocoding function
  //             const address = await reverseGeocode(lat, lng);

  //             if (address) {
  //                 alert(`Address: ${address}`);
  //             } else {
  //                 alert('Address not found.');
  //             }
  //         });
  //     }
  // };

  //   const reverseGeocode = async (lat, lng) => {
  //     try {
  //         const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`);
  //         const data = await response.json();

  //         if (data && data.address) {
  //             return `${data.address.road || ''}, ${data.address.city || ''}, ${data.address.country || ''}`;
  //         } else {
  //             return null;
  //         }
  //     } catch (error) {
  //         console.error('Reverse geocoding failed:', error);
  //         return null;
  //     }
  // };

  // const handleAddressChange = (e) => {
  //   setAddress(e.target.value);
  // };
  const getIconComponent = (maneuver) => {
    console.log('here inside the icon ', maneuver)
    console.log('here inside the icon type ', maneuver.type)

    switch (maneuver.type) {
      case 'turn':
        if (maneuver.modifier === 'left') {
          return <ArrowLeft />
        }
        if (maneuver.modifier === 'right') {
          return <ArrowRight />
        }
        break
      case 'roundabout':
        return <RotateRight /> // Use RotateLeft if applicable
      case 'depart':
        return <ExitToApp />
      case 'arrive':
        return <CheckCircle />
      default:
        return <Straighten />
    }
  }

  useEffect(() => {
    console.log('here in the new file ')
    const protocol = new Protocol()
    maplibregl.addProtocol('pmtiles', protocol.tile)

    const PMTILES_URL =
      'https://ttc.toss.target.com/dynamicmaps/20240805.pmtiles'
    const p = new PMTiles(PMTILES_URL)

    protocol.add(p)

    p.getHeader().then((h) => {
      const newMap = new maplibregl.Map({
        container: 'map', // id of the element in the DOM
        zoom: 0,
        center: [0, 0],
        style: {
          version: 8,
          glyphs:
            'https://protomaps.github.io/basemaps-assets/fonts/{fontstack}/{range}.pbf',
          sources: {
            protomaps: {
              type: 'vector',
              url: `pmtiles://https://ttc.toss.target.com/dynamicmaps/20240805.pmtiles`,
              attribution:
                '<a href="https://protomaps.com">Protomaps</a> © <a href="https://openstreetmap.org">OpenStreetMap</a>',
            },
          },
          layers: layers('protomaps', 'light'),
        },
      })
      setMap(newMap)
      // handleMapClick()
    })
  }, [])

  const geocodeAddress = () => {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
      address,
    )}`

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        if (data && data.length > 0) {
          const { lat, lon } = data[0]
          if (marker) {
            marker.remove() // Remove the existing marker if there's one
          }
          const newMarker = new maplibregl.Marker()
            .setLngLat([lon, lat])
            .addTo(map)
          setMarker(newMarker)
          map.flyTo({ center: [lon, lat], zoom: 14 })
        } else {
          alert('No location found')
        }
      })
      .catch((err) => {
        console.error('Geocoding error:', err)
        alert('An error occurred while geocoding the address.')
      })
  }

  const toggleAirportLayer = () => {
    if (!map) return

    if (airportLayerVisible) {
      // Remove the airport layer
      if (map.getLayer('airport-points')) {
        map.removeLayer('airport-points')
        map.removeSource('airport-source')
      }
      setAirportLayerVisible(false)
    } else {
      // Add the airport layer
      map.addSource('airport-source', {
        type: 'geojson',
        data: dummyGeoJosn,
      })

      map.addLayer({
        id: 'airport-points',
        type: 'circle',
        source: 'airport-source',
        paint: {
          'circle-radius': 2, // Smaller dot for the airport points
          'circle-color': '#FFFF00',
          'circle-stroke-width': 1,
          'circle-stroke-color': '#FFFFFF',
        },
      })

      setAirportLayerVisible(true)
    }
  }
  //   const handleMapClick = () => {
  //     if (map) {
  //         map.on('click', (e) => {
  //             const { lng, lat } = e.lngLat;
  //             console.log(`Clicked location: Longitude: ${lng}, Latitude: ${lat}`);
  //             // Additional logic can be added here
  //         });
  //     }
  // };

  const fetchRoute = async () => {
    const start = [longitude1, latitude1]
    const end = [longitude2, latitude2]
    const waypoints = [start.join(','), end.join(',')].join(';')

    const url = `https://router.project-osrm.org/route/v1/driving/${waypoints}?overview=full&geometries=geojson&steps=true`

    const response = await fetch(url)
    const data = await response.json()

    const route = data.routes[0]
    const routeCoordinates = route.geometry.coordinates

    // Total time and distance
    setTotalTime(route.duration / 60) // in minutes
    setTotalDistance(route.distance / 1000) // in kilometers

    // Generate human-readable instructions using OSRM Text Instructions
    const steps = route.legs[0].steps.map((step, index) => ({
      instruction: instructions.compile('en', step),
      iconComponent: getIconComponent(step.maneuver),
      coordinates: step.geometry.coordinates,
      index: index,
    }))

    console.log('steps', steps)

    // Display route on the map
    map.addSource('route', {
      type: 'geojson',
      data: {
        type: 'Feature',
        properties: {},
        geometry: {
          type: 'LineString',
          coordinates: routeCoordinates,
        },
      },
    })

    map.addLayer({
      id: 'route',
      type: 'line',
      source: 'route',
      layout: {
        'line-join': 'round',
        'line-cap': 'round',
      },
      paint: {
        'line-color': '#3887be',
        'line-width': 5,
        'line-opacity': 0.75,
      },
    })

    setRouteDetails(steps)

    // Adjust map bounds to fit the route
    const bounds = routeCoordinates.reduce(
      (bounds, coord) => bounds.extend(coord),
      new maplibregl.LngLatBounds(routeCoordinates[0], routeCoordinates[0]),
    )
    map.fitBounds(bounds, {
      padding: 20, // Padding around the route
    })
  }

  const clearRoute = () => {
    if (map.getLayer('route')) {
      map.removeLayer('route')
      map.removeSource('route')
    }
    setRouteDetails([])
    setTotalTime(0)
    setTotalDistance(0)
  }

  const handleMouseEnter = (coordinates) => {
    map.addLayer({
      id: 'highlight',
      type: 'line',
      source: {
        type: 'geojson',
        data: {
          type: 'Feature',
          geometry: {
            type: 'LineString',
            coordinates: coordinates,
          },
        },
      },
      layout: {
        'line-join': 'round',
        'line-cap': 'round',
      },
      paint: {
        'line-color': '#f00',
        'line-width': 7,
        'line-opacity': 0.8,
      },
    })
  }

  const handleMouseLeave = () => {
    if (map.getLayer('highlight')) {
      map.removeLayer('highlight')
      map.removeSource('highlight')
    }
  }

  const toggleLocationDetails = async () => {
    if (!map) return

    if (locationDetails) {
      // Remove the airport layer
      if (map.getLayer('location-points')) {
        map.removeLayer('location-points')
        map.removeSource('location-source')
      }
      map.off('mouseenter', 'location-points') // Remove hover event listener
      map.off('mouseleave', 'location-points')
      setLocationDetails(false)
    } else {
      try {
        const response = await axios.get(
          'http://localhost:8080/api/v1/get_public_location_details',
        ) // Replace with your GeoJSON URL
        const data = response.data
        setLocationDataReceived(data)
        if (data) {
          map.addSource('location-source', {
            type: 'geojson',
            data,
          })

          map.addLayer({
            id: 'location-points',
            type: 'circle',
            source: 'location-source',
            paint: {
              'circle-radius': 5, // Adjust size as needed
              'circle-color': [
                'match',
                ['get', 'type_code'], // Property name from your GeoJSON
                'STR',
                '#FF0000', // Red for type code 'A'
                'DC',
                '#0000FF', // Blue for type code 'B'
                'OFFICE',
                '#00FF00', // Green for type code 'C'
                '#888888', // Default color for other type codes
              ],
              'circle-stroke-width': 1,
              'circle-stroke-color': '#FFFFFF',
            },
          })

          const popup = new maplibregl.Popup()

          map.on('mouseenter', 'location-points', (e) => {
            // Change cursor to pointer
            map.getCanvas().style.cursor = 'pointer'

            // Get the properties of the hovered feature
            const coordinates = e.features[0].geometry.coordinates.slice()
            const properties = e.features[0].properties

            // Set and show the popup
            popup
              .setLngLat(coordinates)
              .setHTML(
                Object.entries(properties)
                  .map(([key, value]) => `<strong>${key}:</strong> ${value}`)
                  .join('<br>'),
              )
              .addTo(map)
          })

          map.on('mouseleave', 'location-points', () => {
            // Reset cursor
            map.getCanvas().style.cursor = ''

            // Remove popup
            if (popup) {
              popup.remove()
            }
          })

          setLocationDetails(true)
        } else {
          console.error('Location GeoJSON data is not available.')
        }
      } catch (error) {
        console.error('Error fetching GeoJSON data:', error)
      }
    }
  }
  const [openLayerControl, setOpenLayerControl] = useState(false)
  return (
    <div>
      <div style={{ padding: '10px', backgroundColor: '#f0f0f0' }}>
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter address"
        />
        <button onClick={geocodeAddress}>Geocode</button>
        <button onClick={toggleAirportLayer}>
          {airportLayerVisible ? 'Hide Airport Layer' : 'Show Airport Layer'}
        </button>
        <button onClick={fetchRoute}>Add Route</button>
        <button onClick={clearRoute}>Clear Route</button>
      </div>
      <button onClick={toggleLocationDetails}>
        {locationDetails ? 'Remove location GeoJSON' : 'Add location GeoJSON'}
      </button>
      {/* <div id="map" style={{ width: '100%', height: '100vh' }}> */}
      <div id="map" style={{ flex: 1 }}>
        <Paper
          style={{
            padding: '100px',
            margin: '100px',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <IconButton
            color="primary"
            onClick={() => map.setZoom(map.getZoom() - 1)}
          >
            <ArrowLeft />
          </IconButton>
          <IconButton
            color="primary"
            onClick={() => map.setZoom(map.getZoom() + 1)}
          >
            <ArrowRight />
          </IconButton>
          <IconButton
            color="primary"
            onClick={() => map.setBearing(map.getBearing() - 10)}
          >
            <RotateLeft />
          </IconButton>
          <IconButton
            color="primary"
            onClick={() => map.setBearing(map.getBearing() + 10)}
          >
            <RotateRight />
          </IconButton>
          <IconButton color="primary" onClick={() => map.setPitch(0)}>
            <Straighten />
          </IconButton>
        </Paper>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 10,
          right: 10, // Position it on the right side
          padding: '10px',
          backgroundColor: 'white',
          zIndex: 1,
          maxWidth: '300px',
        }}
      >
        <h4>Total Time: {totalTime.toFixed(2)} minutes</h4>
        <h4>Total Distance: {totalDistance.toFixed(2)} km</h4>
        <ul>
          {routeDetails.map((step, idx) => (
            <li
              key={idx}
              onMouseEnter={() => handleMouseEnter(step.coordinates)}
              onMouseLeave={handleMouseLeave}
              style={{ cursor: 'pointer', marginBottom: '5px' }}
            >
              {step.instruction}
            </li>
          ))}
        </ul>
      </div>
    </div>

    ////////

    // <Container
    //   maxWidth="lg"
    //   sx={{
    //     height: '100vh',
    //     padding: 0,
    //     display: 'flex',
    //     flexDirection: 'column',
    //   }}
    // >
    //   <Box sx={{ padding: 2 }}>
    //     <TextField
    //       fullWidth
    //       variant="outlined"
    //       label="Search Address"
    //       value={address}
    //       onChange={(e) => setAddress(e.target.value)}
    //       onKeyPress={(e) => {
    //         if (e.key === 'Enter') {
    //           geocodeAddress()
    //         }
    //       }}
    //       InputProps={{
    //         endAdornment: (
    //           <Box sx={{ cursor: 'pointer' }} onClick={geocodeAddress}>
    //             🔍
    //           </Box>
    //         ),
    //       }}
    //     />
    //   </Box>
    //   <Box id="map" sx={{ flex: 1, width: '100%' }}></Box>
    // </Container>
    ///////////
    // <div style={{ position: 'relative', height: '100vh', width: '100vw' }}>
    //   <div id="map" style={{ height: '100%', width: '100%' }}></div>
    //   <Paper
    //     elevation={3}
    //     style={{
    //       position: 'absolute',
    //       top: 20,
    //       left: '50%',
    //       transform: 'translateX(-50%)',
    //       width: '80%',
    //       maxWidth: 600,
    //       padding: 10,
    //       zIndex: 1,
    //     }}
    //   >
    //     <TextField
    //       fullWidth
    //       label="Search"
    //       variant="outlined"
    //       value={address}
    //       onChange={(e) => setAddress(e.target.value)}
    //       onKeyPress={(e) => {
    //         if (e.key === 'Enter') {
    //           geocodeAddress()
    //         }
    //       }}
    //     />
    //   </Paper>
    //   <Box sx={{ position: 'absolute', top: 10, right: 10, zIndex: 1000 }}>
    //     <Tooltip title="Layers">
    //       <IconButton
    //         color="primary"
    //         onClick={() => setOpenLayerControl(!openLayerControl)}
    //       >
    //         <LayersIcon />
    //       </IconButton>
    //     </Tooltip>
    //     <IconButton
    //       onClick={() => {
    //         if (map.getLayer('route')) {
    //           clearRoute()
    //         } else {
    //           fetchRoute()
    //         }
    //       }}
    //       sx={{
    //         position: 'absolute',
    //         top: 60,
    //         left: 'calc(100% - 50px)',
    //         zIndex: 1000,
    //         backgroundColor: 'white',
    //       }}
    //     >
    //       <DirectionsIcon />
    //     </IconButton>
    //     {openLayerControl && (
    //       <Box
    //         sx={{
    //           backgroundColor: 'white',
    //           borderRadius: '5px',
    //           padding: '10px',
    //           marginTop: '5px',
    //         }}
    //       >
    //         <FormControlLabel
    //           control={
    //             <Switch
    //               checked={airportLayerVisible}
    //               onChange={() => toggleAirportLayer()}
    //             />
    //           }
    //           label="Airports"
    //         />
    //         <FormControlLabel
    //           control={
    //             <Switch
    //               checked={locationDetails}
    //               onChange={() => toggleLocationDetails()}
    //             />
    //           }
    //           label="Locations"
    //         />
    //       </Box>
    //     )}
    //   </Box>
    // </div>
  )
}

export default Testing
