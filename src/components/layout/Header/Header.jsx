
import NewPokeLogo1 from '../../../assets/NewPokeLogo1.svg'
import './Header.css'

const Header = () => {
    return(
        <header>
        <div className='header-container-wrapper'>
            <div className="header-container">
                <div className='logo-img-container'>
                    <img src={NewPokeLogo1} alt="Pokeball" />
                </div>
                <div>
                    <h1>Pokémon Gen.1</h1>
                </div>
            </div>
        </div>
        <div className='color-box'></div>
        </header>
    )
}

export default Header