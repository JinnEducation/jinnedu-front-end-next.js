// DONE REVIEWING: GITHUB COMMIT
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
const PolicyPage = function PolicyPage() {
  const {data} = useFetch<IAboutResponse>("/front/pages/policy")
  const {langid} = useContext(Language)
  return data?.result?.langs ? (
    <div className="mb-10 pb-10">
      <div className="my-container">
        <div className="card-white my-flex-col justify-between gap-5 p-5 lg:flex-col">
          {/* <div
            className="policy-img-col flex-1"
            style={{display: "flex", justifyContent: "center"}}>
            <Image
              src={
                `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${data?.result?.image_info?.path}` ||
                ""
              }
              alt="Policy Image"
              className="!static mb-5 aspect-square !h-auto rounded-base"
              width={0}
              height={0}
              style={{width: "40%", height: "200px"}}
            />
          </div> */}
          <div className="policy-img-col flex-1" style={{display: "flex", justifyContent: "end"}}>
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
                    <track
                      src={`${fileUrl.replace(/\.[^/.]+$/, ".vtt")}`}
                      kind="subtitles"
                      srcLang="en"
                      label="English"
                      default
                    />
                    <source src={fileUrl} type={`video/${extension}`} />
                    Your browser does not support the video tag.
                  </video>
                )
              }

              if (isImage) {
                return (
                  <div className="relative aspect-[16/9] w-full">
                    <Image
                      src={fileUrl}
                      alt="Policy Media"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 500px"
                      className="rounded-base object-contain"
                    />
                  </div>
                )
              }

              return null // unsupported file type
            })()}
          </div>
          <div className="lg:flex-col">
            <div
              className="my-5 flex-1 text-center font-bold"
              dangerouslySetInnerHTML={{
                __html:
                  data?.result?.langs?.find((lang) => Number(lang.language_id) === langid)?.title ||
                  ""
              }}
            />
            <div
              className="flex-1"
              dangerouslySetInnerHTML={{
                __html:
                  data?.result?.langs?.find((lang) => Number(lang.language_id) === langid)
                    ?.description || ""
              }}
            />
          </div>
        </div>
      </div>
    </div>
  ) : null
}

export default PolicyPage
