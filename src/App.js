import './App.css';

function App() {
  return (
    <nav>
      <div className='navbar'>
        <img src={require('./assets/envato.png')} alt="Logo" className="w-32 mt-2 ml-4 mb-2" />
        <button className="button">Buy Now</button>
      </div>
    </nav>
  );
}

export default App;
