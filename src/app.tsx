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

  return (
    <ThemeProvider theme={{ ...theme }}>
      <GlobalStyle />
      <BrowserRouter>
        <Popup />
        <LoadingView />
        <Layer />
        <PageProvider>
          <MainRouters />
        </PageProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default RootApp;
