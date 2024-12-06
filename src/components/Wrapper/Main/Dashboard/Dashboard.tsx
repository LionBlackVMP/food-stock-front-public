import {FC} from 'react';
import {Card, Col, Row} from '@gravity-ui/uikit';
import {CardInfo} from './CardInfo';
import {Link} from 'react-router-dom';
import {useSelector} from 'react-redux';
import {RootState} from '@/redux/store';

const style = {
    // minWidth: '300px',
    height: '120px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '15px',
};

const linkStyle = {
    textDecoration: 'none',
    color: 'inherit',
};

const getTheme = (count: number) => {
    if (count === 0) return 'success';
    if (count > 0 && count <= 10) return 'warning';
    if (count > 10) return 'danger';

    return;
};
export const Dashboard: FC = () => {
    const data = useSelector((state: RootState) => state.units.initialData);

    return (
        <div>
            <Row space={{s: '4', m: '4', l: '5'}}>
                {data.map((el) => (
                    <Col key={el.id} s="12" m="4" l="3">
                        <Link to={`/unit/${el.id}`} style={linkStyle}>
                            <Card style={style} theme={getTheme(+el.stops_count)} size="l">
                                <CardInfo
                                    title={el.name}
                                    description={`Кол-во позиций в стопе: ${el.stops_count}`}
                                />
                            </Card>
                        </Link>
                    </Col>
                ))}
            </Row>
        </div>
    );
};
