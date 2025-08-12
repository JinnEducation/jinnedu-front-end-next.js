// DONE REVIEWING: GITHUB COMMIT 🎉
import Link from "next/link"
import {useContext} from "react"
import {Language} from "../../stores/language"

const path = [
  `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me/auth/sign-up`,
  ["type", "tutor"].join("=")
].join("?")
const Footer = function Footer() {
  const {t, language} = useContext(Language)
  console.log(language)
  const lists = [
    {
      name: t("global.navigation"),
      list: [
        {name: t("global.about-us"), path: "/about-us"},
        {name: t("global.categories"), path: "/categories"},
        {name: t("global.events"), path: "/events"},
        {name: t("global.help-center"), path: "/inquiries"}
      ]
    },
    {
      name: t("global.for-tutors"),
      list: [
        {name: t("global.become-an-online-tutor"), path},
        {name: t("global.teach-arabic-online"), path},
        {name: t("global.teach-english-online"), path},
        {name: t("global.teach-french-online"), path},
        {name: t("global.teach-german-online"), path},
        {name: t("global.teach-spanish-online"), path}
      ]
    },
    {
      name: t("global.social-media"),
      list: [
        {name: t("global.facebook"), path: "https://facebook.com"},
        {name: t("global.instagram"), path: "https://instagram.com"},
        {name: t("global.whats-app"), path: "https://whatsapp.com"},
        {name: t("global.linked-in"), path: "https://linkedin.com"},
        {name: t("global.youtube"), path: "https://youtube.com"}
      ]
    }
  ]

  return (
    <footer className="mt-auto bg-gray-700 py-10">
      <div className="my-container">
        <div className="grid-3">
          {lists.map(({name, list}) => (
            <div
              key={name}
              className={`my-flex-col gap-2 ${language === "ar" ? "rtl-class" : "ltr-class"}`}>
              <h3 className="label-uppercase border-b-2 border-gray-900/25 pb-2 text-white">
                {name}
              </h3>
              <ul
                style={{listStyle: "none", padding: "0px", margin: "0px"}}
                className={`my-flex-col gap-1 ${language === "ar" ? "rtl-class" : "ltr-class"}`}>
                {/* eslint-disable-next-line no-shadow */}
                {list.map(({name, path}) => (
                  <li key={name}>
                    <Link
                      href={path}
                      className="label my-transition text-gray-300 hover:text-white">
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer
