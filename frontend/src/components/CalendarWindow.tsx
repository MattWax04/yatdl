import React from 'react';
import { DatePicker__UNSTABLE as DatePicker } from 'react95';

interface CalendarWindowProps {
  noteId: number;
  initialDate: Date | null;
  onAccept: (chosenYMD: string, noteId: number) => void;
  onClose: () => void;
}

const toYMD = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const CalendarWindow: React.FC<CalendarWindowProps> = ({
  noteId,
  initialDate,
  onAccept,
  onClose,
}) => {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0, 0, 0, 0.3)", // 👈 dim background
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      onClick={onClose} // click outside closes
    >
      <div onClick={(e) => e.stopPropagation()}>
        <DatePicker
          date={initialDate ? toYMD(initialDate) : undefined}
          onAccept={(chosenYMD) => onAccept(chosenYMD, noteId)}
          onCancel={onClose}
        />
      </div>
    </div>
  );
};

export default CalendarWindow;