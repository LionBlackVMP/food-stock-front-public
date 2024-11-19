import {Button, Card} from '@gravity-ui/uikit';
import {FC} from 'react';
import styles from './NoStock.module.scss';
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
    return (
        <Card style={style} theme="normal" size="l">
            <div className={styles.itemName}>Название продукта</div>
            <div className={styles.itemStock}> 5 шт.</div>
            <div className={styles.checkAuction}>
                <Button width="max" view="outlined-action" size="m">
                    у соседей
                </Button>
            </div>
        </Card>
    );
};
