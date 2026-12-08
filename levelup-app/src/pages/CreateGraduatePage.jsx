import { useState } from "react";
import { getCurrentYear } from "../utils/date.js";

/**
 * Form to add a graduate. Connects to: POST /api/graduates
 * Design: levelup-designs/{desktop,mobile}/create_graduate_page.png
 */
function CreateGraduatePage() {
  const API_URL = "http://localhost:5045/api/Graduates";
  const initialFormState = {
    firstName: "",
    lastName: "",
    emailAddress: "",
    phoneNumber: "",
    dateOfBirth: "",
  };
  const [formData, setFormData] = useState(initialFormState);

  const handleChange = async (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log("Graduate created:", result);
      setFormData(initialFormState);
    } catch (error) {
      console.error("Failed to create graduate:", error);
    }
  };

  return (
    <section className="px-6 py-16 md:px-16">
      <p className="text-lg">Level Up {getCurrentYear()}</p>
      <h1 className="text-4xl md:text-7xl">Create Graduate</h1>
      {/* TODO: Recreate the design and send the form to the API. */}
      <div className=""min-h-screen bg-gray-100 p-0 sm:p-12>
        <div className="mx-auto max-w-md px-6 py-12 bg-space border-0 shadow-lg sm:rounded-3xl">
        <form onSubmit={handleSubmit} className="styled-table">
          <div>
            <label className="text-solar-gold" htmlFor="firstName">First Name:</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
              className="pt-3 pb-2 block w-full px-0 mt-0 bg-transparent border-0 border-b-2 appearance-none focus:outline-none focus:ring-0 focus:border-black border-gray-200"
            />
          </div>

          <div>
            <label className="text-solar-gold" htmlFor="lastName">Last Name:</label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className="pt-3 pb-2 block w-full px-0 mt-0 bg-transparent border-0 border-b-2 appearance-none focus:outline-none focus:ring-0 focus:border-black border-gray-200"
            
              required
            />
          </div>

          <div>
            <label className="text-solar-gold" htmlFor="emailAddress">Email Address:</label>
            <input
              type="email"
              id="emailAddress"
              name="emailAddress"
              value={formData.emailAddress}
              onChange={handleChange}
              className="pt-3 pb-2 block w-full px-0 mt-0 bg-transparent border-0 border-b-2 appearance-none focus:outline-none focus:ring-0 focus:border-black border-gray-200"
              required
            />
          </div>

          <div>
            <label className="text-solar-gold" htmlFor="phoneNumber">Phone Number:</label>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="pt-3 pb-2 block w-full px-0 mt-0 bg-transparent border-0 border-b-2 appearance-none focus:outline-none focus:ring-0 focus:border-black border-gray-200"
            />
          </div>

          <div>
            <label className="text-solar-gold" htmlFor="dateOfBirth">Date of Birth:</label>
            <input
              type="date"
              id="dateOfBirth"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              className="pt-3 pb-2 block w-full px-0 mt-0 bg-transparent border-0 border-b-2 appearance-none focus:outline-none focus:ring-0 focus:border-black border-gray-200"
            />
          </div>

          <button
            type="submit"
            style={{ cursor: 'pointer' }}
            className="w-full text-pixel space-y-4 rounded-full bg-solar-gold px-8 py-3 text-2xl text-orbit-green"
          >
            Save <img className="inline max-w-[50px]" src="/assets/icons/rocket_white.webp" alt="White-Rocket" />
          </button>
          {/* TODO: STILL NEED TO MAKE THE SKILLS SECTION*/}
        </form>
        </div>
      </div>
    </section>
  );
}
export default CreateGraduatePage;
