import { hero } from '../components.mjs';

export default [
{
  file: '404.html', section: '', title: 'Page not found', desc: 'This page could not be found. Browse the projects or return to the Jaeger Stratton home page.',
  body: `${hero('Error 404', 'Signal <span class="gradient">lost.</span>', "That page doesn't exist or has moved.", `<div class="actions"><a class="btn primary" href="/">Back home</a><a class="btn secondary" href="/projects/">Projects</a></div>`)}`,
},
];
