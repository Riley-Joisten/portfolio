import tmplHome from './home.ejs';

import clothsImage from '../../../images/cloths.jpg';
import techImage from '../../../images/tech.jpg';
import toolImage from '../../../images/tool.jpg';

export default async function renderHome() {
    const data = onInit();
    const appElement = document.getElementById('app');
    if (appElement) {
        appElement.innerHTML = tmplHome(data);
        onRender();
    } else {
        console.error('Element with id "app" not found');
    }
}

function onInit() {
    const carouselItems = [
        {
            image: clothsImage,
            alt: 'Clothes',
            title: 'Wide Variety of Clothes',
            description: 'Explore our latest clothing collection.'
        },
        {
            image: techImage,
            alt: 'Tech',
            title: 'Advanced Technology',
            description: 'Discover the newest tech gadgets.'
        },
        {
            image: toolImage,
            alt: 'Tools',
            title: 'High-Quality Tools',
            description: 'We offer a wide variety of tools for your needs.'
        }
    ];

    return { carouselItems };
}

function onRender() {
    if (typeof $ !== 'undefined' && $.fn.carousel) {
        $('#productCarousel').carousel({
            interval: 3000,
            wrap: true
        });
    } else {
        console.warn('jQuery or Bootstrap carousel plugin not available');
    }
}
