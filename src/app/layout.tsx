import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';
import { WebsiteProvider } from '@/context/WebsiteContext';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['300', '400', '500', '600', '700', '800'],
});

export async function generateMetadata(): Promise<Metadata> {
  try {
    const { dataService } = await import('@/services/dataService');
    const settings = await dataService.getSettings();
    const siteName = settings.website_name || 'Ken Thiết Bị Vệ Sinh';
    const title = settings.seo_title || 'Ken Thiết Bị Vệ Sinh | Thiết Bị Vệ Sinh Cao Cấp';
    const description = settings.seo_description || 'Ken Thiết Bị Vệ Sinh chuyên cung cấp bồn cầu, lavabo, sen cây, vòi lavabo, tủ lavabo, gương LED, phụ kiện phòng tắm và combo thiết bị vệ sinh cao cấp tại Đồng Tháp.';
    
    const favicon = settings.favicon_url || '/favicon.ico';
      
    const ogImage = settings.og_image || 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&auto=format&fit=crop&q=80';

    return {
      title: {
        default: title,
        template: `%s | ${siteName}`,
      },
      description: description,
      keywords: ['thiết bị vệ sinh', 'bồn cầu', 'lavabo Đồng Tháp', 'gương led phòng tắm', 'sen cây nóng lạnh', 'Ken Thiết Bị Vệ Sinh'],
      authors: [{ name: siteName }],
      metadataBase: new URL('http://localhost:3000'),
      icons: {
        icon: [
          {
            url: favicon,
          }
        ]
      },
      openGraph: {
        title: title,
        description: description,
        images: [{ url: ogImage }],
      },
    };
  } catch (e) {
    console.error('Failed to generate metadata:', e);
    return {
      title: 'Ken Thiết Bị Vệ Sinh | Thiết Bị Vệ Sinh Cao Cấp',
      description: 'Ken Thiết Bị Vệ Sinh chuyên cung cấp bồn cầu, lavabo, sen cây, vòi lavabo, tủ lavabo, gương LED, phụ kiện phòng tắm và combo thiết bị vệ sinh cao cấp tại Đồng Tháp.',
      icons: {
        icon: [
          {
            url: '/favicon.ico',
          }
        ]
      },
    };
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning className={`${outfit.variable}`}>
      <body className="antialiased bg-white text-primary selection:bg-accent selection:text-white">
        <WebsiteProvider>
          {children}
        </WebsiteProvider>
      </body>
    </html>
  );
}
