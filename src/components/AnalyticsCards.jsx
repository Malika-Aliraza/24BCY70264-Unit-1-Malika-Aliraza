import React from "react";


const AnalyticsCards = ({
  stats
}) => {


  const cards = [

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

    <section className="analytics-grid">


      {
        cards.map(card => (

          <div

            className="analytics-card"

            key={card.title}

          >

            <h3>
              {card.title}
            </h3>


            <strong>
              {card.value}
            </strong>


          </div>

        ))
      }


    </section>

  );

};


export default AnalyticsCards;
