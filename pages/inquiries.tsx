import React from "react"
import ContactUsForm from "../components/inquiries/form"

const Inquiries = function Inquiries() {
  return (
    <div className="mb-10 pb-10">
      <div className="my-container">
        <div className="my-flex-col lg:ga-5 gap-10 p-5 lg:flex-row">
          <ContactUsForm />
        </div>
      </div>
    </div>
  )
}

export default Inquiries
