// DONE REVIEWING: GITHUB COMMIT ✅
import React, {useReducer, useState, Fragment, useContext} from "react"
// eslint-disable-next-line import/no-unresolved
import {Dialog, Transition} from "@headlessui/react"
import {IReducerAction} from "."
import Input from "./input"
import Button from "./button"
import client from "../../plugins/client"
import {Language} from "../../stores/language"

interface IReducerState {
  firstName: string | null
  lastName: string | null
  email: string | null
  mobile: string | null
  message: string | null
}

const initialState: IReducerState = {
  firstName: null,
  lastName: null,
  email: null,
  mobile: null,
  message: null
}

const ContactUsForm = function ContactUsForm() {
  const {t} = useContext(Language)
  const reducer = function reducer(state: IReducerState, action: IReducerAction) {
    switch (action.type) {
      case "input":
        return {...state, [action.field]: action.value}
      case "rest":
        return initialState
      default:
        return state
    }
  }
  const [isOpen, setIsOpen] = useState(false)
  const [state, dispatch] = useReducer(reducer, initialState)
  const handleSubmit = function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (state.firstName && state.lastName && state.message && state.mobile && state.email) {
      client("/front/contact-us/create", {
        body: JSON.stringify({
          f_name: state.firstName,
          l_name: state.lastName,
          email: state.email,
          mobile: state.mobile,
          message: state.message
        }),
        method: "POST"
      })?.then(() => {
        dispatch({type: "rest", field: "", value: ""})
        setIsOpen(true)
      })
    }
  }
  const closeModal = () => {
    setIsOpen(false)
  }

  return (
    <div className="my-flex-col flex-1 p-5">
      <h2 className="heading-2 mb-2 leading-none">{t("global.get-in-touch")}</h2>
      <p className="label label-uppercase mb-5 leading-none text-gray-500">
        {t("global.get-in-touch-p")}
      </p>
      <form className="my-flex-col gap-3" onSubmit={handleSubmit}>
        <div className="my-flex-col gap-3 lg:flex-row">
          <Input
            id="user-first-name"
            label={t("global.first-name-label") || ""}
            name="firstName"
            value={state.firstName || ""}
            placeholder={t("global.first-name-placeholder") || ""}
            required
            handleChange={dispatch}
          />
          <Input
            id="user-last-name"
            label={t("global.last-name-label") || ""}
            name="lastName"
            value={state.lastName || ""}
            placeholder={t("global.last-name-placeholder") || ""}
            required
            handleChange={dispatch}
          />
        </div>
        <div className="my-flex-col gap-3 lg:flex-row">
          <Input
            id="user-email"
            label={t("global.your-email") || ""}
            type="email"
            name="email"
            value={state.email || ""}
            placeholder={t("global.your-email-placeholder") || ""}
            required
            handleChange={dispatch}
          />
          <Input
            id="user-mobile"
            label={t("global.your-mobile") || ""}
            type="tel"
            name="mobile"
            value={state.mobile || ""}
            placeholder={t("global.your-mobile-placeholder") || ""}
            required
            handleChange={dispatch}
          />
        </div>
        <Input
          id="user-message"
          label={t("global.your-message") || ""}
          isTextArea
          name="message"
          value={state.message || ""}
          placeholder={t("global.your-message-placeholder") || ""}
          required
          handleChange={dispatch}
        />
        <div className="flex w-full justify-end">
          <Button type="button-primary" styles="px-10">
            <Button.Button type="submit">
              <Button.Text>{t("global.send")}</Button.Text>
            </Button.Button>
          </Button>
        </div>
      </form>
      <Transition appear show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-10 rounded-md" onClose={closeModal}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0">
            <div className="fixed inset-0 bg-black bg-opacity-25" />
          </Transition.Child>
          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95">
                <Dialog.Panel className="rounded-2xl shadow-xl w-full max-w-md transform overflow-hidden bg-white p-6 text-left align-middle transition-all">
                  <Dialog.Title as="h3" className="text-lg font-medium leading-6 text-gray-900">
                    Sent Successfully
                  </Dialog.Title>
                  <div className="mt-2">
                    <p className="text-sm text-gray-500">Your Inquiries Done Successfully</p>
                  </div>

                  <div className="mt-4">
                    <button
                      type="button"
                      className="inline-flex justify-center rounded-md border border-transparent bg-blue-100 px-4 py-2 text-sm font-medium text-blue-900 hover:bg-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                      onClick={closeModal}>
                      Got it, thanks!
                    </button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </div>
  )
}

export default ContactUsForm
