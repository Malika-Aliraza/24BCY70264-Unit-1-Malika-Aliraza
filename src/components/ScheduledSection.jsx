import React, { useState } from "react";
import { useDispatch } from "react-redux";

import {
  deleteScheduledPost,
  publishScheduledPost,
  loadScheduledPost
} from "../store/slices/postsSlice";


const ScheduledSection = ({
  scheduledPosts,
  role,
  setEditingScheduledId
}) => {


  const dispatch = useDispatch();


  const [selectedPost, setSelectedPost] =
    useState(null);



  const isAdmin =
    role === "Admin";


  const isEditor =
    role === "Editor";




  const handleEdit = (post) => {


    dispatch(
      loadScheduledPost(post)
    );


    setEditingScheduledId(
      post.id
    );

  };




  return (

    <section className="content-section">


      <h2>
        📅 Scheduled Posts
      </h2>



      {
        scheduledPosts.length === 0 ? (

          <p>
            No scheduled posts.
          </p>


        ) : (


          <div className="draft-grid">


            {
              scheduledPosts.map(post => (


                <div

                  className="draft-card"

                  key={post.id}

                >


                  <h3>

                    {
                      post.content.substring(
                        0,
                        50
                      )
                    }

                    ...

                  </h3>




                  <p>

                    🕒

                    {" "}

                    {
                      new Date(
                        post.scheduledDate
                      )
                      .toLocaleString()
                    }

                  </p>





                  <div className="card-buttons">



                    {
                      (isAdmin || isEditor) && (

                        <button

                          onClick={() =>
                            handleEdit(
                              post
                            )
                          }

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
                                post.id
                              )
                            );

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


                            if(
                              window.confirm(
                                "Delete this scheduled post?"
                              )
                            ){

                              dispatch(
                                deleteScheduledPost(
                                  post.id
                                )
                              );

                            }


                          }}

                        >

                          🗑 Delete

                        </button>

                      )

                    }





                    {
                      role === "Viewer" && (

                        <button

                          onClick={() =>
                            setSelectedPost(
                              post
                            )
                          }

                        >

                          👁 View

                        </button>

                      )

                    }



                  </div>


                </div>


              ))

            }


          </div>


        )

      }







      {
        selectedPost && (

          <div className="calendar-overlay">


            <div className="calendar-modal">


              <h2>
                Scheduled Post Preview
              </h2>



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




              <button

                onClick={() =>
                  setSelectedPost(null)
                }

              >

                Close

              </button>


            </div>


          </div>

        )

      }


    </section>

  );

};


export default ScheduledSection;
