export const ROUTES = {
  UNAUTHORIZED: {
    SIGN_IN: 'signIn',
    SIGN_UP: 'signUp',
    ON_BOARDING: 'onBoarding',
  },

  AUTHORIZED: {
    // bottom tab
    BOTTOM_TAB: 'bottomTab',
    MAIN: 'main',
    FAVORITES: 'favorites',
    MY_POSTS: 'myPosts',

    // shared screens
    EDIT_PROFILE: 'editProfile',
    POST_DETAILS: 'postDetails',
    CREATE_POST: 'createPost',
  },
} as const
