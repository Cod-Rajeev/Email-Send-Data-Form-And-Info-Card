import { useRef } from "react";
// import emailjs from "@emailjs/browser";

const ContactForm = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(                      //  ye id emiljs pr account bnane se milegi
        "your_service_id",
        "your_template_id", 
        form.current,
        "your_public_key" 
      )
      .then(
        (result) => {
          console.log("Email sent:", result.text);
          alert("Message sent successfully!");
        },
        (error) => {
          console.log("Error:", error.text);
          alert("Failed to send message.");
        }
      );

    e.target.reset(); // Clear form after sending
  };

  return (
    <>
      <form
        ref={form}
        onSubmit={sendEmail}
        className="flex md:h-screen  flex-col justify-center items-center p-4 md:p-10 bg-gray-300"
      >
        <div
          className="w-full  max-w-2xl flex flex-col justify-center items-center rounded-lg bg-gray-50">
          <div className=" px-6 md:px-10">
            <h1 className="pt-5 text-2xl poppins-bold uppercase text-gray-700 text-center">
              Contact Form
            </h1>
            <hr className="border-t-2 border-gray-400 w-full" />
          </div>

          <div className="flex flex-col w-full px-6 md:px-10 pb-10 pt-6 gap-5">
            <input
              name="user_name"
              className="border border-gray-400 text-lg p-2 rounded-md"
              type="text"
              placeholder="Name"
              required
            />
            <input
              name="user_email"
              className="border border-gray-400 text-lg p-2 rounded-md"
              type="email"
              placeholder="Email"
              required
            />
            <input
              name="user_number"
              className="border border-gray-400 text-lg p-2 rounded-md"
              type="text"
              placeholder="Number"
              required
            />
            <textarea
              name="message"
              className="border border-gray-400 p-2 resize-y w-full rounded-md"
              rows="5"
              placeholder="Type your message..."
            ></textarea>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-400 to-orange-700 hover:from-orange-600 hover:to-orange-400 poppins-semibold p-4 rounded-lg text-white text-xl uppercase"
            >
              Send Message
            </button>
          </div>
        </div>
      </form>
    </>
  );
};

export default ContactForm;
