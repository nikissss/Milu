import './page6.css';

export default function Page6() {
    return (
        <div className="cards6">
            <div className='card'>
                <img src={require('./assets/person.jpg')} alt="Card 1" className="card-image" />
                <p>Envato Elite Author Powered</p>
            </div>
            <div className='card'>
                <img src={require('./assets/rocket.jpg')} alt="Card 2" className="card-image" />
                <p>SEO Optimized</p>
            </div>
            <div className='card'>
                <img src={require('./assets/round.jpg')} alt="Card 4" className="card-image" />
                <p>6 Month Support Included</p>
            </div>
            <div className='card'>
                <img src={require('./assets/trolley.jpg')} alt="Card 3" className="card-image" />
                <p>E-commerce Ready</p>
            </div>

        </div>
    )
}