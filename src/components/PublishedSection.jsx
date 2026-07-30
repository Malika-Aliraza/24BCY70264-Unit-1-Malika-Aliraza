import React from "react";


const PublishedSection = ({
  posts
}) => {


  return (

    <section className="content-section">


      <h2>
        🚀 Published Posts
      </h2>



      {
        posts.length === 0 ? (

          <p>
            No published posts yet.
          </p>


        ) : (


          <div className="draft-grid">


            {
              posts.map(post => (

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

                    Published:

                    {" "}

                    {
                      new Date(
                        post.publishedAt
                      )
                      .toLocaleString()
                    }

                  </p>


                </div>

              ))

            }


          </div>


        )

      }


    </section>

  );

};


export default PublishedSection;
