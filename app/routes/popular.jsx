// app/routes/popular.jsx

import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import styles from "../styles/landing-page.css?url";

import {
  selectAuthBootstrapping,
  selectAuthUser,
} from "../features/auth/authSlice";

import { verifySession } from "../features/auth/authThunk";
import GuestPopularFeedPage from "./guest/GuestPopularFeedPage";
import PopularFeedPage from "./pages/PopularFeedPage";


export function links() {
  return [{ rel: "stylesheet", href: styles }];
}

export default function PopularRoutePage() {
  const dispatch = useDispatch();

  const user = useSelector(selectAuthUser);
  const bootstrapping = useSelector(selectAuthBootstrapping);

  const guest = !user;

  useEffect(() => {
    void dispatch(verifySession());
  }, [dispatch]);

  if (bootstrapping) {
    return <div>Loading...</div>;
  }

  return guest ? <GuestPopularFeedPage /> : <PopularFeedPage />;
}