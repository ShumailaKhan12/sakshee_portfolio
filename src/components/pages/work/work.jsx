import React from 'react'

// Import Images
import Avtar from "../../../assets/images/main/Avatar-wokring.svg";
import Line from "../../../assets/images/main/Frame 13.png";
import One from "../../../assets/images/work/01.png";
import Two from "../../../assets/images/work/02.png";
import Three from "../../../assets/images/work/03.png";
import Four from "../../../assets/images/work/04.png";

const Work = () => {
    const workSteps = [
        {
            title: "Research & Ideate",
            desc: "I begin by understanding user needs and brainstorming creative solutions to address them.",
            image: One,
        },
        {
            title: "UX Design",
            desc: "I structure the UX through wireframes and flows seamless navigation.",
            image: Two,

        },
        {
            title: "UI Design",
            desc: "I craft visually appealing, interactive interfaces that align with brand identity and enhance usability.",
            image: Three,

        },
        {
            title: "Feedback & Deliver",
            desc: "I refine designs based on feedback and ensure smooth handoff to developers for final implementation.",
            image: Four,

        },
    ];
    return (
        <>
            <div className='container'>
                <div className='d-flex flex-column align-items-center justify-content-center py-5' id='working'>
                    <div className='row justify-content-center text-center pb-4'>
                        <div className='col-lg-9'>
                            <p className='text-white font-30 item-font-family-400 mt-0'> My <span className='text-gradient'>Working </span>Strategy</p>
                            <p className='text-white font-16 Istok-Web-font-family-400 lh-sm'>
                                My working process follows a structured approach to ensure clarity, creativity, and user-centered design at every stage.
                                This section outlines the step-by-step process I use to transform ideas into functional, user-friendly designs.
                                Here’s a clear look at how I approach each project, from research to final delivery.
                            </p>
                        </div>
                    </div>
                </div>

                <div className='row g-2'>
                    <div className='col-lg-3 col-12 d-flex justify-content-lg-end justify-content-center align-items-center'>
                        <div>
                            <img src={Avtar} alt="Loading" />
                        </div>
                    </div>
                    <div className='col-lg-9 col-12'>
                        {/* Timeline */}
                        <div className="position-relative mt-5">
                            {/* Steps */}
                            <div className="row d-flex justify-content-between align-items-center px-3 px-md-5">
                                {workSteps.map((step, index) => (
                                    <div className="col-lg-6 col-md-6 col-12" key={index}>
                                        <div className="work-card row g-1 mb-5 p-4 ">
                                            <div className='col-md-7 col-12'>
                                                <p className="work-card-title item-font-family-400 font-24 text-center work-text-gradient mb-0 lh-sm">
                                                    {step.title}
                                                </p>
                                                <p className="text-white work-card-desc text-center font-14 inter-font-family-400 mt-2 lh-sm">
                                                    {step.desc}
                                                </p>
                                            </div>
                                            <div className='col-md-4 col-12 d-flex align-items-center justify-content-center'>
                                                <img src={step.image} className='number-img' alt="Loading" />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </>
    );
};

export default Work;