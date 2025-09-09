import React, { useEffect, useState } from 'react'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// import Images
import Post1 from "../../../assets/images/insta-img/post1.png";
import Post2 from "../../../assets/images/insta-img/Insta frame.png";
import Post3 from "../../../assets/images/insta-img/post3.png";
import Post4 from "../../../assets/images/insta-img/post4.png";

const InstaPost = () => {

    const [slidesToShow, setSlidesToShow] = useState(window.innerWidth < 992 ? 1 : 3);

    useEffect(() => {
        const handleResize = () => {
            setSlidesToShow(window.innerWidth < 992 ? 1 : window.innerWidth < 1200 ? 2 : 3);
        }
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    var settings = {
        dots: false,
        infinite: true,
        arrows: false,
        speed: 500,
        slidesToShow: slidesToShow,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                },
            },
            {
                breakpoint: 992,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                },
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                },
            },
        ],

    };



    // var settings = {
    //     dots: false,
    //     infinite: true,
    //     arrows: false,
    //     speed: 500,
    //     slidesToShow: 3,
    //     slidesToScroll: 1,
    //     autoplay: true,      // enable auto-play
    //     autoplaySpeed: 2000,
    //     responsive: [
    //         {
    //             breakpoint: 1024,
    //             settings: {
    //                 slidesToShow: 2,
    //                 slidesToScroll: 1,
    //             }
    //         },
    //         {
    //             breakpoint: 992, // screens ≤ 992px
    //             settings: {
    //                 slidesToShow: 2,
    //                 slidesToScroll: 1,
    //             },
    //         },
    //         {
    //             breakpoint: 768,
    //             settings: {
    //                 slidesToShow: 2.,
    //                 slidesToScroll: 1,
    //             }
    //         },
    //         {
    //             breakpoint: 576,
    //             settings: {
    //                 slidesToShow: 1,
    //                 slidesToScroll: 1
    //             }
    //         }
    //     ]
    // };


    const CardData = [
        { image: Post1 },
        { image: Post2 },
        { image: Post3 },
        { image: Post4 },
    ];
    return (
        <>
            <div className='container py-5' id='instaPost'>
                <p className='font-30 item-font-family-400 text-white text-center lh-sm'>
                    Beyond polished <span className='text-gradient'>projects</span>, I love sharing everyday <br />
                    <span className='text-gradient'> bursts of inspiration</span>. Here’s a glimpse into the doodles <br /> and digital moments that <span className='text-gradient'>fuel my creativity</span>
                </p>

                <div className="slider-container py-5">
                    <Slider {...settings}>
                        {CardData.map((item, index) => (
                            <div key={index} className='d-flex align-items-center justify-content-center'>
                                <img src={item.image} className='insta-post' alt="Loading" />
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>
        </>
    );
};

export default InstaPost;