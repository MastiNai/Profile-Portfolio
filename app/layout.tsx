import type { Metadata } from 'next';
import './globals.css';
import TapGuide from './guide';
export const metadata: Metadata = {
 title: { default: 'Mohammad Sami | Software Engineer & Full-Stack Developer', template: '%s | Mohammad Sami' },
 description: 'Mohammad Sami — computer science undergraduate, full-stack developer and Founding Team Tech Intern at Lowkey Marketing. Explore Java, React, Python and C# projects, experience and engineering case studies.',
 openGraph: { title: 'Mohammad Sami | Developer Portfolio', description: 'Full-stack software projects, engineering case studies and experience.', type: 'website' },
 robots: { index: true, follow: true },
};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
 return <html lang="en"><body><a className="skip" href="#main">Skip to content</a>{children}<TapGuide/></body></html>;
}
