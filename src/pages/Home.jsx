import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";
import UserCard from "../components/UserCard";
import Loader from "../components/Loader";

export default function Home() {

    const { users, loading, error } = useContext(UserContext);

    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("");

    const filteredUsers = users
        .filter((u) =>
            u.name.toLowerCase().includes(search.toLowerCase())
        )
        .sort((a, b) => {

            if (sort === "name") {
                return a.name.localeCompare(b.name);
            }

            if (sort === "company") {
                return a.company.name.localeCompare(b.company.name);
            }

            return 0;
        });

    if (loading) return <Loader />;

    if (error) return <h3 className="text-center">{error}</h3>;

    return (
        <div className="container mt-4">

            <div className="row mb-4">

                <div className="col-md-6">

                    <input
                        role="button"
                        className="form-control"
                        placeholder="Search user"
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

                <div className="col-md-3">

                    <select
                        role="button"
                        className="form-select"
                        onChange={(e) => setSort(e.target.value)}
                    >

                        <option value="">Sort By</option>
                        <option value="name">Name</option>
                        <option value="company">Company</option>

                    </select>

                </div>

            </div>

            <div className="row">

                {filteredUsers.map((user) => (
                    <UserCard key={user.id} user={user} />
                ))}

            </div>

        </div>
    );
}