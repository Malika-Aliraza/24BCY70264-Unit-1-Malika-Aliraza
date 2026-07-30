import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  deleteScheduledPost,
  publishScheduledPost,
  loadScheduledPost
} from "./store/slices/postsSlice";

import "./CalendarView.css";


const CalendarView = () => {


  const dispatch = useDispatch();


  const {
    scheduledPosts
  } = useSelector(
    state => state.posts
  );


  const {
    user
  } = useSelector(
    state => state.auth
  );


  const role =
    user?.role || "Viewer";


  const isAdmin =
    role === "Admin";


  const isEditor =
    role === "Editor";



  const [selectedPost, setSelectedPost] =
    useState(null);



  return (

    <div className="calendar-wrapper">


      <h2>
        📅 Scheduled Calendar
      </h2>



      <div className="calendar-events">


        {
          scheduledPosts.length === 0 ? (

            <p>
              No scheduled posts.
            </p>


          ) : (


            scheduledPosts.map(post => (

              <div

                key={post.id}

                className="calendar-event"

                onClick={() =>
                  setSelectedPost(post)
                }

              >

                <h3>
                  {post.content.substring(0,35)}
                </h3>


                <p>

                  📅

                  {" "}

                  {
                    new Date(
                      post.scheduledDate
                    )
                    .toLocaleString()
                  }

                </p>


              </div>


            ))


          )


        }


      </div>





      {
        selectedPost && (


          <div className="calendar-modal-overlay">


            <div className="calendar-modal">


              <button

                className="close-modal"

                onClick={() =>
                  setSelectedPost(null)
                }

              >

                ✖

              </button>



              <h2>
                Scheduled Post
              </h2>



              <div className="modal-content">


                <p>

                  {selectedPost.content}

                </p>



                <p>

                  📅

                  {" "}

                  {
                    new Date(
                      selectedPost.scheduledDate
                    )
                    .toLocaleString()
                  }

                </p>


              </div>





              <div className="modal-actions">


                {
                  (isAdmin || isEditor) && (

                    <button

                      onClick={() => {

                        dispatch(
                          loadScheduledPost(
                            selectedPost
                          )
                        );

                        setSelectedPost(null);

                      }}

                    >

                      ✏ Edit

                    </button>

                  )
                }





                {
                  isAdmin && (

                    <button

                      className="publish-btn"

                      onClick={() => {
                        dispatch(
                          publishScheduledPost(
                            selectedPost.id
                          )
                        );
                        setSelectedPost(null);
                      }}

                    >

                      🚀 Publish
                    </button>

                  )
                }
                {
                  isAdmin && (
                    <button
                      className="delete-btn"
                      onClick={() => {
                        dispatch(
                          deleteScheduledPost(
                            selectedPost.id
                          )
                        );
                        setSelectedPost(null);
                      }}
                    >
                      🗑 Delete

                    </button>

                  )
                }
              </div>
            </div>
          </div>
        )
      }
    </div>
  );
};
export default CalendarView;
