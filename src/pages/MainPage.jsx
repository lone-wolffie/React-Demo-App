import { useState, useEffect } from "react";
import { getUsers } from "../services/userService.js";
import "./MainPage.css";

function MainPage() {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setErrorMessage] = useState("");

    useEffect(() => {
        async function fetchUsers() {
            try {
                const data = await getUsers();
                setUsers(data);
            } catch (error) {
                setErrorMessage(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchUsers();
    }, []);

    const filteredUsers = users.filter((user) => 
        user.name.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) {
        return <p>Loading users...</p>;
    }

    if (error) {
        return <p className="error-message">{error}</p>
    }

    return (
        <div className="main-page">
            <h1>Users</h1>

            <input 
                type="text"
                className="search-input"
                placeholder="Search users by name"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
            />

            <div className="users-list">
                {filteredUsers.length > 0 ? (
                    filteredUsers.map((user) => (
                        <div className="user-card" key={user.id}>
                            <h3>{user.name}</h3>
                            <p>Username: {user.username}</p>
                            <p>Email: {user.email}</p>
                        </div>
                    ))
                ) : (
                    <p>No users found.</p>
                )}

            </div>
        </div>
    );
}

export default MainPage;