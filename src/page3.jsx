import './page3.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { use, useEffect } from 'react';

export default function Page3() {
    return (
        useEffect(() => {
            AOS.init({ duration: 800, once: true });
        }, []),
        <div>
            <div className="text">
                <h1>Premium Features</h1>
                <h3>All You Need to Create a Pro Website</h3>
            </div>
            <div className='grid-container'>
                <div className='cards1' data-aos='fade-up'>
                    <img src={require('./assets/page3-1.png')} alt="page3- 1" className="card-image" />
                    <h2>WPBakery Page Builder</h2>
                    <h5>Includes a full version of the best drag and drop page builder.</h5>
                </div>
                <div className='cards1' data-aos='fade-up'>
                    <img src={require('./assets/page3-2.png')} alt="page3- 2" className="card-image" />
                    <h2>Slider Revolution</h2>
                    <h5>Comes with the best premium slider plugin.</h5>

                </div>
                <div className='cards1' data-aos='fade-up'>
                    <img src={require('./assets/page3-3.png')} alt="page3- 3" className="card-image" />
                    <h2>Demo Graphics Inlcuded</h2>
                    <h5>All that you see in the demo is included and free to use into your website.</h5>
                </div>
                <div className='cards1' data-aos='fade-up'>
                    <img src={require('./assets/page3-4.png')} alt="page3- 4" className="card-image" />
                    <h2>1-Click Demo Import</h2>
                    <h5>Import the whole demo using our one-click demo import feature.</h5>
                </div>
                <div className='cards1' data-aos='fade-up'>
                    <img src={require('./assets/page3-5.png')} alt="page3- 5" className="card-image" />
                    <h2>WooCommerce</h2>
                    <h5>Optimized for WooCommerce, the best and most secure E-Commerce plugin.</h5>
                </div>
                <div className='cards1' data-aos='fade-up'>
                    <img src={require('./assets/page3-6.png')} alt="page3- 6" className="card-image" />
                    <h2>Portfolio</h2>
                    <h5>Showcase your work using our Portfolio custom post type.</h5>
                </div>
                <div className='cards1' data-aos='fade-up'>
                    <img src={require('./assets/page3-7.png')} alt="page3- 7" className="card-image" />
                    <h2>Blog</h2>
                    <h5>The blog offers many layout and design options.</h5>
                </div>
                <div className='cards1' data-aos='fade-up'>
                    <img src={require('./assets/page3-8.png')} alt="page3- 8" className="card-image" />
                    <h2>Fully Customizable</h2>
                    <h5>Use the customizer to change the overall appearance of your website.</h5>
                </div>

            </div>
        </div>
    );
}