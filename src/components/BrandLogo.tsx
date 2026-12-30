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
        alt="10XbyAi"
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
            color: '#ede9fe',
            fontSize: size === 'lg' ? 21 : 17.5,
            fontWeight: 700,
            letterSpacing: '0.06em',
          }}
        >
          10XbyAi
        </span>
        <span
          style={{
            color: 'rgba(196, 181, 253, 0.68)',
            fontSize: size === 'lg' ? 10 : 8.5,
            fontWeight: 500,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
            marginTop: 2,
          }}
        >
          AI Business Automation
        </span>
      </span>
    </span>
  );
}
