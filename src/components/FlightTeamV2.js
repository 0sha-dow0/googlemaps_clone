import { useEffect, useState } from 'react'
import maplibregl from 'maplibre-gl'
import { PMTiles, Protocol } from 'pmtiles'
import 'maplibre-gl/dist/maplibre-gl.css'
import layers from 'protomaps-themes-base'
import airportGeoJson from '/Users/Z00BLW1/locations/osm_maps/osmdynamicmapsclientcode/src/assets/testData/na-airports.geojson'
import OSRMTextInstructions from 'osrm-text-instructions'
import { useEnv } from '@praxis/component-runtime-env'
import {
  Autocomplete,
  TextField,
  InputAdornment,
  Paper,
  Menu,
  MenuItem,
  Box,
  Checkbox,
  FormControlLabel,
  Popper,
  Snackbar,
  Button,
  Typography,
  CardContent,
  Card,
} from '@mui/material'
import IconButton from '@mui/material/IconButton'
import LayersIcon from '@mui/icons-material/Layers'
import SearchIcon from '@mui/icons-material/Search'
import { Close as CloseIcon, DragIndicator } from '@mui/icons-material'
import { FilePond, registerPlugin } from 'react-filepond'
import 'filepond/dist/filepond.min.css'
import 'filepond-plugin-image-preview/dist/filepond-plugin-image-preview.css'
import FilePondPluginFileValidateType from 'filepond-plugin-file-validate-type'
import axios from 'axios'
import * as XLSX from 'xlsx'
import csv2geojson from 'csv2geojson'
import { Draggable, DragDropContext, Droppable } from 'react-beautiful-dnd'
import { Route } from '@mui/icons-material'

registerPlugin(FilePondPluginFileValidateType)

function FlightTeamV2() {
  const [map, setMap] = useState(null)
  const [locationData, setLocationData] = useState(null)
  const [locationDetails, setLocationDetails] = useState(false)
  const [anchorEl, setAnchorEl] = useState(null)
  const [airportLayerVisible, setAirportLayerVisible] = useState(false)
  const [locationIds, setLocationIds] = useState([])
  const [currentMarker, setCurrentMarker] = useState(null)
  const [searchText, setSearchText] = useState('')
  const [userLayerVisible, setUserLayerVisible] = useState(false)
  const [userUploadedData, setUserUploadedData] = useState(null)
  const [snackbarOpen, setSnackbarOpen] = useState(false)
  const [snackbarMessage, setSnackbarMessage] = useState('')
  const [tempCard, setTempCard] = useState(null)
  const initialCards = []
  const [cards, setCards] = useState(initialCards)
  const [totalTime, setTotalTime] = useState(0)
  const [totalDistance, setTotalDistance] = useState(0)
  const [routeDetails, setRouteDetails] = useState([])
  const instructions = new OSRMTextInstructions('v5', 'en')
  const apiConfig = useEnv()
  const targetMarker = apiConfig.iconUrl
  useEffect(() => {
    const protocol = new Protocol()
    maplibregl.addProtocol('pmtiles', protocol.tile)

    const PMTILES_URL = apiConfig.pmtiles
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
          sprite:
            'https://protomaps.github.io/basemaps-assets/sprites/v3/light',
          sources: {
            protomaps: {
              type: 'vector',
              url: `pmtiles://${PMTILES_URL}`,
              attribution:
                '<a href="https://protomaps.com">Protomaps</a> © <a href="https://openstreetmap.org">OpenStreetMap</a>',
            },
          },
          layers: layers('protomaps', 'light'),
        },
      })
      newMap.addControl(new maplibregl.NavigationControl(), 'top-right')
      setMap(newMap)
      fetchLocationData(newMap)
    })
    // eslint-disable-next-line
  }, [])

  const fetchLocationData = async (map) => {
    try {
      const response = await axios.get(apiConfig.publicLocations)
      const data = response.data
      setLocationData(data)
      const locationIdsExtract = data.features.map(
        (feature) => feature.properties.locationId,
      )
      setLocationIds(locationIdsExtract)
    } catch (error) {
      console.error('Error fetching GeoJSON data:', error)
    }
  }

  const toggleLocationDetails = async () => {
    if (!map) return

    if (locationDetails) {
      if (map.getLayer('location-points')) {
        map.removeLayer('location-points')
        map.removeSource('location-source')
      }
      map.off('mouseenter', 'location-points')
      map.off('mouseleave', 'location-points')
      setLocationDetails(false)
    } else {
      if (locationData) {
        addLocationLayer(map, locationData)
        setLocationDetails(true)
      }
    }
  }

  const toggleLayerControl = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const closeLayerControl = () => {
    setAnchorEl(null)
  }

  const addLocationLayer = (map, data) => {
    map.addSource('location-source', {
      type: 'geojson',
      data,
    })

    map.addLayer({
      id: 'location-points',
      type: 'circle',
      source: 'location-source',
      paint: {
        'circle-radius': 3,
        'circle-color': [
          'match',
          ['get', 'type_code'],
          'STR',
          '#cc0000',
          'DC',
          '#0000FF',
          'OFFICE',
          '#00FF00',
          '#888888',
        ],
        'circle-stroke-width': 1,
        'circle-stroke-color': '#FFFFFF',
      },
    })

    const popup = new maplibregl.Popup({
      closeButton: false,
      closeOnClick: false,
    })

    map.on('mouseenter', 'location-points', (e) => {
      map.getCanvas().style.cursor = 'pointer'

      const coordinates = e.features[0].geometry.coordinates.slice()
      const properties = e.features[0].properties

      popup
        .setLngLat(coordinates)
        .setHTML(
          Object.entries(properties)
            .map(([key, value]) => `<strong>${key}:</strong> ${value}`)
            .join('<br>'),
        )
        .addTo(map)
    })

    map.on('click', 'location-points', (e) => {
      const coordinates = e.features[0].geometry.coordinates.slice()
      const properties = e.features[0].properties

      const lng = coordinates[0]
      const lat = coordinates[1]
      const text = properties.locationId

      setTempCard({ lng, lat, text })

      setSnackbarMessage(
        `Do you want to add ${text} location to your route plan?`,
      )
      setSnackbarOpen(true)
    })

    map.on('mouseleave', 'location-points', () => {
      map.getCanvas().style.cursor = ''

      if (popup) {
        popup.remove()
      }
    })
  }

  const toggleAirportLayer = () => {
    if (!map) return

    if (airportLayerVisible) {
      if (map.getLayer('airport-points')) {
        map.removeLayer('airport-points')
        map.removeSource('airport-source')
      }
      setAirportLayerVisible(false)
    } else {
      map.addSource('airport-source', {
        type: 'geojson',
        data: airportGeoJson,
      })

      map.addLayer({
        id: 'airport-points',
        type: 'circle',
        source: 'airport-source',
        paint: {
          'circle-radius': 2,
          'circle-color': '#FFFF00',
          'circle-stroke-width': 1,
          'circle-stroke-color': '#FFFFFF',
        },
      })
      const popup = new maplibregl.Popup({
        closeButton: false,
        closeOnClick: false,
      })

      map.on('mouseenter', 'airport-points', (e) => {
        map.getCanvas().style.cursor = 'pointer'

        const coordinates = e.features[0].geometry.coordinates.slice()
        const properties = e.features[0].properties

        popup
          .setLngLat(coordinates)
          .setHTML(
            `<strong>ID:</strong> ${properties.ident}<br><strong>Name:</strong> ${properties.name}`,
          )
          .addTo(map)
      })

      map.on('mouseleave', 'airport-points', () => {
        map.getCanvas().style.cursor = ''
        popup.remove()
      })

      map.on('click', 'airport-points', (e) => {
        const coordinates = e.features[0].geometry.coordinates.slice()
        const properties = e.features[0].properties

        const lng = coordinates[0]
        const lat = coordinates[1]
        const text = properties.name

        setTempCard({ lng, lat, text })

        setSnackbarMessage(
          `Do you want to add ${text} location to your route plan?`,
        )
        setSnackbarOpen(true)
      })

      setAirportLayerVisible(true)
    }
  }
  const filterTnumber = (value) => {
    if (!locationData || !map) return

    const feature = locationData.features.find(
      (f) => f.properties.locationId === value,
    )

    if (feature) {
      const [lng, lat] = feature.geometry.coordinates
      const text = 'T-' + value.toString()

      setTempCard({ lng, lat, text })
      map.flyTo({
        center: [lng, lat],
        zoom: 15,
        essential: true,
      })
      if (currentMarker) {
        currentMarker.remove()
      }
      const newMarker = new maplibregl.Marker({
        element: createTargetMarker(),
        anchor: 'bottom',
      })
        .setLngLat([lng, lat])
        .addTo(map)
      setSnackbarMessage(
        `Do you want to add T-${value} location to your route plan?`,
      )
      setSnackbarOpen(true)
      setCurrentMarker(newMarker)
    } else {
      console.log('Location not found for ID:', value)
    }
  }

  const geocodeAddress = async (text) => {
    const isLatLng = (str) => {
      const parts = str.split(',')
      if (parts.length !== 2) return false
      const [lat, lng] = parts.map((part) => parseFloat(part.trim()))
      return (
        !isNaN(lat) &&
        !isNaN(lng) &&
        lat >= -90 &&
        lat <= 90 &&
        lng >= -180 &&
        lng <= 180
      )
    }

    try {
      let lng, lat
      if (isLatLng(text)) {
        const parts = text.split(',').map((part) => parseFloat(part.trim()))
        ;[lat, lng] = parts
      } else {
        const response = await axios.get(
          apiConfig.proximitiesGeocodeUrl + encodeURIComponent(text),
        )
        const data = response.data

        if (data && data.locations && data.locations.length > 0) {
          lng = data.locations[0].address.longitude
          lat = data.locations[0].address.latitude
        } else {
          console.error('No locations found for the provided address.')
          return
        }
      }
      setTempCard({ lng, lat, text })

      setSnackbarMessage(
        `Do you want to add ${text} location to your route plan?`,
      )
      setSnackbarOpen(true)

      map.flyTo({
        center: [lng, lat],
        zoom: 15,
        essential: true,
      })

      if (currentMarker) {
        currentMarker.remove()
      }

      const newMarker = new maplibregl.Marker().setLngLat([lng, lat]).addTo(map)

      setCurrentMarker(newMarker)
    } catch (error) {
      console.error(
        'Error performing geocoding or handling coordinates:',
        error,
      )
    }
  }

  const addToCard = () => {
    setCards((prevCards) => {
      const updatedCards = [
        ...prevCards,
        {
          actualId: prevCards.length + 1,

          lng: tempCard.lng,
          lat: tempCard.lat,
          name: tempCard.text,
        },
      ]

      return updatedCards
    })
  }

  const handleSnackBarAction = () => {
    addToCard()
    handleSnackbarClose()
  }

  const handleSnackbarClose = () => {
    setSnackbarOpen(false)
  }

  function handleOnDragEnd(result) {
    if (!result.destination) return
    const newBox = Array.from(cards)
    const [draggedItem] = newBox.splice(result.source.index, 1)
    newBox.splice(result.destination.index, 0, draggedItem)
    setCards(newBox)
  }
  const handleRemoveCard = (id) => {
    if (cards.length - 1 === 0) {
      // setDrawerOpen(false)
    }
    const newCards = cards.filter((card) => card.actualId !== id)
    setCards(newCards)
  }

  const createTargetMarker = () => {
    const marker = document.createElement('div')
    marker.style.width = '30px'
    marker.style.height = '30px'
    marker.style.backgroundImage = `url(${targetMarker})`
    marker.style.backgroundSize = 'contain'
    return marker
  }

  const handleFileUpload = (file) => {
    const reader = new FileReader()
    reader.onload = async (event) => {
      const data = event.target.result

      if (file.type.includes('sheet') || file.type.includes('excel')) {
        const workbook = XLSX.read(data, { type: 'array' })
        const sheetName = workbook.SheetNames[0]
        const sheet = workbook.Sheets[sheetName]
        const csvData = XLSX.utils.sheet_to_csv(sheet)
        const geojson = await processCSVData2geojson(csvData)
        setUserUploadedData(geojson)
      } else if (file.type === 'text/csv') {
        const geojson = await processCSVData2geojson(data)
        setUserUploadedData(geojson)
      } else if (file.type === 'application/geo+json') {
        const geojson = JSON.parse(data)
        setUserUploadedData(geojson)
      }
    }

    if (file.type === 'application/geo+json' || file.type === 'text/csv') {
      reader.readAsText(file)
    } else {
      reader.readAsArrayBuffer(file)
    }
  }

  const processCSVData2geojson = (csvData) => {
    return new Promise((resolve, reject) => {
      csv2geojson.csv2geojson(
        csvData,
        {
          latfield: 'latitude',
          lonfield: 'longitude',
          delimiter: ',',
        },
        (err, geojson) => {
          if (err) {
            console.error('Error converting CSV to GeoJSON:', err)
            reject(err)
          } else {
            resolve(geojson)
          }
        },
      )
    })
  }

  const toggleUserLayer = () => {
    if (!map) return

    if (userLayerVisible) {
      if (map.getLayer('user-points')) {
        map.removeLayer('user-points')
        map.removeSource('user-source')
      }
      setUserLayerVisible(false)
    } else {
      map.addSource('user-source', {
        type: 'geojson',
        data: userUploadedData,
      })

      map.addLayer({
        id: 'user-points',
        type: 'circle',
        source: 'user-source',
        paint: {
          'circle-radius': 2,
          'circle-color': '#FFA500',
          'circle-stroke-width': 1,
          'circle-stroke-color': '#FFFFFF',
        },
      })
      const popup = new maplibregl.Popup({
        closeButton: false,
        closeOnClick: false,
      })

      map.on('mouseenter', 'user-points', (e) => {
        map.getCanvas().style.cursor = 'pointer'

        const coordinates = e.features[0].geometry.coordinates.slice()
        const properties = e.features[0].properties
        let popupContent = ''
        for (const [key, value] of Object.entries(properties)) {
          popupContent += `<strong>${key}:</strong> ${value}<br>`
        }

        popup.setLngLat(coordinates).setHTML(popupContent).addTo(map)
      })

      map.on('mouseleave', 'user-points', () => {
        map.getCanvas().style.cursor = ''
        popup.remove()
      })
      map.on('click', 'user-points', (e) => {
        const coordinates = e.features[0].geometry.coordinates.slice()
        const properties = e.features[0].properties

        const lng = coordinates[0]
        const lat = coordinates[1]
        const text = properties.Description

        setTempCard({ lng, lat, text })

        setSnackbarMessage(
          `Do you want to add ${text} location to your route plan?`,
        )
        setSnackbarOpen(true)
      })
      setUserLayerVisible(true)
    }
  }

  // eslint-disable-next-line
  const markers = []
  // eslint-disable-next-line
  const popups = []
  const plotRoute = async () => {
    let activePopup = null
    if (map.getSource('route')) {
      map.removeLayer('route')
      map.removeSource('route')
      setRouteDetails([])

      if (map.getLayer('waypoints')) {
        map.removeLayer('waypoints')
      }
      if (map.getSource('waypoints')) {
        map.removeSource('waypoints')
      }

      if (activePopup) {
        activePopup.remove()
        activePopup = null
      }
    } else {
      const waypoints = cards.map((card) => `${card.lng},${card.lat}`).join(';')

      if (waypoints.length < 1) {
        console.error('Need at least two points to plot a route.')
        return
      }

      const url = `https://router.project-osrm.org/route/v1/driving/${waypoints}?overview=full&geometries=geojson&steps=true`

      try {
        const response = await fetch(url)
        const data = await response.json()

        if (!data.routes || data.routes.length === 0) {
          console.error('No routes found.')
          return
        }

        const route = data.routes[0]
        const routeCoordinates = route.geometry.coordinates

        setTotalTime(route.duration / 60)
        setTotalDistance(route.distance / 1000)

        const steps = route.legs[0].steps.map((step, index) => ({
          instruction: instructions.compile('en', step),
          coordinates: step.geometry.coordinates,
          index: index,
        }))

        if (map.getLayer('route')) {
          map.removeLayer('route')
        }
        if (map.getSource('route')) {
          map.removeSource('route')
        }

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
        setRouteDetails(steps)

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

        if (map.getLayer('waypoints')) {
          map.removeLayer('waypoints')
        }

        const waypointFeatures = cards.map((card, index) => ({
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [card.lng, card.lat],
          },
          properties: {
            id: index + 1,
            name: card.name,
          },
        }))

        map.addSource('waypoints', {
          type: 'geojson',
          data: {
            type: 'FeatureCollection',
            features: waypointFeatures,
          },
        })

        map.addLayer({
          id: 'waypoints',
          type: 'circle',
          source: 'waypoints',
          paint: {
            'circle-radius': 6,
            'circle-color': '#ff5733',
            'circle-opacity': 0.8,
          },
        })

        map.on('mouseenter', 'waypoints', (e) => {
          const coordinates = e.features[0].geometry.coordinates.slice()
          const { id, name } = e.features[0].properties

          if (activePopup) {
            activePopup.remove()
          }
          activePopup = new maplibregl.Popup()
            .setLngLat(coordinates)
            .setHTML(
              `<div><strong>ID:</strong> ${id}</div><div><strong>Name:</strong> ${name}</div>`,
            )
            .addTo(map)
        })

        map.on('mouseleave', 'waypoints', () => {
          if (activePopup) {
            activePopup.remove()
            activePopup = null
          }
        })

        const bounds = routeCoordinates.reduce(
          (bounds, coord) => bounds.extend(coord),
          new maplibregl.LngLatBounds(routeCoordinates[0], routeCoordinates[0]),
        )
        map.fitBounds(bounds, {
          padding: 20,
        })
      } catch (error) {
        console.error('Error plotting the route:', error)
      }
    }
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

  const handleClearAll = () => {
    let activePopup = null
    if (map.getSource('route')) {
      map.removeLayer('route')
      map.removeSource('route')
      setRouteDetails([])

      if (map.getLayer('waypoints')) {
        map.removeLayer('waypoints')
      }
      if (map.getSource('waypoints')) {
        map.removeSource('waypoints')
      }

      if (activePopup) {
        activePopup.remove()
        activePopup = null
      }
    }
    setCards(initialCards)
  }

  return (
    <div>
      <div id="map" style={{ width: '100%', height: '90vh' }}>
        <Box
          sx={{
            position: 'absolute',
            bottom: '150px',
            left: '10px',
            zIndex: 1,
          }}
        >
          <IconButton
            onClick={plotRoute}
            color="primary"
            sx={{
              backgroundColor: '#ffffff',
              '&:hover': {
                backgroundColor: '#f5f5f5',
              },
            }}
          >
            <Route fontSize="medium" />
          </IconButton>
        </Box>
        <Box
          sx={{
            position: 'absolute',
            bottom: '10px',
            left: '10px',
            zIndex: 1,
          }}
        >
          <FilePond
            acceptedFileTypes={[
              'application/vnd.ms-excel',
              'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
              'application/geo+json',
              'text/csv',
            ]}
            fileValidateTypeLabelExpectedTypesMap={{
              'application/vnd.ms-excel': '.xls',
              'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':
                '.xlsx',
              'application/geo+json': '.geojson',
              'text/csv': '.csv',
            }}
            labelFileTypeNotAllowed={'File of invalid type is not allowed'}
            labelIdle='<?xml version="1.0" encoding="utf-8"?><!-- Uploaded to: SVG Repo, www.svgrepo.com, Generator: SVG Repo Mixer Tools -->
<svg width="10x" height="20px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17 17H17.01M15.6 14H18C18.9319 14 19.3978 14 19.7654 14.1522C20.2554 14.3552 20.6448 14.7446 20.8478 15.2346C21 15.6022 21 16.0681 21 17C21 17.9319 21 18.3978 20.8478 18.7654C20.6448 19.2554 20.2554 19.6448 19.7654 19.8478C19.3978 20 18.9319 20 18 20H6C5.06812 20 4.60218 20 4.23463 19.8478C3.74458 19.6448 3.35523 19.2554 3.15224 18.7654C3 18.3978 3 17.9319 3 17C3 16.0681 3 15.6022 3.15224 15.2346C3.35523 14.7446 3.74458 14.3552 4.23463 14.1522C4.60218 14 5.06812 14 6 14H8.4M12 15V4M12 4L15 7M12 4L9 7" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>'
            allowMultiple={false}
            credits={false}
            onupdatefiles={(fileItems) => {
              if (fileItems.length > 0) {
                handleFileUpload(fileItems[0].file)
              }
            }}
          />
          <IconButton
            onClick={toggleLayerControl}
            color="primary"
            sx={{
              backgroundColor: '#ffffff',
              '&:hover': {
                backgroundColor: '#f5f5f5',
              },
            }}
          >
            <LayersIcon fontSize="medium" />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={closeLayerControl}
            PaperProps={{
              style: {
                width: 200,
              },
            }}
          >
            <MenuItem>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={locationDetails}
                    onChange={toggleLocationDetails}
                    name="location"
                    color="primary"
                  />
                }
                label="Location"
              />
            </MenuItem>
            <MenuItem>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={airportLayerVisible}
                    onChange={toggleAirportLayer}
                    name="airport"
                    color="primary"
                  />
                }
                label="Airport"
              />
            </MenuItem>
            <MenuItem>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={userLayerVisible}
                    onChange={toggleUserLayer}
                    name="userLayer"
                    color="primary"
                  />
                }
                label="User Data"
              />
            </MenuItem>
          </Menu>
        </Box>
      </div>
      <div
        style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          zIndex: 1,
          width: '300px',
        }}
      >
        <Paper
          elevation={3}
          style={{
            position: 'absolute',
            top: 20,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '100%',
            zIndex: 2,
            borderRadius: '50px',
          }}
        >
          <Autocomplete
            freeSolo
            fullWidth
            options={locationIds}
            onChange={(event, value) => {
              if (value === null) {
                return
              } else {
                filterTnumber(value)
              }
            }}
            PaperComponent={(paperProps) => (
              <Paper
                {...paperProps}
                sx={{
                  borderRadius: '20px',
                  backgroundColor: 'white',
                  boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
                  marginTop: '0px',
                  maxHeight: '200px',
                  overflowY: 'auto',
                }}
              />
            )}
            PopperComponent={(popperProps) => (
              <Popper
                {...popperProps}
                placement="bottom-start"
                modifiers={[
                  {
                    name: 'offset',
                    options: {
                      offset: [0, 0],
                    },
                  },
                ]}
                sx={{
                  zIndex: 1300,
                }}
              />
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                variant="outlined"
                label="Place"
                fullWidth
                onChange={(event) => setSearchText(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault()
                    geocodeAddress(searchText)
                  }
                }}
                InputProps={{
                  ...params.InputProps,
                  endAdornment: (
                    <InputAdornment
                      position="end"
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      <IconButton onClick={geocodeAddress}>
                        <SearchIcon />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  borderRadius: '20px',
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '20px',
                    backgroundColor: 'white',
                  },
                }}
              />
            )}
          />
        </Paper>
      </div>
      {cards.length !== 0 && (
        <Paper
          elevation={3}
          style={{
            position: 'absolute',
            top: 100,
            left: '10%',
            transform: 'translateX(-50%)',
            width: '300px',
            height: '400px',
            zIndex: 2,
            borderRadius: '10px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
          sx={{
            borderRadius: '20px',
            backgroundColor: 'white',
            boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
            marginTop: '0px',
            overflowY: 'auto',
          }}
        >
          <DragDropContext onDragEnd={handleOnDragEnd}>
            <Droppable droppableId="boxes">
              {(provided) => (
                <div ref={provided.innerRef} {...provided.droppableProps}>
                  {cards.map((card, index) => (
                    <Draggable
                      key={card.actualId}
                      draggableId={card.actualId.toString()}
                      index={index}
                    >
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.dragHandleProps}
                          {...provided.draggableProps}
                        >
                          <Card
                            variant="outlined"
                            sx={{
                              mb: 0.5,
                              padding: '2px',
                              position: 'relative',
                              borderRadius: '8px',
                            }}
                          >
                            <CardContent
                              sx={{
                                padding: '4px',
                                '&:last-child': { paddingBottom: '4px' },
                              }}
                            >
                              <Box
                                sx={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  mb: 0.5,
                                }}
                              >
                                <DragIndicator
                                  sx={{ cursor: 'grab', mr: 0.5, fontSize: 16 }}
                                />

                                <Typography
                                  sx={{ fontSize: 12, fontWeight: 'bold' }}
                                  color="text.secondary"
                                >
                                  Location
                                </Typography>
                              </Box>
                              <Typography sx={{ fontSize: 12, mb: 0.5 }}>
                                {card.name}
                              </Typography>
                              <IconButton
                                aria-label="delete"
                                onClick={() => handleRemoveCard(card.actualId)}
                                size="small"
                                sx={{
                                  position: 'absolute',
                                  top: 4,
                                  right: 4,
                                  padding: 0.5,
                                }}
                              >
                                <CloseIcon fontSize="small" />
                              </IconButton>
                            </CardContent>
                          </Card>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
            <Typography
              variant="caption"
              display="block"
              gutterBottom
              sx={{
                color: 'grey',
                opacity: 0.7,
                fontSize: '0.5rem',
                fontFamily: 'Arial, sans-serif',
                textAlign: 'center',
              }}
            >
              Drag and Drop to re-arrange
            </Typography>
          </DragDropContext>

          <div style={{ textAlign: 'center', marginBottom: '10px' }}>
            <Button
              variant="contained"
              color="secondary"
              onClick={handleClearAll}
            >
              Clear All
            </Button>
          </div>
        </Paper>
      )}
      <div
        style={{
          position: 'absolute',
          bottom: '10px',
          right: '10px',
          backgroundColor: '#FFFFFF',
          padding: '10px',
          borderRadius: '5px',
          boxShadow: '0px 0px 10px rgba(0,0,0,0.2)',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        <h4 style={{ margin: '0', marginRight: '10px' }}>Legend</h4>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              backgroundColor: '#FF0000',
              marginRight: '5px',
            }}
          ></div>
          <span>STR</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              backgroundColor: '#0000FF',
              marginRight: '5px',
            }}
          ></div>
          <span>DC</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              backgroundColor: '#00FF00',
              marginRight: '5px',
            }}
          ></div>
          <span>OFFICE</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              backgroundColor: '#888888',
              marginRight: '5px',
            }}
          ></div>
          <span>OTHERS</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              backgroundColor: '#FFFF00',
              marginRight: '5px',
            }}
          ></div>
          <span>AIRPORT</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              backgroundColor: '#FFA500',
              marginRight: '5px',
            }}
          ></div>
          <span>USER-DATA</span>
        </div>
      </div>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={null}
        onClose={handleSnackbarClose}
        message={snackbarMessage}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        action={
          <>
            <Button color="inherit" onClick={handleSnackBarAction}>
              Add to Route
            </Button>
            <Button color="inherit" onClick={handleSnackbarClose}>
              Cancel
            </Button>
          </>
        }
      />
      {routeDetails.length > 0 && (
        <Paper
          elevation={3}
          sx={{
            position: 'absolute',
            top: 100,
            left: '90%',
            transform: 'translateX(-50%)',
            padding: '20px',
            backgroundColor: 'white',
            zIndex: 1,
            maxWidth: '300px',
            maxHeight: '400px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <Box sx={{ mb: 2 }}>
            <Typography variant="h8">
              Total Time: {totalTime.toFixed(2)} minutes
            </Typography>
            <Typography variant="h6">
              Total Distance: {totalDistance.toFixed(2)} km
            </Typography>
          </Box>
          <Box
            sx={{
              maxHeight: '300px',
              overflowY: 'auto',
            }}
          >
            <ul style={{ paddingLeft: '20px' }}>
              {routeDetails.map((step, idx) => (
                <li
                  key={idx}
                  onMouseEnter={() => handleMouseEnter(step.coordinates)}
                  onMouseLeave={handleMouseLeave}
                  style={{
                    cursor: 'pointer',
                    marginBottom: '5px',
                    listStyleType: 'none',
                  }}
                >
                  <Typography variant="body2">{step.instruction}</Typography>
                </li>
              ))}
            </ul>
          </Box>
        </Paper>
      )}
    </div>
  )
}

export default FlightTeamV2
