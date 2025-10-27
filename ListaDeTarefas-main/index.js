import { registerRootComponent } from 'expo';

import App from './App';

// registra o app principal pra rodar no expo
// isso faz o app funcionar tanto no expo go quanto em build native
registerRootComponent(App);
