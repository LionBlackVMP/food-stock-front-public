import {Button, Card} from '@gravity-ui/uikit';
import {FC} from 'react';
import styles from './NoStock.module.scss';
import {useNavigate} from 'react-router-dom';
export type CardInfoProps = {
    title: string;
    description: string;
};

const style = {
    display: 'flex',
    minHeight: '80px',
    margin: '10px',
    alignItems: 'center',
    padding: '10px',
};

export const NoStock: FC<CardInfoProps> = () => {
    const navigate = useNavigate();

    return (
        <Card style={style} theme="normal" size="l">
            <div className={styles.itemName}>Название продукта</div>
            <div className={styles.itemStock}> 5 шт.</div>
            <div className={styles.checkAuction}>
                <Button
                    width="max"
                    view="outlined-action"
                    size="m"
                    onClick={() => navigate('/unit/neighborsearch')}
                >
                    у соседей
                </Button>
            </div>
        </Card>
    );
};
