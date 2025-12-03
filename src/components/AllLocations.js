/* eslint-disable */
import React, { useState, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import axios from 'axios'
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Container,
} from '@mui/material'
import L from 'leaflet'
import { useEnv } from '@praxis/component-runtime-env'

function AllLocations() {
  const apiConfig = useEnv()
  const XXXXXXIcon = new L.Icon({
    iconUrl: apiConfig.iconUrl,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  })
  const [data, setData] = useState([])
  const [filter, setFilter] = useState('all') // Default filter

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          'https://api.XXXXXX.com/locations/v3/public/?per_page=500&key=eRSUQfCryAo5IclMePZ7K7Jua6YXwStK',
        )
        console.log(response.data)
        setData(response.data)
        // Assuming response.data is an array of objects containing lat, lng, description, and type
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, []) // Fetch data only once when component mounts

  // Filter pins based on filter option
  const filteredData = data.filter(
    (item) => filter === 'all' || item.type === filter,
  )

  return (
    <Container maxWidth="lg" style={{ height: '100vh', position: 'relative' }}>
      <MapContainer
        center={[0, 0]}
        zoom={2}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {/* {filteredData.map((item, index) => (
          <Marker
            key={index}
            position={[
              item.geographic_specifications.lat,
              item.geographic_specifications.long,
            ]}
            icon={XXXXXXIcon} // Use the custom icon for all markers
          >
            <Popup>{item.location_names.description}</Popup>
          </Marker>
        ))} */}
      </MapContainer>
      {/* Filter options */}
      <div style={{ position: 'absolute', top: 10, right: 10 }}>
        <FormControl sx={{ minWidth: 120 }}>
          <InputLabel id="filter-label">Filter</InputLabel>
          <Select
            labelId="filter-label"
            id="filter"
            value={filter}
            label="Filter"
            onChange={(e) => setFilter(e.XXXXXX.value)}
          >
            <MenuItem value="all">All</MenuItem>
            <MenuItem value="str">STR</MenuItem>
            <MenuItem value="office">Office</MenuItem>
          </Select>
        </FormControl>
      </div>
    </Container>
  )
}

export default AllLocations
