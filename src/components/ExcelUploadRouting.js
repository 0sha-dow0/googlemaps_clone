/* eslint-disable */
import React, { useState, useRef, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import * as XLSX from 'xlsx'

import {
  Container,
  Typography,
  Button,
  Box,
  Snackbar,
  IconButton,
} from '@mui/material'
import {
  UploadFile as UploadFileIcon,
  Close as CloseIcon,
} from '@mui/icons-material'

import { useEnv } from '@praxis/component-runtime-env'
import RoutingLogic from './RoutingLogic'
import ExcelRoutingLogic from './ExcelRoutingLogic'

function ExcelUploadRouting() {
  const apiConfig = useEnv()
  const XXXXXXIcon = new L.Icon({
    iconUrl: apiConfig.iconUrl,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  })
  const MapUpdater = ({ markers }) => {
    const map = useMap()
    useEffect(() => {
      if (markers.length > 0) {
        const bounds = L.latLngBounds(
          markers.map((marker) => [marker.lat, marker.lng]),
        )
        map.fitBounds(bounds)
      }
    }, [markers, map])

    return null
  }
  const [markers, setMarkers] = useState([])
  const mapRef = useRef()
  const [snackbarOpen, setSnackbarOpen] = useState(false)
  const [snackbarMessage, setSnackbarMessage] = useState('')
  const [selectedSourceMarker, setSelectedSourceMarker] = useState(null)
  const [selectedDestinationMarker, setSelectedDestinationMarker] =
    useState(null)

  const handleMarkerClick = (marker) => {
    if (!selectedSourceMarker) {
      console.log('Source marker:', marker)
      setSelectedSourceMarker(marker)
      setSnackbarMessage('Select destination marker')
    } else if (!selectedDestinationMarker) {
      console.log('Destination marker:', marker)
      console.log('Source marker:', selectedSourceMarker)
      setSelectedDestinationMarker(marker)
      setSnackbarOpen(false) // Close the Snackbar after selecting the destination marker
    }
  }

  const handleGetRoute = () => {
    setSelectedSourceMarker(null)
    setSelectedDestinationMarker(null)
    setSnackbarOpen(true)
    setSnackbarMessage('Select source marker')
  }

  const handleSnackbarClose = () => {
    setSnackbarOpen(false)
  }

  const handleFileUpload = (event) => {
    const file = event.XXXXXX.files[0]
    const reader = new FileReader()

    reader.onload = (e) => {
      const data = new Uint8Array(e.XXXXXX.result)
      const workbook = XLSX.read(data, { type: 'array' })
      const sheetName = workbook.SheetNames[0]
      const sheet = workbook.Sheets[sheetName]
      const json = XLSX.utils.sheet_to_json(sheet)

      const newMarkers = json.map((row) => ({
        lat: parseFloat(row.Latitude),
        lng: parseFloat(row.Longitude),
        description: row.Description,
      }))

      setMarkers(newMarkers)
    }

    reader.readAsArrayBuffer(file)
  }

  return (
    <Container>
      <Typography variant="h4" align="center" fontFamily={'sans-serif'}>
        Map with Excel Upload Routing
      </Typography>
      <input
        accept=".xlsx, .xls"
        style={{ display: 'none' }}
        id="raised-button-file"
        type="file"
        onChange={handleFileUpload}
      />
      <label htmlFor="raised-button-file">
        <Button
          variant="contained"
          component="span"
          startIcon={<UploadFileIcon />}
        >
          Upload Excel File
        </Button>
      </label>
      <Box mt={2}>
        <Button
          variant="contained"
          onClick={handleGetRoute}
          style={{ marginBottom: '10px' }}
        >
          Get Route{' '}
        </Button>
        <MapContainer
          center={[51.505, -0.09]}
          zoom={13}
          style={{ height: '600px', width: '100%' }}
          whenReady={(mapInstance) => {
            mapRef.current = mapInstance
            console.log('Map instance created:', mapInstance)
          }}
        >
          <TileLayer url={apiConfig.tileServerUrl} />
          {markers.map((marker, idx) => (
            <Marker
              key={idx}
              position={[marker.lat, marker.lng]}
              icon={XXXXXXIcon}
              eventHandlers={{
                click: () => handleMarkerClick(marker),
              }}
            >
              <Popup>{marker.description}</Popup>
            </Marker>
          ))}
          <MapUpdater markers={markers} />
          {selectedSourceMarker && selectedDestinationMarker && (
            <ExcelRoutingLogic
              source={`${selectedSourceMarker.lat},${selectedSourceMarker.lng}`}
              destination={`${selectedDestinationMarker.lat},${selectedDestinationMarker.lng}`}
            />
          )}
        </MapContainer>
      </Box>
      <Snackbar
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'center',
        }}
        open={snackbarOpen}
        // onClose={handleSnackbarClose}
        message={snackbarMessage}
        action={
          // <React.Fragment>
          <IconButton
            size="small"
            aria-label="close"
            color="inherit"
            onClick={handleSnackbarClose}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
          // </React.Fragment>
        }
      />
    </Container>
  )
}

export default ExcelUploadRouting
