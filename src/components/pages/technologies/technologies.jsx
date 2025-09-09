import React from 'react'

// IMPORT iMAGES
import Figma from "../../../assets/images/technologies/figma.png";
import Concept from "../../../assets/images/technologies/concept.png";
import Canva from "../../../assets/images/technologies/canva.png";
import Miro from "../../../assets/images/technologies/miro 2.png";
import Css from "../../../assets/images/technologies/css.png";
import Html from "../../../assets/images/technologies/html.png";
import Js from "../../../assets/images/technologies/js (2).png";
import Bootstrap from "../../../assets/images/technologies/bootstrap.png";

import FigmaImg from "../../../assets/images/technologies/figma.svg";
import ConceptImg from "../../../assets/images/technologies/concept.svg";
import CanvaImg from "../../../assets/images/technologies/canva.svg";
import MiroImg from "../../../assets/images/technologies/miro 2.svg";
import CssImg from "../../../assets/images/technologies/css.svg";
import HtmlImg from "../../../assets/images/technologies/html.svg";
import JsImg from "../../../assets/images/technologies/js (2).svg";
import BootstrtapImg from "../../../assets/images/technologies/bootstrap.svg";

const Technologies = () => {
    // Import json
    const TechnologiesData = [
        { image: Figma , hoverImage: FigmaImg },
        { image: Concept, hoverImage: ConceptImg },
        { image: Canva , hoverImage: CanvaImg },
        { image: Miro, hoverImage: MiroImg },
        { image: Css, hoverImage:CssImg },
        { image: Html , hoverImage: HtmlImg},
        { image: Js, hoverImage: JsImg },
        { image: Bootstrap, hoverImage: BootstrtapImg },
    ];

    return (
        <>
            <div className='container d-flex flex-column align-items-center justify-content-center' id='technologies'>
                <div className='row justify-content-center text-center'>
                    <div className='col-lg-9'>
                        <p className='text-white font-30 item-font-family-400 mt-0'><span className='text-gradient'>Tools </span>& Technologies</p>
                        <p className='text-white font-16 Istok-Web-font-family-400 lh-sm'>
                            My design workflow is powered by these tools, ensuring precision, creativity, and efficiency in every project.
                            These tools are an essential part of my process, from brainstorming and wireframing to prototyping and collaboration.
                            Here’s a glimpse of the tools and platforms that help me turn ideas into interactive designs.
                        </p>
                    </div>
                </div>

                <div class="row row-cols-8 g-5 py-5">
                    {/* {TechnologiesData.map((items, index) => (
                        <div className="col" key={index}>
                            <div className='techno-bg border-radius-20 d-flex align-items-center justify-content-center p-3'>
                                <img src={items.image} className="techno-img img-fluid" alt="Loading" />
                            </div>
                        </div>
                    ))} */}

                     {TechnologiesData.map((items, index) => (
                    <div className="col d-flex align-items-center justify-content-center" key={index}>
                        <div className='techno-bg border-radius-20 d-flex align-items-center justify-content-center p-3'>
                            <img
                                src={items.image}
                                onMouseOver={e => e.currentTarget.src = items.hoverImage}
                                onMouseOut={e => e.currentTarget.src = items.image}
                                className="techno-img img-fluid"
                                alt="Loading"
                            />
                        </div>
                    </div>
                ))}
                </div>
            </div>

        </>
    );
};

export default Technologies;