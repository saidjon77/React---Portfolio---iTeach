import React from 'react'
import './Header.css'

const Header = () => {
    return (
        <div className='Header-2'>
                <section id='home' className='section'>
                    <div className="header-content">
                        <div className="text">
                            <h1>We Are The Best <span>Digital Agency</span> for
                                business
                            </h1>
                            <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor <br /> do amet sint. Velit officia consequat duis enim velit mollit. <br /> Exercitation veniam consequat sunt nostrud amet.</p>
                            <button>Contact Us</button>
                        </div>
                        <div className="img">
                            <img src="./images-2/Image (2).png" alt="" />
                            <img src="./images-2/img mini 1.png" alt="" />
                        </div>
                        <div className="icons">
                            <i class="fa-brands fa-facebook-f"></i>
                            <i class="fa-brands fa-instagram"></i>
                            <i class="fa-brands fa-twitter"></i>
                            <i class="fa-brands fa-telegram"></i>
                        </div>
                    </div>
                </section>
        </div>
    )
}

export default Header
