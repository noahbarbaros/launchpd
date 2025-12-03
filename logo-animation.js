// Wait for DOM and anime.js to load
document.addEventListener('DOMContentLoaded', () => {
    if (typeof anime === 'undefined') {
        console.error('anime.js not loaded');
        return;
    }

    const logoElement = document.getElementById('logo');
    const pathElement = document.getElementById('parabola-path');
    const svgElement = logoElement.querySelector('svg');

    if (!logoElement || !pathElement) {
        console.error('Logo elements not found');
        return;
    }

    // Store original path
    const originalPath = pathElement.getAttribute('d');
    
    // Create multiple wave states for a smooth, continuous loop
    // These create a flowing, organic undulation effect
    const wavePath1 = "M1680 1985 l0 -60 -38 0 -37 0 8 -75 7 -75 -46 0 -46 0 8 -38 7 -38 -42 0 -42 0 6 -38 7 -38 -44 0 -43 0 6 -38 7 -38 -44 0 -45 0 6 -38 7 -38 -46 0 -46 0 8 -38 7 -38 -82 0 -83 0 0 -38 0 -38 -84 0 -84 0 8 -38 8 -38 -49 0 -49 0 0 -39 0 -39 46 4 46 4 -4 -41 -4 -41 39 5 39 5 0 -40 0 -40 43 7 43 6 0 -45 0 -45 268 0 268 0 0 45 0 45 78 -8 78 -7 0 40 0 41 77 -4 78 -4 4 41 4 41 36 -4 35 -5 0 45 0 45 38 -5 38 -5 0 41 0 41 39 0 39 0 -5 36 -4 37 41 -2 40 -2 0 42 0 42 36 -4 35 -4 -4 36 -4 35 42 0 41 0 -5 84 -6 84 41 -5 41 -4 -3 81 -3 82 36 -5 36 -4 4 61 4 60 -456 0 -455 0 0 -60z";
    
    const wavePath2 = "M1680 1985 l0 -65 -40 0 -39 0 6 -80 6 -80 -48 0 -48 0 7 -40 6 -40 -44 0 -44 0 5 -40 6 -40 -46 0 -45 0 5 -40 6 -40 -48 0 -48 0 7 -40 6 -40 -85 0 -85 0 0 -40 0 -40 -86 0 -86 0 7 -40 7 -40 -51 0 -51 0 0 -41 0 -41 48 3 47 3 -3 -43 -4 -43 41 4 41 4 0 -42 0 -42 45 6 45 5 0 -47 0 -46 280 0 280 0 0 46 0 47 80 -7 80 -6 0 42 0 43 79 -3 80 -3 3 43 3 43 38 -3 37 -4 0 47 0 47 40 -4 40 -4 0 43 0 43 41 0 41 0 -4 38 -3 37 43 -1 42 -1 0 44 0 44 38 -3 37 -3 -3 38 -3 37 44 0 43 0 -4 86 -5 86 43 -4 43 -3 -2 83 -2 84 38 -4 38 -3 3 63 3 62 -476 0 -475 0 0 -65z";
    
    const wavePath3 = "M1680 1985 l0 -70 -42 0 -41 0 4 -85 4 -85 -50 0 -50 0 6 -35 6 -35 -46 0 -46 0 4 -35 5 -35 -48 0 -47 0 4 -35 5 -35 -48 0 -48 0 6 -35 6 -35 -88 0 -88 0 0 -35 0 -35 -90 0 -90 0 6 -35 6 -35 -55 0 -55 0 0 -36 0 -36 52 2 52 2 -2 -44 -2 -44 45 3 45 3 0 -43 0 -43 49 4 49 4 0 -42 0 -42 292 0 292 0 0 42 0 42 84 -6 84 -5 0 43 0 44 83 -2 84 -2 2 44 2 44 34 -2 33 -3 0 42 0 42 44 -3 44 -4 0 44 0 44 45 0 45 0 -6 33 -5 32 47 -1 46 -1 0 45 0 45 42 -2 41 -3 -3 33 -3 32 48 0 47 0 -6 81 -7 81 47 -3 47 -4 -4 78 -4 79 42 -3 42 -4 5 58 5 57 -464 0 -463 0 0 -70z";

    let waveAnimation = null;

    logoElement.addEventListener('mouseenter', () => {
        if (waveAnimation) waveAnimation.pause();
        
        // Subtle opacity increase
        anime({
            targets: logoElement,
            opacity: 0.85,
            duration: 500,
            easing: 'easeOutCubic'
        });
        
        // Smooth fill transition
        anime({
            targets: pathElement,
            fill: '#999',
            duration: 600,
            easing: 'easeInOutCubic'
        });
        
        // Smooth opening transition - gently ease into the first wave state
        anime({
            targets: pathElement,
            d: [{ value: wavePath1 }],
            duration: 800,
            easing: 'easeInOutCubic',
            complete: () => {
                // Once smoothly transitioned, start the continuous loop
                waveAnimation = anime({
                    targets: pathElement,
                    d: [
                        { value: wavePath1 },
                        { value: wavePath2 },
                        { value: wavePath3 },
                        { value: wavePath2 },
                        { value: wavePath1 }
                    ],
                    duration: 5000,
                    easing: 'easeInOutSine',
                    loop: true,
                    direction: 'normal'
                });
            }
        });
    });
    
    logoElement.addEventListener('mouseleave', () => {
        if (waveAnimation) {
            waveAnimation.pause();
            waveAnimation = null;
        }
        
        anime({
            targets: logoElement,
            opacity: 0.7,
            duration: 400,
            easing: 'easeOutCubic'
        });
        
        // Smooth fill transition back
        anime({
            targets: pathElement,
            fill: '#888',
            duration: 600,
            easing: 'easeInOutCubic'
        });
        
        anime({
            targets: pathElement,
            d: [{ value: originalPath }],
            duration: 800,
            easing: 'easeInOutCubic'
        });
    });
});

