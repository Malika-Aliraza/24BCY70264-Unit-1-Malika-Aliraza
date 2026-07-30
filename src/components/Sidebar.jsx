import React from "react";


const Sidebar = ({
  role,
  activeTab,
  setActiveTab
}) => {


  const menu = [

    {
      id:"dashboard",
      label:"🏠 Dashboard"
    },

    {
      id:"drafts",
      label:"📝 Drafts"
    },

    {
      id:"scheduled",
      label:"📅 Scheduled"
    },

    {
      id:"published",
      label:"🚀 Published"
    }

  ];



  return (

    <aside className="sidebar">


      <div className="sidebar-title">

        Social Pro

      </div>




      {
        menu.map(item => (

          <button

            key={item.id}

            className={
              activeTab === item.id
              ? "active-menu"
              : ""
            }

            onClick={() =>
              setActiveTab(item.id)
            }

          >

            {item.label}

          </button>

        ))
      }



      <div className="role-badge">

        {role}

      </div>


    </aside>

  );

};


export default Sidebar;
