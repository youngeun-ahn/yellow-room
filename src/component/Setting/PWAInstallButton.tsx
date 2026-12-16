import { logInstallApp } from '@core/analytics'
import { installPWA, useInstallMethod } from '@core/pwaInstall'
import { Button } from '@mui/material'
import { useState } from 'react'
import PWAInstallGuideModal from './PWAInstallGuideModal'

function PWAInstallButton () {
  const installMethod = useInstallMethod()
  const [isGuideOpen, setGuideOpen] = useState(false)

  if (!installMethod) return <></>

  const onClickInstall = async () => {
    if (installMethod === 'IOS_GUIDE') {
      setGuideOpen(true)
      return
    }

    const isAccepted = await installPWA()
    if (isAccepted) {
      logInstallApp('PWA', 'Button')
    }
  }

  return (
    <>
      <Button
        disableElevation
        variant="contained" size="large"
        onClick={onClickInstall}
      >
        모바일 App 설치 (PWA)
      </Button>
      <PWAInstallGuideModal
        open={isGuideOpen}
        onClose={() => setGuideOpen(false)}
      />
    </>
  )
}

export default PWAInstallButton
