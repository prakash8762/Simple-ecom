import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
    const navigate = useNavigate();
    const savedUser = JSON.parse(localStorage.getItem("savedUser"));

    useEffect(() => {
        if (!savedUser) {
            navigate("/login");
        }
    }, [savedUser, navigate]);

    if (!savedUser) return null; 

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-50">
            <div className="bg-white shadow-lg rounded-2xl p-6 w-80 text-center">
                <h2 className="text-2xl font-bold text-red-800 mb-4">User Profile</h2>

                <div className="space-y-3 text-gray-700">
                    <p>
                        <span className="font-semibold">User ID:</span> {savedUser.id}
                    </p>
                    <p>
                        <span className="font-semibold">Username:</span> {savedUser.Uname}
                    </p>
                    <p>
                        <span className="font-semibold">Email:</span> {savedUser.email}
                    </p>

                </div>

                <button
                    onClick={() => {
                        localStorage.removeItem("savedUser");
                        navigate("/login");
                    }}
                    className="mt-6 w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg"
                >
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Profile;
