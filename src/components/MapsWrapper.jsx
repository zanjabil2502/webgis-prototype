import { MapContainer, TileLayer, ScaleControl, useMap, useMapEvents } from 'react-leaflet'
import { connect, useDispatch } from 'react-redux';
import L from 'leaflet'

import AdministrasiMaps from './AdministrasiMaps'
import StreetMaps from './StreetMaps'
import GoToLocation from './FlyToLocation'
import { listMaps, streetStyles, thumbUrl } from './Utils';
import { setIndexLocADM } from '../middleware/Reducer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLayerGroup, faPlus, faMinus, faHouse } from '@fortawesome/free-solid-svg-icons';
import { useEffect, useRef, useState } from 'react';

const position = [-6.13, 106.82]

// Pane per layer supaya urutan tumpuk tetap (batas wilayah < jalan kecil < tol)
// walau layer dimatikan lalu dinyalakan lagi. Idempotent, aman di StrictMode.
function Panes() {
    const map = useMap()
    if (!map.getPane('adm')) {
        map.createPane('adm').style.zIndex = 350
        streetStyles.forEach(({rank}) => {
            if (!map.getPane(`str${rank}`)) map.createPane(`str${rank}`).style.zIndex = 410 + rank
        })
    }
    return null
}

function MapControls() {
    const map = useMap()
    const dispatch = useDispatch()
    const boxRef = useRef(null)

    useEffect(() => {
        // klik tombol jangan diteruskan ke peta (double click = zoom)
        L.DomEvent.disableClickPropagation(boxRef.current)
    },[])

    function goHome() {
        dispatch(setIndexLocADM(null))
        map.flyTo(position,12)
    }

    return (
        <div ref={boxRef} className='map-control absolute bottom-14 right-3 z-[1000] flex flex-col gap-y-2'>
            <div className='map-card flex flex-col divide-y divide-ink/10 overflow-hidden'>
                <button type='button' className='map-btn' aria-label='Perbesar' onClick={() => map.zoomIn()}>
                    <FontAwesomeIcon icon={faPlus} className='h-3.5 w-3.5' />
                </button>
                <button type='button' className='map-btn' aria-label='Perkecil' onClick={() => map.zoomOut()}>
                    <FontAwesomeIcon icon={faMinus} className='h-3.5 w-3.5' />
                </button>
            </div>
            <button type='button' className='map-card map-btn' aria-label='Kembali ke tampilan awal' title='Tampilan awal' onClick={goHome}>
                <FontAwesomeIcon icon={faHouse} className='h-3.5 w-3.5' />
            </button>
        </div>
    )
}

function CursorCoords() {
    const [latlng,setLatlng] = useState(null)
    useMapEvents({
        mousemove: (e) => setLatlng(e.latlng),
        mouseout: () => setLatlng(null),
    })
    if (!latlng) return null

    const lat = `${Math.abs(latlng.lat).toFixed(4)}° ${latlng.lat < 0 ? 'LS' : 'LU'}`
    const lng = `${Math.abs(latlng.lng).toFixed(4)}° ${latlng.lng < 0 ? 'BB' : 'BT'}`
    return (
        <div className='map-card pointer-events-none absolute bottom-3 left-1/2 z-[1000] hidden -translate-x-1/2 px-3 py-1 text-xs tabular-nums text-ink/80 md:block'>
            {lat}, {lng}
        </div>
    )
}

function MapsWrapper({showADM,showSTR}) {
    const [isShow,setIsShow] = useState(false)
    const [indexMap,setIndexMap] = useState(0)

    return(
        <div className='relative h-full w-full'>
            <MapContainer center={position} zoom={12} maxZoom={20} zoomControl={false} scrollWheelZoom={true} className="z-0 h-full w-full">
                <TileLayer
                    key={indexMap}
                    attribution={listMaps[indexMap].attribution}
                    url={listMaps[indexMap].url}
                    maxNativeZoom={listMaps[indexMap].maxNativeZoom ?? 19}
                    maxZoom={20}
                />
                <ScaleControl position='bottomright' imperial={false} />
                <Panes />
                <MapControls />
                <CursorCoords />
                <GoToLocation />
                {
                    showADM &&
                    <AdministrasiMaps />
                }
                {
                    showSTR &&
                    <StreetMaps />
                }
            </MapContainer>
            <div className='absolute right-3 top-3 z-10 flex flex-col items-end gap-y-2'>
                <button type='button' className='map-card flex h-10 items-center gap-x-2 px-3 text-sm font-semibold text-ink transition-colors hover:bg-white' aria-expanded={isShow} onClick={() => setIsShow(!isShow)}>
                    <FontAwesomeIcon icon={faLayerGroup} className='h-3.5 w-3.5 text-primary-700' />
                    Peta dasar
                </button>
                {
                    isShow &&
                    <div className='map-card grid grid-cols-2 gap-2 p-2'>
                        {
                            listMaps.map((map,index) =>
                            <button key={map.name} type='button' aria-pressed={indexMap===index} onClick={() => setIndexMap(index)} className='group flex flex-col gap-y-1 rounded-lg p-1 text-left text-xs'>
                                <img src={thumbUrl(map)} alt='' loading='lazy' className={`h-14 w-20 rounded-md object-cover ring-2 ring-offset-2 ${indexMap===index?'ring-primary-700':'ring-transparent group-hover:ring-ink/20'}`} />
                                <span className={indexMap===index?'font-bold text-primary-800':'font-medium text-ink/70'}>{map.name}</span>
                            </button>
                            )
                        }
                    </div>
                }
            </div>
        </div>
    )
}

const mapStateToProps = state => ({
    showADM: state.showADM,
    showSTR: state.showSTR
  });

export default connect(mapStateToProps)(MapsWrapper);
