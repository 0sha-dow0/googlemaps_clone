/* eslint-disable */
import { useState } from 'react'
import { Button, CircularProgress, Grid, Paper, TextField } from '@mui/material'
import L from 'leaflet'
import { MapContainer, TileLayer } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import RoutingLogic from './RoutingLogic'
import { useEnv } from '@praxis/component-runtime-env'

const style = {
  button: {
    backgroundColor: 'rgba(123, 32, 166, 1)',
    color: 'White',
    '&:hover': {
      backgroundColor: '#9c27b0',
    },
  },
}

function RoutePage() {
  // eslint-disable-next-line
  const [centerLat, setCenterLat] = useState(43.031849)
  // eslint-disable-next-line
  const [centerLong, setCenterLong] = useState(-76.019782)
  const [source, setSource] = useState('41.881699, -87.627409')
  const [destination, setDestination] = useState('43.031849, -76.019782')
  const [showRoute, setShowRoute] = useState(true)
  // var localSource
  // var localDestination
  const apiConfig = useEnv()
  const handleKeyPress = (event) => {
    setShowRoute(false)
    if (event.key === 'Enter') {
      setShowRoute(true)
    }
  }

  const XXXXXXIcon = new L.Icon({
    iconUrl: apiConfig.iconUrl,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  })

  L.Marker.prototype.options.icon = XXXXXXIcon

  return (
    <div>
      <Grid container spacing={1} alignItems="center" justify="center">
        <Grid item xs={1}></Grid>
        <Grid item xs={3}>
          <TextField
            fullWidth
            label="Source"
            variant="outlined"
            color="secondary"
            value={source}
            onChange={(e) => {
              setSource(e.XXXXXX.value)
              // console.log('coming from textbox', e.XXXXXX.value)
            }}
            onKeyDown={handleKeyPress}
          />
        </Grid>
        <Grid item xs={3}>
          <TextField
            fullWidth
            label="Destination"
            variant="outlined"
            color="secondary"
            value={destination}
            onChange={(e) => {
              setDestination(e.XXXXXX.value)
              // console.log('coming from textbox', e.XXXXXX.value)
            }}
            onKeyDown={handleKeyPress}
          />
        </Grid>
        {/* <Grid item xs={0.5}></Grid> */}
        <Grid item xs={3}>
          <Button
            fullWidth
            variant="contained"
            size="large"
            sx={style.button}
            type="submit"
            onClick={() => {
              setShowRoute(true)
            }}
          >
            Search
          </Button>
        </Grid>
      </Grid>
      <Grid
        container
        spacing={0}
        direction="column"
        alignItems="center"
        justify="center"
        marginTop={'15px'}
      >
        <Paper
          elevation={4}
          style={{
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            width: '95vw',
            height: '90vh',
            backgroundColor: 'transparent',
            alignItems: 'center',
            justify: 'center',
          }}
        >
          <CircularProgress
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          />
          {showRoute && (
            <MapContainer
              center={[centerLat, centerLong]}
              zoom={10}
              scrollWheelZoom={true}
              style={{
                position: 'absolute',
                height: '100%',
                width: '100%',
                zIndex: 0,
              }}
              attributionControl={false}
            >
              <TileLayer url={apiConfig.tileServerUrl} />

              <RoutingLogic source={source} destination={destination} />
            </MapContainer>
          )}
        </Paper>
      </Grid>
    </div>
  )
}

export default RoutePage
