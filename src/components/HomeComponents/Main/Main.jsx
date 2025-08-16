import React from "react";
import "./Main.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Scrollbar, A11y } from "swiper/modules";

// Swiper CSS
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Main = () => {
  return (
    <div className="Main-2">
      <div className="main-content">
        <div className="main-content-text-1">
          <h3>
            <span>
              <hr></hr>
            </span>{" "}
            Our Services{" "}
            <span>
              <hr></hr>
            </span>
          </h3>
        </div>
        <div className="main-content-text-2">
          <h1>What We Do</h1>
        </div>
        <div className="main-content-boxes">
          <div className="boxes-1">
            <div className="box">
              <div className="box-img">
                <img src="images/ux-interface.png"></img>
                <h1>01</h1>
              </div>
              <div className="box-text">
                <h2>UX Design</h2>
                <p>Mobile App, Website</p>
                <p>
                  Lorem ipsum dolor sit amet, consec tet <br></br> ur adipiscing
                  elit. Accumsan sed faucibu <br></br> s faucibus augue. Cras
                  ut.
                </p>
              </div>
            </div>
            <div className="box">
              <div className="box-img">
                <img src="images/gaming.png"></img>
                <h1>02</h1>
              </div>
              <div className="box-text">
                <h2>Game Design</h2>
                <p>Mobile App, Website</p>
                <p>
                  Lorem ipsum dolor sit amet, consec tet <br></br> ur adipiscing
                  elit. Accumsan sed faucibu <br></br> s faucibus augue. Cras
                  ut.
                </p>
              </div>
            </div>
            <div className="box">
              <div className="box-img">
                <img src="images/design.png"></img>
                <h1>03</h1>
              </div>
              <div className="box-text">
                <h2>Graphic Design</h2>
                <p>Mobile App, Website</p>
                <p>
                  Lorem ipsum dolor sit amet, consec tet <br></br> ur adipiscing
                  elit. Accumsan sed faucibu <br></br> s faucibus augue. Cras
                  ut.
                </p>
              </div>
            </div>
          </div>
          <div className="boxes-2">
            <div className="box">
              <div className="box-img">
                <img src="images/web-design.png"></img>
                <h1>04</h1>
              </div>
              <div className="box-text">
                <h2>Web Design</h2>
                <p>Mobile App, Website</p>
                <p>
                  Lorem ipsum dolor sit amet, consec tet <br></br> ur adipiscing
                  elit. Accumsan sed faucibu <br></br> s faucibus augue. Cras
                  ut.
                </p>
              </div>
            </div>
            <div className="box">
              <div className="box-img">
                <img src="images/mobile-development.png"></img>
                <h1>05</h1>
              </div>
              <div className="box-text">
                <h2>App Development</h2>
                <p>Mobile App, Website</p>
                <p>
                  Lorem ipsum dolor sit amet, consec tet <br></br> ur adipiscing
                  elit. Accumsan sed faucibu <br></br> s faucibus augue. Cras
                  ut.
                </p>
              </div>
            </div>
            <div className="box">
              <div className="box-img">
                <img src="images/media-monitor-screen-Digital Marketing.png"></img>
                <h1>06</h1>
              </div>
              <div className="box-text">
                <h2>Digital Marketing</h2>
                <p>Mobile App, Website</p>
                <p>
                  Lorem ipsum dolor sit amet, consec tet <br></br> ur adipiscing
                  elit. Accumsan sed faucibu <br></br> s faucibus augue. Cras
                  ut.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="main-content-2">
        <div className="main-content-2-text">
          <div className="text-1">
            <h3>
              About Us{" "}
              <span>
                <hr></hr>
              </span>
            </h3>
          </div>
          <div className="text-2">
            <h1>
              Grow Your Business With<br></br> Our Agency
            </h1>
            <p style={{ color: "gray" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Convallis{" "}
              <br></br> arcu in tincidunt sed imperdiet etiam fames. Tincidunt
              augue risus <br></br> mattis eget sem habitant id ultrices augue.
              Sit rhoncus .
            </p>
            <p>
              <i class="fa-solid fa-check"></i> Innovative website design
            </p>
            <p>
              <i class="fa-solid fa-check"></i> UI/UX design with global trends
            </p>
            <p>
              <i class="fa-solid fa-check"></i> Web and email hosting service
            </p>
          </div>
        </div>
        <div className="main-content-2-img">
          <img src="images/Frame 20.png"></img>
        </div>
      </div>
      <div className="main-content-3">
        <div className="main-content-3-text-1">
          <h3>
            <span>
              <hr></hr>
            </span>
            Our Case Study
            <span>
              <hr></hr>
            </span>
          </h3>
        </div>
        <div className="main-content-3-text-2">
          <h1>Our Recent Project</h1>
        </div>
        <div className="main-content-3-text-3">
          <ul>
            <li>All</li>
            <li>UX Design</li>
            <li>Web Design</li>
            <li>App Development</li>
            <li>Game Design</li>
            <li>Graphic Design</li>
          </ul>
        </div>
        <div className="main-content-3-img">
          <img src="images/Image (1).png"></img>
        </div>
      </div>
      <div className="main-content-4">
        <div className="main-content-4-text-1">
          <h3>
            <span>
              <hr></hr>
            </span>
            Our Testimonial
            <span>
              <hr></hr>
            </span>
          </h3>
        </div>
        <div className="main-content-4-text-2">
          <h1>What Our Client Saying</h1>
        </div>
        <div style={{ width: "100%", margin: "0px auto" }}>
          <Swiper
            modules={[Navigation, Scrollbar, A11y]}
            spaceBetween={20}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            scrollbar={{ draggable: true }}
            onSlideChange={() => console.log("Slide changed")}
            onSwiper={(swiper) => console.log(swiper)}
          >
            <SwiperSlide>
              <div className="main-content-4-boxes">
                <div className="box">
                  <div className="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star-half-stroke"></i>
                  </div>
                  <div className="text">
                    <p>
                      Lorem ipsum dolor sit amet, consecte<br></br> tur
                      adipiscing elit. Ultrices blandit pelle<br></br> ntesque
                      nibh arcu elementum odio<br></br> justo. Rhoncus.
                    </p>
                  </div>
                  <div className="img-name">
                    <div className="image-text">
                      <div className="img">
                        <img src="images/Image.png"></img>
                      </div>
                      <div className="name">
                        <h4>Phillip Levin</h4>
                        <p>CEO / Creative IT</p>
                      </div>
                    </div>
                    <div className="job">
                      <img src="images/Vector.png"></img>
                    </div>
                  </div>
                </div>
                <div className="box">
                  <div className="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star-half-stroke"></i>
                  </div>
                  <div className="text">
                    <p>
                      Lorem ipsum dolor sit amet, consecte<br></br> tur
                      adipiscing elit. Ultrices blandit pelle<br></br> ntesque
                      nibh arcu elementum odio<br></br> justo. Rhoncus.
                    </p>
                  </div>
                  <div className="img-name">
                    <div className="image-text">
                      <div className="img">
                        <img src="images/Image (2).png"></img>
                      </div>
                      <div className="name">
                        <h4>Lincoln Lipshutz</h4>
                        <p>CEO / Creative IT</p>
                      </div>
                    </div>
                    <div className="job">
                      <img src="images/Vector.png"></img>
                    </div>
                  </div>
                </div>
                <div className="box">
                  <div className="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star-half-stroke"></i>
                  </div>
                  <div className="text">
                    <p>
                      Lorem ipsum dolor sit amet, consecte<br></br> tur
                      adipiscing elit. Ultrices blandit pelle<br></br> ntesque
                      nibh arcu elementum odio<br></br> justo. Rhoncus.
                    </p>
                  </div>
                  <div className="img-name">
                    <div className="image-text">
                      <div className="img">
                        <img src="images/Image (3).png"></img>
                      </div>
                      <div className="name">
                        <h4>Craig Siphron</h4>
                        <p>CEO / Creative IT</p>
                      </div>
                    </div>
                    <div className="job">
                      <img src="images/Vector.png"></img>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="main-content-4-boxes">
                <div className="box">
                  <div className="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star-half-stroke"></i>
                  </div>
                  <div className="text">
                    <p>
                      Lorem ipsum dolor sit amet, consecte<br></br> tur
                      adipiscing elit. Ultrices blandit pelle<br></br> ntesque
                      nibh arcu elementum odio<br></br> justo. Rhoncus.
                    </p>
                  </div>
                  <div className="img-name">
                    <div className="image-text">
                      <div className="img">
                        <img src="images/Image (3).png"></img>
                      </div>
                      <div className="name">
                        <h4>Craig Siphron</h4>
                        <p>CEO / Creative IT</p>
                      </div>
                    </div>
                    <div className="job">
                      <img src="images/Vector.png"></img>
                    </div>
                  </div>
                </div>
                <div className="box">
                  <div className="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star-half-stroke"></i>
                  </div>
                  <div className="text">
                    <p>
                      Lorem ipsum dolor sit amet, consecte<br></br> tur
                      adipiscing elit. Ultrices blandit pelle<br></br> ntesque
                      nibh arcu elementum odio<br></br> justo. Rhoncus.
                    </p>
                  </div>
                  <div className="img-name">
                    <div className="image-text">
                      <div className="img">
                        <img src="images/Image.png"></img>
                      </div>
                      <div className="name">
                        <h4>Phillip Levin</h4>
                        <p>CEO / Creative IT</p>
                      </div>
                    </div>
                    <div className="job">
                      <img src="images/Vector.png"></img>
                    </div>
                  </div>
                </div>
                <div className="box">
                  <div className="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star-half-stroke"></i>
                  </div>
                  <div className="text">
                    <p>
                      Lorem ipsum dolor sit amet, consecte<br></br> tur
                      adipiscing elit. Ultrices blandit pelle<br></br> ntesque
                      nibh arcu elementum odio<br></br> justo. Rhoncus.
                    </p>
                  </div>
                  <div className="img-name">
                    <div className="image-text">
                      <div className="img">
                        <img src="images/Image (2).png"></img>
                      </div>
                      <div className="name">
                        <h4>Lincoln Lipshutz</h4>
                        <p>CEO / Creative IT</p>
                      </div>
                    </div>
                    <div className="job">
                      <img src="images/Vector.png"></img>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="main-content-4-boxes">
                <div className="box">
                  <div className="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star-half-stroke"></i>
                  </div>
                  <div className="text">
                    <p>
                      Lorem ipsum dolor sit amet, consecte<br></br> tur
                      adipiscing elit. Ultrices blandit pelle<br></br> ntesque
                      nibh arcu elementum odio<br></br> justo. Rhoncus.
                    </p>
                  </div>
                  <div className="img-name">
                    <div className="image-text">
                      <div className="img">
                        <img src="images/Image.png"></img>
                      </div>
                      <div className="name">
                        <h4>Phillip Levin</h4>
                        <p>CEO / Creative IT</p>
                      </div>
                    </div>
                    <div className="job">
                      <img src="images/Vector.png"></img>
                    </div>
                  </div>
                </div>

                <div className="box">
                  <div className="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star-half-stroke"></i>
                  </div>
                  <div className="text">
                    <p>
                      Lorem ipsum dolor sit amet, consecte<br></br> tur
                      adipiscing elit. Ultrices blandit pelle<br></br> ntesque
                      nibh arcu elementum odio<br></br> justo. Rhoncus.
                    </p>
                  </div>
                  <div className="img-name">
                    <div className="image-text">
                      <div className="img">
                        <img src="images/Image (3).png"></img>
                      </div>
                      <div className="name">
                        <h4>Craig Siphron</h4>
                        <p>CEO / Creative IT</p>
                      </div>
                    </div>
                    <div className="job">
                      <img src="images/Vector.png"></img>
                    </div>
                  </div>
                </div>
                <div className="box">
                  <div className="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star-half-stroke"></i>
                  </div>
                  <div className="text">
                    <p>
                      Lorem ipsum dolor sit amet, consecte<br></br> tur
                      adipiscing elit. Ultrices blandit pelle<br></br> ntesque
                      nibh arcu elementum odio<br></br> justo. Rhoncus.
                    </p>
                  </div>
                  <div className="img-name">
                    <div className="image-text">
                      <div className="img">
                        <img src="images/Image (2).png"></img>
                      </div>
                      <div className="name">
                        <h4>Lincoln Lipshutz</h4>
                        <p>CEO / Creative IT</p>
                      </div>
                    </div>
                    <div className="job">
                      <img src="images/Vector.png"></img>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
      <div className="main-content-5">
        <div className="statistics">
          <div className="text">
            <div className="text-1">
              <h3>
                Our Capabilities
                <span>
                  <hr></hr>
                </span>
              </h3>
            </div>
            <div className="text-2">
              <h1>
                Forward Thinking Team Of<br></br>
                Designers & Developers
              </h1>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus
                ut nisi,<br></br> amet rhoncus volutpat neque. Ipsum in aliquam
                eget vitae purus felis<br></br> eget massa felis. Eu mattis in
                malesuada facilisi proin vel.
              </p>
            </div>
            <div className="boxes">
              <div className="box">
                <h2>80%</h2>
                <p>
                  Softwer<br></br> Development
                </p>
              </div>
              <div className="box">
                <h2>90%</h2>
                <p>Graphic Design</p>
              </div>
              <div className="box">
                <h2>85%</h2>
                <p>Game Design</p>
              </div>
              <div className="box">
                <h2>100%</h2>
                <p>Web Development</p>
              </div>
            </div>
          </div>
          <div className="img">
            <img src="images/Frame 21.png"></img>
          </div>
        </div>
        <div className="working-people">
          <div className="working-agensy-boxes">
            <div className="box">
              <img src="images/man.png"></img>
              <h2>120</h2>
              <h4>Top Experts</h4>
            </div>
            <div className="box">
              <img src="images/target.png"></img>
              <h2>500</h2>
              <h4>Strategies</h4>
            </div>
            <div className="box">
              <img src="images/analysis.png"></img>
              <h2>347</h2>
              <h4>Great Results</h4>
            </div>
            <div className="box">
              <img src="images/data-analytics.png"></img>
              <h2>120</h2>
              <h4>Hight Rankings</h4>
            </div>
          </div>
        </div>
      </div>
      <div className="main-content-6">
        <div className="text-1">
          <h3>
            <span>
              <hr></hr>
            </span>
            Our Blog
            <span>
              <hr></hr>
            </span>
          </h3>
        </div>
        <div className="text-2">
          <h1>Every Singel Update From Here</h1>
        </div>
        <div className="boxes">
          <div className="box">
            <img src="images/img.png"></img>
            <h3>
              35 Stellar Graphic Design Blogs to<br></br> Keep YouEducated and
              Inspired
            </h3>
            <h6>
              <i class="fa-solid fa-alarm-clock"></i> January 25, 2021{" "}
              <i class="fa-solid fa-user"></i> Cristofer Westervelt{" "}
              <i class="fa-solid fa-comment-dots"></i> 10 Comment
            </h6>
            <p>
              Lorem ipsum dolor sit amet, consectetur<br></br> adipiscing elit.
              Eget nunc, sed sed sed. Sit<br></br> integer at dui at non ipsum
              tellus ac. Est.
            </p>
            <button>Read More</button>
          </div>
          <div className="box">
            <img src="images/img (2).png"></img>
            <h3>
              Ridiculously powerful 2021 iPad<br></br> Pro may drop this month
            </h3>
            <h6>
              <i class="fa-solid fa-alarm-clock"></i> January 25, 2021{" "}
              <i class="fa-solid fa-user"></i> Cristofer Westervelt{" "}
              <i class="fa-solid fa-comment-dots"></i> 10 Comment
            </h6>
            <p>
              Lorem ipsum dolor sit amet, consectetur<br></br> adipiscing elit.
              Eget nunc, sed sed sed. Sit<br></br> integer at dui at non ipsum
              tellus ac. Est.
            </p>
            <button>Read More</button>
          </div>
          <div className="box">
            <img src="images/img (3).png"></img>
            <h3>
              Memphis Design: the defining<br></br> look of the 1980s
            </h3>
            <h6>
              <i class="fa-solid fa-alarm-clock"></i> January 25, 2021{" "}
              <i class="fa-solid fa-user"></i> Cristofer Westervelt{" "}
              <i class="fa-solid fa-comment-dots"></i> 10 Comment
            </h6>
            <p>
              Lorem ipsum dolor sit amet, consectetur<br></br> adipiscing elit.
              Eget nunc, sed sed sed. Sit<br></br> integer at dui at non ipsum
              tellus ac. Est.
            </p>
            <button>Read More</button>
          </div>
        </div>
      </div>
      <div className="main-content-7">
        <div className="form">
          <div className="text">
            <h3>
              Subscribe Newsletter
              <span>
                <hr></hr>
              </span>
            </h3>
            <h1>Lets Stay In Touch</h1>
          </div>
          <form>
            <input type="email" placeholder="Enter your email"></input>
            <button>Subscribe Now</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Main;
