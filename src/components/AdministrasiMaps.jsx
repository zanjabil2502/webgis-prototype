import { Polygon,Popup,Tooltip } from 'react-leaflet'
import { useRef,useEffect } from 'react'
import { connect } from 'react-redux';

import { restructureDataPolygon } from './Utils'
import dataADM from '../data/ADM_geojson.json'
import { setLocationADM } from '../middleware/Reducer'

const data = dataADM.features
const positions = data.map(restructureDataPolygon)

// Batas administrasi: garis putus-titik ala peta, isian sangat tipis supaya jalan tetap terbaca
const areaOptions = {
    color: '#0e7c86',
    weight: 1.5,
    dashArray: '8 4 2 4',
    fillColor: '#0e7c86',
    fillOpacity: 0.06,
}
const REST = { fillOpacity: 0.06 }
const HOVER = { fillOpacity: 0.18 }
const ACTIVE = { fillOpacity: 0.28 }

function AdministrasiMaps({setLocationADM,indexLocADM}) {
    const polygonRef = useRef([])
    const prevIndex = useRef(null)

    useEffect(() => {
        setLocationADM(polygonRef.current.map((layer) => {
            const center = layer.getBounds().getCenter()
            return [center.lat,center.lng]
        }))
    },[])

    useEffect(() => {
        const prevLayer = polygonRef.current[prevIndex.current]
        if (prevLayer) {
            prevLayer.closePopup()
            prevLayer.setStyle(REST)
        }
        prevIndex.current = indexLocADM

        const layer = polygonRef.current[indexLocADM]
        if (!layer) return
        layer.openPopup()
        layer.setStyle(ACTIVE)
        const timer = setTimeout(() => layer.closePopup(), 4000)
        return () => clearTimeout(timer)
    },[indexLocADM])

    return (
        <>
        {
            data.map((query,index) =>
                <Polygon
                    key={index}
                    ref={(layer) => { polygonRef.current[index] = layer }}
                    pane='adm'
                    pathOptions={areaOptions}
                    positions={positions[index]}
                    eventHandlers={{
                        mouseover: (e) => e.target.setStyle(index === indexLocADM ? ACTIVE : HOVER),
                        mouseout: (e) => e.target.setStyle(index === indexLocADM ? ACTIVE : REST),
                    }}
                >
                    <Tooltip permanent direction='center' className='area-label'>
                        {query.properties.NAMOBJ}
                    </Tooltip>
                    <Popup>
                        <div className='map-popup'>
                            <strong>{query.properties.NAMOBJ}</strong>
                            <span>{query.properties.REMARK}</span>
                            <span>{query.properties.WADMKK}</span>
                        </div>
                    </Popup>
                </Polygon>
            )
        }
        </>
    )
}

const mapStateToProps = state => ({
    indexLocADM: state.indexLocADM,
  });

export default connect(mapStateToProps, { setLocationADM })(AdministrasiMaps);
