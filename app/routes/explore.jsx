// app/routes/explore.jsx

import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import styles from "../styles/landing-page.css?url";

import {
  selectAuthBootstrapping,
  selectAuthUser,
} from "../features/auth/authSlice";

import { verifySession } from "../features/auth/authThunk";

import GuestExploreFeedPage from "./guest/GuestExploreFeedPage";
import ExploreFeedPage from "./pages/ExploreFeedPage";

/**
 * Explore route.
 *
 * Guest users:
 * - see public explore feed
 *
 * Logged-in users:
 * - see viewer-aware explore feed
 *
 * Reuses landing-page styles so the public feed pages stay visually consistent.
 */
export function links() {
  return [{ rel: "stylesheet", href: styles }];
}

export default function ExploreRoutePage() {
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

  return guest ? <GuestExploreFeedPage /> : <ExploreFeedPage />;
}