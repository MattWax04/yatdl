import React, { useState } from "react";
import NoteList from "./NoteList";
import StatusFilterDropdown from "./StatusFilterDropdown";
import InstructionsModal from "./InstructionsPopup";
import { FilterValue } from "../types/Note";
import { Button, Toolbar, Window, WindowContent, WindowHeader } from "react95";

const MainWindow: React.FC = () => {

  // Sets filter state based on StatusFilterDropdown
  const [filter, setFilter] = useState<FilterValue>("all");

  return (
    <>
      <Window className='window'>
        <WindowHeader className='window-title'>
          <span>yatdl.exe</span>
          <Button>
            <span className='close-icon' />
          </Button>
        </WindowHeader>
        <Toolbar>
            <InstructionsModal></InstructionsModal>
            <StatusFilterDropdown value={filter} onChange={setFilter}/>
        </Toolbar>
        <WindowContent>
            <h1 className="title">Yet Another To Do List</h1>
            <NoteList filterStatus={filter} />
        </WindowContent>
      </Window>
    </>
  );
}

export default MainWindow;