import React from "react";
import { useDispatch } from "react-redux";
import { logout } from "../store/slices/authSlice";


const DashboardHeader = ({
  user,
  role,
  openCalendar
}) => {


  const dispatch = useDispatch();


  return (

    <header className="dashboard-header">


      <div>

        <h1>
          📱 Social Dashboard Pro
        </h1>


        <p>
          {role} Dashboard
        </p>

      </div>




      <div className="header-actions">


        <button

          className="calendar-btn"

          onClick={openCalendar}

        >

          📅 Calendar

        </button>



        <button

          className="logout-btn"

          onClick={() =>
            dispatch(logout())
          }

        >

          🚪 Logout

        </button>


      </div>


    </header>

  );

};


export default DashboardHeader;
