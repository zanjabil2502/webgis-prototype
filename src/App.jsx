import 'leaflet/dist/leaflet.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCompass } from '@fortawesome/free-solid-svg-icons'
import MapsWrapper from './components/MapsWrapper'
import MenuAdministrasi from './components/MenuAdministrasi'
import MenuStreet from './components/MenuStreet'
import { dataAdministrasi, dataTotalStreet, streetLengthKm, formatNumber } from './components/Utils'

const totalRuas = dataTotalStreet.reduce((a,b) => a + b, 0)
const totalKm = streetLengthKm.reduce((a,b) => a + b, 0)

function App() {

  return(
    // Mobile: peta di atas, panel jadi sheet di bawah. Desktop: peta penuh, panel mengambang di kiri.
    <div className="relative flex h-screen w-full flex-col-reverse overflow-hidden bg-surface text-ink md:block">
      <aside className="panel">
        <header className="shrink-0 border-b border-ink/10 px-4 pb-4 pt-4">
          <div className='flex items-center gap-x-3'>
            <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink text-white'>
              <FontAwesomeIcon icon={faCompass} className='h-5 w-5' />
            </div>
            <div>
              <h1 className='text-xl font-extrabold leading-none tracking-tight'>Jakarta Utara</h1>
              <p className='mt-1 text-xs font-medium text-ink/60'>WebGIS Prototype</p>
            </div>
          </div>
          <p className='mt-3 text-sm leading-relaxed text-ink/70'>
            {dataAdministrasi.length} kecamatan dan {formatNumber(totalRuas)} ruas jalan sepanjang {formatNumber(totalKm)} km.
          </p>
        </header>
        <div className='min-h-0 flex-1 divide-y divide-ink/10 overflow-y-auto'>
          <MenuAdministrasi />
          <MenuStreet />
        </div>
      </aside>
      <main className="min-h-0 flex-1 md:absolute md:inset-0">
        <MapsWrapper />
      </main>
    </div>
  )
}

export default App
