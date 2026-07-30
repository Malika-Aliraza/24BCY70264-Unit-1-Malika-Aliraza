// Basic selectors

export const selectPostContent = (state) =>
  state.posts.postContent;

export const selectSelectedPlatforms = (state) =>
  state.posts.selectedPlatforms;

export const selectDrafts = (state) =>
  state.posts.drafts;

export const selectScheduledPosts = (state) =>
  state.posts.scheduledPosts;

export const selectPublishedPosts = (state) =>
  state.posts.publishedPosts;

export const selectIsLoading = (state) =>
  state.posts.isLoading;

export const selectPostError = (state) =>
  state.posts.error;


// ================================
// Content Analytics
// ================================

export const selectPostStats = (state) => {

  const content = state.posts.postContent || '';

  const characters = content.length;


  const words =
    content.trim() === ''
      ? 0
      : content.trim().split(/\s+/).length;


  const urls =
    content.match(
      /https?:\/\/[^\s]+/g
    ) || [];


  const hashtags =
    content.match(
      /#[a-zA-Z0-9_]+/g
    ) || [];


  const mentions =
    content.match(
      /@[a-zA-Z0-9_]+/g
    ) || [];


  return {

    characters,

    words,

    urls: urls.length,

    hashtags: hashtags.length,

    mentions: mentions.length,

    readingTime:
      Math.max(
        1,
        Math.ceil(words / 200)
      )

  };
};


// ================================
// Platform Validation
// ================================

export const selectPlatformValidation = (state) => {

  const content = state.posts.postContent;

  const stats = selectPostStats(state);

  const selected =
    state.posts.selectedPlatforms;


  const limits = {

    twitter: {
      name: "Twitter",
      characters: 280,
      hashtags: null
    },

    facebook: {
      name: "Facebook",
      characters: 63206,
      hashtags: null
    },

    instagram: {
      name: "Instagram",
      characters: 2200,
      hashtags: 30
    },

    linkedin: {
      name: "LinkedIn",
      characters: 3000,
      hashtags: null
    }

  };


  return Object.keys(limits)

    .filter(
      platform =>
        selected[platform]
    )

    .map(platform => {

      const rule =
        limits[platform];


      const problems = [];


      if (
        stats.characters >
        rule.characters
      ) {

        problems.push({

          type: "characters",

          message:
            `Too many characters. Maximum is ${rule.characters}.`

        });

      }


      if (
        rule.hashtags &&
        stats.hashtags >
        rule.hashtags
      ) {

        problems.push({

          type: "hashtags",

          message:
            `Too many hashtags. Maximum is ${rule.hashtags}. You currently have ${stats.hashtags}.`

        });

      }


      return {

        platform,

        name:
          rule.name,

        characters:
          stats.characters,

        limit:
          rule.characters,

        hashtags:
          stats.hashtags,

        problems,

        valid:
          problems.length === 0

      };

    });

};
