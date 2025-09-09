import React from 'react'

// Import Images
import SIW from "../../../assets/images/project/SIW cover 2.png";
import Gauswarn from "../../../assets/images/project/Gauswarn Cover.png";
import Arrow from "../../../assets/images/project/arrow.png";
import { NavLink } from 'react-bootstrap';
const Projetcs = () => {
    // Import Json
    const ProjectData = [
        { image: SIW, link: "https://www.figma.com/design/iTX9TuWYkzi3QVME0LBELw/SIW-Website?node-id=211-52&t=l5feth4rhfnqZSQT-1" },
        { image: Gauswarn, link: "https://www.figma.com/design/84z4zIHvWgyTXl9ua4nlxc/Gauswarn?node-id=0-1&p=f&t=3YjHUMxOU" },
        // { image: SIW,link: "" },
        // { image: SIW, link: "" },
    ];

    return (
        <>
            <div className='container' id='projects'>
                <div className='d-flex flex-column align-items-center justify-content-center py-5' id='working'>
                    <div className='row justify-content-center text-center pb-4'>
                        <div className='col-lg-9'>
                            <p className='text-white font-30 item-font-family-400 mt-0'>Where <span className='text-gradient'>Experience </span>Applied</p>
                            <p className='text-white font-16 Istok-Web-font-family-400'>
                                A glimpse into my design world — where ideas transform into impactful digital solutions, focusing on usability, simplicity,
                                and elegance. From concepts to fully functional experiences, explore my curated collection of design projects that\
                                reflect my passion for innovation and user satisfaction.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Projects Cards Start Here */}
                <div className='row pb-5 g-4'>
                    {ProjectData.map((item, index) => (
                        <div className='col-lg-6 col-md-6 d-flex align-items-center justify-content-center' key={index}>
                            <div className='project-card p-4'>
                                <div className='position-relative'>
                                <img src={item.image} className='w-100 h-100 project-img' alt="Loading" />
                                <a href={item.link} target="_blank">
                                <img src={Arrow} className='arrow-btn' alt="Loading" />
                                </a>
                                </div>
                            </div>
                        </div>
                    ))}

                </div>

            </div>
        </>
    );
};

export default Projetcs;