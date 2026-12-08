/**
 * Stand-in photos for the gallery demos: drawn, so the public site carries no
 * customer's pictures. Each is a 4:3 SVG with a label, as a data URI.
 */
function photo (label: string, ground: string): string {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><rect width="800" height="600" fill="${ground}"/><text x="400" y="310" font-family="sans-serif" font-size="40" fill="white" text-anchor="middle">${label}</text></svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const GALLERY_PHOTOS = [
    { src: photo("Forfra", "#12505F"), alt: "Linde H25 sett forfra, gaffelen nede" },
    { src: photo("Venstre side", "#2D2C2C"), alt: "Venstre side, med typeskiltet" },
    { src: photo("Slange", "#5B6770"), alt: "Den slitte hydraulikkslangen ved masten" },
    { src: photo("Timeteller", "#3D6B4F"), alt: "Timetelleren: 4 312 timer" }
];
