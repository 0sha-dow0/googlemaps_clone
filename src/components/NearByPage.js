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

function NearByPage() {
  const [address, setAddress] = useState('New York')
  const [centerLat, setCenterLat] = useState(43.031849)
  const [centerLong, setCenterLong] = useState(-76.019782)
  const [latitude, setLatitude] = useState([])
  const [longitude, setLongitude] = useState([])
  const [name, setName] = useState([])
  // eslint-disable-next-line
  const [locationId, setlocationId] = useState([])
  const [link, setLink] = useState([])
  const [render, setRender] = useState(false)
  const [changeCenter, setChangeCenter] = useState(false)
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
        .get(apiConfig.neaybyUrl + address)
        .then((response) => {
          var duplicateLatitude = []
          var duplicateLongitude = []
          var duplicateName = []
          var duplicateLink = []

          response.data.locations.forEach((element) => {
            locationId.push(element.location_id)
            duplicateLatitude.push(element.geographic_specifications.latitude)
            duplicateLongitude.push(element.geographic_specifications.longitude)

            duplicateName.push(element.location_names[0].name)
            var Tname = element.location_names[0].name
            Tname = Tname.replace(/ /g, '%20')
            duplicateLink.push(
              apiConfig.storeDetailsUrl + Tname + '/' + element.location_id,
            )
          })
          setLongitude(duplicateLongitude)
          setLatitude(duplicateLatitude)
          setName(duplicateName)
          setLink(duplicateLink)
          setChangeCenter(false)
          // console.log('cahnging senter')
          setCenterLat(duplicateLatitude[0])
          setCenterLong(duplicateLongitude[0])
          // console.log('cahnging senter complete')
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

  function ChangeView({ lat, long }) {
    const map = useMap()
    map.setView([lat, long], 11)
    return null
  }

  useEffect(() => {
    getDeatils(address)
    // eslint-disable-next-line
  }, [])

  return (
    <div>
      <Grid container spacing={1} alignItems="center" justify="center">
        <Grid item xs={1}></Grid>
        <Grid item xs={6}>
          <TextField
            fullWidth
            label="Place/Address"
            variant="outlined"
            color="secondary"
            value={address}
            onChange={(e) => {
              setAddress(e.target.value)
              // console.log('coming from textbox', e.target.value)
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
              // console.log('coming from search box ', address)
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
            {changeCenter && <ChangeView lat={centerLat} long={centerLong} />}
            <TileLayer url={apiConfig.tileServerUrl} />
            {render &&
              latitude.map((latitude, index) => (
                <Marker
                  key={index}
                  position={[latitude, longitude[index]]}
                  icon={targetIcon}
                >
                  <Popup>
                    <div>
                      <div>{name[index]}</div>
                      <div>
                        <a
                          href={link[index]}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ textDecoration: 'none' }}
                        >
                          Further details
                        </a>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              ))}
          </MapContainer>
        </Paper>
      </Grid>
    </div>
  )
}

export default NearByPage
