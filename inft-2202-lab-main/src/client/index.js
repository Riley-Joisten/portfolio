import $ from 'jquery';
window.$ = window.jQuery = $;
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './scss/style.scss';

import Navigo from 'navigo';

import renderHeader from './app/components/header/header.js';
import renderFooter from './app/components/footer/footer.js';
import renderHome from './app/pages/home/home.js';
import renderAbout from './app/pages/about/about.js';
import renderContact from './app/pages/contact/contact.js';
import renderListProducts from './app/pages/list-product/list-product.js';
import renderCreateProduct from './app/pages/create-product/create-product.js';

console.log('index.js loaded');

export const router = new Navigo('/', { hash: true });

function renderContent(renderFunction) {
    console.log('Rendering content with function:', renderFunction.name);
    const appElement = document.getElementById('app');
    if (appElement) {
        renderFunction();
    } else {
        console.error('Element with id "app" not found');
        const newAppElement = document.createElement('div');
        newAppElement.id = 'app';
        document.body.appendChild(newAppElement);
        renderFunction();
    }
}

function updateURL(params) {
    const url = new URL(window.location.href);
    const hash = url.hash.split('?')[0];  // Get the route part of the hash
    const searchParams = new URLSearchParams(url.hash.split('?')[1] || '');
    
    Object.keys(params).forEach(key => {
        if (params[key] !== null && params[key] !== undefined) {
            searchParams.set(key, params[key]);
        } else {
            searchParams.delete(key);
        }
    });

    const newHash = searchParams.toString() ? `${hash}?${searchParams.toString()}` : hash;
    window.history.replaceState({}, '', `${url.pathname}${newHash}`);
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM fully loaded and parsed');
    console.log('app element:', document.getElementById('app'));

    renderHeader();
    renderFooter();

    router
        .on({
            '/': () => {
                console.log('Home route hit');
                updateURL({ page: null, perPage: null });
                renderContent(renderHome);
            },
            '/about': () => {
                console.log('About route hit');
                updateURL({ page: null, perPage: null });
                renderContent(renderAbout);
            },
            '/contact': () => {
                console.log('Contact route hit');
                updateURL({ page: null, perPage: null });
                renderContent(renderContact);
            },
            '/list-animals': () => {
                console.log('List animals route hit');
                renderContent(renderListProducts);
            },
            '/create-animal': () => {
                console.log('Create animal route hit');
                updateURL({ page: null, perPage: null });
                renderContent(() => renderCreateProduct());
            },
            '/edit-animal/:id': (match) => {
                console.log('Edit animal route hit');
                updateURL({ page: null, perPage: null });
                const id = match.data.id;
                renderContent(() => renderCreateProduct(id));
            }
        })
        .resolve();

    console.log('Router initialized and resolved');
});

window.addEventListener('error', function(event) {
    console.error('Global error caught:', event.error);
});
