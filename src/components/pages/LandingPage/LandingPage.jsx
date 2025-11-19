import Pikachu from '../../../assets/Pikachu.png';
import RunningPikachu from '../../../assets/walkingpokemon.gif';
import './LandingPage.css';

function LandingPage({ onStart }) {
  return (
    <div className='landing-page'>
      <div className='welcome-section'>
        <h1 className='welcome-title'>Welcome to the Pokédex!</h1>
        <p className='welcome-text'>Discover amazing Pokémon from the Kanto region</p>
        <div className="start-img-container">
          <img src={Pikachu} alt="pikachu"/>
        </div>
        <button className='start-button' onClick={onStart}>Start Pokémon App!</button>
      </div>
      <div className='running-pikachu'>
        <img src={RunningPikachu} alt="running pikachu"/>
      </div>
    </div>
  );
}

export default LandingPage;