import { mount } from 'svelte'
import './app.css'
import App from './App.svelte'
import { gsap } from 'gsap'
import './app.css';


const app = mount(App, {
  target: document.getElementById('app'),
})

export default app
