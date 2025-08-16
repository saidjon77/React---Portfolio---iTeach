import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <div className='Header'>
        <div className='header-content'>
          <div className='header-text-img'>
            <div className='header-text'>
              <h1>Choose What Matters <br></br> To Your Business & Your <br></br> Customers.</h1>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam
                in digni ssim euismod purus donec mus vulputate habitant iaculis. Com
                odo enim ornare turpis tempus enim, nibh nulla. Rhoncus sed.</p>
              <button>Get Start Now</button>
            </div>
            <div className='header-img'>
              <img src='images/Frame 19.png'></img>
            </div>
          </div>
        </div>
    </div>
  )
}

export default Header
