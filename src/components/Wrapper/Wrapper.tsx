import React from 'react';
import {Button, Icon, Theme, ThemeProvider} from '@gravity-ui/uikit';
import {Moon, Sun} from '@gravity-ui/icons';
import {useDispatch, useSelector} from 'react-redux';
import {toggleTheme} from '../../redux/slices/wrapperSlice';
import {RootState} from '../../redux/store';
import styles from './Wrapper.module.scss';
import '../../styles/styles.css';

export type WrapperProps = {
    children: React.ReactNode;
};

export const Wrapper: React.FC<WrapperProps> = ({children}) => {
    const dispatch = useDispatch();
    const theme = useSelector((state: RootState) => state.wrapper.theme);
    const isDark = theme === 'dark';

    return (
        <ThemeProvider theme={theme as Theme}>
            <div className={styles.wrapper}>
                <Button
                    className={styles.button}
                    size="l"
                    view="outlined"
                    onClick={() => dispatch(toggleTheme())}
                >
                    <Icon data={isDark ? Sun : Moon} />
                </Button>

                <div className={styles.main}>{children}</div>
            </div>
        </ThemeProvider>
    );
};
