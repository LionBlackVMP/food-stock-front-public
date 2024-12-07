import {RootState} from '@/redux/store';
import {Col, Row} from '@gravity-ui/uikit';
import {FC} from 'react';
import {useSelector} from 'react-redux';
import {useParams} from 'react-router-dom';

export const HeaderContent: FC = () => {
    const {id} = useParams();
    const data = useSelector((state: RootState) => state.units.data);
    let unit = data.find((el) => el.id === id);
    let localUnit = null;

    if (unit) localStorage.setItem('unit', JSON.stringify({id: unit['id'], name: unit['name']}));
    else localUnit = JSON.parse(localStorage.getItem('unit') || 'null');
    if (localUnit?.id === id) unit = localUnit;

    const text: React.CSSProperties = {
        textAlign: 'center',
    };
    const style = {
        alignItems: 'center',
        flex: '1 1 auto',
    };
    return (
        <Row style={style} space="0">
            <Col s="1" />
            <Col style={text} s="3">
                {unit ? unit.name : 'Выберите подразделение'}
            </Col>
            <Col />
            <Col style={text} s="3">
                Подписка активна до 12.10.2024
            </Col>
            <Col s="1" />
        </Row>
    );
};
