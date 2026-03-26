const envImg = localStorage.getItem('environmentImage');
const frogImg = localStorage.getItem('frogImage');
const clothesImg = localStorage.getItem('clothingImage');

if (envImg) {
    document.getElementById('environmentImage').src = envImg;
}
if (frogImg) {
    document.getElementById('frogImage').src = frogImg;
}
if (clothesImg) {
    document.getElementById('outfitImage').src = clothesImg;
}
window.addEventListener('load', () => {
    localStorage.clear();
});