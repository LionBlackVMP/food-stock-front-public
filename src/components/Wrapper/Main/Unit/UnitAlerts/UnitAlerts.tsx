import {Alert} from '@gravity-ui/uikit';
import {FC} from 'react';

export const UnitAlerts: FC = () => {
    const style = {
        margin: '10px',
    };
    return (
        <>
            <Alert
                layout="horizontal"
                title="Horizontal"
                theme="danger"
                message="Horizontal direction"
                style={style}
            />
            <Alert
                layout="horizontal"
                title="Horizontal"
                theme="warning"
                message="Horizontal direction"
                style={style}
            />
            <Alert
                layout="horizontal"
                title="Horizontal"
                theme="info"
                message="Horizontal direction"
                style={style}
            />
        </>
    );
};
