import React from 'react'
import Button from '@mui/material/Button'
import { RouterProvider } from "react-router-dom";
import router from "../routes/routes";

export default function App() {
  return <RouterProvider router={router} />
}
