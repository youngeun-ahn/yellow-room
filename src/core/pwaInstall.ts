import { useSyncExternalStore } from 'react'

interface BeforeInstallPromptEvent extends Event {
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
  prompt: () => Promise<unknown>
}

declare global {
  interface WindowEventMap {
    beforeinstallprompt: BeforeInstallPromptEvent
  }
  interface Navigator {
    install?: () => Promise<unknown>
    standalone?: boolean
  }
}

type InstallMethod = 'PROMPT' | 'IOS_GUIDE' | null

// iPadOS의 Safari는 UserAgent가 Mac과 같아서 터치 지원 여부로 구분한다.
const isIOS = (
  /iPhone|iPad|iPod/.test(navigator.userAgent)
  || (navigator.userAgent.includes('Macintosh') && navigator.maxTouchPoints > 1)
)

let isInstalled = (
  window.matchMedia('(display-mode: standalone)').matches
  || Boolean(navigator.standalone)
)
let promptEvent: BeforeInstallPromptEvent | null = null

const listeners = new Set<() => void>()
const notify = () => listeners.forEach(listener => listener())

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault()
  promptEvent = event
  notify()
})

window.addEventListener('appinstalled', () => {
  isInstalled = true
  promptEvent = null
  notify()
})

function subscribe (listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getInstallMethod (): InstallMethod {
  if (isInstalled) return null
  if (promptEvent || navigator.install) return 'PROMPT'
  if (isIOS) return 'IOS_GUIDE'
  return null
}

export function useInstallMethod () {
  return useSyncExternalStore(subscribe, getInstallMethod)
}

/** @returns 사용자가 설치를 수락했는지 여부 */
export async function installPWA () {
  if (promptEvent) {
    const event = promptEvent
    promptEvent = null
    await event.prompt()
    const { outcome } = await event.userChoice
    notify()
    return outcome === 'accepted'
  }

  try {
    await navigator.install?.()
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') return false
    throw error
  }

  isInstalled = true
  notify()
  return true
}
