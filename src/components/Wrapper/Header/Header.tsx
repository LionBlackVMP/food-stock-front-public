import {FC, useRef, useState} from 'react';
import {Gear, Ghost} from '@gravity-ui/icons';
import {Container, ToasterProvider} from '@gravity-ui/uikit';

import './Header.scss';

import {AsideHeader, MenuItem} from '@gravity-ui/navigation';
import {Outlet} from 'react-router-dom';

enum Panel {
    Components = 'components',
}

interface HeaderProps {
    multipleTooltip?: boolean;
    initialCompact?: boolean;
}

export const Header: FC<HeaderProps> = ({multipleTooltip = false, initialCompact = true}) => {
    const ref = useRef<HTMLDivElement>(null);
    const [visiblePanel, setVisiblePanel] = useState<Panel>();
    const [compact, setCompact] = useState(initialCompact);
    const [menuItems, setMenuItems] = useState<MenuItem[]>([
        {
            id: 'components',
            title: 'Components',
            icon: Gear,
            current: visiblePanel === Panel.Components,
            onItemClick: () => {
                setVisiblePanel((prevPanel) =>
                    prevPanel === Panel.Components ? undefined : Panel.Components,
                );
            },
        },
    ]);

    return (
        <div className="aside-header-showcase">
            <AsideHeader
                ref={ref}
                logo={{
                    icon: Ghost,
                    text: 'Food stock',
                    href: '/',
                }}
                renderContent={() => (
                    <ToasterProvider>
                        <div className="header"></div>
                        <main>
                            <Container>
                                <Outlet />
                            </Container>
                        </main>
                    </ToasterProvider>
                )}
                headerDecoration
                onMenuItemsChanged={setMenuItems}
                menuItems={menuItems}
                compact={compact}
                multipleTooltip={multipleTooltip}
                panelItems={[
                    {
                        id: 'components',
                        content: <div className="components-panel">Components</div>,
                        visible: visiblePanel === Panel.Components,
                    },
                ]}
                onClosePanel={() => setVisiblePanel(undefined)}
                onChangeCompact={(v) => setCompact(v)}
            />
        </div>
    );
};
