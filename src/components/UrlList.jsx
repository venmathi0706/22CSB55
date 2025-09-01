import React from 'react';
import UrlItem from './UrlItem';

const UrlList = ({ urls }) => {
    return (
        <div className="url-list">
            <h2>Shortened URLs</h2>
            {urls.length === 0 ? (
                <p>No URLs shortened yet.</p>
            ) : (
                <ul>
                    {urls.map((url, index) => (
                        <UrlItem key={index} originalUrl={url.original} shortenedUrl={url.shortened} />
                    ))}
                </ul>
            )}
        </div>
    );
};

export default UrlList;