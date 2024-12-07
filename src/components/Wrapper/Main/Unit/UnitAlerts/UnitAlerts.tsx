import {FC} from 'react';
import {Alert} from '@gravity-ui/uikit';
import {AlertType} from '../../../../../redux/slices/unitSlice';

export const UnitAlerts: FC<{alerts: AlertType[]}> = ({alerts}) => {
    const style = {
        margin: '10px',
    };

    return (
        <>
            {alerts.map((el, index) => (
                <Alert
                    key={index}
                    layout="horizontal"
                    title={el.header}
                    theme="danger" // Вы можете добавить логику для определения темы
                    message={el.text}
                    style={style}
                />
            ))}
        </>
    );
};
