import React from 'react';
import HomeBar from './components/HomeBar';
import MainWindow from './components/MainWindow';
import { ThemeProvider } from 'styled-components';
import { GlobalStyles } from './theme/GlobalStyles';
import { original } from './theme/theme';

const App: React.FC = () => {

  return (
    <ThemeProvider theme={original}>
      <GlobalStyles />
      <div className="App">
          <HomeBar></HomeBar>
          <MainWindow></MainWindow>
      </div>
    </ThemeProvider>
  );
};


export default App;