import React from 'react'

// Images
import Logo from "../../../assets/images/main/logo-ss.svg";
import Avtar from "../../../assets/images/main/avtar2.svg";

const Home = () => {
    return (
        <>
            <div className='pb-5' id='home'>
                <div className='container d-flex align-items-center justify-content-between py-3'>
                    <div>
                        <img src={Logo} className='nav-logo' alt="Logo" />
                    </div>
                    <div>
                        <a href="/resume.pdf" download="Sakshee_Resume.pdf">
                            <button className='bg-transparent rounded-pill px-lg-5 px-4 py-2 text-white font-12 inter-font-family-400 gradient-border'>Download Resume</button>
                        </a>
                    </div>
                </div>

                <div className='container d-flex flex-column align-items-center justify-content-center pb-5'>
                    <div className='row justify-content-center text-center'>
                        <div className='col-lg-9'>
                            <div className='position-relative'>
                                <img src={Avtar} alt="Avtar" />
                                <p className='hero-text text-white lh-1 font-40 item-font-family-400 mt-0 position-absolute bottom-0 start-50 translate-middle w-100 mb-lg-0 lh-sm'>Design that <span className='text-gradient'>speaks</span>, UX that <span className='text-gradient'>works</span></p>
                            </div>
                            <p className='text-white font-18 Istok-Web-font-family-400 lh-sm'>Hey! I’m Sakshee, a UX/UI Designer who bridges the gap between design and development.</p>
                            <p className='text-white font-18 Istok-Web-font-family-400 lh-sm'>
                                I create intuitive, user-focused interfaces while ensuring that my designs are practical, scalable,
                                and developer-friendly. With a balance of creativity and technical understanding, I transform ideas into seamless
                                digital experiences.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Home;