import { useState } from 'react'
import { Icon } from './Icon'
import { applyUpdate, usePwa } from './pwa'

/** "New version available": shown when an update has been downloaded in the background. */
export function UpdateToast() {
  const { updateReady } = usePwa()
  const [later, setLater] = useState(false)
  if (!updateReady || later) return null
  return (
    <div className="update-toast" role="status">
      <Icon name="sparkles" size={22} />
      <p>A new version of METE Learning is ready.</p>
      <div className="update-toast-actions">
        <button type="button" className="primary" onClick={applyUpdate}>
          Reload
        </button>
        <button type="button" className="secondary" onClick={() => setLater(true)}>
          Later
        </button>
      </div>
    </div>
  )
}
