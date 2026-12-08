import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getCurrentYear } from "../utils/date.js";
import { paths } from "../routes/paths.js";

/**
 * Shows one graduate's details. Connects to: GET /api/graduates/{id}
 * Design: levelup-designs/{desktop,mobile}/view_graduate_page.png
 */
function ViewGraduatePage() {
  const { graduateId } = useParams();
  const [graduate, setGraduate] = useState(null);

  useEffect(() => {
    const fetchGraduate = async () => {
      try {
        const response = await fetch(
          `http://localhost:5045/api/Graduates/${graduateId}`
        );

        if (!response.ok) throw new Error("Failed to fetch graduate");

        const data = await response.json();
        setGraduate(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchGraduate();
  }, [graduateId]);

  if (!graduate) return <p>Loading graduate details...</p>;

  return (
    <section className="px-6 py-16 md:px-16">
      <p className="text-lg">Level Up {getCurrentYear()}</p>
      <h1 className="text-4xl md:text-7xl">View Graduate Details</h1>

      <div className="mt-8 space-y-4 text-solar-gold">
        <p className="border-b border-stardust">
        First Name: {graduate.firstName}</p>
        <p className="border-b border-stardust py-4 text-lg">Last Name: {graduate.lastName}</p>
        <p className="border-b border-stardust py-4 text-lg">Email: {graduate.emailAddress}</p>
        <p className="border-b border-stardust py-4 text-lg">Phone: {graduate.phonenumber}</p>
        <p className="border-b border-stardust py-4 text-lg">Date of Birth: {graduate.dateOfBirth?.split("T")[0]}</p>
        <p className="border-b border-stardust py-4 text-lg">Age: {graduate.age}</p>
        <p className="border-b border-stardust py-4 text-lg">Date Created: {graduate.dateCreated}</p>
        <p className="border-b border-stardust py-4 text-lg">Date Edited: {graduate.dateEdited || "Not edited"}</p>
      </div>

      <div className="mt-8 flex gap-4">
        <Link
        className="text-pixel w-fit rounded-full bg-rocket-red px-8 py-3 text-2xl text-orbit-green"
        to={paths.graduates}>Back</Link>
        <Link
        className="text-pixel w-fit rounded-full bg-lunar-blue px-8 py-3 text-2xl text-orbit-green"
        to={paths.updateGraduate(graduateId)}>Edit Graduate</Link>
      </div>
    </section>
  );
}

export default ViewGraduatePage;
