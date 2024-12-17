import {useEffect, useState} from 'react';
import {Wrapper} from './components/Wrapper';
import {Header} from './components/Wrapper/Header/Header';
import {getAuth} from './api/auth';

const App = () => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const getAuthRes = async () => {
            await getAuth();

            setIsLoading(false);
        };
        getAuthRes();
    }, []);

    if (isLoading) return <div></div>;

    return (
        <Wrapper>
            <Header />
        </Wrapper>
    );
};

export default App;
