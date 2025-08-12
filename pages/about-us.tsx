import {useContext} from "react"
import Image from "next/image"
import useFetch from "../hooks/use-fetch"
import {Language} from "../stores/language"

export interface Lang {
  id: number
  page_id: number
  language_id: number
  title: string
  description: string
  created_at: string
  updated_at: string
}
export interface Data {
  id: number
  slug: string
  user_id: number
  created_at: string
  updated_at: string
  image: number
  image_info: {
    id: number
    name: string
    file: string
    type: string
    extention: string
    path: string
    size: number
    status: number
    sortable: number
    likes: number
    views: number
    token: null
    user_id: number
    ipaddress: string
    created_at: string
    updated_at: string
    deleted_at: string
  }
  langs: Lang[]
}
export interface IAboutResponse {
  success: boolean
  message: string
  result: Data
}

const AboutUsPage = function AboutUsPage() {
  const {data} = useFetch<IAboutResponse>("/front/pages/about-us")
  const {langid} = useContext(Language)

  const contentData = data?.result?.langs?.find((lang) => Number(lang.language_id) === langid)

  const extractIconsSection = (html: string) => {
    const div = document.createElement("div")
    div.innerHTML = html
    const lastUL = div.querySelector("ul:last-of-type")
    const items: {image: string; header: string; text: string}[] = []

    if (lastUL) {
      lastUL.querySelectorAll("li").forEach((li) => {
        const img = li.querySelector("img")?.getAttribute("src") || ""
        const fullText = li.innerHTML.replace(/<img[^>]*>/, "").trim()
        const [header, text] = fullText.split("=&gt;").map((part) => part.trim())

        items.push({image: img, header, text})
      })
      // Remove the last UL from the content
      lastUL.remove()
    }

    return {updatedContent: div.innerHTML, icons: items}
  }

  const {updatedContent, icons} = contentData?.description
    ? extractIconsSection(contentData.description)
    : {updatedContent: "", icons: []}

  return contentData ? (
    <div className="mb-10 pb-10">
      <div className="my-container">
        <div className="card-white my-flex-col justify-between gap-5 p-5 lg:flex-col">
          <div className="flex flex-col">
            <div
              className="policy-img-col h-[200px] md:h-[300px] lg:h-[567px]"
              style={{display: "flex", justifyContent: "end"}}>
              {(() => {
                const filePath = data?.result?.image_info?.path
                const baseUrl = process.env.NEXT_PUBLIC_SERVER_BASE_URL
                const fileUrl = filePath ? `${baseUrl}/server/${filePath}` : ""
                const extension = filePath?.split(".").pop()?.toLowerCase()

                if (!filePath) return null

                const isVideo = ["mp4", "webm", "ogg"].includes(extension)
                const isImage = ["jpg", "jpeg", "png", "gif", "webp", "bmp", "svg"].includes(
                  extension
                )

                if (isVideo) {
                  return (
                    <video
                      controls
                      className="mb-5 aspect-square rounded-base"
                      style={{width: "100%", height: "auto"}}>
                      <source src={fileUrl} type={`video/${extension}`} />
                      <track
                        src="captions.vtt"
                        kind="subtitles"
                        srcLang="en"
                        label="English"
                        default
                      />
                      Your browser does not support the video tag.
                    </video>
                  )
                }

                if (isImage) {
                  return (
                    // <Image
                    //   src={fileUrl}
                    //   alt="Policy Media"
                    //   className="!static mb-5 aspect-square !h-auto rounded-base"
                    //   width={0}
                    //   height={0}
                    //   sizes="100vw"
                    //   style={{width: "100%", height: "auto"}}
                    // />
                    <div className="relative w-full">
                      <Image
                        src={fileUrl}
                        alt="Policy Media"
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 500px"
                        className="rounded-[10px] object-fill"
                      />
                    </div>
                  )
                }

                return null // unsupported file type
              })()}
            </div>
            <div className="px-5 md:px-10">
              <div
                className="my-5 flex-1 text-center font-bold"
                dangerouslySetInnerHTML={{
                  __html: contentData.title || ""
                }}
              />
              <div
                className="flex-1"
                dangerouslySetInnerHTML={{
                  __html: updatedContent
                }}
              />
            </div>
          </div>
          {icons.length > 0 && (
            <div className="icons-section">
              {icons.map((item, index) => (
                <div key={index} className="icon-item mb-6">
                  <img src={item.image} alt={`Icon ${index + 1}`} className="mb-3" />
                  <p className="mb-5 font-bold">{item.header}</p>
                  <div
                    className="flex-1"
                    dangerouslySetInnerHTML={{
                      __html: item.text
                    }}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  ) : null
}

export default AboutUsPage
