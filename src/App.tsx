import {fetchTest} from './api/test';
import {Wrapper} from './components/Wrapper';

import {Header} from './components/Wrapper/Header/Header';

const App = () => {
    fetchTest();
    return (
        <Wrapper>
            <Header />
        </Wrapper>
    );
};

export default App;
