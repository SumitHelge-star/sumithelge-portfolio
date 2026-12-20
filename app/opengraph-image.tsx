import { ImageResponse } from 'next/og'
import { siteConfig } from '@/lib/site-config'

export const alt = `${siteConfig.name} — ${siteConfig.title}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background: 'linear-gradient(135deg, #070b18 0%, #0f172a 55%, #161032 100%)',
          color: '#f8fafc',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #4f8cff 0%, #8b5cf6 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '26px',
              fontWeight: 700,
              color: '#ffffff',
            }}
          >
            {siteConfig.initials}
          </div>
          <span style={{ fontSize: '24px', color: '#94a3b8' }}>IIIT Pune • B.Tech CSE</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ fontSize: '68px', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.05 }}>
            {siteConfig.name}
          </div>
          <div style={{ fontSize: '32px', fontWeight: 600, color: '#60a5fa' }}>{siteConfig.title}</div>
          <div style={{ fontSize: '24px', color: '#cbd5e1', maxWidth: '920px', lineHeight: 1.4 }}>
            {siteConfig.tagline}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '20px', color: '#94a3b8' }}>
          <span>{siteConfig.email}</span>
          <span>{siteConfig.location}</span>
        </div>
      </div>
    ),
    { ...size },
  )
}
