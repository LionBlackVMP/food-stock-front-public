import {Button, Card} from '@gravity-ui/uikit';
import {FC} from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import styles from './Stock.module.scss';
import {CloseProduct, EndedProduct} from '../../../../../redux/slices/unitSlice';
import moment from 'moment';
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

    const setCloseProducts = (el: CloseProduct) => {
        let query = '';

        if (el.days_before_end === 0) {
            query = `Осталось меньше дня`;
        } else if (el.days_before_end === 1) {
            query = `Остался ${el.days_before_end} день`;
        } else if (el.days_before_end > 1 && el.days_before_end < 5) {
            query = `Осталось ${el.days_before_end} дня`;
        } else {
            query = `Осталось ${el.days_before_end} дней`;
        }

        return query;
    };

    const setEndedProducts = (el: EndedProduct) => {
        const endTime = moment(el.end_time, 'DD-MM-YYYY HH:mm:ss');
        const now = moment();

        const diffInHours = now.diff(endTime, 'hours');
        const diffInDays = now.diff(endTime, 'days');

        let query = '';
        // Проверяем, прошло ли не больше суток
        if (diffInHours <= 24) {
            query = `Закончилось менее суток назад`;
        }
        // Проверяем, прошло ли не больше 5 дней
        else if (diffInDays <= 5) {
            query = `Закончилось в последние 5 дней`;
        } else {
            query = `Закончилось больше 5 дней назад`;
        }

        return query;
    };

    const setTheme = (el: CloseProduct | EndedProduct) => {
        if ('days_before_end' in el) {
            if (el.days_before_end < 2) {
                return 'danger';
            } else if (el.days_before_end >= 2) {
                return 'warning';
            }
        } else {
            return 'danger';
        }
        return 'normal';
    };

    return (
        <>
            {products.map((el, index) => (
                <Card key={index} style={style} view="filled" theme={setTheme(el)} size="l">
                    <div className={styles.itemName}>{el.name}</div>
                    <div className={styles.itemStock}>
                        {isEnded
                            ? setEndedProducts(el as EndedProduct)
                            : setCloseProducts(el as CloseProduct)}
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
