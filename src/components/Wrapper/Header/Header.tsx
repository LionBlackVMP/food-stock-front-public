import {FC, useRef, useState} from 'react';
import {Dots9, House, Moon, Sun} from '@gravity-ui/icons';
import {Card, Container} from '@gravity-ui/uikit';

import './Header.scss';

import {AsideHeader, MenuItem} from '@gravity-ui/navigation';
import {Link, Outlet} from 'react-router-dom';
import {HeaderContent} from './HeaderContent';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '@/redux/store';
import {toggleTheme} from '@/redux/slices/wrapperSlice';

enum Panel {
    Components = 'components',
}

interface HeaderProps {
    multipleTooltip?: boolean;
    initialCompact?: boolean;
}

export const Header: FC<HeaderProps> = ({multipleTooltip = false, initialCompact = false}) => {
    const ref = useRef<HTMLDivElement>(null);
    const [visiblePanel, setVisiblePanel] = useState<Panel>();
    const [compact, setCompact] = useState(initialCompact);
    const [menuItems, setMenuItems] = useState<MenuItem[]>([
        {
            id: 'components',
            title: 'Подразделения',
            icon: Dots9,
            current: visiblePanel === Panel.Components,
            onItemClick: () => {
                setVisiblePanel((prevPanel) =>
                    prevPanel === Panel.Components ? undefined : Panel.Components,
                );
            },
        },
    ]);
    const dispatch = useDispatch();
    const theme = useSelector((state: RootState) => state.wrapper.theme);
    const isDark = theme === 'dark';
    const {data} = useSelector((state: RootState) => state.units);

    const getTheme = (count: number) => {
        if (count === 0) return 'success';
        if (count > 0 && count <= 10) return 'warning';
        if (count > 10) return 'danger';
        return;
    };

    const style = {
        height: '35px',
        display: 'flex',
        alignItems: 'center',
        padding: '10px',
        border: '1px solid rgba(54, 54, 54, 0.4)',

        borderRadius: 0,
    };

    const linkStyle = {
        textDecoration: 'none',
        color: 'inherit',
    };

    const descriptionStyle = {
        display: 'flex',
        justifyContent: 'space-between',
        width: '100%',
    };

    const handleCardClick = () => {
        setVisiblePanel(undefined); // Закрываем панель после выбора элемента
    };

    const subheaderItems = [
        {
            id: 'theme-toggle', // Уникальный идентификатор
            title: 'Сменить тему', // Название элемента
            icon: isDark ? Sun : Moon, // Иконка (в зависимости от темы)
            current: false, // Флаг для того, чтобы показывать текущий элемент (здесь можно оставить false, если это не требуется)
            onItemClick: () => dispatch(toggleTheme()), // Действие при клике
        },
    ];

    return (
        <div className="aside-header-showcase">
            {visiblePanel === Panel.Components && <div className="dark-overlay" />}
            <AsideHeader
                ref={ref}
                logo={{
                    icon: House,
                    text: 'Flow Control',
                    href: '/',
                }}
                renderContent={() => (
                    <>
                        <header className="header">
                            <HeaderContent />
                        </header>
                        <main className="container">
                            <Container>
                                <Outlet />
                            </Container>
                        </main>
                    </>
                )}
                subheaderItems={subheaderItems}
                headerDecoration
                onMenuItemsChanged={setMenuItems}
                menuItems={menuItems}
                compact={compact}
                multipleTooltip={multipleTooltip}
                panelItems={[
                    {
                        id: 'components',
                        content: (
                            <div className="components-panel">
                                <h4 style={{marginLeft: '10px'}}>Список подразделений</h4>
                                {data.map((el) => (
                                    <Link
                                        to={`/unit/${el.id}`}
                                        style={linkStyle}
                                        key={el.id}
                                        onClick={handleCardClick}
                                    >
                                        <Card
                                            style={style}
                                            view="filled"
                                            theme={getTheme(+el.stops_count)}
                                            size="l"
                                        >
                                            <div style={descriptionStyle}>
                                                <div>{el.name}</div>
                                                <div>В стопе: {el.stops_count}</div>
                                            </div>
                                        </Card>
                                    </Link>
                                ))}
                            </div>
                        ),
                        visible: visiblePanel === Panel.Components,
                    },
                ]}
                onClosePanel={() => setVisiblePanel(undefined)}
                onChangeCompact={(v) => setCompact(v)}
            />
        </div>
    );
};
