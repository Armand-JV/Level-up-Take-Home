import { useEffect, useState } from "react";
import { getCurrentYear } from "../utils/date.js";
import { Link, Navigate } from "react-router";
import { paths } from "../routes/paths.js";
/**
 * Lists every graduate. Connects to: GET /api/graduates
 * Design: levelup-designs/{desktop,mobile}/view_all_graduates_page.png
 * Deleting is done from this page with a confirmation popup (delete_graduate_popup.png),
 * which connects to: DELETE /api/graduates/{id}
 */
function ViewAllGraduatesPage() {
  const API_URL = "http://localhost:5045/api/Graduates";
  const [graduates, setGraduates] = useState([]);
  const [error, setError] = useState(null);
  useEffect(() => {
    const fetchAllGraduates = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setGraduates(data);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchAllGraduates();
  }, []);

  const [graduateToDelete, setGraduateToDelete] = useState(null);

  const handleDeleteClick = (graduate) => {
    setGraduateToDelete(graduate);
  };

  const cancelDelete = () => {
    setGraduateToDelete(null);
  };

  const confirmDelete = async () => {
    if (!graduateToDelete) return;
    const id = graduateToDelete.graduateId;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`Delete failed! Status: ${response.status}`);
      }

      setGraduates((prev) => prev.filter((g) => g.graduateId !== id));

      setGraduateToDelete(null);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="px-6 py-16 md:px-16">
      <p className="text-lg">Level Up {getCurrentYear()}</p>
      <h1 className="text-4xl md:text-7xl">Graduate List</h1>

      {/* TODO: Recreate the design and load the graduates from the API. */}
      <table className="styled-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Surname</th>
            <th>Email Address</th>
            <th>Phone Number</th>
            <th>Age</th>
            <th>Data Created</th>
            <th>Date Edited</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {graduates.map((g) => (
            <tr key={g.graduateId}>
              <td>{g.firstName}</td>
              <td>{g.lastName}</td>
              <td>{g.emailAddress}</td>
              <td>{g.phonenumber}</td>
              <td>{g.age}</td>
              <td>{g.dateCreated}</td>
              <td>{g.dateEdited ?? "Un-Edited"}</td>
              <td>
                <Link
                to={paths.viewGraduate(g.graduateId)}
                className="text-pixel w-fit rounded-full bg-alien-green px-8 py-3 text-2xl text-orbit-green"

                >View
                </Link>
                <Link
                  to={paths.updateGraduate(g.graduateId)}
                  className="text-pixel w-fit rounded-full bg-lunar-blue px-8 py-3 text-2xl text-orbit-green"
                >
                  Edit
                </Link>

                <button
                  className="text-pixel w-fit rounded-full bg-rocket-red px-8 py-3 text-2xl text-orbit-green"
                  style={{ cursor: "pointer" }}
                  onClick={() => handleDeleteClick(g)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {graduateToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="w-full max-w-md rounded-2xl bg-stardust p-6 text-black shadow-xl">
            <h2 className="text-2xl font-bold">Delete Graduate?</h2>
            <p className="mt-2">
              Are you sure you want to delete{" "}
              <strong>
                {graduateToDelete.firstName} {graduateToDelete.lastName}
              </strong>
              ?
            </p>

            <div className="mt-6 flex justify-end gap-4">
              <button
                onClick={cancelDelete}
                style={{ cursor: "pointer" }}
                className="rounded-full bg-gray-200 px-6 py-2 font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                style={{ cursor: "pointer" }}
                className="rounded-full bg-rocket-red px-6 py-2 font-semibold text-orbit-green"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default ViewAllGraduatesPage;
