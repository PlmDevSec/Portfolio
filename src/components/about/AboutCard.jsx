import { NavLink } from 'react-router';
import './AboutCard.css';

const Card = ({ title, description, imageUrl, to, priority = false }) => {
    return (
        <NavLink to={to} className="about-card">
            <img
                src={imageUrl}
                alt={title}
                loading={priority ? 'eager' : 'lazy'}
                fetchPriority={priority ? 'high' : undefined}
                decoding={priority ? 'sync' : 'async'}
            />
            <div className="about-card-content">
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
        </NavLink>
    );
};

export default Card;
