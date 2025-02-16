import { Button, Card } from "@gravity-ui/uikit";
import { FC } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styles from "./Stock.module.scss";
import {
  CloseProduct,
  EndedProduct,
} from "../../../../../redux/slices/unitSlice";
import {
  setCloseProducts,
  setEndedProducts,
  useAppDispatch,
} from "@/hooks/hooks";
import { setSearchQuery } from "@/redux/slices/commonTables/neighborSearchSlice";

interface StockProps {
  products: (CloseProduct | EndedProduct)[];
  isEnded: boolean;
}

const style = {
  display: "flex",
  minHeight: "65px",
  margin: "5px",
  alignItems: "center",
  padding: "0 10px",
  borderRadius: "10px",
};

export const Stock: FC<StockProps> = ({ products, isEnded }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { id } = useParams();

  const findProduct = (value: string) => {
    dispatch(setSearchQuery(value));
    navigate(`/unit/${id}/neighborsearch`);
  };

  const setTheme = (el: CloseProduct | EndedProduct) => {
    if ("days_before_end" in el) {
      if (el.days_before_end < 2) {
        return "danger";
      } else if (el.days_before_end >= 2) {
        return "warning";
      }
    } else {
      return "danger";
    }
    return "normal";
  };

  const renderNeighbourSearch = (productName: string) => (
    // <div className={styles.checkAuction}>
    <Button
      width="max"
      view="normal"
      size="m"
      onClick={() => findProduct(productName)}
    >
      У соседей
    </Button>
    // </div>
  );

  return (
    <>
      {products.map((el, index) => {
        const isType1EndedProduct =
          "type" in el && el.type === 1 && "end_time" in el;

        return (
          <Card
            key={index}
            style={style}
            view="filled"
            theme={setTheme(el)}
            size="l"
          >
            <div className={styles.itemName}>{el.name}</div>
            {isEnded && (
              <div className={styles.itemName}>
                {(el as EndedProduct).reason}
              </div>
            )}
            <div className={styles.itemStock}>
              {isEnded
                ? setEndedProducts((el as EndedProduct).end_time)
                : setCloseProducts(
                    Number((el as CloseProduct).days_before_end),
                  )}
            </div>
            <div className={styles.checkAuction}>
              {!isType1EndedProduct && renderNeighbourSearch(el.name)}{" "}
            </div>
          </Card>
        );
      })}
    </>
  );
};
