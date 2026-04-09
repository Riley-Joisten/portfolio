import tmplFooter from './footer.ejs';

export default function renderFooter() {
    document.getElementById('footer').innerHTML = tmplFooter();
}
