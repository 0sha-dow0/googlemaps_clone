/* eslint-disable */
import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet-routing-machine'
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css'
import 'leaflet/dist/leaflet.css'
import { useMap } from 'react-leaflet'

function MultipleRoutingLogic({ cards }) {
  delete L.Icon.Default.prototype._getIconUrl
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
    iconUrl: require('leaflet/dist/images/marker-icon.png'),
    shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
  })
  const map = useMap()
  const markersRef = useRef([])

  const setupRoutingControl = (points) => {
    markersRef.current.forEach((marker) => map.removeLayer(marker))
    markersRef.current = []
    points.forEach((point, index) => {
      const { id, position } = point
      const isTNumber = /\d{1,4}$/.test(id)
      const tooltipText = `${index + 1}. ${isTNumber ? `T-${id}` : id}`
      const marker = L.marker(position)
        .bindTooltip(tooltipText, { permanent: true, direction: 'right' })
        .addTo(map)
      markersRef.current.push(marker)
    })

    // Remove any existing routing control
    let routingControl = L.Routing.control({
      waypoints: points.map((point) => point.position),
      show: false,
      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
      showAlternatives: true,
    }).remove()

    // Add new routing control with the updated waypoints
    routingControl = L.Routing.control({
      waypoints: points.map((point) => point.position),
      show: true,
      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
      showAlternatives: true,
      // itineraryContainer: itineraryContainer.current,
      lineOptions: {
        styles: [{ color: 'blue', opacity: 1, weight: 2 }],
      },
      altLineOptions: {
        styles: [{ color: 'red', opacity: 1, weight: 2 }],
      },
      collapsible: true,
    }).addTo(map)

    // Return cleanup function
    return () => {
      if (routingControl) {
        map.removeControl(routingControl)
      }
    }
  }

  useEffect(() => {
    if (!cards || cards.length < 2) {
      return // Handle case where there are not enough waypoints
    }

    // Adjusted to handle [long, lat] format correctly
    const points = cards.map((card) => {
      const { id, property } = card
      const position = L.latLng(property[1], property[0]) // [lat, long] to L.latLng(lat, long)
      return { id, position }
    })

    // Call the setup function
    const cleanupFunction = setupRoutingControl(points)

    // Cleanup on unmount or cards change
    return cleanupFunction
  }, [map, cards])

  return null
}

export default MultipleRoutingLogic
