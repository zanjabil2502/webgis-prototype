import L from 'leaflet'
import dataADM from '../data/ADM_geojson.json'
import dataStreet from '../data/Jalan_geojson.json'

export function restructureDataPolygon(data) {
    const newArray = data.geometry.coordinates[0][0].map((query) =>
            [query[1],query[0]]).concat([])
    return newArray
}

export function dataSelection(data,condition) {
    let newData = []
    data.features.map((query) => {
        if (query.properties.REMARK === condition) {
            newData.push(query)
        }
    })
    return newData
}

export function restructureDataPolyline(data) {
    const newArray = data.map((querys) => querys.geometry.coordinates[0].map((query) =>
    [query[1],query[0]]).concat([])).concat([])
    return newArray
}

export function removeDuplicates(array) {
    const uniqueArray = [...new Set(array)];
    return uniqueArray;
  }

export const dataAdministrasi = removeDuplicates(dataADM.features.map((data) =>
    data.properties.NAMOBJ).concat([]))

export const dataStreetType = removeDuplicates(dataStreet.features.map((data) =>
                                data.properties.REMARK).concat([]))

export const dataTotalStreet = dataStreetType.map((query) =>
            dataSelection(dataStreet,query).length
        ).concat([])

// Koordinat [lat,lng] per kelas jalan, dihitung sekali saat modul dimuat
export const streetPositions = dataStreetType.map((query) =>
    restructureDataPolyline(dataSelection(dataStreet,query)))

// Panjang asli di lapangan (km). SHAPE_Leng di data bersatuan derajat, jadi tidak dipakai.
export const streetLengthKm = streetPositions.map((lines) => {
    let meter = 0
    for (const line of lines) {
        for (let i = 1; i < line.length; i++) {
            meter += L.latLng(line[i-1]).distanceTo(line[i])
        }
    }
    return meter / 1000
})

// Simbol jalan: satu sumber untuk peta dan legend.
// rank = urutan tumpuk (makin besar makin di atas), casing = garis tepi putih.
const STREET_STYLE = {
    'Jalan Setapak': { color: '#8a99a8', weight: 1, dashArray: '2 4', rank: 0 },
    'Jalan Lokal': { color: '#8a99a8', weight: 1.2, rank: 1 },
    'Jalan Lain': { color: '#a07cc5', weight: 2, rank: 2 },
    'Jalan Kolektor': { color: '#e8a13a', weight: 3, casing: true, rank: 3 },
    'Jalan Arteri': { color: '#d1495b', weight: 4, casing: true, rank: 4 },
    'Jalan Tol Dua Jalur Tanpa Pemisah Fisik': { color: '#7c9cf0', weight: 5, casing: true, rank: 5 },
    'Jalan Tol Dua Jalur Dengan Pemisah Fisik': { color: '#1b2a5c', weight: 5, casing: true, rank: 6 },
    'Jalan Tol Layang': { color: '#3f63c9', weight: 5, casing: true, rank: 7 },
}

export const streetStyles = dataStreetType.map((query) =>
    STREET_STYLE[query] ?? { color: '#64748b', weight: 2, rank: 2 })

export const formatNumber = (value, digits = 0) =>
    value.toLocaleString('id-ID', { minimumFractionDigits: digits, maximumFractionDigits: digits })

export const listMaps = [
    {
        name: 'Terang',
        attribution:'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors, and the GIS User Community',
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
        // tile hanya tersedia sampai z16; di atas itu Leaflet memperbesar tile z16
        maxNativeZoom: 16
    },
    {
        name: 'Jalan',
        attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
    },
    {
        name: 'Topografi',
        attribution:'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ, TomTom, Intermap, iPC, USGS, FAO, NPS, NRCAN, GeoBase, Kadaster NL, Ordnance Survey, Esri Japan, METI, Esri China (Hong Kong), and the GIS User Community',
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
    },
    {
        name: 'Satelit',
        attribution:'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
    },
]

// Thumbnail peta dasar = satu tile asli di atas Jakarta Utara (z12)
export const thumbUrl = (map) => map.url
    .replace('{s}','a').replace('{r}','')
    .replace('{z}','12').replace('{x}','3263').replace('{y}','2117')
