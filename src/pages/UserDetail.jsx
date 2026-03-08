import { useNavigate, useParams } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

export default function UserDetails() {

    const { id } = useParams();
    const { users } = useContext(UserContext);
    const navigate = useNavigate();

    const user = users.find((u) => u.id === Number(id));

    if (!user) {
        return <h3 className="text-center mt-5">User not found</h3>;
    }

    return (
        <div className="container mt-5">
            <button
                className="btn btn-secondary d-flex align-items-center gap-2 mb-2"
                onClick={() => navigate(-1)}
            >
                ← Back
            </button>

            <div className="card p-4 shadow">

                <h3>{user.name}</h3>

                <p><b>Email:</b> {user.email}</p>

                <p><b>Phone:</b> {user.phone}</p>

                <p><b>Website:</b> {user.website}</p>

                <p><b>Company:</b> {user.company.name}</p>

                <p>
                    <b>Address:</b>
                    {user.address.street},
                    {user.address.city},
                    {user.address.zipcode}
                </p>

            </div>

        </div>
    );
}