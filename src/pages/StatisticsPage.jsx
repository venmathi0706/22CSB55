import React from 'react';

const StatisticsPage = () => {
    // Sample statistics data
    const statistics = {
        totalUrls: 100,
        totalClicks: 250,
        uniqueVisitors: 75,
    };

    return (
        <div className="statistics-page">
            <h1>URL Shortener Statistics</h1>
            <div className="statistics">
                <p>Total URLs Shortened: {statistics.totalUrls}</p>
                <p>Total Clicks: {statistics.totalClicks}</p>
                <p>Unique Visitors: {statistics.uniqueVisitors}</p>
            </div>
        </div>
    );
};

export default StatisticsPage;