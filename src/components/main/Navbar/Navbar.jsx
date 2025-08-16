import './Navbar.css'
import { NavLink } from 'react-router-dom'


const Navbar = ({ dark, darkset }) => {
    return (

        <div className='Navbar'>
                <div className='nav-left'>
                    <h1><span>i</span>Teach</h1>
                </div>
                <div className='nav-right'>
                    <ul>
                        <li><NavLink to={'/'}>Home</NavLink></li>
                        <li><NavLink to={'/about'}>About Us</NavLink></li>
                        <li>Our Work</li>
                        <li>Clients</li>
                        <li><NavLink to={'/blog'}>Our Blog</NavLink></li>
                        <li>Contact Us</li>
                        <button>Login</button>
                    </ul>
                </div>
                <i className='fa-solid fa-bars' onClick={() => darkset(!dark)}></i>
        </div>

    )
}

export default Navbar
