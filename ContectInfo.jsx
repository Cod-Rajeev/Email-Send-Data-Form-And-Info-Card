import React from 'react'
import ContactForm from './ContactForm'
import {
  MapPin,
  Phone,
  Mail,
  Dribbble,
  Facebook,
  Twitter,
  Chrome,
  Linkedin,
} from "lucide-react"; 


const ContectInfo = () => {
  return (
    <>
      <div className="w-screen lg:min-h-screen flex flex-col md:flex-row justify-center items-center bg-gray-300 ">
        {/* Left: Contact Form */}
        <div className="w-full md:w-1/2 ">
          <ContactForm />
        </div>

        {/* Right: Contact Info */}
        <div className="w-full md:w-[40%] p-4 md:p-8 poppins-medium">
          <div className="rounded-lg bg-gray-50 shadow-lg">
            <h1 className="pt-5 px-5 text-xl poppins-semibold uppercase text-gray-600 text-center">
              Contact Info
            </h1>
            <hr className="border-t-2 border-gray-400 w-full" />

            <div className="text-base md:text-xl text-gray-500 px-6 py-5 flex flex-col gap-6">
              <p className="flex items-center gap-3">
                <MapPin className="size-7 bg-gray-200 rounded-lg" />
                25 East Valley Road, Michigan
              </p>

              <p className="flex items-center gap-3">
                <Phone className="size-7 bg-gray-200 rounded-lg" />
                (213) 995-7799
              </p>

              <p className="flex items-center gap-3">
                <Mail className="size-7 bg-gray-200 rounded-lg" />
                support@aazztech.com
              </p>

              <p className="flex items-center gap-3">
                <Dribbble className="size-7 bg-gray-200 rounded-lg" />
                www.aazztech.com
              </p>

              <div className="flex gap-3 justify-start mt-4">
                <a
                  href="#"
                  className="hover:bg-orange-400 size-8 flex justify-center items-center rounded-lg"
                >
                  <Facebook className="size-7 bg-gray-200 rounded-lg" />
                </a>
                <a
                  href="#"
                  className="hover:bg-orange-400 size-8 flex justify-center items-center rounded-lg"
                >
                  <Twitter className="size-7 bg-gray-200 rounded-lg" />
                </a>
                <a
                  href="#"
                  className="hover:bg-orange-400 size-8 flex justify-center items-center rounded-lg"
                >
                  <Chrome className="size-7 bg-gray-200 rounded-lg" />
                </a>
                <a
                  href="#"
                  className="hover:bg-orange-400 size-8 flex justify-center items-center rounded-lg"
                >
                  <Linkedin className="size-7 bg-gray-200 rounded-lg" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ContectInfo