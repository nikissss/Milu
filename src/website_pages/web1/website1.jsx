import './website1.css';

export default function Website1() {
    return (
        <>
            <nav className='navbar'>
                <div className='left-nav'>
                    <img src={require('../../assets/M.png')}></img>
                    <button>HOME</button>
                    <button>PAGES</button>
                    <button>PORTFOLIO</button>
                    <button>SHOP</button>
                    <button>BLOG</button>
                    <button>ELEMENTS</button>
                </div>
                <div className='right-nav'>
                    <button className='bluebutton'>Start Now</button>
                    <img className='hamburg' src={require('../../assets/hamburg.png')} />
                </div>
            </nav>
            <section>
                <div className='text'>
                    <p>We Build Mobile App<br></br><span>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                        Sed ipsa necessitatibus inventore fugit possimus ipsam accusamus, quas totam harum reprehenderit?
                        Eligendi sint maxime numquam aut atque excepturi perspiciatis ipsa doloribus.</span></p>
                    <div>
                        <button className='bluebutton'>LEARN MORE</button>
                        <button className='yellowbutton'>CONTACT US</button>
                    </div>
                </div>
            </section>
        </>
    );
}