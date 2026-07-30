import { createSlice } from "@reduxjs/toolkit";


const emptyPlatforms = {

  twitter:false,

  facebook:false,

  instagram:false,

  linkedin:false

};



const getSaved = (key, fallback) => {

  const data =
    localStorage.getItem(key);


  return data
    ? JSON.parse(data)
    : fallback;

};





const initialState = {


  postContent:"",


  selectedPlatforms:{
    ...emptyPlatforms
  },



  drafts:
    getSaved(
      "drafts",
      []
    ),



  scheduledPosts:
    getSaved(
      "scheduledPosts",
      []
    ),



  publishedPosts:
    getSaved(
      "publishedPosts",
      []
    ),



  editingDraftId:null,


  editingScheduledId:null,


  isLoading:false,


  error:null

};







const saveStorage = (
  key,
  value
) => {

  localStorage.setItem(
    key,
    JSON.stringify(value)
  );

};







const postsSlice = createSlice({

  name:"posts",


  initialState,


  reducers:{



    setPostContent:(state, action)=>{


      state.postContent =
        action.payload;


    },





    togglePlatform:(state, action)=>{


      const platform =
        action.payload;


      state.selectedPlatforms[platform] =
        !state.selectedPlatforms[platform];


    },







    clearComposer:(state)=>{


      state.postContent="";


      state.selectedPlatforms={
        ...emptyPlatforms
      };


      state.editingDraftId=null;


      state.editingScheduledId=null;


    },







    saveDraft:(state, action)=>{


      const draft =
        action.payload;



      const index =
        state.drafts.findIndex(
          d=>d.id===draft.id
        );



      if(index !== -1){

        state.drafts[index]=draft;

      }

      else{

        state.drafts.unshift(draft);

      }



      saveStorage(
        "drafts",
        state.drafts
      );


      state.editingDraftId=null;


    },







    loadDraft:(state, action)=>{


      const draft =
        action.payload;



      state.postContent =
        draft.content;



      state.selectedPlatforms =
        draft.selectedPlatforms;



      state.editingDraftId =
        draft.id;


    },







    deleteDraft:(state, action)=>{


      state.drafts =
        state.drafts.filter(
          d=>d.id !== action.payload
        );



      saveStorage(
        "drafts",
        state.drafts
      );


    },









    schedulePost:(state, action)=>{


      const post =
        action.payload;



      const index =
        state.scheduledPosts.findIndex(
          p=>p.id===post.id
        );



      if(index !== -1){

        state.scheduledPosts[index]=post;

      }

      else{

        state.scheduledPosts.push(post);

      }



      saveStorage(
        "scheduledPosts",
        state.scheduledPosts
      );



      state.editingScheduledId=null;


    },









    loadScheduledPost:(state, action)=>{


      const post =
        action.payload;



      state.postContent =
        post.content;



      state.selectedPlatforms =
        post.selectedPlatforms;



      state.editingScheduledId =
        post.id;


    },









    deleteScheduledPost:(state, action)=>{


      state.scheduledPosts =
        state.scheduledPosts.filter(
          p=>p.id !== action.payload
        );



      saveStorage(
        "scheduledPosts",
        state.scheduledPosts
      );


    },









    publishPost:(state, action)=>{


      state.publishedPosts.push(
        action.payload
      );


      saveStorage(
        "publishedPosts",
        state.publishedPosts
      );



      state.postContent="";


    },









    publishScheduledPost:(state, action)=>{


      const post =
        state.scheduledPosts.find(
          p=>p.id===action.payload
        );



      if(post){


        state.publishedPosts.push(
          {
            ...post,
            publishedAt:
              Date.now()
          }
        );



        state.scheduledPosts =
          state.scheduledPosts.filter(
            p=>p.id !== action.payload
          );



      }




      saveStorage(
        "publishedPosts",
        state.publishedPosts
      );



      saveStorage(
        "scheduledPosts",
        state.scheduledPosts
      );


    },









    setInitialDrafts:(state, action)=>{


      state.drafts =
        action.payload;


    },



    setInitialScheduledPosts:(state, action)=>{


      state.scheduledPosts =
        action.payload;


    },



    setLoading:(state, action)=>{


      state.isLoading =
        action.payload;


    },



    setError:(state, action)=>{


      state.error =
        action.payload;


    }


  }


});


export const {


  setPostContent,

  togglePlatform,

  clearComposer,


  saveDraft,

  loadDraft,

  deleteDraft,


  schedulePost,

  loadScheduledPost,

  deleteScheduledPost,


  publishPost,

  publishScheduledPost,


  setInitialDrafts,

  setInitialScheduledPosts,


  setLoading,

  setError


} = postsSlice.actions;





export default postsSlice.reducer;
