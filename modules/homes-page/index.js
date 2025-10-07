export default {
  extend: '@apostrophecms/page-type',
  options: {
    label: 'Home Page'
  },
  fields: {
    add: {},
    group: {
      basics: {
        fields: ['title']
      }
    }
  }
};