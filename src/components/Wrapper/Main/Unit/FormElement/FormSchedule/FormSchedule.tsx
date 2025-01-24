/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";
import {
  Button,
  Col,
  Row,
  Select,
  Table,
  withTableSelection,
} from "@gravity-ui/uikit";
import styles from "./FormSchedule.module.scss";
import { AppDispatch, RootState } from "@/redux/store";
import { useDispatch, useSelector } from "react-redux";
import {
  setIncomeSchedule,
  setModalStatus,
  setSchedule,
} from "@/redux/slices/unitSettingsSlice";

const MyTable = withTableSelection(Table);

interface FormScheduleProps {
  onClose: () => void;
}

const hourOptions = Array.from({ length: 24 }, (_, index) => {
  const hour = String(index).padStart(2, "0");
  return { value: `${hour}:00`, content: `${hour}:00` };
});

const initialData = [
  {
    id: "0",
    day: "Понедельник",
    start_time: "",
    end_time: "",
    selected: false,
  },
  { id: "1", day: "Вторник", start_time: "", end_time: "", selected: false },
  { id: "2", day: "Среда", start_time: "", end_time: "", selected: false },
  { id: "3", day: "Четверг", start_time: "", end_time: "", selected: false },
  { id: "4", day: "Пятница", start_time: "", end_time: "", selected: false },
  { id: "5", day: "Суббота", start_time: "", end_time: "", selected: false },
  {
    id: "6",
    day: "Воскресенье",
    start_time: "",
    end_time: "",
    selected: false,
  },
];

export const FormSchedule: React.FC<FormScheduleProps> = ({ onClose }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { supplier } = useSelector((state: RootState) => state.settings);

  const [scheduleData, setScheduleData] = useState(initialData);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const incomeSchedule = supplier.income_schedule;
  // Предзаполняем данные из income_schedule
  useEffect(() => {
    if (incomeSchedule?.length) {
      setScheduleData((prevData) =>
        prevData.map((row) => {
          const found = incomeSchedule.find((item) => item.id === row.id);
          return found
            ? {
                ...row,
                start_time: found.start_time,
                end_time: found.end_time,
                selected: true,
              }
            : row;
        }),
      );
      setSelectedIds(incomeSchedule.map((item) => item.id));
    }
  }, [incomeSchedule]);

  // Обновление времени (универсальная функция)
  const updateTime = (
    field: "start_time" | "end_time",
    value: string,
    rowId: string,
  ) => {
    setScheduleData((prevData) =>
      prevData.map((row) =>
        row.id === rowId ? { ...row, [field]: value } : row,
      ),
    );
  };

  const handleSave = () => {
    const selectedRows = scheduleData
      .filter((row) => selectedIds.includes(row.id))
      .map(({ id, start_time, end_time }) => ({ id, start_time, end_time }));

    dispatch(setIncomeSchedule(selectedRows));
    dispatch(setSchedule(true));
    dispatch(setModalStatus(false));
  };

  const handleSelectionChange = (ids: string[]) => {
    setSelectedIds(ids);
    setScheduleData((prevData) =>
      prevData.map((row) =>
        ids.includes(row.id)
          ? { ...row, selected: true }
          : { ...row, selected: false, start_time: "", end_time: "" },
      ),
    );
  };

  const columns = [
    { id: "day", name: "День недели" },
    {
      id: "timePeriod",
      name: "Временной период",
      template: (row: any) => (
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Select
            width={100}
            options={hourOptions}
            onUpdate={(e) => updateTime("start_time", e[0], row.id)}
            disabled={!row.selected}
            value={row?.start_time ? [row.start_time] : []}
          />
          <Select
            width={100}
            options={hourOptions}
            onUpdate={(e) => updateTime("end_time", e[0], row.id)}
            disabled={!row.selected}
            value={row?.end_time ? [row.end_time] : []}
          />
        </div>
      ),
    },
  ];

  return (
    <div className={styles.select}>
      <Row space="2">
        <Col s="12">
          <div className={[styles.content, styles.header].join(" ")}>
            Настройка расписания
          </div>
        </Col>
        <Col s="12">
          <MyTable
            width="max"
            className={styles.content}
            data={scheduleData}
            columns={columns}
            getRowDescriptor={(item) => ({
              id: item.id,
              selected: item.selected,
            })}
            selectedIds={selectedIds}
            onSelectionChange={handleSelectionChange}
          />
        </Col>
        <Col s="12">
          <div className={styles.buttons}>
            <Button onClick={handleSave} view="outlined-success" size="xl">
              Сохранить
            </Button>
            <Button onClick={onClose} view="outlined-danger" size="xl">
              Закрыть
            </Button>
          </div>
        </Col>
      </Row>
    </div>
  );
};
