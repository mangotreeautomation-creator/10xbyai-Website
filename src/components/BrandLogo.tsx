import { BRAND } from '@/data/site';

export default function BrandLogo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const imgH = size === 'lg' ? 48 : 38;

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        whiteSpace: 'nowrap',
        lineHeight: 1,
      }}
    >
      <img
        src={BRAND.logoLight}
        alt="10xbyai"
        style={{
          height: imgH,
          width: 'auto',
          display: 'block',
          objectFit: 'contain',
        }}
      />
      <span
        style={{
          display: 'flex',
          flexDirection: 'column',
          lineHeight: 1.05,
        }}
      >
        <span
          style={{
            color: '#f7f5ef',
            fontSize: size === 'lg' ? 21 : 17.5,
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          10xbyai
        </span>
        <span
          style={{
            color: 'rgba(216, 226, 220, 0.68)',
            fontSize: size === 'lg' ? 11 : 9.5,
            fontWeight: 500,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            marginTop: 2,
          }}
        >
          AI Systems
        </span>
      </span>
    </span>
  );
}
