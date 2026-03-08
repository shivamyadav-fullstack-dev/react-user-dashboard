import { createContext, useEffect, useState } from "react";
import { getUsers } from "../ApiServices";

// eslint-disable-next-line react-refresh/only-export-components
export const UserContext = createContext();

export default function UserProvider({ children }) {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getUsers()
            .then((data) => {
                setUsers(data);
                setLoading(false);
            })
            .catch(() => {
                setError("Failed to fetch users");
                setLoading(false);
            });
    }, []);

    return (
        <UserContext.Provider
            value={{
                users,
                loading,
                error
            }}
        >
            {children}
        </UserContext.Provider>
    );
}