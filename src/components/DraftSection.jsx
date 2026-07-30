import React, { useState } from "react";
import { useDispatch } from "react-redux";

import {
  deleteDraft,
  loadDraft
} from "../store/slices/postsSlice";


const DraftSection = ({
  drafts,
  role,
  setEditingDraftId
}) => {


  const dispatch = useDispatch();


  const [search, setSearch] =
    useState("");



  const [selectedDraft, setSelectedDraft] =
    useState(null);



  const isAdmin =
    role === "Admin";


  const isEditor =
    role === "Editor";


  const filteredDrafts =
    drafts.filter(draft =>
      draft.content
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );




  const handleEdit = (draft) => {


    dispatch(
      loadDraft(draft)
    );


    setEditingDraftId(
      draft.id
    );

  };





  return (

    <section className="content-section">


      <div className="section-header">


        <h2>
          📝 Draft Library
        </h2>



        <input

          className="search-input"

          placeholder="Search drafts..."

          value={search}

          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }

        />


      </div>





      {
        filteredDrafts.length === 0 ? (

          <p>
            No drafts found.
          </p>


        ) : (


          <div className="draft-grid">


            {
              filteredDrafts.map(draft => (


                <div

                  className="draft-card"

                  key={draft.id}

                >


                  <h3>

                    {
                      draft.content.substring(
                        0,
                        50
                      )
                    }

                    ...

                  </h3>



                  <p>

                    Updated:

                    {" "}

                    {
                      new Date(
                        draft.updatedAt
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
                              draft
                            )
                          }

                        >

                          ✏ Edit

                        </button>

                      )

                    }





                    {
                      role === "Viewer" && (

                        <button

                          onClick={() =>
                            setSelectedDraft(
                              draft
                            )
                          }

                        >

                          👁 View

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
                                "Delete this draft?"
                              )
                            ){

                              dispatch(
                                deleteDraft(
                                  draft.id
                                )
                              );

                            }

                          }}

                        >

                          🗑 Delete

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
        selectedDraft && (

          <div className="calendar-overlay">


            <div className="calendar-modal">


              <h2>
                Draft Preview
              </h2>


              <p>

                {
                  selectedDraft.content
                }

              </p>



              <button

                onClick={() =>
                  setSelectedDraft(null)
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


export default DraftSection;
