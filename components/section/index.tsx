// DONE REVIEWING: GITHUB COMMIT
import {ArrowLongRightIcon} from "@heroicons/react/24/solid"
import Link from "next/link"
import {ReactElement} from "react"

interface ISectionProps {
  title?: string | ReactElement
  action?: {text: string; path: string}
  classes?: string
  children?: ReactElement
}

const Section = function Section({title, action, classes, children}: ISectionProps): ReactElement {
  return (
    <section className={["mb-5 pb-5", classes].join(" ")}>
      <div className="my-container">
        <div className={["card-white p-5", title ? null : "py-10"].join(" ")}>
          {title ? (
            <div className="my-flex mb-5 flex-wrap !justify-between gap-5">
              <h2 className="heading-2">{title}</h2>
              {action ? (
                <Link
                  href={action.path.toString()}
                  type="button"
                  className="my-flex label-uppercase my-transition !w-max gap-5 hover:text-blue-700">
                  {action.text} <ArrowLongRightIcon className="fill-none h-5 w-5 stroke-current" />
                </Link>
              ) : null}
            </div>
          ) : null}
          {children}
        </div>
      </div>
    </section>
  )
}

Section.defaultProps = {
  title: null,
  action: null,
  classes: null,
  children: null
}

export default Section
