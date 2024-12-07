import {FC} from 'react';
import {Col, Container, Row} from '@gravity-ui/uikit';
import {Navigate, Outlet} from 'react-router-dom';
import {RootState} from '@/redux/store';
import {useSelector} from 'react-redux';

export const Auth: FC = () => {
    const isAuthenticated = useSelector((state: RootState) => state.auth.isLoggedIn);

    // Если пользователь уже авторизован, редиректим на главную страницу
    if (isAuthenticated) return <Navigate to="/" />;

    const rowStyle: React.CSSProperties = {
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
