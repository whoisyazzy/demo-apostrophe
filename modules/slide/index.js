export default {
  extend: '@apostrophecms/piece-type',
  options: {
    label: 'Slide',
    pluralLabel: 'Slides',
    alias: 'slide',
    quickCreate: false,
    // OU
    shortcut: 'G,S',  // G puis S
    publicApiProjection: {
      title: 1,
      _id: 1,
      _url: 1,
      contenu: 1,
      image: 1,
      _createdAt: 1,
      _updatedAt: 1
    }
  },
  fields: {
    add: {
      contenu: {
        type: 'area',
        label: 'Contenu',
        options: {
          widgets: {
            '@apostrophecms/rich-text': {},
            '@apostrophecms/image': {}
          }
        }
      },
      image: {
        type: 'attachment',
        label: 'Image principale',
        fileGroup: 'images'
      }
    },
    group: {
      basics: {
        label: 'Contenu',
        fields: ['title', 'contenu', 'image']
      }
    }
  }
};