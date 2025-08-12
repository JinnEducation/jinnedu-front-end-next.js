// DONE REVIEWING: GITHUB COMMIT ⚛️
import Document, {Head, Html, Main, NextScript} from "next/document"

const poppins = [
  "https://fonts.googleapis.com/css",
  [
    ["family", "Poppins:100,200,300,400,500,600,700,800,900"].join("="),
    ["display", "swap"].join("=")
  ].join("&")
].join("?")

const tajawal = [
  "https://fonts.googleapis.com/css",
  [
    ["family", "Tajawal:100,200,300,400,500,600,700,800,900"].join("="),
    ["display", "swap"].join("=")
  ].join("&")
].join("?")

const MyDocument = class MyDocument extends Document {
  render() {
    return (
      <Html lang="en" className="w-full overflow-x-hidden scroll-smooth">
        <Head title="JINN Education">
          <link rel="stylesheet" href={poppins} />
          <link rel="stylesheet" href={tajawal} />
          <link rel="preload" type="font/woff2" href={poppins} as="font" crossOrigin="" />
          <link rel="preload" type="font/woff2" href={tajawal} as="font" crossOrigin="" />
          <title>JINN Education</title>
          <link rel="icon" href="/logo/logo-icon.png" type="image/png" />
        </Head>
        <body className="!overflow-y-auto bg-gray-100 font-poppins">
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}

export default MyDocument
