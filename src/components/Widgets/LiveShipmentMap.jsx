import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';

// Fix for default marker icons in Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const LiveShipmentMap = () => {
  const mapRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    if (!mapRef.current) return;

    // Initialize map
    const map = L.map(mapRef.current).setView([37.8, -96], 4);

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Set default icon
    L.Marker.prototype.options.icon = DefaultIcon;

    // Sample shipment data
    const shipments = [
      {
        id: 'SHX-9842',
        location: [40.7128, -74.0060], // NY
        status: 'delivered',
        destination: 'New York, NY',
        customer: 'Acme Corp',
      },
      {
        id: 'SHX-6753',
        location: [34.0522, -118.2437], // LA
        status: 'in_transit',
        destination: 'Los Angeles, CA',
        customer: 'Globex Inc',
      },
      {
        id: 'SHX-4291',
        location: [41.8781, -87.6298], // Chicago
        status: 'processing',
        destination: 'Chicago, IL',
        customer: 'Stark Industries',
      },
      {
        id: 'SHX-7586',
        location: [29.7604, -95.3698], // Houston
        status: 'delayed',
        destination: 'Houston, TX',
        customer: 'Wayne Enterprises',
      },
    ];

    // Add markers for each shipment
    markersRef.current = shipments.map(shipment => {
      const marker = L.marker(shipment.location).addTo(map);
      
      // Customize marker based on status
      let iconHtml;
      switch(shipment.status) {
        case 'delivered':
          iconHtml = `<div style="background-color: #10B981; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white;">✓</div>`;
          break;
        case 'in_transit':
          iconHtml = `<div style="background-color: #3B82F6; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white;">→</div>`;
          break;
        case 'delayed':
          iconHtml = `<div style="background-color: #EF4444; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white;">!</div>`;
          break;
        default:
          iconHtml = `<div style="background-color: #F59E0B; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white;">...</div>`;
      }
      
      marker.setIcon(L.divIcon({
        html: iconHtml,
        className: '',
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      }));
      
      // Add popup
      marker.bindPopup(`
        <div style="font-family: 'Space Grotesk', sans-serif; min-width: 180px;">
          <strong>${shipment.id}</strong><br>
          ${shipment.customer}<br>
          <span style="color: ${shipment.status === 'delivered' ? '#10B981' : shipment.status === 'in_transit' ? '#3B82F6' : shipment.status === 'delayed' ? '#EF4444' : '#F59E0B'}; text-transform: capitalize;">
            ${shipment.status.replace('_', ' ')}
          </span>
        </div>
      `);
      
      return marker;
    });

    // Fit map to markers
    if (markersRef.current.length > 0) {
      const group = new L.featureGroup(markersRef.current);
      map.fitBounds(group.getBounds().pad(0.2));
    }

    // Cleanup
    return () => {
      map.remove();
    };
  }, []);

  return (
    <Box sx={{
      backgroundColor: 'background.paper',
      borderRadius: '12px',
      p: 3,
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
      height: '100%',
    }}>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
        Live Shipment Map
      </Typography>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        style={{ height: '400px', borderRadius: '8px', overflow: 'hidden' }}
        ref={mapRef}
      />
      
      <Box sx={{ 
        display: 'flex',
        justifyContent: 'center',
        gap: 3,
        mt: 2,
      }}>
        {[
          { label: 'Delivered', color: '#10B981' },
          { label: 'In Transit', color: '#3B82F6' },
          { label: 'Processing', color: '#F59E0B' },
          { label: 'Delayed', color: '#EF4444' },
        ].map((item, index) => (
          <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ 
              width: 12, 
              height: 12, 
              borderRadius: '50%', 
              backgroundColor: item.color,
            }} />
            <Typography variant="body2" color="text.secondary">
              {item.label}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default LiveShipmentMap;