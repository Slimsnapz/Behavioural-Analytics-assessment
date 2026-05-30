function initAnalytics() {
    if (typeof amplitude !== 'undefined') {
        amplitude.init('164c2d63f173d8b2dadba13e21990db3', {
            defaultTracking: {
                pageViews: true,
                sessions: true
            }
        });
        console.log("Amplitude initialized successfully.");
    }
}

window.addEventListener('load', initAnalytics);

document.getElementById('btn-sign-up')?.addEventListener('click', () => {
    if (typeof amplitude !== 'undefined') {
        amplitude.track('CTA Clicked', {
            'CTA Type': 'Sign Up',
            'Button Location': 'Hero Section'
        });
        console.log('Event Tracked: Sign Up');
    }
});

document.getElementById('btn-request-demo')?.addEventListener('click', () => {
    if (typeof amplitude !== 'undefined') {
        amplitude.track('CTA Clicked', {
            'CTA Type': 'Request Demo',
            'Button Location': 'Hero Section'
        });
        console.log('Event Tracked: Request Demo');
    }
});