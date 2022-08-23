import React, { Suspense, useEffect } from "react";
import { useRoutes, useNavigate } from "react-router-dom";
import Spinner from "commons/loading/display/Spinner";
import ProtectedRoute from "./ProtectedRoute";
import LoginWrapper from "./LoginWrapper";
import {
  AdminLogin,
  ContentPage,
  PpSaAdd,
  PpSaEdit,
  PpsaList,
  CustomersPage,
  CustomerAdd,
  CustomerEdit,
  LoginTestPage,
} from "pages";
import useLayout from "components/layouts/hooks/useLayout";
const MainRouters = () => {
  const navigate = useNavigate();
  const { pageName } = useLayout();

  useEffect(() => {
    if (pageName === "" || pageName === "/") {
      navigate("/content");
    }
  }, [pageName]);
  const routes = [
    {
      path: "/testLogin",
      element: (
        <Suspense fallback={<Spinner text="로딩중입니다." />}>
          <LoginTestPage />
        </Suspense>
      ),
    },
    {
      path: "/content",
      element: (
        <Suspense fallback={<Spinner text="로딩중입니다." />}>
          <ProtectedRoute>
            <ContentPage />
          </ProtectedRoute>
        </Suspense>
      ),
    },
    {
      path: "/pp/create",
      element: (
        <Suspense fallback={<Spinner text="로딩중입니다." />}>
          <ProtectedRoute>
            <PpSaAdd />
          </ProtectedRoute>
        </Suspense>
      ),
    },
    {
      path: "/pp/:id/edit",
      element: (
        <Suspense fallback={<Spinner text="로딩중입니다." />}>
          <ProtectedRoute>
            <PpSaEdit />
          </ProtectedRoute>
        </Suspense>
      ),
    },
    {
      path: "/pp",
      element: (
        <Suspense fallback={<Spinner text="로딩중입니다." />}>
          <ProtectedRoute>
            <PpsaList />
          </ProtectedRoute>
        </Suspense>
      ),
    },
    {
      path: "/customers/create",
      element: (
        <Suspense fallback={<Spinner text="로딩중입니다." />}>
          <ProtectedRoute>
            <CustomerAdd />
          </ProtectedRoute>
        </Suspense>
      ),
    },
    {
      path: "/customers/:id/edit",
      element: (
        <Suspense fallback={<Spinner text="로딩중입니다." />}>
          <ProtectedRoute>
            <CustomerEdit />
          </ProtectedRoute>
        </Suspense>
      ),
    },
    {
      path: "/customers",
      element: (
        <Suspense fallback={<Spinner text="로딩중입니다." />}>
          <ProtectedRoute>
            <CustomersPage />
          </ProtectedRoute>
        </Suspense>
      ),
    },
    {
      path: "/login",
      element: (
        <LoginWrapper>
          <AdminLogin />
        </LoginWrapper>
      ),
    },
    {
      path: "*",
      element: <div>페이지 없음</div>,
    },
  ];
  const mainRouters = useRoutes(routes);
  return (
    <Suspense fallback={<Spinner text="로딩중입니다." />}>
      {mainRouters}
    </Suspense>
  );
};

export default MainRouters;
