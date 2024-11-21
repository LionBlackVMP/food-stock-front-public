import React from 'react';
import ReactDOM from 'react-dom/client';
import {RouterProvider} from 'react-router-dom';
import {ToasterProvider} from '@gravity-ui/uikit';
import {Roots} from './components/Wrapper/Main/Roots';

import '@gravity-ui/uikit/styles/fonts.css';
import '@gravity-ui/uikit/styles/styles.css';
import './styles/globals.scss';
import './styles/styles.css';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
    // <React.StrictMode>
    <ToasterProvider>
        <RouterProvider router={Roots} future={{v7_startTransition: true}} />
    </ToasterProvider>,
    // </React.StrictMode>,
);
