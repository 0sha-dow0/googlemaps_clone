/* eslint-disable */
import { useEffect } from 'react'
import L from 'leaflet'
import 'leaflet-routing-machine'
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css'
import 'leaflet/dist/leaflet.css'
import { useMap } from 'react-leaflet'

function ExcelRoutingLogic({ source, destination }) {
  const map = useMap()
  // console.log('source from hrere', source)
  // console.log('source from hrere', typeof source)
  // eslint-disable-next-line
  var routingControl = null
  const inputSource = source.split(',').map((value) => parseFloat(value.trim()))

  const inputDestination = destination
    .split(',')
    .map((value) => parseFloat(value.trim()))

  // console.log('xx', inputSource, 'yy', inputDestination)

  function removeRoute() {
    routingControl = L.Routing.control({
      waypoints: [
        L.latLng(inputSource),
        L.latLng(inputDestination),
        // L.latLng(43.1561681, -75.8449946),
      ],
      show: false,
      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
      showAlternatives: true,
    }).remove()
  }

  function removeRoutingControl() {
    if (routingControl != null) {
      map.removeControl(routingControl)
      routingControl = null
    }
  }

  function addRoute() {
    // console.log('source from here ', source)

    routingControl = L.Routing.control({
      waypoints: [
        L.latLng(inputSource),
        L.latLng(inputDestination),
        // L.latLng(43.1561681, -75.8449946),
      ],
      createMarker: () => null,
      show: false,
      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
      showAlternatives: true,
    }).addTo(map)
    // routingControl.spliceWaypoints(0, 1, [43.1561681, -75.8449946]);
    // console.log('routingcontrol', routingControl)
    // console.log('tyoe', typeof routingControl)
  }

  useEffect(() => {
    removeRoutingControl()
    removeRoute()
    addRoute()
    // eslint-disable-next-line
  }, [inputSource || inputDestination])
  return null
}

export default ExcelRoutingLogic
