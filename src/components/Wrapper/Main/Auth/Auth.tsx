import {FC} from 'react';
import {Col, Container, Row} from '@gravity-ui/uikit';
import {Outlet} from 'react-router-dom';

export const Auth: FC = () => {
    const rowStyle: React.CSSProperties = {
        // display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '80vh',
    };

    return (
        <Container maxWidth="s">
            <Row style={rowStyle} space="2">
                <Col />
                <Col s="11">
                    <Outlet />
                </Col>
                <Col />
            </Row>
        </Container>
    );
};
