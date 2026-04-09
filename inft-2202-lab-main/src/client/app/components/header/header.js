import tmplHeader from './header.ejs';

export default function renderHeader() {
    document.getElementById('header').innerHTML = tmplHeader();
}
