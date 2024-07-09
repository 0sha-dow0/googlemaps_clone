/* eslint-disable */
import { useEffect, useState } from 'react'
import { Button, Grid, Paper, TextField } from '@mui/material'
import L from 'leaflet'
import { MapContainer, TileLayer, Marker, useMap, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import axios from 'axios'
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

function PointPage() {
  const [address, setAddress] = useState('New York')
  const [latitude, setLatitude] = useState([])
  const [longitude, setLongitude] = useState([])
  // eslint-disable-next-line
  const [centerLat, setCenterLat] = useState(43.031849)
  // eslint-disable-next-line
  const [centerLong, setCenterLong] = useState(-76.019782)
  const [render, setRender] = useState(false)
  const [changeCenter, setChangeCenter] = useState(false)
  const [popAddress, setPopAddress] = useState('')
  const apiConfig = useEnv()

  const targetIcon = new L.Icon({
    iconUrl: apiConfig.iconUrl,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  })

  const getDeatils = async (address) => {
    try {
      // eslint-disable-next-line
      const response = await axios
        .get(apiConfig.proximitiesGeocodeUrl + address)
        .then((response) => {
          var duplicateLatitude
          var duplicateLongitude
          // console.log('here', response.data.locations[0].address.latitude)
          duplicateLatitude = response.data.locations[0].address.latitude
          duplicateLongitude = response.data.locations[0].address.longitude
          setChangeCenter(false)
          setLatitude(duplicateLatitude)
          setLongitude(duplicateLongitude)
          setPopAddress(address)
          setChangeCenter(true)
          setRender(true)
        })
    } catch (error) {
      console.log('error while fetching')
    }
  }

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      getDeatils(event.target.value)
    }
  }

  useEffect(() => {
    getDeatils(address)
    // eslint-disable-next-line
  }, [])

  function ChangeView({ lat, long }) {
    const map = useMap()
    map.setView([lat, long], 10)
    return null
  }

  return (
    <div>
      <Grid container spacing={1} alignItems="center" justify="center">
        <Grid item xs={1}></Grid>
        <Grid item xs={6}>
          <TextField
            fullWidth
            label="Place/Coordinates"
            variant="outlined"
            color="secondary"
            value={address}
            onChange={(e) => {
              setAddress(e.target.value)
              console.log('coming from textbox', e.target.value)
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
              setAddress(address)
              console.log('coming from search box ', address)
              getDeatils(address)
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
            {changeCenter && <ChangeView lat={latitude} long={longitude} />}
            <TileLayer url={apiConfig.tileServerUrl} />
            {render && (
              <Marker position={[latitude, longitude]} icon={targetIcon}>
                <Popup>
                  <div>
                    <div>{latitude[0]}</div>
                    <div>{longitude[0]}</div>
                    <div>{popAddress}</div>
                  </div>
                </Popup>
              </Marker>
            )}
          </MapContainer>
        </Paper>
      </Grid>
    </div>
  )
}

export default PointPage
