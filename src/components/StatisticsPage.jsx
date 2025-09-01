import React from 'react';

const StatisticsPage = ({ totalUrls, totalClicks }) => {
    return (
        <div className="statistics-page">
            <h1>URL Shortener Statistics</h1>
            <div className="statistics">
                <p>Total URLs Shortened: {totalUrls}</p>
                <p>Total Clicks: {totalClicks}</p>
            </div>
        </div>
    );
};

export default StatisticsPage;