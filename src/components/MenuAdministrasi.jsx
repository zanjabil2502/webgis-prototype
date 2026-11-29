import { useEffect, useState } from "react"
import { dataAdministrasi } from "./Utils"
import { connect } from 'react-redux';
import { setIndexLocADM,setShowADM } from '../middleware/Reducer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronDown, faLocationCrosshairs } from '@fortawesome/free-solid-svg-icons'


function MenuAdministrasi({setIndexLocADM,setShowADM,indexLocADM}) {
    const [isShow,setIsShow] = useState(true)
    const [isHide,setIsHide] = useState(true)

    function flyToLocation(index) {
        if (isShow && isHide) {
            setIndexLocADM(index)
        }
    }

    function resetLocation() {
        setIsShow(!isShow)
        if (isShow) {
            setIndexLocADM(null)
        }
    }

    useEffect(() => {
        setShowADM(isHide)
    },[isHide])

    return (
        <section className="panel-section">
            <div className="section-head">
                <button type='button' className='section-toggle' aria-expanded={isShow} onClick={resetLocation}>
                    <FontAwesomeIcon icon={faChevronDown} className={`h-3 w-3 text-ink/40 transition-transform ${isShow?'':'-rotate-90'}`} />
                    <span>Kecamatan</span>
                    <span className="section-count">{dataAdministrasi.length}</span>
                </button>
                <input type='checkbox' role='switch' aria-label='Tampilkan batas kecamatan di peta' className='switch' checked={isHide} onChange={() => setIsHide(!isHide)} />
            </div>
            {
                isShow &&
                <ul className="pb-2">
                    {
                        dataAdministrasi.map((query,index)=>
                        <li key={index}>
                            <button type='button' disabled={!isHide} aria-pressed={indexLocADM===index} onClick={()=>flyToLocation(index)}
                                className={`row group ${indexLocADM===index && isHide?'row-active':''}`}>
                                <span className="flex-1">{query}</span>
                                <FontAwesomeIcon icon={faLocationCrosshairs} className={`h-3.5 w-3.5 ${indexLocADM===index && isHide?'text-primary-700':'text-ink/0 group-hover:text-ink/40 group-disabled:text-ink/0'}`} />
                            </button>
                        </li>
                        )
                    }
                </ul>
            }
        </section>
    )
}

const mapStateToProps = state => ({
    indexLocADM: state.indexLocADM,
    locationADM: state.locationADM,
    showADM: state.showADM
  });

export default connect(mapStateToProps, {setIndexLocADM,setShowADM})(MenuAdministrasi);
