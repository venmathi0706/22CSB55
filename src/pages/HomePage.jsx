import React from 'react';
import ShortenerForm from '../components/ShortenerForm';
import UrlList from '../components/UrlList';

const HomePage = () => {
    return (
        <div className="home-page">
            <h1>URL Shortener</h1>
            <ShortenerForm />
            <UrlList />
        </div>
    );
};

export default HomePage;