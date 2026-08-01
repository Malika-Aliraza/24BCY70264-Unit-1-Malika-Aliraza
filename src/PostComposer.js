import React, { useState, useEffect, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { v4 as uuidv4 } from "uuid";

import {
  setPostContent,
  togglePlatform,
  saveDraft,
  schedulePost,
  publishPost,
  setLoading,
  setError,
  deleteDraft,
  loadDraft
} from "./store/slices/postsSlice";

import {
  selectPostContent,
  selectSelectedPlatforms,
  selectDrafts,
  selectPostStats,
  selectPlatformValidation,
  selectIsLoading,
  selectPublishedPosts,
  selectScheduledPosts
} from "./store/selectors";

import { logout } from "./store/slices/authSlice";
import CalendarView from "./CalendarView";
import CalendarModal from "./components/CalendarModal";
import DashboardHeader from "./components/DashboardHeader";
import AnalyticsCards from "./components/AnalyticsCards";
import DraftSection from "./components/DraftSection";
import ScheduledSection from "./components/ScheduledSection";
import Sidebar from "./components/Sidebar";
import PublishedSection from "./components/PublishedSection";

import "./PostComposer.css";


// ===============================
// Platform Configuration
// ===============================

const PLATFORMS = {

  twitter: {
    name: "Twitter",
    icon: "𝕏",
    color: "#000000"
  },

  facebook: {
    name: "Facebook",
    icon: "f",
    color: "#1877F2"
  },

  instagram: {
    name: "Instagram",
    icon: "📷",
    color: "#E4405F"
  },

  linkedin: {
    name: "LinkedIn",
    icon: "in",
    color: "#0A66C2"
  }

};


// ===============================
// Component
// ===============================

const PostComposer = () => {


  const dispatch = useDispatch();


  const {
    user
  } = useSelector(
    state => state.auth
  );

  const [activeTab,setActiveTab] =
useState("dashboard");

  const postContent =
    useSelector(selectPostContent);


  const selectedPlatforms =
    useSelector(selectSelectedPlatforms);


  const drafts =
    useSelector(selectDrafts);


  const scheduledPosts =
    useSelector(selectScheduledPosts);

    const publishedPosts =
useSelector(selectPublishedPosts);


  const stats =
    useSelector(selectPostStats);


  const validation =
    useSelector(selectPlatformValidation);



  const role =
    user?.role || "Viewer";


  const isAdmin =
    role === "Admin";


  const isEditor =
    role === "Editor";


  const isViewer =
    role === "Viewer";



  const [scheduledDate, setScheduledDate] =
    useState("");

const [showCalendar, setShowCalendar] = useState(false);


  const [editingDraftId, setEditingDraftId] =
    useState(null);

  const [editingScheduledId, setEditingScheduledId] =
  useState(null);

    const isEditing =
  editingDraftId !== null;




  // ===============================
  // Local Storage
  // ===============================


  useEffect(() => {

    const savedDrafts =
      localStorage.getItem("drafts");


    if (savedDrafts) {

      // handled by Redux later

    }


  }, []);



  useEffect(() => {

    localStorage.setItem(
      "drafts",
      JSON.stringify(drafts)
    );


  }, [drafts]);




  // ===============================
  // Permissions
  // ===============================


  const canCompose =
    isAdmin;



  const canPublish =
    isAdmin;



  const canSaveDraft =
    isAdmin || isEditor;




  // ===============================
  // Handlers
  // ===============================


  const handleContentChange = (e) => {

    dispatch(
      setPostContent(
        e.target.value
      )
    );

  };



  const handlePublish = () => {


    if (!postContent.trim())
      return;



    const post = {

      id: uuidv4(),

      content: postContent,

      selectedPlatforms: {
        ...selectedPlatforms
      },

      publishedAt: Date.now()

    };



    dispatch(
      publishPost(post)
    );


  };



  const handleSchedule = () => {


    if (!scheduledDate)
      return;



    const post = {

      id:
editingScheduledId ||
uuidv4(),

      content: postContent,

      selectedPlatforms: {
        ...selectedPlatforms
      },


      scheduledDate,


      createdAt: Date.now()

    };



    dispatch(
      schedulePost(post)
    );


    setScheduledDate("");

  };



  const handleSaveDraft = () => {


    if (!postContent.trim())
      return;



    const draft = {


      id:
        editingDraftId ||
        uuidv4(),


      content:
        postContent,


      selectedPlatforms:
        {
          ...selectedPlatforms
        },


      updatedAt:
        Date.now()

    };



    dispatch(
      saveDraft(draft)
    );



    setEditingDraftId(null);

  };



  const loadDraftForEdit = (post) => {


    dispatch(
      loadDraft(post)
    );


    setEditingDraftId(
      post.id
    );

  };

  const loadScheduledForEdit = (post) => {

  dispatch(
    loadScheduledPost(post)
  );

  setEditingScheduledId(post.id);

};




  // ===============================
  // Analytics Cards
  // ===============================


  const analytics = [

    {
      title:"Characters",
      value:stats.characters
    },

    {
      title:"Words",
      value:stats.words
    },

    {
      title:"URLs",
      value:stats.urls
    },

    {
      title:"Hashtags",
      value:stats.hashtags
    },

    {
      title:"Mentions",
      value:stats.mentions
    }

  ];


return (

<div className="dashboard-layout">
<Sidebar
role={role}
activeTab={activeTab}
setActiveTab={setActiveTab}
/>

<div className="dashboard">
<div className="post-composer">

        <div className="composer-container">


      {/* Header */}

<DashboardHeader

user={user}

role={role}

openCalendar={() =>
  setShowCalendar(true)
}

/>




      {/* Analytics */}

<AnalyticsCards

stats={stats}

/>
      {/* Composer */}

      {activeTab === "dashboard" && canCompose && (

        <section className="composer-card">


          <h2>

{
  isEditing
  ? "✏️ Editing Draft"
  : "Create Post"
}

</h2>



          <textarea

            value={postContent}

            onChange={handleContentChange}

            placeholder="Write your post..."

            rows="6"

          />



          <div className="platform-buttons">


            {Object.entries(PLATFORMS)
            .map(([key, platform]) => (


              <button

                key={key}

                onClick={() =>
                  dispatch(
                    togglePlatform(key)
                  )
                }


                className={
                  selectedPlatforms[key]
                  ? "selected-platform"
                  : ""
                }

                style={{
                  borderColor:
                    platform.color
                }}

              >
                {platform.icon}
                {" "}
                {platform.name}
              </button>
            ))}
          </div>

          {/* Platform Validation */}

          <div className="validation-section">

            {validation.map(item => (

              <div
                key={item.platform}
                className={
                  item.valid
                    ? "validation-card success"
                    : "validation-card error"
                }
              >

                <h3>
                  {item.name}
                </h3>


                <p>
                  Characters:
                  {" "}
                  {item.characters}
                  /
                  {item.limit}
                </p>



                {item.problems.length === 0 ? (

                  <p>
                    ✅ Ready to publish
                  </p>

                ) : (

                  item.problems.map(problem => (

                    <div
                      key={problem.type}
                      className="validation-message"
                    >

                      ❌ {problem.message}


                    </div>

                  ))

                )}


              </div>

            ))}


          </div>





          {/* Schedule Date */}

          <div className="schedule-box">


            <label>
              Schedule Date & Time
            </label>


            <input

              type="datetime-local"

              value={scheduledDate}

              onChange={(e) =>
                setScheduledDate(
                  e.target.value
                )
              }

            />


          </div>


            


          {/* Actions */}

          <div className="action-buttons">


            {canPublish && (

              <button

                className="publish-btn"

                onClick={handlePublish}

              >

                🚀 Publish Now

              </button>

            )}



            <button

              className="schedule-btn"

              onClick={handleSchedule}

            >

              {
editingScheduledId
? "💾 Update Schedule"
: "📅 Schedule"
}


            </button>




            {canSaveDraft && (

<>

<button

className="draft-btn"

onClick={handleSaveDraft}

>

💾 
{
  isEditing
  ? "Update Draft"
  : "Save Draft"
}

</button>



{
isEditing && (

<button

className="cancel-btn"

onClick={() => {

setEditingDraftId(null);

dispatch(
setPostContent("")
);

}}

>

❌ Cancel

</button>

)

}

</>

)}



          </div>



        </section>

      )}

      {/* Viewer message */}

      {isViewer && (

        <section className="viewer-notice">

          👁️ Viewer mode:
          You can only view scheduled posts and drafts.

        </section>

      )}







      {/* Draft Section */}
{activeTab === "drafts" && (


<DraftSection

drafts={drafts}

role={role}

setEditingDraftId={setEditingDraftId}

/>

)}

      {/* Scheduled Posts */}

{activeTab === "scheduled" && (

<div className="scheduled-layout">

    <div className="scheduled-calendar">

        <CalendarView />

    </div>

    <div className="scheduled-posts">

        <ScheduledSection
            scheduledPosts={scheduledPosts}
            role={role}
            setEditingScheduledId={setEditingScheduledId}
        />

    </div>

</div>

)}

{activeTab === "published" && (

<PublishedSection

posts={publishedPosts}

/>

)}




{
  showCalendar && (

    <CalendarModal

      close={() =>
        setShowCalendar(false)
      }

    />

  )
}


      </div>
      {/* composer-container */}


    </div>
    {/* post-composer */}


  </div>
  {/* dashboard */}


</div>

);
};

export default PostComposer;