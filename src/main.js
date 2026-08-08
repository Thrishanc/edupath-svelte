import { mount } from 'svelte'
import './app.css'
// @ts-ignore
import App from './App.svelte'
import './assets/scss/tailwind.scss'

const app = mount(App, {
  target: document.getElementById('app'),
})

export default app
