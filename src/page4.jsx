import './page4.css';
import { motion } from 'framer-motion';

export default function Page4() {
  return (
    <div className="page4">
      <div className='main4'>
        <h1 style={{ fontSize: "40px", textAlign: 'left' }}>Fully Responsive </h1>
        <h2 style={{ fontSize: "20px", textAlign: 'left' }}>Fits Any Kind of Screen! Milu is designed to look stunning on all types of devices<br></br> from small phones to wide desktop computers.</h2>
        <button className='btn4'>Start Now</button>
      </div>
      <div className='images relative w-full h-[700px] bg-cover bg-center p-0 m-0' style={{ backgroundImage: `url(${require('./assets/bg.png')})` }}>
        {/*tablet */}
        <motion.img
          src={require('./assets/device1.png')}
          initial={{
            opacity: 1,
            x: 30,
            y: -120,
            scale: 1
          }}
          animate={{
            opacity: 1,
            x: [30, 30],
            y: [-120, -100, -120],
            scale: 1
          }}
          transition={{
            duration: 20, repeat: Infinity,
            repeatType: "mirror", ease: "easeOut"
          }}
          className="absolute z-20 w-[520px] drop-shadow-2xl"
        />

        {/* mobile */}
        <motion.img
          src={require('./assets/device2.png')}
          initial={{
            opacity: 1,
            x: 130, y: -150,
            rotate: 2,
            scale: 1.2
          }}
          animate={{
            opacity: 1,
            x: [130, 130],
            y: [-150, -120, -150],
            rotate: 2,
            scale: 1.2
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatType: "mirror", ease: "easeOut"
          }}
          className="absolute z-30 w-[260px] drop-shadow-xl"
        />

        {/* pen */}
        <motion.img
          src={require('./assets/pen.png')}
          initial={{
            opacity: 1,
            x: 260, y: 30,
            scale: 1.5
          }}
          animate={{
            opacity: 1,
            x: [260, 260],
            y: [30, 50, 30],
            scale: 1.5
          }}
          transition={{
            duration: 10, repeat: Infinity,
            repeatType: "mirror", ease: "easeOut"
          }}
          className="absolute z-40 w-[160px] drop-shadow-lg"
        />
      </div>
    </div>
  )

}