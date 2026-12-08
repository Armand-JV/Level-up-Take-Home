import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { getCurrentYear } from "../utils/date.js";

/**
 * Form to edit a graduate. Connects to: GET /api/graduates/{id} and PUT /api/graduates/{id}
 * Design: levelup-designs/{desktop,mobile}/update_graduate_page.png
 */
function UpdateGraduatePage() {
  const params = useParams();
  const id = params.graduateId;
  const navigate = useNavigate();
  const API_URL = `http://localhost:5045/api/Graduates/${id}`;

  console.log("Current URL:", window.location.pathname);
  console.log("Route params:", params);

  const initialFormState = {
    firstName: "",
    lastName: "",
    emailAddress: "",
    phoneNumber: "",
    dateOfBirth: "",
  };

  const [formData, setFormData] = useState(initialFormState);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      console.error("No ID found in URL! Check your route definition.", params);
      setLoading(false);
      return;
    }

    const fetchGraduate = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log("GET Graduate response:", data);

        setFormData({
          firstName: data.firstName || "",
          lastName: data.lastName || "",
          emailAddress: data.emailAddress || "",
          phoneNumber: data.phoneNumber || data.phonenumber || "",
          dateOfBirth: data.dateOfBirth ? data.dateOfBirth.split("T")[0] : "",
        });
      } catch (error) {
        console.error("Failed to fetch graduate:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGraduate();
  }, [id, API_URL]);

  const handleChange = (e) => {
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
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        // Used AI for: Added the missing body! Include graduateId in case your backend expects it. Copied over the CreatGraduatePage and debugged the rest with AI.(time constraint)
        
        body: JSON.stringify({
          graduateId: (id), //Seems it messed me up 
          ...formData,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      console.log("Graduate updated successfully");
      navigate(-1);
    } catch (error) {
      console.error("Failed to update graduate:", error);
    }
  };

  if (loading) {
    return <p className="px-6 py-16 md:px-16">Loading graduate details...</p>;
  }

  return (
    <section className="px-6 py-16 md:px-16">
      <p className="text-lg">Level Up {getCurrentYear()}</p>
      <h1 className="text-4xl md:text-7xl">Update Graduate</h1>

      <div className="min-h-screen bg-black-100 p-0 sm:p-12">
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
              style={{ cursor: "pointer" }}
              className="w-full text-pixel space-y-4 rounded-full bg-rocket-red px-8 py-3 text-2xl text-orbit-green"
            >
              Update Graduate <img className="inline max-w-[50px]" src="/assets/icons/rocket_white.webp" alt="White-Rocket" />
            </button>
            {/* TODO: STILL NEED TO MAKE THE SKILLS SECTION */}
          </form>
        </div>
      </div>
    </section>
  );
}

export default UpdateGraduatePage;
