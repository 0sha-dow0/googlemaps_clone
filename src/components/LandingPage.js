/* eslint-disable */
import { Button, Grid, Paper, Typography } from '@mui/material'
import Leaflet from 'leaflet'
import { MapContainer, TileLayer } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { Link } from 'react-router-dom'
import { useEnv } from '@praxis/component-runtime-env'

Leaflet.Icon.Default.imagePath = '../node_modules/leaflet'

const style = {
  button: {
    width: '500px',
    margin: '10px',
    height: '55px',
    marginTop: '50px',
    backgroundColor: 'rgba(123, 32, 162, 0.6)',
    color: 'White',
    '&:hover': {
      backgroundColor: '#9c27b0',
    },
  },
}

function LandingPage() {
  const apiConfig = useEnv()

  return (
    <div>
      <Typography
        fontFamily={'sans-serif'}
        fontWeight="bold"
        fontSize="x-large"
        textAlign="center"
        marginTop={'2%'}
        marginBottom={'1%'}
      >
        Dynamic Maps Sample Client code Using OSM Maps
      </Typography>

      <Grid
        container
        spacing={0}
        direction="column"
        alignItems="center"
        justify="center"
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
            center={[36.16485, -115.190018]}
            zoom={13}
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
          </MapContainer>
          <Button
            component={Link}
            to="/nearby"
            variant="contained"
            sx={style.button}
            style={{ marginTop: '100px' }}
          >
            Nearby
          </Button>
          <Button
            component={Link}
            to="/route"
            variant="contained"
            sx={style.button}
          >
            Route
          </Button>
          {/* <Button
            component={Link}
            to="/point"
            variant="contained"
            sx={style.button}
          >
            Point
          </Button> */}
          <Button
            component={Link}
            to="/search"
            variant="contained"
            sx={style.button}
          >
            Search
          </Button>
          <Button
            component={Link}
            to="/ExcelUpload"
            variant="contained"
            sx={style.button}
          >
            Excel Upload
          </Button>
          <Button
            component={Link}
            to="/ExcelUploadRouting"
            variant="contained"
            sx={style.button}
          >
            Excel Upload Routing
          </Button>
          {/* <Button
            component={Link}
            to="/test"
            variant="contained"
            sx={style.button}
          >
            POC
          </Button> */}
          <Button
            component={Link}
            to="/flight"
            variant="contained"
            sx={style.button}
          >
            Flight Team POC
          </Button>
          <Button
            component={Link}
            to="/flightPoc2"
            variant="contained"
            sx={style.button}
          >
            Flight Team POC 2
          </Button>
          {/* <Button
            component={Link}
            to="/testAa"
            variant="contained"
            sx={style.button}
          >
            testaaa
          </Button> */}
        </Paper>
      </Grid>
    </div>
  )
}

export default LandingPage
