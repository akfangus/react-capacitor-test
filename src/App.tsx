import { useEffect, useState } from 'react'
import { Device } from '@capacitor/device'
import './App.css'

interface DeviceInfo {
  platform: string
  osVersion: string
  model: string
  manufacturer: string
}

function App() {
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Device.getInfo().then((info) => {
      setDeviceInfo({
        platform: info.platform,
        osVersion: info.osVersion ?? 'N/A',
        model: info.model,
        manufacturer: info.manufacturer,
      })
      setLoading(false)
    })
  }, [])

  return (
    <div className="container">
      <div className="hero">
        <div className="emoji">🎉</div>
        <h1>Hello World!</h1>
        <p className="subtitle">Vite + React + Capacitor</p>
      </div>

      <div className="card info-card">
        <h2>📱 디바이스 정보</h2>
        {loading ? (
          <p className="loading">불러오는 중...</p>
        ) : deviceInfo ? (
          <ul className="info-list">
            <li>
              <span className="label">Platform</span>
              <span className={`badge badge-${deviceInfo.platform}`}>
                {deviceInfo.platform}
              </span>
            </li>
            <li>
              <span className="label">OS Version</span>
              <span className="value">{deviceInfo.osVersion}</span>
            </li>
            <li>
              <span className="label">Model</span>
              <span className="value">{deviceInfo.model}</span>
            </li>
            <li>
              <span className="label">Manufacturer</span>
              <span className="value">{deviceInfo.manufacturer}</span>
            </li>
          </ul>
        ) : (
          <p>정보를 가져올 수 없습니다.</p>
        )}
      </div>

      {deviceInfo && (
        <div className={`status-banner status-${deviceInfo.platform}`}>
          {deviceInfo.platform === 'ios' && '✅ iOS 앱으로 실행 중 — Capacitor 정상 동작!'}
          {deviceInfo.platform === 'android' && '✅ Android 앱으로 실행 중 — Capacitor 정상 동작!'}
          {deviceInfo.platform === 'web' && '🌐 웹 브라우저에서 실행 중'}
        </div>
      )}
    </div>
  )
}

export default App
