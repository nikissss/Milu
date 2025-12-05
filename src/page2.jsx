import './page2.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { nav, path } from 'framer-motion/client';
import { use, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


export default function Page2() {
    useEffect(() => {
        AOS.init({ duration: 800, once: true });
    }, []);
    const navigate = useNavigate();
    const navigateToScreen = () => {
        navigate('/website1');
    }
    return (
        <div>
            <div className="text">
                <h1>Ready-To-Use Solution<br></br>
                    For Tech Websites</h1>
                <h3>A Collection of 9 High-Quality Homepage Templates</h3>
            </div>,
            <div className="cards">
                <div data-aos='fade-up'><img onClick={navigateToScreen} src={require('./assets/card1.jpg')} alt="Card 1" className="card-image" /></div>
                <div data-aos='fade-up'><img src={require('./assets/card2.jpg')} alt="Card 2" className="card-image" /></div>
                <div data-aos='fade-up'><img src={require('./assets/card3.jpg')} alt="Card 3" className="card-image" /></div>
                <div data-aos='fade-up'><img src={require('./assets/card4.jpg')} alt="Card 4" className="card-image" /></div>
                <div data-aos='fade-up'><img src={require('./assets/card5.jpg')} alt="Card 5" className="card-image" /></div>
                <div data-aos='fade-up'><img src={require('./assets/card6.jpg')} alt="Card 6" className="card-image" /></div>
                <div data-aos='fade-up'><img src={require('./assets/card7.jpg')} alt="Card 7" className="card-image" /></div>
                <div data-aos='fade-up'><img src={require('./assets/card8.jpg')} alt="Card 8" className="card-image" /></div>
                <div data-aos='fade-up'><img src={require('./assets/card9.jpg')} alt="Card 9" className="card-image" /></div>
            </div>
        </div>
    );
}