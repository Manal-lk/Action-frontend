import React from 'react';
import ReactDOM from 'react-dom/client';
import {Provider} from 'react-redux';
import {ChakraProvider} from '@chakra-ui/react';
import App from './App';
import store from './services/store';
import system from './theme';
import './index.css';
import {AuthProvider} from "@/providers/auth-provider";


ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <Provider store={store}>
            <ChakraProvider value={system}>
                <AuthProvider>
                    <App/>
                </AuthProvider>
            </ChakraProvider>
        </Provider>
    </React.StrictMode>,
);
