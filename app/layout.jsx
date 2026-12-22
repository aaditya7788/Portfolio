import Script from 'next/script';
import '../src/index.css';
import '../src/App.css';
import 'aos/dist/aos.css';
import 'boxicons/css/boxicons.min.css';

const description =
  'Aaditya Sahani is a full-stack developer specializing in React, Node.js, and React Native. See my projects: Voxen, MealMate, and award-winning AI agents.';

const personSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://www.aaditya78.dev/#person',
      name: 'Aaditya Sahani',
      url: 'https://www.aaditya78.dev/',
      image: 'https://www.aaditya78.dev/profile2.png',
      jobTitle: 'Full-Stack Developer',
      description:
        'Full-stack developer specializing in React, Next.js, Node.js, React Native, Supabase and AWS. Builder of Voxen (blockchain governance platform) and MealMate (social meal-planning app).',
      email: 'aadityasahani78@gmail.com',
      sameAs: [
        'https://github.com/aaditya7788',
        'https://www.linkedin.com/in/aadityasahani78',
        'https://www.instagram.com/_adi._78/',
      ],
      knowsAbout: [
        'React.js',
        'Next.js',
        'Node.js',
        'React Native',
        'JavaScript',
        'Supabase',
        'AWS',
        'Blockchain',
        'Full-Stack Development',
        'Mobile App Development',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.aaditya78.dev/#website',
      url: 'https://www.aaditya78.dev/',
      name: 'Aaditya Sahani – Portfolio',
      description: 'Personal portfolio of Aaditya Sahani, full-stack developer.',
      publisher: { '@id': 'https://www.aaditya78.dev/#person' },
    },
  ],
};

export const metadata = {
  metadataBase: new URL('https://www.aaditya78.dev'),
  title: 'Aaditya Sahani | Full-Stack Developer – React, Node.js & React Native',
  description,
  keywords: [
    'Aaditya Sahani',
    'full-stack developer',
    'React developer',
    'Node.js',
    'React Native',
    'Next.js',
    'Supabase',
    'AWS',
    'portfolio',
    'web developer India',
  ],
  authors: [{ name: 'Aaditya Sahani' }],
  robots: 'index, follow',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: 'https://www.aaditya78.dev/',
    title: 'Aaditya Sahani | Full-Stack Developer – React, Node.js & React Native',
    description:
      'Full-stack developer building scalable web & mobile apps. Featured projects: Voxen, MealMate, and award-winning AI voice agents on AWS.',
    siteName: 'Aaditya Sahani Portfolio',
    locale: 'en_IN',
    images: [
      {
        url: '/profile2.png',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aaditya Sahani | Full-Stack Developer – React, Node.js & React Native',
    description:
      'Full-stack developer building scalable web & mobile apps. Featured projects: Voxen, MealMate, and award-winning AI voice agents on AWS.',
    images: ['/profile2.png'],
    creator: '@_adi._78',
  },
  icons: { icon: '/profile2.png' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <noscript>
          <div style={{ padding: 20, textAlign: 'center' }}>
            <h1>Aaditya Sahani | Full-Stack Developer</h1>
            <p>
              Aaditya Sahani is a full-stack developer specializing in React,
              Node.js, and React Native. Check out projects like Voxen and
              MealMate.
            </p>
          </div>
        </noscript>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-T3SG432X63"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-T3SG432X63');
          `}
        </Script>
      </body>
    </html>
  );
}
