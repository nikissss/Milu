import './website1.css';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faXTwitter, faInstagram } from "@fortawesome/free-brands-svg-icons";

export default function Website1() {
    return (
        <>
            <nav className='navbar web1-nav'>
                <div className='left-nav'>
                    <img src={require('../../assets/M.png')}></img>
                    {/* <button>HOME</button> */}
                    <div className="relative group">
                        <button className="font-semibold transition">
                            HOME
                        </button>
                        <div className="absolute left-0 mt-2 w-40 bg-white rounded-xl shadow-lg border 
                        opacity-0 scale-95 invisible
                        group-hover:opacity-100 group-hover:scale-100 group-hover:visible
                        transition duration-200">
                            <a href="#section1" className="block px-4 py-2 hover:bg-gray-100">MAIN HOME</a>
                            <a href="#section2" className="block px-4 py-2 hover:bg-gray-100">HOME II</a>
                            <a href="#section3" className="block px-4 py-2 hover:bg-gray-100">HOME III</a>
                            <a href="#section1" className="block px-4 py-2 hover:bg-gray-100">HOME BLOCKS</a>
                            <a href="#section2" className="block px-4 py-2 hover:bg-gray-100">AGENCY</a>
                            <a href="#section3" className="block px-4 py-2 hover:bg-gray-100">APP PRESENTATION</a>
                            <a href="#section3" className="block px-4 py-2 hover:bg-gray-100">INTERACTIVE PAGES</a>
                            <a href="#section3" className="block px-4 py-2 hover:bg-gray-100">ONE-PAGE</a>
                            <a href="#section1" className="block px-4 py-2 hover:bg-gray-100">COMING SOON</a>
                            <a href="#section2" className="block px-4 py-2 hover:bg-gray-100">LANDING</a>
                        </div>
                    </div>
                    {/* <button>PAGES</button> */}
                    <div className="relative group">
                        <button className="font-semibold transition">
                            PAGES
                        </button>
                        <div className="absolute left-0 mt-2 w-40 bg-white rounded-xl shadow-lg border 
                        opacity-0 scale-95 invisible
                        group-hover:opacity-100 group-hover:scale-100 group-hover:visible
                        transition duration-200">
                            <a href="#section1" className="block px-4 py-2 hover:bg-gray-100">ABOUT US</a>
                            <a href="#section2" className="block px-4 py-2 hover:bg-gray-100">ABOUT ME</a>
                            <a href="#section3" className="block px-4 py-2 hover:bg-gray-100">OUR TEAM</a>
                            <a href="#section1" className="block px-4 py-2 hover:bg-gray-100">OUR SERVICES</a>
                            <a href="#section2" className="block px-4 py-2 hover:bg-gray-100">PRICING PLANS</a>
                            <a href="#section3" className="block px-4 py-2 hover:bg-gray-100">CONTACT US</a>
                            <a href="#section1" className="block px-4 py-2 hover:bg-gray-100">FAQ</a>
                            <a href="#section2" className="block px-4 py-2 hover:bg-gray-100">OUR CLIENTS</a>
                            <a href="#section3" className="block px-4 py-2 hover:bg-gray-100">COMING SOON</a>
                            <a href="#section1" className="block px-4 py-2 hover:bg-gray-100">MAINTENANCE</a>
                            <a href="#section2" className="block px-4 py-2 hover:bg-gray-100">CUSTOM 404</a>
                        </div>
                    </div>
                    {/* <button>PORTFOLIO</button> */}
                    <div className="relative group">
                        <button className="font-semibold transition">
                            PORTFOLIO
                        </button>
                        <div className="absolute left-0 mt-2 w-40 bg-white rounded-xl shadow-lg border 
                        opacity-0 scale-95 invisible
                        group-hover:opacity-100 group-hover:scale-100 group-hover:visible
                        transition duration-200">
                            <a href="#section1" className="block px-4 py-2 hover:bg-gray-100">PORTFOLIO TYPES</a>
                            <a href="#section2" className="block px-4 py-2 hover:bg-gray-100">PORTFOLIO LAYOUTS</a>
                            <a href="#section3" className="block px-4 py-2 hover:bg-gray-100">SINGLE WORKS</a>
                        </div>
                    </div>
                    {/* <button>SHOP</button> */}
                    <div className="relative group">
                        <button className="font-semibold transition">
                            SHOP
                        </button>
                        <div className="absolute left-0 mt-2 w-40 bg-white rounded-xl shadow-lg border 
                        opacity-0 scale-95 invisible
                        group-hover:opacity-100 group-hover:scale-100 group-hover:visible
                        transition duration-200">
                            <a href="#section1" className="block px-4 py-2 hover:bg-gray-100">LAYOUTS</a>
                            <a href="#section2" className="block px-4 py-2 hover:bg-gray-100">GRID</a>
                            <a href="#section3" className="block px-4 py-2 hover:bg-gray-100">SINGLE PRODUCT</a>
                            <a href="#section3" className="block px-4 py-2 hover:bg-gray-100">PAGES</a>
                        </div>
                    </div>
                    {/* <button>BLOG</button> */}
                    <div className="relative group">
                        <button className="font-semibold transition">
                            BLOG
                        </button>
                        <div className="absolute left-0 mt-2 w-40 bg-white rounded-xl shadow-lg border 
                        opacity-0 scale-95 invisible
                        group-hover:opacity-100 group-hover:scale-100 group-hover:visible
                        transition duration-200">
                            <a href="#section1" className="block px-4 py-2 hover:bg-gray-100">STANDARD</a>
                            <a href="#section2" className="block px-4 py-2 hover:bg-gray-100">GRID</a>
                            <a href="#section3" className="block px-4 py-2 hover:bg-gray-100">POST FORMATS</a>
                        </div>
                    </div>
                    {/* <button>ELEMENTS</button> */}
                    <div className="relative group">
                        <button className="font-semibold transition">
                            ELEMENTS
                        </button>
                    </div>
                </div>
                <div className='right-nav'>
                    <button className='bluebutton'>Start Now</button>
                    <img className='hamburg' src={require('../../assets/hamburg.png')} />
                </div>
            </nav>
            <div className='home'>
                <div className='text-home'>
                    <p style={{ fontSize: 70, textAlign: 'left', fontWeight: 'bold' }}>We Build<br></br> Mobile App</p><span className='text-xl'>Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Sed ipsa necessitatibus inventore fugit possimus ipsam accusamus.</span>
                    <div className='flex pt-10 gap-5'>
                        <button className='home-bluebutton'>LEARN MORE</button>
                        <button className='home-yellowbutton'>CONTACT US</button>
                    </div>
                </div>
                <div className='image-home'>
                    <img src={require('../../assets/website1.png')} />
                </div>
            </div>
            <svg
                className="absolute bottom-0 w-full"
                viewBox="0 0 1440 320"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    fill="rgb(255, 255, 255)"
                    d="M0,288L48,293.3C96,299,192,309,288,282.7C384,256,480,192,576,165.3C672,139,768,149,864,165.3C960,181,1056,203,1152,186.7C1248,171,1344,117,1392,90.7L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                ></path>
            </svg>
            <div class="fixed right-1 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-50 pointer-events-auto">
                <img src={require('../../assets/cart.png')} class="w-12 h-12 block cursor-pointer" />
                <img src={require('../../assets/share.png')} class="w-12 h-12 block cursor-pointer" />
            </div>


            {/* PAGE 2 */}
            <div className="home-cards">
                <div className='home-card'>
                    <img src={require('../../assets/home-1.png')} alt="home-Card 1" className="home-card-image" />
                    <p style={{ fontSize: 22, fontWeight: 'bold' }}>Creative Ideas</p>
                    <p>Duis vel nibh at velit scelerisque suscipit. Curabitur ligula sapien, tincidunt non, euismod vitae, posuere imperdiet, leo.</p>
                </div>
                <div className='home-card'>
                    <img src={require('../../assets/home-2.png')} alt="home-Card 2" className="home-card-image" />
                    <p style={{ fontSize: 22, fontWeight: 'bold' }}>Innovative Tools</p>
                    <p>Duis vel nibh at velit scelerisque suscipit. Curabitur ligula sapien, tincidunt non, euismod vitae, posuere imperdiet, leo.</p>
                </div>
                <div className='home-card'>
                    <img src={require('../../assets/home-3.png')} alt="home-Card 4" className="home-card-image" />
                    <p style={{ fontSize: 22, fontWeight: 'bold' }}>Performance Optimized</p>
                    <p>Duis vel nibh at velit scelerisque suscipit. Curabitur ligula sapien, tincidunt non, euismod vitae, posuere imperdiet, leo.</p>
                </div>
                <div className='home-card'>
                    <img src={require('../../assets/home-4.png')} alt="home-Card 3" className="home-card-image" />
                    <p style={{ fontSize: 22, fontWeight: 'bold' }}>Goal Achievement</p>
                    <p>Duis vel nibh at velit scelerisque suscipit. Curabitur ligula sapien, tincidunt non, euismod vitae, posuere imperdiet, leo.</p>
                </div>

            </div>

            {/* PAGE 3 */}
            <div className='home3'>
                <div className='text-home3'>
                    <p style={{ fontSize: 40, textAlign: 'left', fontWeight: 'bold' }}>App Development</p><span className='text-xl'>Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Sed ipsa necessitatibus inventore fugit possimus ipsam accusamus.</span>
                    <div className='flex pt-10 gap-5'>
                        <button className='home-bluebutton'>LEARN MORE</button>
                    </div>
                </div>
                <div className='image-home3'>
                    <img src={require('../../assets/website1-2.png')} />
                </div>
            </div>

            {/*PAGE 4 */}
            <div className='home3 mt-10'>
                <div className='image-home3'>
                    <img src={require('../../assets/website1-3.png')} />
                </div>
                <div className='text-home3'>
                    <p style={{ fontSize: 30, textAlign: 'left', fontWeight: 'bold' }}>E-Commerce Plan</p><span className='text-xl'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</span>
                    <div className='flex pt-10 gap-5'>
                        <button className='home-bluebutton'>LEARN MORE</button>
                    </div>
                </div>
            </div>

            {/* PAGE 5 */}
            <div className='home3 mt-10'>
                <div className='text-home3'>
                    <p style={{ fontSize: 30, textAlign: 'left', fontWeight: 'bold' }}>What We Do</p><span className='text-xl'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt<br></br> ut labore et dolore magna aliqua.</span>
                    <div className='flex pt-10 gap-5'>
                        <button className='home-bluebutton'>READ MORE</button>
                    </div>
                </div>
                <div className="home-card5">
                    <div className='card-home5'>
                        <img src={require('../../assets/database.png')} alt="Card 1" className="card-image" />
                        <p>Data Analysis</p>
                        <p>Praesent nonummy mi in odio. Mauris sollicitudin fermentum libero.</p>
                    </div>
                    <div className='card-home5'>
                        <img src={require('../../assets/heart.png')} alt="Card 2" className="card-image" />
                        <p>Engaging Content</p>
                        <p>Praesent nonummy mi in odio. Mauris sollicitudin fermentum libero.</p>
                    </div>
                    <div className='card-home5'>
                        <img src={require('../../assets/piechart.png')} alt="Card 4" className="card-image" />
                        <p>Web Expertise</p>
                        <p>Praesent nonummy mi in odio. Mauris sollicitudin fermentum libero.</p>
                    </div>
                    <div className='card-home5'>
                        <img src={require('../../assets/mobile.webp')} alt="Card 3" className="card-image" />
                        <p>App Development</p>
                        <p>Praesent nonummy mi in odio. Mauris sollicitudin fermentum libero.</p>
                    </div>
                </div>
            </div>

            {/* Page 6 */}
            <div>
                <img src={require('../../assets/home-5.png')} style={{ width: '100%', paddingTop: 50, paddingBottom: 50 }} />
            </div>

            {/* Page 7 */}
            <div className='home6 flex'>
                <div className='text-home6'>
                    <h1>Innovative Mobile UI</h1>
                    <p>Development 90%</p>
                    <div className="progress-bar">
                        <div className="progress-fill" style={{ width: '90%' }}></div>
                    </div>
                    <p>Design 80%</p>
                    <div className="progress-bar">
                        <div className="progress-fill" style={{ width: '80%' }}></div>
                    </div>
                    <p>Marketing 70%</p>
                    <div className="progress-bar">
                        <div className="progress-fill" style={{ width: '70%' }}></div>
                    </div>
                </div>
                <div className='flex gap-0 p-0 m-0 image-home6'>
                    <img src={require('../../assets/home-7.png')} style={{ width: '30%' }} />
                    <img src={require('../../assets/home-6.png')} style={{ width: '40%' }} />
                    <img src={require('../../assets/home-8.png')} style={{ width: '30%' }} />
                </div>
            </div>

            {/* Page 8 */}
            <div className='flex flex-wrap justify-center gap-5 card-container-home8'>
                <div className='card-home8'>
                    <img src={require('../../assets/home-9.png')} style={{ width: '100%' }} />
                    <p className='text-[20px] text-left font-bold pl-3'>Hello World</p>
                    <p className='text-left pl-3'>April 29,2019</p>
                    <p className='text-left pl-3'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                    <h4 className='pl-3'>Read More</h4>
                </div>
                <div className='card-home8'>
                    <img src={require('../../assets/home-10.png')} style={{ width: '100%' }} />
                    <p className='text-[20px] text-left font-bold pl-3'>The Blue Night</p>
                    <p className='text-left pl-3'>May 2,2019</p>
                    <p className='text-left pl-3'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                    <h4 className='pl-3'>Read More</h4>
                </div>
                <div className='card-home8'>
                    <img src={require('../../assets/home-11.png')} style={{ width: '100%' }} />
                    <p className='text-[20px] text-left font-bold pl-3'>Image</p>
                    <p className='text-left pl-3'>May 3,2019 </p>
                    <p className='text-left pl-3'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                    <h4 className='pl-3'>Read More</h4>
                </div>
            </div>

            {/* Page 9 */}
            <div>
                <img src={require('../../assets/home-12.png')} style={{ width: '100%', paddingTop: 50, paddingBottom: 50 }} />
            </div>

            {/* Page 10 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 p-20 pt-0">

                {/* left side ko sabai */}
                <div>
                    <h1 className="text-4xl font-bold text-gray-900 text-left">
                        What Set Us Apart
                    </h1>

                    <p className="text-gray-600 mt-6 leading-relaxed text-left">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                        sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
                        nisi ut aliquip ex ea commodo consequat.
                    </p>

                    <div className='flex justify-between'>
                        <div className="mt-10">
                            <h2 className="text-xl font-semibold text-gray-800">Address</h2>
                            <p className="mt-2 text-gray-600">
                                78 Ohio Dr.<br />
                                Patchogue, NY 11772
                            </p>
                        </div>

                        <div className="mt-10">
                            <h2 className="text-xl font-semibold text-gray-800">Working Hours</h2>
                            <p className="mt-2 text-gray-600">Monday to Friday: 9AM – 8PM</p>
                            <p className="text-gray-600">Week-End: 10AM – 5PM</p>
                        </div>
                    </div>

                    <div className='flex justify-between'>
                        <div className="mt-10">
                            <h2 className="text-xl font-semibold text-gray-800">Contact</h2>
                            <p className="mt-2 text-gray-600">email@milu.COM</p>
                            <p className="text-gray-600">+88 (0) 101 0000 000</p>
                        </div>
                        <div className="mt-10">
                            <h2 className="text-xl font-semibold text-gray-800">Socials</h2>
                            <div className="flex space-x-6 text-2xl mt-3 text-gray-800">
                                <FontAwesomeIcon icon={faFacebookF} />
                                <FontAwesomeIcon icon={faXTwitter} />
                                <FontAwesomeIcon icon={faInstagram} />
                            </div>
                        </div>
                    </div>
                </div>
                {/* right ko form */}
                <div>
                    <h1 className="text-4xl font-bold text-gray-900">Get In Touch</h1>

                    <div className="mt-10 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <input
                                type="text"
                                placeholder="Your Name"
                                className="border rounded-full py-3 px-5 w-full focus:outline-none"
                            />
                            <input
                                type="email"
                                placeholder="Your Email"
                                className="border rounded-full py-3 px-5 w-full focus:outline-none"
                            />
                        </div>

                        <input
                            type="text"
                            placeholder="Subject"
                            className="border rounded-full py-3 px-5 w-full focus:outline-none"
                        />

                        <textarea
                            rows="7"
                            placeholder="Message"
                            className="border rounded-3xl py-3 px-5 w-full focus:outline-none"
                        ></textarea>

                        <button className="bg-indigo-600 text-white font-semibold py-3 px-10 rounded-full hover:bg-indigo-700 transition">
                            SEND
                        </button>
                    </div>
                </div>
            </div>

            {/* <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 1440 320"
            >
                <path fill="#061b22"
                    fill-opacity="1"
                    d="M0,64L34.3,74.7C68.6,85,137,107,206,112C274.3,117,343,107,411,96C480,85,549,75,617,101.3C685.7,128,754,192,823,192C891.4,192,960,128,1029,133.3C1097.1,139,1166,213,1234,250.7C1302.9,288,1371,288,1406,288L1440,288L1440,320L1405.7,320C1371.4,320,1303,320,1234,320C1165.7,320,1097,320,1029,320C960,320,891,320,823,320C754.3,320,686,320,617,320C548.6,320,480,320,411,320C342.9,320,274,320,206,320C137.1,320,69,320,34,320L0,320Z">
                </path>
            </svg> */}
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 1440 320"
            >
                <path
                    fill="#061b22"
                    fill-opacity="1"
                    d="M0,64L34.3,101.3C68.6,139,137,213,206,229.3C274.3,245,343,203,411,197.3C480,192,549,224,617,224C685.7,224,754,192,823,197.3C891.4,203,960,245,1029,261.3C1097.1,277,1166,267,1234,256C1302.9,245,1371,235,1406,229.3L1440,224L1440,320L1405.7,320C1371.4,320,1303,320,1234,320C1165.7,320,1097,320,1029,320C960,320,891,320,823,320C754.3,320,686,320,617,320C548.6,320,480,320,411,320C342.9,320,274,320,206,320C137.1,320,69,320,34,320L0,320Z"
                >
                </path>
            </svg>

            {/* Page 11 */}
            <footer className="bg-[#061b22] text-white px-6 md:px-20 py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

                    <div>
                        <h1 className="text-3xl font-bold mb-4 text-white text-left">Milu</h1>
                        <p className="text-gray-300 leading-7 text-left">
                            Lorem ipsum dolor sit amet, consectetur
                            adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                            dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                            exercitation.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-semibold mb-4 text-white text-left">QuickLinks</h2>
                        <ul className="space-y-3 text-gray-300">
                            <li>About Us</li>
                            <li>FAQ</li>
                            <li>Blog</li>
                            <li>Contact Us</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-2xl font-semibold mb-4 text-white text-left">Recent Posts</h2>
                        <ul className="space-y-3 text-gray-300">
                            <li>Hello world!</li>
                            <li>The Blue Night</li>
                            <li>Image</li>
                            <li>Hunt For High-tech</li>
                            <li>Audio</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-2xl font-semibold mb-4 text-white text-left">Download Our App</h2>
                        <p className="text-gray-300 leading-7 mb-4">
                            Available on Google Play and App Store.
                        </p>

                        <div className="space-y-4">
                            <img
                                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                                alt="Google Play"
                                className="w-40"
                            />
                            <img
                                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                                alt="App Store"
                                className="w-40"
                            />
                        </div>
                    </div>
                </div>

                <div className="text-left text-gray-400 mt-12 pt-6">
                    © Copyright WolfThemes
                </div>
            </footer>
        </>
    );
}