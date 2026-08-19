import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Header from "./Components/Header";

import Home from "./Pages/Home";
import Dashboard from "./Pages/Dashboard";
import Courses from "./Pages/Courses";
import CourseDetails from "./Pages/CourseDetails";
import Profile from "./Pages/Profile";
import NotFound from "./Pages/NotFound";

import UserProvider from "./context/UserContext";
import ThemeProvider from "./context/ThemeContext";

import "./App.css";

const initialCourses = [
  {
    id: 1,
    title: "React",
    trainer: "John",
    duration: "30 Days",
  },
  {
    id: 2,
    title: "JavaScript",
    trainer: "Sarah",
    duration: "25 Days",
  },
  {
    id: 3,
    title: "Node.js",
    trainer: "David",
    duration: "20 Days",
  },
  {
    id: 4,
    title: "Python",
    trainer: "Emma",
    duration: "35 Days",
  },
  {
    id: 5,
    title: "HTML & CSS",
    trainer: "Michael",
    duration: "15 Days",
  },
  {
    id: 6,
    title: "Java",
    trainer: "Alex",
    duration: "40 Days",
  },
];

function App() {
  const [courses, setCourses] = useState(
    initialCourses
  );

  const [enrolledCourses, setEnrolledCourses] =
    useState([]);

  return (
    <ThemeProvider>
      <UserProvider>
        <BrowserRouter>
          <div className="app">
            <Header />

            <Routes>
              <Route
                path="/"
                element={
                  <Home courses={courses} />
                }
              />

              <Route
                path="/dashboard"
                element={
                  <Dashboard
                    courses={courses}
                    enrolledCourses={enrolledCourses}
                  />
                }
              />

              <Route
                path="/courses"
                element={
                  <Courses
                    courses={courses}
                    setCourses={setCourses}
                    enrolledCourses={enrolledCourses}
                    setEnrolledCourses={
                      setEnrolledCourses
                    }
                  />
                }
              />

              <Route
                path="/course/:id"
                element={
                  <CourseDetails
                    courses={courses}
                    enrolledCourses={enrolledCourses}
                    setEnrolledCourses={
                      setEnrolledCourses
                    }
                  />
                }
              />

              <Route
                path="/profile"
                element={
                  <Profile
                    enrolledCourses={enrolledCourses}
                  />
                }
              />

              <Route
                path="*"
                element={<NotFound />}
              />
            </Routes>
          </div>
        </BrowserRouter>
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;