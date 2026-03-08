import { useNavigate } from "react-router-dom";

export default function UserCard({ user }) {

    const navigate = useNavigate();

    return (
        <div role="button" className="col-lg-4 col-md-6 col-12 mb-4">

            <div
                className="card shadow-sm h-100"
                onClick={() => navigate(`/user/${user.id}`)}
            >

                <div className="card-body">

                    <h5>{user.name}</h5>

                    <p>{user.email}</p>

                    <p>
                        <b>Company:</b> {user.company.name}
                    </p>

                    <p>
                        <b>City:</b> {user.address.city}
                    </p>

                </div>

            </div>

        </div>
    );
}