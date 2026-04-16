import React from 'react';
import {
  AppBar,
  Button,
  Toolbar
} from 'react95';
import ChangeBackground from './ChangeBackground';

const HomeBar: React.FC = () => {
  return (
    <div className="homebar">
      <AppBar>
        <Toolbar style={{ justifyContent: 'space-between' }}>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <Button style={{ fontWeight: 'bold' }}> Home </Button>

            <ChangeBackground />

          </div>

        </Toolbar>
      </AppBar>
    </div>
  );
}

export default HomeBar;
