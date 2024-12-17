import React from 'react';
import {Theme, ThemeProvider} from '@gravity-ui/uikit';
import {useSelector} from 'react-redux';
import {RootState} from '../../redux/store';
import styles from './Wrapper.module.scss';
import '../../styles/styles.css';

export type WrapperProps = {
    children: React.ReactNode;
};

export const Wrapper: React.FC<WrapperProps> = ({children}) => {
    const theme = useSelector((state: RootState) => state.wrapper.theme);
    return (
        <ThemeProvider theme={theme as Theme}>
            <div className={styles.wrapper}>
                <div className={styles.main}>{children}</div>
            </div>
        </ThemeProvider>
    );
};
