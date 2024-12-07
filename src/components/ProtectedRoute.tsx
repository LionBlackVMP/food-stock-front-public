import {useSelector} from 'react-redux';
import {Navigate} from 'react-router-dom';
import {RootState} from '@/redux/store'; // Импорт состояния Redux

export const ProtectedRoute = ({element}: {element: JSX.Element}) => {
    const isAuthenticated = useSelector((state: RootState) => state.auth.isLoggedIn);

    if (!isAuthenticated) {
        return <Navigate to="/auth" />; // Если не авторизован, редиректим на страницу логина
    }

    return element; // Если авторизован, показываем компонент
};
