import { ThemeProvider, DefaultTheme } from "styled-components";
import React, { useState } from "react";
import { lightTheme } from "styles/theme";
import { GlobalStyle } from "styles/globalStyle";
import Popup from "commons/popup/PopupController";
import LoadingView from "commons/loading/LoadingView";
import Layer from "commons/layers/LayerController";
import MainRouters from "routers";
import { BrowserRouter } from "react-router-dom";
import DeletePopup from "components/popup/display/DeletePopup";
import { PageProvider } from "pages/pageCtx/PageContext";

function RootApp(): JSX.Element {
  const [theme] = useState<DefaultTheme>(lightTheme);
  console.log(`env path:`, process.env.REACT_APP_BACKEND_URL);
  return (
    <ThemeProvider theme={{ ...theme }}>
      <GlobalStyle />
      <Popup />
      <LoadingView />
      <Layer />
      <BrowserRouter>
        <PageProvider>
          <MainRouters />
        </PageProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default RootApp;
