import { FC } from "react";
import { Button, Col, Row } from "@gravity-ui/uikit";
import styles from "./Instruction.module.scss";

interface FormProps {
  onClose: () => void;
}

export const Instruction: FC<FormProps> = ({ onClose }) => {
  return (
    <div className={[styles.select, styles.container].join(" ")}>
      <Row space="2">
        <Col s="12" className={styles.header}>
          <h3>На этой странице вы можете:</h3>
        </Col>
        <Col s="12" className={styles.select}>
          1. Задать поставщиков и указать график поставок.
        </Col>
        <Col s="12" className={styles.select}>
          2. Определить, какие ревизии проводятся в пиццерии.
        </Col>
        <Col s="12" className={styles.select}>
          3. Ввести контактные данные для связи для других пиццерий(телефон,
          Telegram).
        </Col>
        <Col s="12" className={styles.header}>
          <h3>Зачем это нужно:</h3>
        </Col>
        <Col s="12" className={styles.select}>
          1. Сервис будет присылать напоминания о заказах поставок, чтобы вы
          ничего не упустили.
        </Col>
        <Col s="12" className={styles.select}>
          2. Напоминания помогут вам своевременно проводить ревизии и избегать
          ошибок.
        </Col>
        <Col s="12" className={styles.select}>
          <div className={styles.buttons}>
            <div>
              <Button onClick={onClose} view="outlined-info" size="xl">
                Все ясно!
              </Button>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
};
