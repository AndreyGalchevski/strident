import type { AppProps } from "next/app";
import { ThemeProvider } from "styled-components";
import { Oswald, Barlow, Share_Tech_Mono } from "next/font/google";

import Navbar from "../layout/Navbar";
import Footer from "../layout/Footer";
import theme from "../utils/theme";
import GlobalStyles from "../styled/GlobalStyles";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const shareTechMono = Share_Tech_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-mono",
});

const StridentApp = ({ Component, pageProps }: AppProps) => (
  <ThemeProvider theme={theme}>
    <div className={`${oswald.variable} ${barlow.variable} ${shareTechMono.variable}`}>
      <style jsx global>{`
        :root {
          --font-display: ${oswald.style.fontFamily};
          --font-body: ${barlow.style.fontFamily};
          --font-mono: ${shareTechMono.style.fontFamily};
        }
      `}</style>
      <GlobalStyles />
      <Navbar />
      <main>
        <Component {...pageProps} />
      </main>
      <Footer />
    </div>
  </ThemeProvider>
);

export default StridentApp;
