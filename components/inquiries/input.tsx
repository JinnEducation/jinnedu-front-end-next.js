// DONE REVIEWING: GITHUB COMMIT ✅
import {Dispatch, ReactNode} from "react"
import {IReducerAction} from "./index"

interface ILabelProps {
  isVisible?: boolean
  htmlFor: string
  icon?: ReactNode
  text: string
}

export const Label = function Label({htmlFor, text, icon, isVisible}: ILabelProps) {
  const classes = ["my-flex !w-max gap-1"]
  if (!isVisible) classes.push("sr-only")

  return (
    <label htmlFor={htmlFor} className={classes.join(" ")}>
      {icon || ""}
      {text}
    </label>
  )
}

Label.defaultProps = {
  isVisible: true,
  icon: null
}

interface IOptionsProps {
  value: string
  label: string
}

interface IInputsProps {
  id: string
  label: string
  isLabelVisible?: boolean
  isSelect?: boolean
  isTextArea?: boolean
  type?: string
  name: string
  value: string | null
  placeholder?: string
  options?: IOptionsProps[]
  required?: boolean
  icon?: ReactNode
  handleChange: Dispatch<IReducerAction>
}

const Input = function Input({
  id,
  label,
  isLabelVisible,
  isSelect,
  isTextArea,
  type,
  name,
  value,
  placeholder,
  options,
  required,
  icon,
  handleChange
}: IInputsProps) {
  return (
    <div className={["my-flex-col gap-1", type === "checkbox" ? "h-full" : "h-max"].join(" ")}>
      <Label isVisible={isLabelVisible} htmlFor={id} icon={icon} text={label} />
      {isSelect ? (
        <select
          id={name}
          name={name}
          value={value || ""}
          required={required}
          className="input-gray-50 input"
          onChange={(event) =>
            handleChange({
              type: "input",
              field: event.target.name,
              value: event.target.value
            })
          }>
          {options?.map(({value: optionValue, label: optionLabel}) => (
            <option key={optionValue} value={optionValue}>
              {optionLabel}
            </option>
          ))}
        </select>
      ) : isTextArea ? (
        <textarea
          id={name}
          name={name}
          value={value || ""}
          rows={10}
          placeholder={placeholder}
          required={required}
          className="input-gray-50 input w-full resize-none"
          onChange={(event) =>
            handleChange({
              type: "input",
              field: event.target.name,
              value: event.target.value
            })
          }
        />
      ) : (
        <input
          id={id}
          type={type}
          name={name}
          value={value || ""}
          placeholder={placeholder}
          required={required}
          className={[
            "input-gray-50 input w-full",
            type === "checkbox"
              ? "h-full min-h-max p-0 text-current"
              : "h-max min-h-[3.125rem] px-5 py-3"
          ].join(" ")}
          onChange={(event) =>
            handleChange({
              type: "input",
              field: event.target.name,
              value: event.target.value
            })
          }
        />
      )}
    </div>
  )
}

Input.defaultProps = {
  isLabelVisible: true,
  isSelect: false,
  isTextArea: false,
  type: "text",
  placeholder: null,
  options: [],
  required: false,
  icon: null
}

export default Input
