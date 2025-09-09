import React from 'react';

// Import React-icons
import { FaLinkedin, FaSquareBehance } from "react-icons/fa6";


// Images
import Avtar from "../../../assets/images/main/footer-avtar.svg";
import { HiMail } from 'react-icons/hi';
import { RiInstagramFill } from 'react-icons/ri';

const Footer = () => {
    return (
        <>
            <div className='container' id='contact'>
                <div className='row'>
                    <div className='col-lg-6 col-md-6 d-flex flex-column justify-content-center'>
                        <p className='font-40 footer-heading item-font-family-400 text-white'>Your <span className='text-gradient'>Bridge</span> Between Vision and Implementation —
                            <span className='text-gradient'>Let’s Talk</span></p>
                        <div className='d-flex gap-lg-4 gap-2 text-start align-items-center justify-content-start pb-3'>
                            <div className="icon-wrapper">
                                <a href="https://www.behance.net/saksheee" target="_blank" rel="noopener noreferrer">
                                    <FaSquareBehance className='social-icon font-40 text-white' />
                                </a>
                            </div>
                            <div className="icon-wrapper">
                                <a href="https://www.linkedin.com/in/sakshee-sharma-344b52271/" target="_blank" rel="noopener noreferrer">
                                    <FaLinkedin className='social-icon font-40 text-white' />
                                </a>
                            </div>
                            <div className="icon-wrapper">
                                <a href="mailto:saksheesharma1104@gmail.com">
                                    <HiMail className='social-icon font-40 text-white' />
                                </a>

                            </div>
                            <div className="icon-wrapper">
                                <a href="https://www.instagram.com/getyour_uxsk/?hl=en" target="_blank" rel="noopener noreferrer">
                                    <RiInstagramFill className='social-icon bg-trasnparent font-40 text-white' />
                                </a>

                            </div>
                        </div>
                    </div>
                    <div className='col-lg-6 col-md-6 mb-lg-0 mb-5 d-flex align-items-center justify-content-center position-relative'>
                        <img src={Avtar} className='footer-avtar' alt="Loading" />
                        <p className='font-12 item-font-family-400 text-white footer-text'>2025 <span className='text-gradient'>SAKSHEE SHARMA</span>, All Rights Reserved</p>

                    </div>
                </div>


            </div>

        </>
    );
};

export default Footer;