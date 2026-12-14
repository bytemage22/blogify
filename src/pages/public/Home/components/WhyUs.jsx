import './WhyUs.css';
import { whyUs } from '../../../../data/whyUs.js';
import WhyUsCard from './WhyUsCard.jsx';

function WhyUs() {
  return (
    <section className="why-us-section">
      <div className="why-us container">
        <h1 className="why-title">Why Choose Blogify?</h1>
        <p className="why-text">Built with modern technologies and best practices to provide the best blogging <br/> experience.</p>

        <div className="why-cards-container">
          {
            whyUs.map(item => {
              return (
                <WhyUsCard item={item} key={item.id} />
              );
            })
          }
        </div>
      </div>
    </section>
  )
}

export default WhyUs