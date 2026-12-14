import './styles/Date.css';
import CalendarIcon from '../assets/images/calendar-icon.svg';

function Date() {
  return (
    <div className="date">
      <img src={CalendarIcon} />
      <span>Nov 20, 2025</span>
    </div>
  )
}

export default Date