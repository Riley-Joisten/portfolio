import tmplAbout from './about.ejs';
import profileImage from '../../../images/profile.jpg';

export default async function renderAbout() {
    const data = onInit();
    const appElement = document.getElementById('app');
    if (appElement) {
        appElement.innerHTML = tmplAbout(data);
        onRender();
    } else {
        console.error('Element with id "app" not found');
    }
}

function onInit() {
    return { profileImage };
}

function onRender() {
    // Any additional DOM manipulations or event listeners can be added here.
}
