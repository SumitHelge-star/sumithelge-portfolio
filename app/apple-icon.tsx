import { ImageResponse } from 'next/og'
import { siteConfig } from '@/lib/site-config'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '40px',
          background: 'linear-gradient(135deg, #4f8cff 0%, #8b5cf6 100%)',
          color: '#ffffff',
          fontSize: '76px',
          fontWeight: 700,
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        {siteConfig.initials}
      </div>
    ),
    { ...size },
  )
}
