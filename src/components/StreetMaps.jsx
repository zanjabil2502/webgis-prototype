import { Fragment, useEffect, useRef } from 'react'
import { Polyline,Popup } from 'react-leaflet'
import { connect } from 'react-redux';
import { dataStreetType,dataTotalStreet,streetLengthKm,streetPositions,streetStyles,formatNumber } from './Utils'

// Dibuat sekali di level modul: identitas objek stabil, react-leaflet tidak setStyle ulang tiap render
const lineOptions = streetStyles.map(({color,weight,dashArray}) => ({ color, weight, dashArray, opacity: 1 }))
const casingOptions = streetStyles.map(({weight}) => ({ color: '#ffffff', weight: weight + 2.5, opacity: 0.9 }))

function StreetMaps({showTypeSTR,showPopupSTR}) {
    const polylineRef = useRef([])

    useEffect(() => {
        const timers = []
        showPopupSTR.forEach((open,index) => {
            const layer = polylineRef.current[index]
            if (!layer) return
            if (open) {
                layer.openPopup()
                timers.push(setTimeout(() => layer.closePopup(), 7000))
            } else {
                layer.closePopup()
            }
        })
        return () => timers.forEach(clearTimeout)
    },[showPopupSTR])

    return (
        <>
        {
            dataStreetType.map((query,index) => showTypeSTR[index] &&
                <Fragment key={query}>
                    {
                        streetStyles[index].casing &&
                        <Polyline
                            pane={`str${streetStyles[index].rank}`}
                            interactive={false}
                            pathOptions={casingOptions[index]}
                            positions={streetPositions[index]}
                        />
                    }
                    <Polyline
                        ref={(layer) => { polylineRef.current[index] = layer }}
                        pane={`str${streetStyles[index].rank}`}
                        pathOptions={lineOptions[index]}
                        positions={streetPositions[index]}
                    >
                        <Popup>
                            <div className='map-popup'>
                                <strong>{query}</strong>
                                <dl>
                                    <dt>Panjang</dt>
                                    <dd>{formatNumber(streetLengthKm[index],1)} km</dd>
                                    <dt>Jumlah ruas</dt>
                                    <dd>{formatNumber(dataTotalStreet[index])}</dd>
                                </dl>
                            </div>
                        </Popup>
                    </Polyline>
                </Fragment>
            )
        }
        </>
    )
}

const mapStateToProps = state => ({
    showPopupSTR: state.showPopupSTR,
    showTypeSTR: state.showTypeSTR,
  });

export default connect(mapStateToProps)(StreetMaps);
