import {Button, Card} from '@gravity-ui/uikit';
import {FC} from 'react';
import styles from './Stock.module.scss';
import {useNavigate, useParams} from 'react-router-dom';

const style = {
    display: 'flex',
    minHeight: '80px',
    margin: '10px',
    alignItems: 'center',
    padding: '10px',
};

export const Stock: FC = () => {
    const navigate = useNavigate();
    const {id} = useParams();

    return (
        <Card style={style} theme="normal" size="l">
            <div className={styles.itemName}>Название продукта</div>
            <div className={styles.itemStock}> 5 шт.</div>
            <div className={styles.checkAuction}>
                <Button
                    width="max"
                    view="outlined-action"
                    size="m"
                    onClick={() => navigate(`/unit/${id}/neighborsearch`)}
                >
                    у соседей
                </Button>
            </div>
        </Card>
    );
};
