/* eslint-disable */
import { useEffect, useState, useRef } from 'react'
import 'filepond-plugin-image-preview/dist/filepond-plugin-image-preview.min.css'
import * as XLSX from 'xlsx'
import {
  Autocomplete,
  Button,
  Checkbox,
  FormControlLabel,
  Grid,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
  Drawer,
  CardContent,
  Card,
  IconButton,
  Snackbar,
  Dialog,
  DialogContent,
  DialogContentText,
  DialogActions,
  Box,
} from '@mui/material'
import L from 'leaflet'
import {
  MapContainer,
  TileLayer,
  Marker,
  useMap,
  Popup,
  LayersControl,
  FeatureGroup,
  Circle,
  Rectangle,
  useMapEvents,
  Tooltip,
} from 'react-leaflet'
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd'
import * as turf from '@turf/turf'
import RouteIcon from '@mui/icons-material/Route'
import { Close as CloseIcon, DragIndicator } from '@mui/icons-material'
import 'leaflet/dist/leaflet.css'
import axios from 'axios'
import { useEnv } from '@praxis/component-runtime-env'
import ReactLeafletPixiOverlay from 'react-leaflet-pixi-overlay'
import PixiOverlay from 'react-leaflet-pixi-overlay'
import GeoJSON from 'geojson'
import _ from 'lodash'
import 'filepond/dist/filepond.min.css'
import { FilePond, registerPlugin } from 'react-filepond'
import FilePondPluginFileValidateType from 'filepond-plugin-file-validate-type'
import DynamicRoutingLogic from './DynamicRoutingLogic'
import { DndProvider, useDrag, useDrop } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import MultipleRoutingLogic from './MultipleRoutingLogic'

registerPlugin(FilePondPluginFileValidateType)
const style = {
  button: {
    backgroundColor: 'rgba(123, 32, 166, 1)',
    color: 'White',
    '&:hover': {
      backgroundColor: '#9c27b0',
    },
  },
}

function FlightTeamPOC2() {
  const [address, setAddress] = useState('New York')
  const [latitude, setLatitude] = useState([])
  const [v3GeoData, setV3GeoData] = useState({})
  const [ids, setIds] = useState([])
  const [description, setDescription] = useState([])
  const [allDescription, setAllDescription] = useState([])
  const [v3GeoDataLoaded, setV3GeoDataLoaded] = useState(false)
  const [v3Markers, setV3Markers] = useState([])
  const [longitude, setLongitude] = useState([])
  const [userDataMarker, setUserDataMarker] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [jsonToGeoJson, setJsonToGeoJson] = useState({})
  // eslint-disable-next-line
  const [centerLat, setCenterLat] = useState(43.031849)
  // eslint-disable-next-line
  const [centerLong, setCenterLong] = useState(-76.019782)
  const [render, setRender] = useState(false)
  const [changeCenter, setChangeCenter] = useState(false)
  const [popAddress, setPopAddress] = useState('')
  const apiConfig = useEnv()
  const [v3DataLayerController, setV3DataLayerController] = useState(false)
  const [userDataLayerController, setUserDataLayerController] = useState(false)
  const [previousv3DataLayerController, setPreviousV3DataLayerController] =
    useState(false)
  const [previoususerDataLayerController, setPreviousUserDataLayerController] =
    useState(false)
  const [v3DataLayerController3, setV3DataLayerController3] = useState(false)
  const [isUserDataUploadComplete, setIsUserDataUploadComplete] =
    useState(false)
  const [uploadedData2Json2Geojson, setUploadedData2Json2Geojson] = useState({})
  const [allDataGeojson, setAllDataGeojson] = useState({})
  const [allDataMarker, setAllDataMarker] = useState([])
  const [customLayerController, setCustomLayerController] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const targetIcon = new L.Icon({
    iconUrl: apiConfig.iconUrl,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  })
  // L.Marker.prototype.options.icon = targetIcon

  const myIcons = {
    locationIcon:
      '<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="#CC0000" width="10" height="10"><path d="M12.0005 0C18.627 0 24 5.373 24 12.0005 24 18.627 18.627 24 11.9995 24 5.373 24 0 18.627 0 11.9995 0 5.373 5.373 0 12.0005 0zm0 19.826a7.8265 7.8265 0 10-.001-15.652C7.7133 4.2246 4.2653 7.7136 4.2653 12c0 4.2864 3.448 7.7754 7.7342 7.826h.001zm0-3.9853a3.8402 3.8402 0 110-7.6803c2.1204.0006 3.839 1.7197 3.839 3.8401s-1.7186 3.8396-3.839 3.8402z"/></svg>',
    userIcon:
      '<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="#5C4C9F"><path d="M11.923 0C5.937 0 .976 4.384.07 10.115a11.943 11.943 0 0 1 7.645-2.754 11.982 11.982 0 0 1 9.43 4.58 11.942 11.942 0 0 0 1.015-8.769 12.066 12.066 0 0 0-.626-1.772l-.003-.008A11.968 11.968 0 0 0 11.923 0Zm7.721 2.754A12.002 12.002 0 0 1 9.398 16.521a12.082 12.082 0 0 0 9.02 5.617c.24-.119.766-.51 1.224-.89A11.971 11.971 0 0 0 23.995 12a11.98 11.98 0 0 0-4.35-9.247zM9.33 7.557a12.159 12.159 0 0 0-2.647.401A11.944 11.944 0 0 0 .01 12.595l-.005.006c.021.427.065.853.131 1.275C1.037 19.61 6 24 11.991 24c1.45 0 2.887-.26 4.243-.773a12 12 0 0 1-6.905-15.67z"/></svg>',
    combineIcon:
      '<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="#273A60"><path d="M19.229 4.18l-4.066 2.327V1.826L11.993 0 8.827 1.83v4.677L4.78 4.17 1.606 6v3.664L5.657 12l-4.054 2.343V18l3.165 1.831 4.044-2.338v4.681L11.983 24l3.174-1.831v-4.676l4.052 2.327 3.173-1.829v-3.646L18.339 12l4.058-2.336V6l-3.164-1.82h-.004zm.373 3.429V5.715l1.639.942v1.905l-1.636-.953h-.003zm1.638 9.286l-6.075-3.504 1.65-.945L21.239 15v1.896l.001-.001zm-6.827-3.95L12.763 12l6.452-3.726 1.641.944-6.446 3.727h.003zM3.134 9.219l1.641-.944L11.228 12l-1.639.945-6.455-3.726zm5.69 4.17l-6.075 3.508V15l4.435-2.555 1.641.945v-.001zM2.749 8.564V6.66l1.64-.945v1.898l-1.64.951zm9.627 0V1.55l1.641.937V7.61l-1.641.953v.001zm-2.402-.96V2.493l1.64-.944v7.004l-1.64-.949zm8.866-1.889v1.898l-6.456 3.734V9.442l6.456-3.727zm-7.228 3.724v1.897L5.153 7.609V5.715l6.46 3.721-.001.003zm-2.403 6.513l-4.435 2.555-1.64-.944 6.074-3.508v1.897zm.765-2.343l1.64-.945v7.453l-1.64.959v-7.467zm3.656 8.115l-1.639.954-1.64-.951 1.64-.946 1.639.946v-.003zm.394-.657l-1.648-.95v-7.441l1.648.944zm6.831-3.504l-1.641.944-4.425-2.555v-1.897l6.075 3.508h-.009z"/></svg>',
  }

  // Function to read file and return data as a promise
  const readFile = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()

      reader.onload = (e) => {
        try {
          const data = new Uint8Array(e.target.result)
          const workbook = XLSX.read(data, { type: 'array' })
          const sheetName = workbook.SheetNames[0]
          const sheet = workbook.Sheets[sheetName]
          const json = XLSX.utils.sheet_to_json(sheet)
          const json2geojson = GeoJSON.parse(json, {
            Point: ['Latitude', 'Longitude'],
          })
          resolve(json2geojson)
        } catch (err) {
          reject('Error processing the file')
        }
      }

      reader.onerror = () => {
        reject('Error reading the file')
      }

      reader.readAsArrayBuffer(file) // Read the file as an ArrayBuffer
    })
  }

  const processFile = async (file) => {
    try {
      const userDataGeojson = await readFile(file)
      setUploadedData2Json2Geojson(userDataGeojson)
      setIsUserDataUploadComplete(true)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    console.log('Updated State:', uploadedData2Json2Geojson)
  }, [uploadedData2Json2Geojson])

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

  const getAllDeatilsJsonToGeoJson = async () => {
    try {
      // eslint-disable-next-line
      const response = await axios.get(apiConfig.v3Url).then((response) => {
        var v3Data = response.data
        console.log(v3Data)
        var geodata = GeoJSON.parse(v3Data, {
          Point: [
            'geographic_specifications.latitude',
            'geographic_specifications.longitude',
          ],
        })
        setV3GeoData(geodata)
        setV3GeoDataLoaded(true)
        // getIds(v3GeoData)
        console.log('geodata', geodata)
        console.log('v3 inside ', v3GeoData)
      })
    } catch (error) {
      console.log('error while fetching')
    }
  }

  //   }
  const initialCards = []
  const [cards, setCards] = useState(initialCards)
  // var len = cards.length
  const convertGeoJSONToMarkers = (v3GeoData) => {
    console.log('inside ', v3GeoData)
    // console.log('testgeojson,', testgeodata)
    return v3GeoData.features.map((feature) => ({
      id: feature.properties.location_id,
      iconColor: '#CC0000',
      position: [
        feature.geometry.coordinates[1],
        feature.geometry.coordinates[0],
      ], // Leaflet uses [lat, lng]
      popup: true,
      customIcon: myIcons.locationIcon,

      //   onClick: () =>
      //     alert(`${feature.properties.location_names[0].name} clicked`),
      onClick: () => {
        // console.log('cards here', len)
        setCards((prevCards) => {
          //   const cardExists = prevCards.some(
          //     (card) => card.id === feature.properties.location_id,
          //   )

          //   if (!cardExists) {
          return [
            ...prevCards,
            {
                actualId: prevCards.length,
              id: feature.properties.location_id,
              property: feature.geometry.coordinates,
            },
          ]
          //   }
          return prevCards
        })
        setDrawerOpen(true)
      },
      tooltip: String(feature.properties.location_id),
      tooltipOptions: { offset: [0, -10] },
    }))
    setRender(true)
  }

  const convertUserDataGeoJSON2Markers = (uploadedData) => {
    console.log('inside json to marker of data  ', uploadedData)
    return uploadedData2Json2Geojson.features.map((feature) => ({
      id: feature.properties.Description,
      iconColor: 'red',
      position: [
        feature.geometry.coordinates[1],
        feature.geometry.coordinates[0],
      ],
      popup: true,
      customIcon: myIcons.userIcon,
      onClick: () => {
        // setCards((prevCards) =>{ [
        //   ...prevCards,
        //   {
        //     id: feature.properties.Description,
        //     property: feature.geometry,
        //   },
        // ])
        setCards((prevCards) => {
          //   const cardExists = prevCards.some(
          //     (card) => card.id === feature.properties.Description,
          //   )

          if (!cardExists) {
            return [
              ...prevCards,
              {
                actualId: prevCards.length,
                id: feature.properties.Description,
                property: feature.geometry.coordinates,
              },
            ]
          }
          return prevCards
        })
        setDrawerOpen(true)
      },
      tooltip: String(feature.properties.Description),
      // tooltipOptions: { offset: [0, 100] },
    }))
    setRender(true)
  }
  const convertAllDataGeojson2Markers = (
    v3GeoData,
    uploadedData2Json2Geojson,
  ) => {
    console.log('union v3', v3GeoData)
    console.log('ubi user', uploadedData2Json2Geojson)

    try {
      const merge = [
        ...v3GeoData.features,
        ...uploadedData2Json2Geojson.features,
      ]
      const mergedGeoJSON = {
        type: 'FeatureCollection',
        features: merge,
      }
      return mergedGeoJSON.features.map((feature) => ({
        id: feature.properties.Description || feature.properties.location_id,
        iconColor: '#A020F0',
        position: [
          feature.geometry.coordinates[1],
          feature.geometry.coordinates[0],
        ],
        popup: true,
        customIcon: myIcons.combineIcon,
        tooltip:
          feature.properties.Description ||
          String(feature.properties.location_id),
        onClick: () => {
          //   setCards((prevCards) => [
          //     ...prevCards,
          //     {
          //       id:
          //         feature.properties.Description ||
          //         feature.properties.location_id,
          //       property: feature.geometry,
          //     },
          //   ])

          setCards((prevCards) => {
            const cardExists = prevCards.some(
              (card) => card.id === feature.properties.Description,
            )

            if (!cardExists) {
              return [
                ...prevCards,
                {
                  actualId: prevCards.length,
                  id:
                    feature.properties.Description ||
                    feature.properties.location_id,
                  property: feature.geometry.coordinates,
                },
              ]
            }
            return prevCards
          })
          setDrawerOpen(true)
        },
        tooltipOptions: { offset: [0, -15] },
      }))
    } catch (err) {
      console.log('error merging the GeoJSON files', err)
    }
  }

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      console.log('after hittig enter ', myObject)
    }
  }

  // const markers = convertGeoJSONToMarkers(v3GeoData)

  // const getConsoleLog = () => {
  //   console.log('v3data', v3Data)
  // }

  useEffect(() => {
    getDeatils(address)
    // getConsoleLog()
    getAllDeatilsJsonToGeoJson()
    console.log('v3geo', v3GeoData)
    // console.log('test', testGeoJson)
    // getIds(v3GeoData)

    // eslint-disable-next-line
  }, [])
  useEffect(() => {
    if (v3GeoDataLoaded) {
      const v3Markers = convertGeoJSONToMarkers(v3GeoData)
      setV3Markers(v3Markers)
    }
    if (isUserDataUploadComplete) {
      const userDataMarker = convertUserDataGeoJSON2Markers(
        uploadedData2Json2Geojson,
      )
      setUserDataMarker(userDataMarker)
    }
    if (v3GeoDataLoaded && isUserDataUploadComplete) {
      const allMarkers = convertAllDataGeojson2Markers(
        v3GeoData,
        uploadedData2Json2Geojson,
      )
      setAllDataMarker(allMarkers)
    }
    if (v3GeoDataLoaded) {
      const ids = v3GeoData.features.map(
        (feature) => `T-${feature.properties.location_id}`,
      )
      setIds(ids)
    }
    if (isUserDataUploadComplete) {
      const description = uploadedData2Json2Geojson.features.map(
        (feature) => `${feature.properties.Description}`,
      )
      var id = ids.concat(description)
      setIds(id)
    }
    // if (isUserDataUploadComplete) {
    //   const ids = v3GeoData.features.map(
    //     (feature) => `T-${feature.properties.location_id}`,
    //   )
    //   setIds(ids)
    //   const description = isUserDataUploadComplete.features.map(
    //     (feature) => `${feature.properties.Description}`,
    //   )
    //   setIds(...ids, description)
    // }
  }, [v3GeoDataLoaded, isUserDataUploadComplete])

  function ChangeView({ lat, long }) {
    const map = useMap()
    map.setView([lat, long], 16)
    return null
  }

  const [counter, setCounter] = useState(1)
  // const [myObject1 , setMyObject1] = useState([])
  const [myObject, setMyObject] = useState({})
  const [tnumbers, setTnumbers] = useState([])
  const [coordinates, setCoordinates] = useState({})
  const [showRoute, setShowRoute] = useState(false)
  const [map, setMap] = useState(null)
  const itineraryRef = useRef(null)
  const regex = /^T-\d{1,4}$/

  function appendToObject(newValue) {
    myObject[counter] = newValue
    // if(new)
    setMyObject(myObject)
    setCounter(counter + 1)
    console.log('new object ', myObject)
  }

  const filterTnumber = (values) => {
    const tregex = /T-(\d+)/
    let tnum = []
    var tNumValue

    if (regex.test(values)) {
      console.log('correct', values.match(tregex)[1])
      tNumValue = values.match(tregex)[1]
      tnum.push(parseInt(values.match(tregex)[1]))

      setChangeCenter(false)
      //   setSnackbarMessage(
      //     `Do you want to add T-${tNumValue} location as a route point?`,
      //   )
      //   setSnackbarOpen(true)
      const api_call = async (number) => {
        try {
          
          const response = await axios.get(
            apiConfig.v3GetById + number + '?key=' + apiConfig.key,
          )

          console.log('API response:', response.data.geographic_specifications)
          const lat = response.data.geographic_specifications.latitude
          const lng = response.data.geographic_specifications.longitude
          setLatitude(lat)
          setLongitude(lng)
          setTempMarker({
            actualId: cards.length,
            id: number,
            position: [lng, lat],
            // popup: true,
          })
          setSnackbarMessage(`Do you want to add T-${number} as a route point?`)
          setSnackbarOpen(true)
        } catch (error) {
          console.error('Error fetching data:', error)
        }
      }
      api_call(tNumValue)
      setChangeCenter(true)
      setTnumbers(tnum)
    } 
    else if (values &&
      uploadedData2Json2Geojson &&
      uploadedData2Json2Geojson.features &&
      uploadedData2Json2Geojson.features.some(
        (feature) => feature.properties.Description === values
      )) {
      console.log('Value found in GeoJSON')
      // console.log("hree555 ",number)
      const feature = uploadedData2Json2Geojson.features.find((feature) => feature.properties.Description === values)
      const lat = feature.geometry.coordinates[1]
      const lng = feature.geometry.coordinates[0]
  
      setLatitude(lat)
      setLongitude(lng)
      setTempMarker({
        actualId: cards.length,
        id: feature.properties.Description,
        position: [lng, lat],
      })
      setSnackbarMessage(`Do you want to add "${values}" as a route point?`)
      setSnackbarOpen(true)
      setChangeCenter(true)
    }
    else {
      console.log('not ',uploadedData2Json2Geojson.features)
      setChangeCenter(false)
      //   setSnackbarMessage(`Do you want to add   as a route point?`)
      //   setSnackbarOpen(true)
      const api_call = async (number) => {
        
        try {
          const response = await axios.get(
            apiConfig.proximitiesGeocodeUrl + number,
          )

          console.log('API response:', response.data.locations[0].address)
          let lat = response.data.locations[0].address.latitude
          let lng = response.data.locations[0].address.longitude
          setLatitude(lat)
          setLongitude(lng)
          setTempMarker({
            actualId: cards.length,
            id: number,
            position: [lng, lat],
            // popup: true,
          })
          setSnackbarMessage(`Do you want to add "${response.data.locations[0].address.formattedAddress}" as a route point?`)
          setSnackbarOpen(true)
          //   setSnackbarMessage(`Do you want to add ${number}  as a route point?`)
          //   setSnackbarOpen(true)
          // Process your API response as needed
        } catch (error) {
          console.error('Error fetching data:', error)
        }
      }
      api_call(values)
      setChangeCenter(true)
    }

    // setTnumbers(values)
  }
  const findCoordinate = (values) => {
    let coordinates = []
    console.log('values ', values)
    let intvalues = []
    for (let value of values) {
      console.log('val ', value)
      intvalues.push(parseInt(value))
    }
    // let intvalues = values.map((value) => {
    //   parseInt(value)
    //   console.log('ok ', parseInt(value))
    // })
    //let intvalues = [3,4,5]
    console.log('intvalues ', intvalues)
    console.log('v3', v3GeoData)
    v3GeoData.features.forEach((feature) => {
      if (intvalues.includes(parseInt(feature.properties.location_id))) {
        console.log('heew 112331', feature.properties.location_id)
        console.log('hreheh4657890', feature.geometry.coordinates)
        if (feature.geometry.type === 'Point') {
          coordinates.push({
            lat: feature.geometry.coordinates[1],
            long: feature.geometry.coordinates[0],
          })
        }
      }
    })
    setCoordinates(coordinates)
    console.log('coor', coordinates)
    setShowRoute(true)
  }

  const handleOverlayChange = (event) => {
    const { name, checked } = event.target
    console.log(`Layer group '${name}' is checked: ${checked}`)
    // Perform actions based on checked state, if needed
  }
  const enableV3DataLayer = (event) => {
    setV3DataLayerController(event.target.checked)
  }
  const enableUserDataLayer = (event) => {
    setUserDataLayerController(event.target.checked)
  }

  const enableCustomDataLayer = (event) => {
    setV3DataLayerController(false)
    setUserDataLayerController(false)
    setCustomLayerController(event.target.checked)
  }

  function handleOnDragEnd(result) {
    if (!result.destination) return
    const newBox = Array.from(cards)
    const [draggedItem] = newBox.splice(result.source.index, 1)
    newBox.splice(result.destination.index, 0, draggedItem)
    setCards(newBox)
  }
  const handleRemoveCard = (id) => {
    if (cards.length - 1 == 0) {
      setDrawerOpen(false)
    }
    const newCards = cards.filter((card) => card.actualId !== actualId)
    setCards(newCards)
  }
  const handleClearAllCards = () => {
    setDrawerOpen(false)
    setCards([])
    setShowRoute(false)
  }
  /////
  const [dialogOpen, setDialogOpen] = useState(false)
  const [tempMarker, setTempMarker] = useState(null)
  const [mapClickable, setMapClickable] = useState(true)
  const [snackbarOpen, setSnackbarOpen] = useState(false)
  const [snackbarMessage, setSnackbarMessage] = useState('')
  const handleMapClick = async (e) => {
    if (!mapClickable) return
    const lat = e.latlng.lat
    const lng = e.latlng.lng

    try {
      const response = await axios.get(
        apiConfig.proximitiesGeocodeUrl + lat + ',' + lng,
      )
      console.log(response.data.locations[0].address.formattedAddress)
      const placeName =
        response.data.locations[0].address.formattedAddress ||
        `Lat: ${lat}, Lon: ${lng}`
      setChangeCenter(false)
      setTempMarker({
        actualId: cards.length,
        id: placeName,
        position: [lng, lat],
        // popup: true,
      })
      setLatitude(lat)
      setLongitude(lng)
      setChangeCenter(true)
      setSnackbarMessage(
        `Do you want to add "${placeName}" in the route plan ?`,
      )
      setSnackbarOpen(true)
    } catch (error) {
      console.error('Error with reverse geocoding:', error)
      setChangeCenter(false)
      setTempMarker({
        actualId: cards.length,
        id: `Lat: ${lat.toFixed(4)}, Lon: ${lng.toFixed(4)}`,
        position: [13, lat],
        // popup: true,
      })
      setLatitude(lat)
      setLongitude(lng)
      setChangeCenter(true)
      setSnackbarMessage(`Do you want to add this location as a route point ?`)
      setSnackbarOpen(true)
    }
  }

  const confirmAddCard = () => {
    if (tempMarker) {
      setDrawerOpen(true)
      setCards((prevCards) => [
        ...prevCards,
        {
            actualId: tempMarker.actualId,
          id: tempMarker.id,
          property: tempMarker.position,
        },
      ])
    }
    setTempMarker(null)
    setMapClickable(true)
    setSnackbarOpen(false)
  }

  const cancelAddCard = () => {
    setTempMarker(null)
    setMapClickable(true)
    setSnackbarOpen(false)
  }

  const ClickableMap = () => {
    useMapEvents({
      click: handleMapClick,
    })
    return null
  }
  const handlePopupOpen = () => {
    setMapClickable(false) // Disable map clicks when popup opens
  }

  const handlePopupClose = () => {
    setMapClickable(true) // Enable map clicks when popup closes
  }
  const [markers, setMarkers] = useState([])
  const mapRef = useRef(null)
  const handleVisualizeMarkers = () => {
    // setTempMarker(false)
    const newMarkers = cards.map((card) => ({
        actualId: cards.length,
      id: card.id,
      position: [card.property[1], card.property[0]],
    }))
    setMarkers(newMarkers)
  }
  const handleRouteDisplay = () => setShowRoute(!showRoute)

  return (
    <div>
      <Grid
        container
        spacing={1}
        alignContent="center"
        alignItems="center"
        justifyContent="center"
      >
        <Grid item xs={1}></Grid>
        <Grid item xs={6}>
          <Autocomplete
            freeSolo
            onKeyDown={handleKeyPress}
            options={ids}
            // onSubmit={(event, value) => {
            //     console.log('autocomplete value: ', value)
            //     filterTnumber(value)
            //   }}
            onChange={(event, value) => {
              console.log('autocomplete value: ', value)
              if (value === null){
                return
              }
              else{
              filterTnumber(value)
              }
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                variant="outlined"
                label="place/coordinates/Tnumbers"
                required
                onChange={(event) => {
                  console.log('inside text field: ', event.target.value)
                }}
              />
            )}
          />
        </Grid>

        <Grid item xs={1}>
          <Button
            fullWidth
            variant="contained"
            size="large"
            sx={style.button}
            type="submit"
          >
            Search
          </Button>
        </Grid>
        <Grid item xs={1}></Grid>
        <Grid item xs={0}></Grid>
        <Grid item xs={3}></Grid>
        <Grid item xs={6}>
          <FilePond
            acceptedFileTypes={[
              'application/vnd.ms-excel',
              'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
              'application/geo+json',
            ]}
            fileValidateTypeLabelExpectedTypesMap={{
              'application/vnd.ms-excel': '.xls',
              'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':
                '.xlsx',
              'application/geo+json': '.geojson',
            }}
            labelFileTypeNotAllowed={'File of invalid type is not allowed'}
            allowMultiple={false}
            credits={false}
            onaddfile={(error, fileItem) => {
              if (!error) {
                processFile(fileItem.file)
              }
            }}
          />
        </Grid>
        <Grid item xs={3}></Grid>
        <Grid item xs={1}>
          <Typography variant="subtitle1" fontFamily={'sans-serif'}>
            Layer Controls
          </Typography>
        </Grid>
        <Grid item xs={2}>
          <FormControlLabel
            control={
              <Checkbox
                // checked={v3DataLayerController}
                onChange={enableV3DataLayer}
                // onClick={!v3DataLayerController}
              />
            }
            label={
              <Typography style={{ opacity: 0.3 }}>Location Data</Typography>
            }
          />
        </Grid>
        <Grid item xs={2}>
          <FormControlLabel
            control={
              <Checkbox
                // checked={userDataLayerController}
                onChange={enableUserDataLayer}
                disabled={!isUserDataUploadComplete}
              />
            }
            label={
              <Typography style={{ opacity: 0.3 }}>Uploaded Data</Typography>
            }
          />
        </Grid>
        <Grid item xs={2}>
          <FormControlLabel
            control={
              <Checkbox
                // checked={userDataLayerController}
                onChange={enableCustomDataLayer}
                disabled={!isUserDataUploadComplete}
              />
            }
            label={<Typography style={{ opacity: 0.3 }}>Combined</Typography>}
          />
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
            width: '70vw',
            height: '70vh',
            backgroundColor: 'transparent',
            // alignItems: 'left',
            // justify: 'left',
            alignItems: 'flex-start', // Corrected alignment to use a valid value
            justifyContent: 'flex-start', // Corrected justify to use a valid value
            transform: 'translateX(-100px)',
          }}
        >
          <MapContainer
            center={[centerLat, centerLong]}
            zoom={4}
            scrollWheelZoom={true}
            style={{
              position: 'absolute',
              height: '100%',
              width: '100%',
              zIndex: 0,
            }}
            attributionControl={false}
            key={`${v3DataLayerController}-${userDataLayerController}-${customLayerController}-${showRoute}`}
          >
            {changeCenter && <ChangeView lat={latitude} long={longitude} />}
            <TileLayer
              url={apiConfig.tileServerUrl}
              // key={String(v3DataLayerController)}
            />
            {changeCenter && (
              <Marker
                position={[latitude, longitude]}
                icon={targetIcon}
              ></Marker>
            )}
            {markers.map((marker) => (
              <Marker
                key={marker.id}
                position={marker.position}
                icon={targetIcon}
              >
                {/* {marker.id.match(/\d{1,4}$/) ? ( */}
                {/* <Tooltip permanent>{'T-' + marker.id}</Tooltip> */}
                {/* ) : ( */}
                <Tooltip permanent>{marker.id}</Tooltip>
                {/* )} */}
              </Marker>
            ))}
            <ClickableMap />
            {tempMarker && (
              <Marker position={tempMarker.position} icon={targetIcon}>
                <Popup onOpen={handlePopupOpen} onClose={handlePopupClose}>
                  Do you want to add this location as a card?
                  <br />
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={confirmAddCard}
                  >
                    Yes
                  </Button>
                  <Button
                    variant="contained"
                    color="secondary"
                    onClick={cancelAddCard}
                  >
                    No
                  </Button>
                </Popup>
              </Marker>
            )}

            {render && v3DataLayerController && (
              <>
                <ReactLeafletPixiOverlay markers={v3Markers} />
              </>
            )}
            {render && userDataLayerController && (
              <>
                <ReactLeafletPixiOverlay markers={userDataMarker} />
              </>
            )}
            {render && customLayerController && (
              <>
                <ReactLeafletPixiOverlay markers={allDataMarker} />
              </>
            )}
            {showRoute && (
              <MultipleRoutingLogic
                cards={cards}
                itineraryContainer={itineraryRef}
              />
            )}
            {showRoute && (
              <div ref={itineraryRef} style={{ marginTop: '20px' }}></div>
            )}
          </MapContainer>
        </Paper>
        <Drawer
          anchor="right"
          open={drawerOpen}
          // onClose={() => setDrawerOpen(false)}
          variant="persistent"
          PaperProps={{
            style: { width: '350px' },
          }}
        >
          <Typography
            variant="h6"
            gutterBottom
            sx={{
              fontFamily: 'Arial, sans-serif', // Choose your preferred font family
              fontSize: '1.5rem', // Adjust the font size
              //   fontWeight: 'bold', // Make the font bold
              textAlign: 'center', // Center the text
              marginBottom: 2, // Add spacing below the text (theme.spacing(2))
              marginTop: 2,
            }}
          >
            Route Points
          </Typography>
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
                            sx={{ mb: 2, position: 'relative', padding: '8px' }}
                          >
                            <CardContent>
                              {/* <DragIndicator
                                sx={{
                                  cursor: 'grab',
                                  position: 'absolute',
                                  top: 8,
                                  left: 8,
                                }}
                              />
                              <Typography
                                sx={{ fontSize: 14, fontWeight: 'bold', mb: 1 }}
                                color="text.secondary"
                                gutterBottom
                              >
                                Location
                              </Typography> */}
                              <Box
                                sx={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  mb: 1,
                                }}
                              >
                                <DragIndicator sx={{ cursor: 'grab', mr: 1 }} />

                                {/* Location Title */}
                                <Typography
                                  sx={{ fontSize: 14, fontWeight: 'bold' }}
                                  color="text.secondary"
                                >
                                  Location
                                </Typography>
                              </Box>
                              {/* {card.id.match(/\d{1,4}$/) ? (
                                <Typography>{'T-' + card.id}</Typography>
                              ) : ( */}
                              <Typography sx={{ fontSize: 14, mb: 1 }}>
                                {card.id}
                              </Typography>
                              {/* )} */}
                              <IconButton
                                aria-label="delete"
                                onClick={() => handleRemoveCard(card.id)}
                                size="small"
                                style={{ float: 'right' }}
                                sx={{ position: 'absolute', top: 8, right: 8 }}
                              >
                                <CloseIcon fontSize="small" />
                              </IconButton>
                              {console.log('cards', cards)}
                            </CardContent>
                          </Card>

                          {/* <div className={box }>hell</div> */}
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
                color: 'grey', // Set the color to grey
                opacity: 0.7,
                fontSize: '0.5rem',
                fontFamily: 'Arial, sans-serif', // Choose your preferred font family
                textAlign: 'center', // Center the text
              }}
            >
              Drag and Drop to re-arrage
            </Typography>
          </DragDropContext>
          <Button
            variant="contained"
            color="primary"
            onClick={handleRouteDisplay}
            style={{ margin: '10px' }}
          >
            Get Route
          </Button>
          <Button
            variant="contained"
            color="primary"
            onClick={handleVisualizeMarkers}
            style={{ margin: '10px' }}
          >
            Visualize Markers
          </Button>
          <Button
            variant="contained"
            color="secondary"
            onClick={handleClearAllCards}
          >
            Clear All
          </Button>
        </Drawer>
      </Grid>
      {/* <Snackbar
        // sx={{ height: '80%' }}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        bodyStyle={{
          height: 'auto',
          lineHeight: '28px',
          padding: 24,
          whiteSpace: 'pre-line',
        }}
        open={snackbarOpen}
        message={snackbarMessage}
        action={
          <>
            <Button color="primary" size="small" onClick={confirmAddCard}>
              Yes
            </Button>
            <Button color="secondary" size="small" onClick={cancelAddCard}>
              No
            </Button>
          </>
        }
      /> */}
      <Dialog
        open={snackbarOpen}
        sx={{
          '& .MuiDialog-container': {
            justifyContent: 'center',
            alignItems: 'center',
          },
          '& .MuiPaper-root': {
            m: 2,

            top: -100,
          },
        }}
      >
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            {snackbarMessage}
          </DialogContentText>
          <DialogActions>
            <Button color="primary" size="small" onClick={confirmAddCard}>
              Yes
            </Button>
            <Button color="secondary" size="small" onClick={cancelAddCard}>
              No
            </Button>
          </DialogActions>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default FlightTeamPOC2
