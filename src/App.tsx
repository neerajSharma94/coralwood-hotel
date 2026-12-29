import { lazy } from "react";
import { Route, Routes } from "react-router";
import { Layout } from "./components/Layout";

// Each page is its own chunk, so the first visit downloads only what it needs.
const HomePage = lazy(() => import("./pages/HomePage"));
const RoomsPage = lazy(() => import("./pages/RoomsPage"));
const RoomDetailPage = lazy(() => import("./pages/RoomDetailPage"));
const SavedPage = lazy(() => import("./pages/SavedPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

export function AppRoutes() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="rooms" element={<RoomsPage />} />
                <Route path="rooms/:slug" element={<RoomDetailPage />} />
                <Route path="saved" element={<SavedPage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
}
