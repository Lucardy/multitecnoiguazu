import React from 'react';
import { Link } from 'react-router-dom';
import './Logo.css';

const Logo = () => {
    return (
        <div className="mt-logo-container">
            <Link to="/">
                <img src="/logorectangular.jpg" alt="Multitecno Iguazú" className="mt-logo" />
            </Link>
        </div>
    );
};

export default Logo; 