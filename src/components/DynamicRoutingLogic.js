/* eslint-disable */
import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet-routing-machine'
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css'
import 'leaflet/dist/leaflet.css'
import { useMap } from 'react-leaflet'

function DynamicRoutingLogic({ waypoints }) {
  delete L.Icon.Default.prototype._getIconUrl
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
    iconUrl: require('leaflet/dist/images/marker-icon.png'),
    shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
  })
  const map = useMap()
  const markersRef = useRef([])

  // const createMarker = function (i, wp) {
  //   const label = String.fromCharCode(65 + i) // ASCII 'A' starts from 65
  //   const marker = L.marker(wp.latLng, {
  //     draggable: false,
  //   })
  //   marker.bindTooltip(label, { permanent: true, direction: 'right' })
  //   return marker
  // }

  // Function to handle routing control setup
  const setupRoutingControl = (points) => {
    markersRef.current.forEach((marker) => map.removeLayer(marker))
    markersRef.current = []
    points.forEach((point, index) => {
      const label = String.fromCharCode(65 + index) // 'A' for index 0, 'B' for index 1, etc.
      const marker = L.marker(point)
        .bindTooltip(label, { permanent: true, direction: 'right' })
        .addTo(map)
      markersRef.current.push(marker)
    })
    // Remove any existing routing control
    let routingControl = L.Routing.control({
      // createMarker: createMarker,
      waypoints: points,
      show: false,
      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
      showAlternatives: true,
    }).remove()

    // Add new routing control with the updated waypoints
    routingControl = L.Routing.control({
      waypoints: points,
      show: true,
      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
      showAlternatives: true,
    }).addTo(map)

    // Return cleanup function
    return () => {
      if (routingControl) {
        map.removeControl(routingControl)
      }
    }
  }

  useEffect(() => {
    if (!waypoints || waypoints.length < 2) {
      return // Handle case where there are not enough waypoints
    }

    const points = waypoints.map((waypoint) => {
      const { lat, long } = waypoint
      return L.latLng(lat, long)
    })

    // Call the setup function
    const cleanupFunction = setupRoutingControl(points)

    // Cleanup on unmount or waypoints change
    return cleanupFunction
  }, [map, waypoints])

  return null
}

export default DynamicRoutingLogic
