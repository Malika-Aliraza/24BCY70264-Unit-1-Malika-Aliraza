import React from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  deleteScheduledPost,
  publishScheduledPost,
  loadScheduledPost
} from "../store/slices/postsSlice";


const CalendarModal = ({ close }) => {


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



  return (

    <div className="calendar-overlay">


      <div className="calendar-modal">


        <div className="modal-header">


          <h2>
            📅 Calendar
          </h2>


          <button
            onClick={close}
          >
            ✖
          </button>


        </div>



        {
          scheduledPosts.length === 0 ? (

            <p>
              No scheduled posts.
            </p>


          ) : (


            scheduledPosts.map(post => (


              <div
                key={post.id}
                className="calendar-item"
              >


                <h3>
                  {
                    post.content.substring(
                      0,
                      45
                    )
                  }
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




                <div className="modal-actions">



                  {
                    (isAdmin || isEditor) && (

                      <button

                        onClick={() => {

                          dispatch(
                            loadScheduledPost(
                              post
                            )
                          );

                          close();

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

                        onClick={() =>

                          dispatch(
                            publishScheduledPost(
                              post.id
                            )
                          )

                        }

                      >

                        🚀 Publish

                      </button>

                    )
                  }





                  {
                    isAdmin && (

                      <button

                        className="delete-btn"

                        onClick={() =>

                          dispatch(
                            deleteScheduledPost(
                              post.id
                            )
                          )

                        }

                      >

                        🗑 Delete

                      </button>

             )
                  }
                </div>
              </div>
            ))
          )
        }
      </div>

    </div>

  );

};

export default CalendarModal;
