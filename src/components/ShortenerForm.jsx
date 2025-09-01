import React, { useState } from 'react';

const ShortenerForm = ({ onSubmit }) => {
    const [url, setUrl] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateUrl(url)) {
            onSubmit(url);
            setUrl('');
            setError('');
        } else {
            setError('Please enter a valid URL.');
        }
    };

    const validateUrl = (url) => {
        const regex = /^(ftp|http|https):\/\/[^ "]+$/;
        return regex.test(url);
    };

    return (
        <div className="shortener-form">
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Enter URL to shorten"
                    required
                />
                <button type="submit">Shorten</button>
            </form>
            {error && <p className="error">{error}</p>}
        </div>
    );
};

export default ShortenerForm;