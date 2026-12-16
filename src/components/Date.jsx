import './styles/Date.css';
import CalendarIcon from '../assets/images/calendar-icon.svg';

function Date({ date }) {
  return (
    <div className="date">
      <img src={CalendarIcon} alt="Calendar" />
      <span>{date ? date.slice(0, 10) : 'Date unavailable'}</span>
    </div>
  );
}

export default Date;