import React from "react";
import styled from "styled-components";
import Spinner from "./display/Spinner";
import { useLoadingValue } from "./store/loadingHook";

const LoadingArea = styled.div`
  position: fixed;
  width: 100%;
  height: 100%;
  z-index: 9999;
  background-color: ${props => props.theme.colors.darkGrey};
  opacity: 0.8;
`;

const LoadingIcon = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
`;

const LoadingView: React.FC = () => {
  const { isLoading } = useLoadingValue();
  return (
    <>
      {isLoading === false ? (
        ""
      ) : (
        <>
          <LoadingArea>
            <LoadingIcon>
              <Spinner />
              {/* <CircularProgress color="inherit" /> */}
            </LoadingIcon>
          </LoadingArea>
        </>
      )}
    </>
  );
};

export default LoadingView;
