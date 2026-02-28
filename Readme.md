# WebGIS 500m Buffer Analysis

## Project Overview

This project implements a WebGIS application that visualizes parks and a 500-meter buffer zone around them.

The goal of this project is to demonstrate the integration of:

- HTML
- CSS
- JavaScript
- OpenLayers
- GeoServer
- Geoprocessing (500m buffer analysis)

The application displays park locations and their 500m buffer zones using a Web Map Service (WMS) provided by GeoServer.

---

## Technologies Used

- HTML (structure)
- CSS (styling)
- JavaScript (logic)
- OpenLayers (map visualization)
- GeoServer (WMS publishing)
- QGIS (data preparation and buffer computation)

---

## Geoprocessing

The 500-meter buffer around parks was created using QGIS.

The buffer layer and original park layer were exported as GeoPackage and published in GeoServer.

---

## How to Run the Project (Local Setup)

### 1. Start GeoServer

Make sure GeoServer is running locally:


http://localhost:8080/geoserver


### 2. Ensure Layers Are Published

The following layers must be published in GeoServer:

- parks_500m
- buffer_500m

Workspace example:

ne


### 3. Open the Web Application

Open:


index.html


Or visit the GitHub Pages version:


https://goksi2007.github.io/webgis-500m-buffer-analysis/


⚠️ Note: The WMS layers require GeoServer running locally on port 8080.

---

## Repository

GitHub Repository:
https://github.com/goksi2007/webgis-500m-buffer-analysis

Live Application:
https://goksi2007.github.io/webgis-500m-buffer-analysis/

---

## Author

Goran Krstic  
University of Salzburg  
DIG – Digitalisierung, Innovation und Gesellschaft

