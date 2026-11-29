import { useEffect, useState } from "react"
import { dataStreetType, dataTotalStreet, streetLengthKm, streetStyles, formatNumber } from "./Utils"
import { connect } from 'react-redux';
import { setShowTypeSTR,setShowSTR,setShowPopupSTR } from '../middleware/Reducer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronDown } from '@fortawesome/free-solid-svg-icons'

const noPopup = dataStreetType.map(() => false)

// Urutan legend: kelas tertinggi (tol) di atas, sama seperti urutan tumpuk di peta
const legendOrder = dataStreetType.map((_,index) => index)
    .sort((a,b) => streetStyles[b].rank - streetStyles[a].rank)

function MenuStreet({setShowTypeSTR,setShowSTR,setShowPopupSTR}) {
    const [isShow,setIsShow] = useState(true)
    const [isHide,setIsHide] = useState(true)
    const [showStreet,setShowStreet] = useState(dataStreetType.map(() => true))

    function handleCloseMenu() {
        setIsShow(!isShow)
        if(isShow) {
            setShowPopupSTR(noPopup)
        }
    }

    function handleShowStreet(index) {
        const dataNew = [...showStreet]
        dataNew[index] = !dataNew[index]
        setShowStreet(dataNew)
    }

    function handleHideStreet() {
        setIsHide(!isHide)
        setShowStreet(showStreet.map(() => !isHide))
    }

    function handleShowPopupStreet(index) {
        if(isHide) {
            const statePopup = [...noPopup]
            statePopup[index] = true

            setShowPopupSTR(statePopup)
        }
    }

    useEffect(() => {
        setShowSTR(isHide)
    },[isHide])

    useEffect(() => {
        setShowTypeSTR(showStreet)
    },[showStreet])

    return (
        <section className="panel-section">
            <div className="section-head">
                <button type='button' className='section-toggle' aria-expanded={isShow} onClick={handleCloseMenu}>
                    <FontAwesomeIcon icon={faChevronDown} className={`h-3 w-3 text-ink/40 transition-transform ${isShow?'':'-rotate-90'}`} />
                    <span>Jaringan jalan</span>
                    <span className="section-count">{dataStreetType.length}</span>
                </button>
                <input type='checkbox' role='switch' aria-label='Tampilkan jaringan jalan di peta' className='switch' checked={isHide} onChange={handleHideStreet} />
            </div>
            {
                isShow &&
                <ul className="pb-2">
                    {
                        legendOrder.map((index)=> {
                            const { color, weight, dashArray, casing } = streetStyles[index]
                            const on = isHide && showStreet[index]
                            return (
                            <li key={index} className="flex items-center pr-4">
                                <button type='button' disabled={!on} onClick={()=>handleShowPopupStreet(index)} className="row">
                                    {/* contoh garis = simbol yang sama dengan di peta */}
                                    <svg width="30" height="12" aria-hidden="true" className={`shrink-0 rounded-sm bg-surface ${on?'':'opacity-40'}`}>
                                        {casing && <line x1="0" y1="6" x2="30" y2="6" stroke="#fff" strokeWidth={weight + 2.5} />}
                                        <line x1="0" y1="6" x2="30" y2="6" stroke={color} strokeWidth={weight} strokeDasharray={dashArray} />
                                    </svg>
                                    <span className="flex-1 leading-snug">{dataStreetType[index].replace(/^Jalan /,'')}</span>
                                    <span className="shrink-0 text-xs tabular-nums text-ink/50" title={`${formatNumber(dataTotalStreet[index])} ruas`}>{formatNumber(streetLengthKm[index],1)} km</span>
                                </button>
                                <input type='checkbox' aria-label={`Tampilkan ${dataStreetType[index]}`} className='h-4 w-4 shrink-0 accent-primary-700' checked={showStreet[index]} disabled={!isHide} onChange={() => handleShowStreet(index)}/>
                            </li>
                            )
                        })
                    }
                </ul>
            }
        </section>
    )
}

const mapStateToProps = state => ({
    indexLocADM: state.indexLocADM,
    locationADM: state.locationADM,
    showADM: state.showADM,
    showTypeSTR: state.showTypeSTR,
    showPopupSTR: state.showPopupSTR,
    showSTR: state.showSTR
  });

export default connect(mapStateToProps,{setShowTypeSTR,setShowSTR,setShowPopupSTR})(MenuStreet);
