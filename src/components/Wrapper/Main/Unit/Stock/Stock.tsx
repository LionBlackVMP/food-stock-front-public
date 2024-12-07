import {Button, Card} from '@gravity-ui/uikit';
import {FC} from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import styles from './Stock.module.scss';
import {CloseProduct, EndedProduct} from '../../../../../redux/slices/unitSlice';

interface StockProps {
    products: (CloseProduct | EndedProduct)[];
    isEnded: boolean;
}

const style = {
    display: 'flex',
    minHeight: '80px',
    margin: '10px',
    alignItems: 'center',
    padding: '10px',
};

export const Stock: FC<StockProps> = ({products, isEnded}) => {
    const navigate = useNavigate();
    const {id} = useParams();

    //toDO в зависимости от даты нужно будет перевести в формат "закончилось 3 дня назад"
    return (
        <>
            {products.map((el, index) => (
                <Card key={index} style={style} theme="normal" size="l">
                    <div className={styles.itemName}>{el.name}</div>
                    <div className={styles.itemStock}>
                        {isEnded
                            ? `Закончилось ${(el as EndedProduct).end_time}`
                            : `Осталось ${(el as CloseProduct).days_before_end} дней`}
                    </div>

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
            ))}
        </>
    );
};
