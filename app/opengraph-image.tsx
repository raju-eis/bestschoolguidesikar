import { ImageResponse } from 'next/og';

export const alt = 'BestSchoolGuideSikar: find and compare schools in Sikar';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: '#f5f7f4',
          color: '#17201d',
          borderBottom: '16px solid #174f43',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 36,
              background: '#174f43',
              border: '12px solid #ffffff',
              boxShadow: '0 0 0 3px #174f43',
            }}
          />
          <div style={{ fontSize: 40, fontWeight: 700 }}>BestSchoolGuideSikar</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>
            Find and compare schools in Sikar
          </div>
          <div style={{ fontSize: 34, color: '#48514e' }}>
            CBSE, RBSE and ICSE profiles with fees, boarding and facilities
          </div>
        </div>
        <div style={{ fontSize: 26, color: '#174f43', fontWeight: 700, letterSpacing: 4 }}>
          FOR PARENTS IN SIKAR, RAJASTHAN
        </div>
      </div>
    ),
    size,
  );
}
