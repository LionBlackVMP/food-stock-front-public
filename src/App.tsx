import {useEffect, useState} from 'react';
import {Wrapper} from './components/Wrapper';
import {Header} from './components/Wrapper/Header/Header';
import {getUnits} from './api/units';

const App = () => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const getAuthRes = async () => {
            // await getAuth();
            await getUnits();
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
