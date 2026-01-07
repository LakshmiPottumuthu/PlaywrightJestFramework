'use client';

import React from 'react';

export default function ErrorPage() {
    return (
        <div
            style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                background: '#f8d7da',
                width: '100%',
                color: '#721c24',
            }}
        >
            <h1>Oops! Something went wrong.</h1>
            <p>Please try refreshing the page or come back later.</p>
        </div>
    );
}
