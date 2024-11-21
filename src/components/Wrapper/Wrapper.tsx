import React from 'react';
import {Button, Icon, Theme, ThemeProvider} from '@gravity-ui/uikit';
import {Moon, Sun} from '@gravity-ui/icons';
import styles from './Wrapper.module.scss';
import '../../styles/styles.css';

const DARK = 'dark';
const LIGHT = 'light';
const DEFAULT_THEME = DARK;

export type WrapperProps = {
    children: React.ReactNode;
};

export const Wrapper: React.FC<WrapperProps> = ({children}) => {
    const [theme, setTheme] = React.useState<Theme>(DEFAULT_THEME);
    const isDark = theme === DARK;

    return (
        <ThemeProvider theme={theme}>
            <div className={styles.wrapper}>
                <Button
                    className={styles.button}
                    size="l"
                    view="outlined"
                    onClick={() => setTheme(isDark ? LIGHT : DARK)}
                >
                    <Icon data={isDark ? Sun : Moon} />
                </Button>

                <div className={styles.main}>{children}</div>
            </div>
        </ThemeProvider>
    );
};
