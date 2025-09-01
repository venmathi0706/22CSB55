import React from 'react';
import { useParams, useHistory } from 'react-router-dom';

const RedirectHandler = () => {
    const { shortUrl } = useParams();
    const history = useHistory();

    // Simulated URL mapping (in a real app, this would come from a database)
    const urlMapping = {
        'abc123': 'https://www.example.com',
        'xyz789': 'https://www.anotherexample.com',
    };

    const originalUrl = urlMapping[shortUrl];

    React.useEffect(() => {
        if (originalUrl) {
            window.location.href = originalUrl;
        } else {
            history.push('/'); // Redirect to home if URL not found
        }
    }, [originalUrl, history]);

    return null; // No UI to render, just a redirect
};

export default RedirectHandler;