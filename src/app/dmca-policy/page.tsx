import LegalPageTemplate from '@/components/LegalPageTemplate';

const SECTIONS = [
  {
    num: '01',
    heading: 'Copyright & Digital Assets Protection',
    body: [
      '10XbyAi and Mango Tree Technology LLP respect the intellectual property rights of others and expect users to respect ours. All books, PDFs, diagrams, UI designs, AI workflow blueprints, and video materials on 10xbyai.com are protected by copyright law.',
      'Unauthorized reproduction, redistribution, scraping, or commercial resale of our six books or proprietary templates without written permission is strictly prohibited.',
    ],
  },
  {
    num: '02',
    heading: 'Filing a DMCA Takedown Notice',
    body: [
      'If you believe any content hosted on 10xbyai.com infringes your copyright, please send a written notice containing: (a) identification of the copyrighted work claimed to be infringed, (b) the exact URL where the material appears, (c) your full name, organization, email, and phone number, and (d) a good-faith statement under penalty of perjury that the use is unauthorized.',
    ],
  },
  {
    num: '03',
    heading: 'Counter-Notification & Resolution',
    body: [
      'Upon receiving a valid notice, Mango Tree Technology LLP will promptly review and remove or disable access to the disputed material where appropriate, and notify the relevant party.',
    ],
  },
  {
    num: '04',
    heading: 'Designated Contact',
    body: [
      'All copyright and DMCA notices for 10XbyAi should be addressed to Mango Tree Technology LLP via our official contact page or compliance email.',
    ],
  },
];

export default function DmcaPolicyPage() {
  return (
    <LegalPageTemplate
      eyebrow="Legal • Intellectual Property"
      title="DMCA Policy"
      subtitle="Copyright protection and takedown procedures for 10XbyAi and Mango Tree Technology LLP."
      sections={SECTIONS}
    />
  );
}
