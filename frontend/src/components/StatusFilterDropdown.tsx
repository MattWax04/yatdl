import React, { useState } from "react";
import { Button, MenuList, MenuListItem } from "react95";
import { FilterValue } from "../types/Note";

interface Props {
  value: FilterValue;
  onChange: (value: FilterValue) => void;
}
const StatusFilterDropdown: React.FC<Props> = ({ value, onChange }) => {
  const [open, setOpen] = useState(false);

  // Filter options
  const options: { label: string; value: FilterValue }[] = [
    { label: "All Notes", value: "all" },
    { label: "Not Started", value: 0 },
    { label: "In Progress", value: 1 },
    { label: "Done", value: 2 },
    { label: "Due Date (Soonest first)", value: "dueAsc" },
    { label: "Due Date (Latest first)", value: "dueDesc" },
  ];

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <Button variant='menu' size='sm' onClick={() => setOpen(o => !o)}>
        Filter
      </Button>

      {open && (
        <MenuList
          style={{
            position: "absolute",
            left: 0,
            top: "100%",
            zIndex: 999,
          }}
        >
          {options.map(opt => (
            <MenuListItem
              key={String(opt.value)}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);      
              }}
            >
              {opt.label}
            </MenuListItem>
          ))}
        </MenuList>
      )}
    </div>
  );
};

export default StatusFilterDropdown;
