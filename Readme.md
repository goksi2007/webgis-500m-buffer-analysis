# WebGIS 500m Buffer Analysis

## Project Overview

This project implements a WebGIS application that visualizes parks located within a 500-meter buffer zone.

The goal of the project was to apply all technologies discussed in the course:

- HTML  
- CSS  
- JavaScript  
- OpenLayers  
- GeoServer  
- QGIS  

The application demonstrates the complete workflow from spatial data processing to web-based visualization.

---

## Project Workflow

### 1. Spatial Processing (QGIS)

- Creation of park and university layers  
- Generation of a 500-meter buffer  
- Intersection analysis to identify parks within the buffer  
- Export as GeoPackage (`webgis.gpkg`)  

### 2. Server Publication (GeoServer)

- GeoPackage published as WMS layers  
- Workspace configured  
- Layers:
  - `buffer_500m`
  - `parks_500m`
- Bounding boxes computed
- WMS service enabled

### 3. Web Implementation (OpenLayers)

The web application includes:

- OpenStreetMap basemap (Raster)
- Buffer layer (Vector via WMS)
- Parks within buffer (Vector via WMS)
- Layer toggle functionality
- Opacity control
- GetFeatureInfo popup (attribute display)
- Coordinate display
- Scale bar

---

## Technologies Used

- QGIS (Geoprocessing)
- GeoServer (WMS publishing)
- OpenLayers (Map visualization)
- HTML / CSS / JavaScript

---

## Geoprocessing

A 500-meter buffer was generated in QGIS and intersected with park features to identify parks within the defined radius.

This fulfills the requirement of including at least one geoprocessing operation.

---

## How to Run the Project

1. Start GeoServer:
   http://localhost:8080/geoserver

2. Make sure the workspace and GeoPackage store are configured.

3. Ensure the following WMS endpoint is available:
   http://localhost:8080/geoserver/ne/wms

4. Open `index.html` in a browser.

5. GeoServer must be running locally.

---

## AI Use Disclaimer

The spatial data processing, system setup, and core implementation were developed independently.

ChatGPT was used as a supportive tool to:

- Improve code structure
- Refine layout and styling
- Enhance documentation clarity
- Optimize readability

All implementation decisions were understood, reviewed, and adjusted manually.

AI was not used to automatically generate a complete project without comprehension.

---

## Contribution

This project was completed individually.

Goran Krstic:
- 100% contribution
- QGIS spatial analysis
- GeoServer configuration
- Web development (HTML, CSS, JavaScript)
- Documentation and reporting

---

## Datasets

The required dataset is included in:
