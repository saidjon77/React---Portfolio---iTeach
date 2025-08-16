import React from 'react'
import './Footer.css'

const Footer = () => {
    return (
        <div className='Footer'>
                <div className="footer-1">
                    <div className="box">
                        <h1><span>i</span>Teach</h1>
                        <p>Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit. Sit a <br /> laoreet libero dis eget maecenas <br /> bibendum.</p>
                        <div className="icons">
                            <i className='fa-brands fa-facebook-f'></i>
                            <i className='fa-brands fa-twitter'></i>
                            <i className='fa-brands fa-instagram'></i>
                            <i className='fa-brands fa-linkedin-in'></i>
                        </div>
                    </div>
                    <div className="box">
                        <h1>Company</h1>
                        <ul>
                            <li>Home</li>
                            <li>About Us</li>
                            <li>Our Work</li>
                            <li>Clients</li>
                            <li>Our Blog</li>
                            <li>Contact Us</li>
                        </ul>
                    </div>
                    <div className="box">
                        <h1>Sevices</h1>
                        <ul>
                            <li>Graphic Design</li>
                            <li>UI/UX Design</li>
                            <li>Web Development</li>
                            <li>App Development</li>
                            <li>Web Hosting</li>
                        </ul>
                    </div>
                    <div className="box">
                        <h1>Newsletter</h1>
                        <p>Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit. <br /> Lorem eget varius viverra in.</p>
                        <form action="">
                            <input type="email" placeholder='info@gmail.com' />
                            <button><i class="fa-solid fa-paper-plane"></i></button>
                        </form>
                    </div>
                </div>
                <div className="footer-2">
                    <p><i class="fa-regular fa-copyright"></i> Copyright 2021. All Right Reserved By iTeach Academy</p>
                </div>
        </div>
    )
}

export default Footer
