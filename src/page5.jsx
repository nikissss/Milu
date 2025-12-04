import './page5.css';
export default function Page5() {
    return (
        <div className="page5">
            <div className="text5">
                <h1 style={{ fontSize: "40px" }}>Inner Page Layouts</h1>
                <h2 style={{ fontSize: "20px" }}>Comes with a Set of Clean and Stunning Inner Page Layout.</h2>
            </div>
            <div className="cards5 " >
                <div data-aos='fade-up'><img src={require('./assets/s1.jpg')} alt="Card 1" className="card-image" /></div>
                <div data-aos='fade-up'><img src={require('./assets/s2.jpg')} alt="Card 2" className="card-image" /></div>
                <div data-aos='fade-up'><img src={require('./assets/s3.jpg')} alt="Card 3" className="card-image" /></div>
                <div data-aos='fade-up'><img src={require('./assets/s4.jpg')} alt="Card 4" className="card-image" /></div>
                <div data-aos='fade-up'><img src={require('./assets/s5.jpg')} alt="Card 5" className="card-image" /></div>
                <div data-aos='fade-up'><img src={require('./assets/s6.jpg')} alt="Card 6" className="card-image" /></div>
            </div>
            <p style={{paddingBottom: "20px"}}>and more...</p>
        </div>)
}