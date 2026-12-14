import './Hero.css';
import HeroImage from '../../../../assets/images/hero-illustration.png';
import ButtonArrow from '../../../../assets/images/right-arrow.svg';
import { Link } from 'react-router';

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero container">
        <div className="hero-left">
          <h1>Create, Read</h1>
          <h1 className="inspire">Inspire</h1>

          <p>Discover stories written by amazing people. Share <br /> your knowledge and inspire others with your unique perspective.</p>

          <div className="button-container">
              <Link to="/posts" className="link">
                <button className="explore-button">
                  Explore Posts
                  <img src={ButtonArrow} alt="->" />
                </button>
              </Link>
            <button className="get-started-button">Get Started</button>
          </div>

        </div>

        <img src={HeroImage} />
      </div>
    </section>
  )
}

export default Hero