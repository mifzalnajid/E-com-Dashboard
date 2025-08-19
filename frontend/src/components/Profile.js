import React from "react";

const Profile = () => {
    const auth = JSON.parse(localStorage.getItem("user"));

    return (
        <div className="container mt-5">
            <h2 className="text-center">Profile Details</h2>
            <div className="card p-4 shadow-sm" style={{ maxWidth: "400px", margin: "auto" }}>
                <p><strong>Name:</strong> {auth?.name}</p>
                <p><strong>Email:</strong> {auth?.email}</p>
            </div>
        </div>
    );
};

export default Profile;
