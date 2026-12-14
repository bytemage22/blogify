function WhyUsCard({ item }) {
  const { iconLink, title, text } = item;

  return (
    <div className="why-us-card">
      <div className="why-icon">
      <img src={iconLink} alt={title} />
      </div>
      <h3 className="why-card-title">{title}</h3>
      <p className="why-card-text">{text}</p>
    </div>
  );
}

export default WhyUsCard;