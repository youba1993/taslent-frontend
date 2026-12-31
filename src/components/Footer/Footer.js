import React from 'react';
import { Link } from 'react-router-dom';
import { socialMediaLinks } from '../../data/navLinks';
import "./footer.css";
const Footer = () => {
  return (
    <footer className='footer'>
        <div className='top'> 
            <div>
                <h1>ⵜⴰⵙⵍⴻⵏⵜ</h1>
            </div>
            <div>
                <a href={socialMediaLinks[0].url} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                    <i className='fa-brands fa-facebook-square'></i>
                </a>
            </div>
        </div>
        <div className='bottom'> 
            <div>
                <h4>Village</h4>
                <Link to='/village#presentation-section'>Présentation</Link>
                <Link to='/village#reglement-general'>règlement général</Link>
                <Link to='/village#famille-village'>Familles</Link>
               
            </div>

            <div>
                <h4>Vie Locale</h4>
                <Link to='/vielocale#Assemblees'>Assemblées</Link>
                <Link to='/vielocale#Projetsv'>Projets</Link>
                <Link to='/vielocale#Traditionsv'>Traditions</Link>
            </div>

            <div>
                <h4>Actualités</h4>
                <Link to='/acctualite'>Magazine</Link>
                <Link to='/acctualite'>Culture & Environnement</Link>
                <Link to='/acctualite'>Sports</Link>
            </div>

            <div>
                <h4>Autres</h4>
                <Link to='/clubs'>Clubs</Link>
                <Link to='/contact'>Contacts</Link>
                <Link to='/term'>Conditions d'utilisation</Link>
                <Link to='/privacy'>Politique de confidentialité</Link>
            </div>
        </div>
    </footer>
  )
}

export default Footer