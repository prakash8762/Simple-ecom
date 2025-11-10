import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const loggedUser = JSON.parse(localStorage.getItem("savedUser"));

    const handleLogout = () => {
        localStorage.removeItem("savedUser");
        navigate("/login");
        setIsOpen(false);
    };


    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);  

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <div>
            <nav className="flex items-center justify-between h-20 max-w-6xl mx-auto px-5  bg-white">

                <Link to="/">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-700 tracking-wide uppercase drop-shadow-md">
                        Kippi Shopee
                    </h1>
                </Link>


                <ul className="flex items-center space-x-6 text-gray-800 font-semibold">
                    <Link to="/">
                        <li className="cursor-pointer hover:text-red-700">Home</li>
                    </Link>
                    <Link to="/cart">
                        <li className="cursor-pointer hover:text-red-700">Cart</li>
                    </Link>


                    {loggedUser ? (
                        <li className="relative" ref={dropdownRef}>
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="flex items-center space-x-1 cursor-pointer hover:text-red-700 hover:bg-gray-200 h-10 w-28 p-1 rounded-2xl"
                            >
                                <span>👤 {loggedUser.Uname}</span>
                                <svg
                                    className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""
                                        }`}
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {
                                isOpen
                                &&
                                (
                                    <div className="absolute right-0 mt-2 w-40 bg-white shadow-md rounded-lg border border-gray-200 z-50">
                                        <Link
                                            to="/profile"
                                            className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-t-lg"
                                        >
                                            Profile
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 rounded-b-lg"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                )
                            }
                        </li>
                    ) : (
                        <Link to="/login">
                            <li className="cursor-pointer hover:text-red-700">Login</li>
                        </Link>
                    )}
                </ul>
            </nav>
        </div>
    );
};

export default Header;
