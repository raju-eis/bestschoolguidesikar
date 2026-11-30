import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

// Same mark as app/icon.svg: green disc with a white ring.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#174f43' }}>
        <div style={{ width: 124, height: 124, borderRadius: '50%', border: '17px solid #ffffff' }} />
      </div>
    ),
    size,
  );
}
