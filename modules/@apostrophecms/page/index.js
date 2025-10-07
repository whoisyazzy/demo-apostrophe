// This configures the @apostrophecms/page module to add a "home" page type to the
// pages menu

export default {
  options: {
    types: [
      {
        name: 'default-page',
        label: 'Default'
      },
      {
        // Map the "Home" page type to the local custom module `homes-page`.
        name: 'homes-page',
        label: 'Home'
      }
    ]
  }
};
