// DONE REVIEWING: GITHUB COMMIT
import NextLink, {LinkProps} from "next/link"
import {
  AllHTMLAttributes,
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
  createContext,
  useContext,
  useMemo
} from "react"

interface IContext {
  classNames: string
}

const context = createContext({
  classNames: "button button-primary"
} as IContext)

interface IWrapperProps {
  type?:
    | "button-primary"
    | "button-secondary"
    | "button-tertiary"
    | "button-white"
    | "button-disabled"
  size?: "button-lg" | "button-default" | "button-sm"
  fluid?: boolean
  gap?: number
  styles?: string | null
  children: ReactNode
}

const Wrapper = function Wrapper({
  type = "button-primary",
  size = "button-default",
  fluid = false,
  gap = 3,
  styles = null,
  children
}: IWrapperProps) {
  const classNames = useMemo(
    () => ["group button", type, size, "my-flex", `gap-${gap}`, `px-3 py-3`],
    [type, size, gap]
  )

  if (!fluid) classNames.push("!w-max")
  if (styles) classNames.push(styles)
  const value = useMemo(() => ({classNames: classNames.join(" ")}), [classNames])

  return <context.Provider value={value}>{children}</context.Provider>
}

Wrapper.defaultProps = {
  type: "button-primary",
  size: "button-default",
  fluid: false,
  gap: 3,
  styles: null
}

type IButtonProps = ButtonHTMLAttributes<HTMLButtonElement>
const Button = function Button({...attributes}: IButtonProps) {
  const {classNames} = useContext(context)
  return (
    <button
      type={attributes.type === "submit" ? "submit" : "button"}
      {...attributes}
      className={classNames}>
      {attributes.children}
    </button>
  )
}

type ILinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & LinkProps

const Link = function Link({...attributes}: ILinkProps) {
  const {classNames} = useContext(context)
  return (
    <NextLink {...attributes} className={classNames}>
      {attributes.children}
    </NextLink>
  )
}

interface ITextProps {
  children: ReactNode
}

const Text = function Text({children}: ITextProps) {
  return <span>{children}</span>
}

type IIconProps = AllHTMLAttributes<HTMLSpanElement>
const Icon = function Icon({...attributes}: IIconProps) {
  return <span {...attributes}>{attributes.children}</span>
}

Wrapper.Button = Button
Wrapper.Link = Link
Wrapper.Text = Text
Wrapper.Icon = Icon

export default Wrapper
