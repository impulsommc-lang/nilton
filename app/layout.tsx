import type React from "react"
import type { Metadata } from "next"
import { DM_Sans, Bebas_Neue } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import Script from "next/script"
import "./globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
})

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
})

export const metadata: Metadata = {
  title: "AMADA S-2532 Guillotina Hidráulica | GMF Maquinarias",
  description:
    "Guillotina hidráulica AMADA S-2532 reacondicionada. Corte de precisión hasta 5mm x 2.5m. Maquinaria japonesa premium con garantía.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${dmSans.variable} ${bebasNeue.variable}`}>
      <head>
        <meta name="facebook-domain-verification" content="uhwuaqsrdmnpoolcjxf8w5emgymefb" />
        <Script
          id="fb-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
            !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
            n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
            (window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
            fbq('init','1202324398189305');
            fbq('track','PageView');
          `,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1202324398189305&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
      </head>
      <body className="font-sans antialiased">
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
        <Script id="fb-pixel-events" strategy="afterInteractive">{`
          document.addEventListener('click', function(e){
            const a = e.target.closest('a');
            if (!a) return;
            const href = a.getAttribute('href') || '';
            if (href.includes('wa.me') || href.includes('whatsapp.com')) {
              if (window.fbq) {
                fbq('trackCustom','WhatsAppClick',{href});
                fbq('track','Lead',{content_name:'WhatsApp'});
              }
            }
          });
        `}</Script>
      </body>
    </html>
  )
}
