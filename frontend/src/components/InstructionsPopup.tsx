import React from 'react';
import Popup from 'reactjs-popup';
import {
  Button,
  Window,
  WindowContent,
  WindowHeader
} from 'react95';

const InstructionsModal: React.FC = () => {
  return (
    <Popup
      open={true}
      trigger={<Button variant='menu' size='sm'> Help </Button>}
      modal
      nested
      overlayStyle={{ background: "rgba(0,0,0,0.6)" }}
      contentStyle={{ padding: 0, border: "none" }}
    >
      {(close: () => void) => (
        <Window resizable className='window' style={{width: '25vw', height: '25vh'}}>

          <WindowHeader className='window-title'>
            <span>instructions.exe</span>
            <Button onClick={close}>
              <span className='close-icon' />
            </Button>
          </WindowHeader>
          <WindowContent>
            <p>
              Type in your note into the text box, then press "Add Note" to place it into your list!
            </p>
          </WindowContent>
        </Window>
      )}
    </Popup>
  )
}

export default InstructionsModal;
