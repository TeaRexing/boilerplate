/*! vendor imports */
import $ from 'jquery';
import { initCookieConsent } from './_cookie.js';
//import GLightbox from 'glightbox';
//import 'glightbox/dist/css/glightbox.min.css';
// import Macy from 'macy';

/*!
 *  own imports
 */
//import { EventHandlers } from './_eventHandlers.ts';
// import { initSlideshow, inViewport } from './_animations.ts';

export const debug = true; //! global constant to enable the debug mode

export { $ }; //! make functions globally availabe in page 

initCookieConsent(); //! load cookie consent
