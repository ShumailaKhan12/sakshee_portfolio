import React, { useState } from 'react'

const Navbar = () => {
    const [activeLink, setActiveLink] = useState("home");

    return (
        <>
            <div className='container d-flex justify-content-center align-items-center fixed-bottom mb-3'>
                <div className='gradient-border bg-nav d-flex align-items-center px-lg-5 px-2 py-2 rounded-pill gap-lg-5 gap-3'>
                    <a href="#home" className={`nav-text font-18 font-sm-14 item-font-family-400 mb-0 nav-link ${activeLink === "home" ? "active" : ""
                        }`}
                        onClick={() => setActiveLink("home")}>Home</a>
                    <a href="#working" className={`nav-text font-18 font-sm-14 item-font-family-400 mb-0 nav-link ${activeLink === "working" ? "active" : ""
                        }`}
                        onClick={() => setActiveLink("working")}>Working</a>
                    <a href="#projects" className={`nav-text font-18 font-sm-14 item-font-family-400 mb-0 nav-link ${activeLink === "projects" ? "active" : ""
                        }`}
                        onClick={() => setActiveLink("projects")}>Projects</a>
                    <a href="#contact" className={`nav-text font-18 font-sm-14 item-font-family-400 mb-0 nav-link ${activeLink === "contact" ? "active" : ""
                        }`}
                        onClick={() => setActiveLink("contact")}
                    >Contact</a>
                </div>
            </div>
        </>
    );
};

export default Navbar;