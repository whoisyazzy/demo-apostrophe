export default {
  extend: '@apostrophecms/piece-type',
  options: {
    label: 'Presentation',
    pluralLabel: 'Presentations',
    alias: 'presentation',
    // Changer le raccourci clavier
    quickCreate: false,
    // OU
    shortcut: 'G,R',  // G puis R (pour pRésentation)
    publicApiProjection: {
      title: 1,
      _id: 1,
      _url: 1,
      description: 1,
      _slides: 1,
      _createdAt: 1,
      _updatedAt: 1
    }
  },
  fields: {
    add: {
      description: {
        type: 'string',
        label: 'Description',
        textarea: true
      },
      _slides: {
        type: 'relationship',
        label: 'Slides',
        withType: 'slide',
        max: 100
      }
    },
    group: {
      basics: {
        label: 'Informations',
        fields: ['title', 'description', '_slides']
      }
    }
  }
};