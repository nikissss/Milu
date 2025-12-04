import { motion } from "framer-motion";
import './animation.css';
import { useNavigate } from "react-router-dom";


export default function HomeScreen() {
    const navigate = useNavigate();
    const routeChange = () => {
        navigate("/buynow");
    }
    return (
        <>
            <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow">
                <div className='navbar'>
                    <img src={require('./assets/envato.png')} alt="Logo" className="w-32 mt-2 ml-4 mb-2" />
                    <button className="button" onClick={routeChange}>Buy Now</button>
                </div>
            </nav>,
            <nav className="fixed top-[50px] left-0 w-full z-40 second-nav">
                <div className='navbar-home'>
                    <img src={require('./assets/M.png')} alt="Logo" className="w-10 mt-2 ml-4 mb-2" />
                    <button className="blue-button">Start Now</button>
                </div>
            </nav>,

            <div className="relative w-full min-h-screen bg-white flex items-center justify-center overflow-hidden p-10 animations">
                {/* MAIN LAPTOP */}
                <motion.img
                    src={require('./assets/laptop-main.png')}
                    initial={{ opacity: 0, x: 180, scale: 1.5 }}
                    animate={{ opacity: 1, x: -180, y: -60, scale: 1.5 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className="absolute z-20 w-[520px] drop-shadow-2xl"
                />

                {/* pachadi ko page */}
                <motion.img
                    src={require('./assets/2.png')}
                    initial={{ opacity: 0, x: -340, rotate: -10, scale: 2.2 }}
                    animate={{ opacity: 1, x: -400, y: -100, rotate: 2, scale: 2.2 }}
                    transition={{ duration: 0.9, delay: 2.9, ease: "easeOut" }}
                    className="absolute z-10 w-[260px] drop-shadow-xl"
                />

                {/* tablet */}
                <motion.img
                    src={require('./assets/tablet.png')}
                    initial={{ opacity: 0, x: -400, y: 300, scale: 2.5 }}
                    animate={{ opacity: 1, x: -360, y: 220, scale: 2.5 }}
                    transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }}
                    className="absolute z-10 w-[160px] drop-shadow-lg"
                />

                {/* SMALL TOP CARD */}
                <motion.img
                    src={require('./assets/1.png')}
                    initial={{ opacity: 0, x: 250, scale: 1 }}
                    animate={{ opacity: 1, x: -30, y: -230, scale: 1 }}
                    transition={{ duration: 0.9, delay: 2.5, ease: "easeOut" }}
                    className="absolute z-30 w-[260px] drop-shadow-xl"
                />

                {/* RIGHT LAPTOP */}
                <motion.img
                    src={require('./assets/closed_laptop.png')}
                    initial={{ opacity: 0, x: 310, scale: 1.3 }}
                    animate={{ opacity: 1, x: 210, y: -150, scale: 1.3 }}
                    transition={{ duration: 0.9, delay: 1.9, ease: "easeOut" }}
                    className="absolute z-0 w-[440px] drop-shadow-xl"
                />

                {/* BOTTOM LEFT CARD */}
                <motion.img
                    src={require('./assets/4.png')}
                    initial={{ opacity: 0, y: 300, scale: 2 }}
                    animate={{ opacity: 1, y: 400, x: -200, scale: 2 }}
                    transition={{ duration: 0.9, delay: 1.1, ease: "easeOut" }}
                    className="absolute w-[380px] drop-shadow-md"
                />

                {/* BOTTOM RIGHT CARD */}
                <motion.img
                    src={require('./assets/3.png')}
                    initial={{ opacity: 0, x: 300, scale: 1.5 }}
                    animate={{ opacity: 1, x: 200, y: 170, scale: 1.5 }}
                    transition={{ duration: 0.9, delay: 1.5, ease: "easeOut" }}
                    className="absolute w-[420px] drop-shadow-md"
                />
            </div>
        </>
    );
}
